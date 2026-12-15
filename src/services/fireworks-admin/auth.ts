// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 用户登录 POST /auth/login */
export async function login(
  body: API.LoginRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultLoginResponse>("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 用户登出 POST /auth/logout */
export async function logout(options?: { [key: string]: any }) {
  return request<API.ResultObject>("/auth/logout", {
    method: "POST",
    ...(options || {}),
  });
}

/** 刷新token POST /auth/refresh-token */
export async function refreshToken(
  body: API.RefreshTokenRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultLoginResponse>("/auth/refresh-token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
