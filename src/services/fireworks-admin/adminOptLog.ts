// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 清空操作日志 POST /system/v1/opt-logs/clear */
export async function clearOptLogs(options?: { [key: string]: any }) {
  return request<API.ResultObject>("/system/v1/opt-logs/clear", {
    method: "POST",
    ...(options || {}),
  });
}

/** 分页查询操作日志 POST /system/v1/opt-logs/page */
export async function getOptLogPage(
  body: API.AdminOptLogPageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseAdminOptLogResponse>(
    "/system/v1/opt-logs/page",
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
