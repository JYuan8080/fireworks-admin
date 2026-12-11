// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 用户登录 POST /auth/v1/login */
export async function login(
  body: API.LoginRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultLoginResponse>("/auth/v1/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 用户登出 POST /auth/v1/logout */
export async function logout(options?: { [key: string]: any }) {
  return request<API.ResultObject>("/auth/v1/logout", {
    method: "POST",
    ...(options || {}),
  });
}

/** 刷新token POST /auth/v1/refresh-token */
export async function refreshToken(
  body: API.RefreshTokenRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultLoginResponse>("/auth/v1/refresh-token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
