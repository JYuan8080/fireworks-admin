import { history } from '@umijs/max';
import { refreshToken as refreshTokenApi } from '@/services/fireworks-admin/auth';

/**
 * 令牌存储策略
 *
 * - accessToken：只存内存（模块变量），页面刷新即丢失，XSS 无法长期窃取
 * - refreshToken：按「自动登录」写入 localStorage / sessionStorage
 *   勾选自动登录 → localStorage（关浏览器仍保持登录）
 *   未勾选 → sessionStorage（关标签页即失效）
 *
 * 之所以 refreshToken 必须落存储：后端把双 JWT 都放在响应体里，
 * 没有 HttpOnly Cookie 可用，JS 必须能读到它才能续期。
 * 页面刷新后内存为空，由 ensureAccessToken() 用 refreshToken 静默换新。
 */

const REFRESH_TOKEN_KEY = 'refresh_token';

export type TokenPair = {
  accessToken?: string;
  refreshToken?: string;
  /** 访问令牌有效期（秒） */
  expire?: number;
};

/** 内存中的访问令牌与过期时间 */
let accessToken: string | null = null;
let accessExpireAt: number | null = null;

/** 不需要携带访问令牌的接口（登录、刷新、验证码等公开接口） */
const TOKEN_WHITELIST = [
  '/auth/login',
  '/auth/refresh-token',
  // 首次改密凭请求体里的 changePasswordToken 校验，无需访问令牌
  '/auth/change-temporary-password',
  '/captcha/*',
  '/public/*',
];

/** 不触发「刷新令牌」流程的接口，避免登录失败、刷新失败时递归 */
const REFRESH_SKIP_LIST = [
  '/auth/login',
  '/auth/refresh-token',
  '/auth/change-temporary-password',
  '/auth/logout',
  '/captcha/*',
];

function getStorage(name: 'localStorage' | 'sessionStorage'): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window[name];
  } catch {
    return null;
  }
}

/** 把 * 通配转成正则做整段匹配 */
function matchPath(path: string, patterns: string[]): boolean {
  return patterns.some((pattern) => {
    const source = pattern
      .split('*')
      .map((segment) => segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('.*');
    return new RegExp(`^${source}$`).test(path);
  });
}

function getPath(url?: string): string {
  if (!url) {
    return '';
  }
  try {
    return new URL(url, 'http://localhost').pathname;
  } catch {
    return url.split('?')[0];
  }
}

export function isTokenWhitelisted(url?: string): boolean {
  return matchPath(getPath(url), TOKEN_WHITELIST);
}

export function isRefreshSkipped(url?: string): boolean {
  return matchPath(getPath(url), REFRESH_SKIP_LIST);
}

/** 是否勾选过自动登录（refreshToken 在 localStorage 中） */
export function isPersistentLogin(): boolean {
  return !!getStorage('localStorage')?.getItem(REFRESH_TOKEN_KEY);
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function getAccessTokenExpireAt(): number | null {
  return accessExpireAt;
}

export function getRefreshToken(): string | null {
  return (
    getStorage('sessionStorage')?.getItem(REFRESH_TOKEN_KEY) ||
    getStorage('localStorage')?.getItem(REFRESH_TOKEN_KEY) ||
    null
  );
}

function clearRefreshToken(): void {
  getStorage('localStorage')?.removeItem(REFRESH_TOKEN_KEY);
  getStorage('sessionStorage')?.removeItem(REFRESH_TOKEN_KEY);
}

/** 写入令牌：access 只在内存，refresh 按自动登录策略落存储 */
export function setTokens(tokens: TokenPair, persistent: boolean): void {
  accessToken = tokens.accessToken || null;
  accessExpireAt = tokens.expire ? Date.now() + tokens.expire * 1000 : null;

  clearRefreshToken();
  if (tokens.refreshToken) {
    const storage = getStorage(persistent ? 'localStorage' : 'sessionStorage');
    storage?.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }
}

export function clearTokens(): void {
  accessToken = null;
  accessExpireAt = null;
  clearRefreshToken();
}

/** 同一时刻只允许一个刷新请求，并发 401 复用同一个 Promise */
let refreshPromise: Promise<string> | null = null;

/**
 * 用 refreshToken 换新的 accessToken（refreshToken 也会轮换）
 * 失败时抛出，由调用方决定是否登出
 */
export function refreshAccessToken(): Promise<string> {
  if (refreshPromise) {
    return refreshPromise;
  }
  const refreshTokenValue = getRefreshToken();
  if (!refreshTokenValue) {
    return Promise.reject(new Error('Missing refresh token'));
  }
  const persistent = isPersistentLogin();

  refreshPromise = (async () => {
    const res = await refreshTokenApi({ refreshToken: refreshTokenValue }, {
      skipErrorHandler: true,
    } as Record<string, unknown>);
    const data = res?.data;
    if (!data?.accessToken) {
      throw new Error(res?.message || 'Refresh token failed');
    }
    setTokens(
      {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken || refreshTokenValue,
        expire: data.expire,
      },
      persistent,
    );
    return data.accessToken;
  })().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

/**
 * 确保内存中有可用的 accessToken：
 * 页面刷新后内存为空，用 refreshToken 静默续期；失败返回 null（不抛错）
 */
export async function ensureAccessToken(): Promise<string | null> {
  const expireAt = getAccessTokenExpireAt();
  const valid =
    !!accessToken && (!expireAt || expireAt - Date.now() > 30 * 1000);
  if (valid) {
    return accessToken;
  }
  try {
    return await refreshAccessToken();
  } catch {
    return null;
  }
}

let redirecting = false;

/**
 * 清空令牌并跳转登录页（已在登录页时不跳，避免死循环）。
 * 用 SPA 内跳转而不是 window.location.href，避免整页重载导致首屏 loading 再走一遍。
 */
export function redirectToLogin(): void {
  if (typeof window === 'undefined') {
    return;
  }
  clearTokens();
  const { pathname, search } = window.location;
  if (pathname === '/user/login' || redirecting) {
    return;
  }
  redirecting = true;
  const redirect = encodeURIComponent(pathname + search);
  history.replace(`/user/login?redirect=${redirect}`);
  redirecting = false;
}
