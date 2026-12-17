// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 修改本人密码 POST /auth/change-password */
export async function changePassword(
  body: API.ChangePasswordRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/auth/change-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 首次登录修改临时密码 POST /auth/change-temporary-password */
export async function changeTemporaryPassword(
  body: API.ChangeTemporaryPasswordRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/auth/change-temporary-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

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
