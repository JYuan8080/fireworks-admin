// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 分页查询操作日志 POST /system/opt-logs/page */
export async function getOptLogPage(
  body: API.AdminOptLogPageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseAdminOptLogResponse>(
    "/system/opt-logs/page",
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
