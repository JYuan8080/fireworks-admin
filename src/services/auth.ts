import { request } from '@umijs/max';

/**
 * 认证相关接口与类型（占位实现）
 *
 * TODO: 接入后端后，把下面的接口地址和返回结构替换成实际约定。
 * 这里只保留登录骨架所需的四个方法：currentUser / login / outLogin / getCaptcha。
 */

export type CurrentUser = {
  name?: string;
  avatar?: string;
  userid?: string;
  email?: string;
  signature?: string;
  title?: string;
  group?: string;
  tags?: { key?: string; label?: string }[];
  notifyCount?: number;
  unreadCount?: number;
  country?: string;
  access?: string;
  geographic?: {
    province?: { label?: string; key?: string };
    city?: { label?: string; key?: string };
  };
  address?: string;
  phone?: string;
};

export type LoginParams = {
  username?: string;
  password?: string;
  mobile?: string;
  captcha?: string;
  autoLogin?: boolean;
  type?: string;
};

export type LoginResult = {
  status?: string;
  type?: string;
  currentAuthority?: string;
};

export type CaptchaResult = {
  code?: number;
  status?: string;
};

/** 获取当前登录用户 TODO: 替换为实际接口 */
export async function currentUser(options?: { [key: string]: any }) {
  return request<{ data: CurrentUser }>('/api/auth/current-user', {
    method: 'GET',
    ...(options || {}),
  });
}

/** 登录 TODO: 替换为实际接口 */
export async function login(
  body: LoginParams,
  options?: { [key: string]: any },
) {
  return request<LoginResult>('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 退出登录 TODO: 替换为实际接口 */
export async function outLogin(options?: { [key: string]: any }) {
  return request<Record<string, any>>('/api/auth/logout', {
    method: 'POST',
    ...(options || {}),
  });
}

/** 获取短信验证码 TODO: 替换为实际接口 */
export async function getCaptcha(
  params: {
    /** 手机号 */
    phone?: string;
  },
  options?: { [key: string]: any },
) {
  return request<CaptchaResult>('/api/auth/captcha', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
