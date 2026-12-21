import type { RequestOptions } from '@@/plugin-request/request';
import type { RequestConfig } from '@umijs/max';
import { request } from '@umijs/max';
import { message } from 'antd';
import {
  getAccessToken,
  isRefreshSkipped,
  isTokenWhitelisted,
  redirectToLogin,
  refreshAccessToken,
} from '@/utils/authToken';
import { getClientHeaders } from '@/utils/clientHeaders';

/** 记录是否已因 401 刷新并重放过，用于防止无限循环 */
type RetryableRequestOptions = RequestOptions & {
  _authRetry?: boolean;
};

/** 后端统一响应体 Result<T>（与 openapi 生成的一致） */
interface ResultResponse<T = unknown> {
  code?: number;
  message?: string;
  system?: string;
  data?: T;
}

/** 业务成功码：后端约定 0 表示成功 */
const SUCCESS_CODE = 0;

function isSuccessCode(code?: number): boolean {
  return code === SUCCESS_CODE;
}

function createBizError(result: ResultResponse): Error {
  const error = new Error(result.message || '请求失败') as Error & {
    name: string;
    info?: ResultResponse;
  };
  error.name = 'BizError';
  error.info = result;
  return error;
}

export const errorConfig: RequestConfig = {
  errorConfig: {
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) throw error;

      // 业务错误（HTTP 200 但 code 非 0）
      if (error.name === 'BizError') {
        message.error(error.info?.message || '请求失败');
        return;
      }

      if (error.response) {
        const status = error.response.status;
        // 403 不在这里跳页面：网关的 403 多为签名/时间戳/重放失败，
        // 路由权限不足由 app.tsx 的 unAccessible(403 页面) 处理。
        // 401 已由响应拦截器处理（刷新令牌或跳登录），这里不重复提示
        if (status === 401) {
          return;
        }
        const result = error.response.data as ResultResponse | undefined;
        message.error(result?.message || `请求失败，状态码：${status}`);
        return;
      }

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        message.error('网络不可用，请检查网络连接后重试。');
        return;
      }
      if (error.request) {
        message.error('服务无响应，请重试。');
        return;
      }
      message.error('请求出错，请重试。');
    },
  },

  // 请求拦截器：附加客户端上下文头，并为白名单之外的请求附加访问令牌
  requestInterceptors: [
    (config: RequestOptions) => {
      const headers = {
        ...getClientHeaders(),
        ...((config.headers as Record<string, string>) || {}),
      };
      const withClientHeaders = { ...config, headers };

      // 登录/刷新令牌/验证码等白名单接口不需要 Authorization，但同样需要客户端上下文
      if (isTokenWhitelisted(config.url)) {
        return withClientHeaders;
      }
      const token = getAccessToken();
      if (!token) {
        // 放行：内存 accessToken 可能还在续期中；即使确实未登录，
        // 后端也会返回 401，由响应拦截器统一刷新或跳登录
        return withClientHeaders;
      }
      return {
        ...withClientHeaders,
        headers: {
          ...headers,
          Authorization: `Bearer ${token}`,
        },
      };
    },
  ],

  // 这里替代 Umi 的 errorThrower：它只在响应含 success === false 时触发，
  // 而后端用 code === 0 表示成功，因此在成功拦截器里主动抛 BizError 交给 errorHandler 处理。
  // 响应拦截器：业务码校验 + 401 → 刷新令牌 → 重放请求；刷新失败则登出跳登录
  responseInterceptors: [
    [
      (response) => {
        const result = response?.data as ResultResponse | undefined;
        // 只校验符合 Result<T> 结构的响应，二进制/流式响应直接放行
        if (result && typeof result === 'object' && 'code' in result) {
          if (!isSuccessCode(result.code)) {
            throw createBizError(result);
          }
        }
        return response;
      },
      (async (error: any) => {
        const status = error?.response?.status;
        const originalConfig = error?.config as
          | RetryableRequestOptions
          | undefined;
        if (status !== 401 || !originalConfig) {
          throw error;
        }

        // 登录、刷新、验证码等接口的 401 属于业务失败，不进入刷新流程
        if (isRefreshSkipped(originalConfig.url)) {
          throw error;
        }

        // 已经刷新并重放过仍然 401：令牌不可用，直接登出，避免无限循环
        if (originalConfig._authRetry) {
          redirectToLogin();
          throw error;
        }
        originalConfig._authRetry = true;

        try {
          await refreshAccessToken();
        } catch {
          redirectToLogin();
          throw error;
        }

        // 重放原请求：getResponse 保证拦截器链拿到的是 AxiosResponse
        return request(
          originalConfig.url as string,
          {
            ...originalConfig,
            getResponse: true,
            skipErrorHandler: true,
          } as any,
        );
      }) as any,
    ],
  ],
};
