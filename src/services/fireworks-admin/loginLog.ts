// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 分页查询登录日志 POST /auth/v1/login-logs/page */
export async function getLoginLogPage(
  body: API.AdminLoginLogPageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseAdminLoginLogResponse>(
    "/auth/v1/login-logs/page",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}
