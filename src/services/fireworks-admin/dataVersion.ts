// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 获取所有数据版本号 前端可调用此接口判断本地缓存的字典/城市/职业数据是否过期 POST /system/v1/data-versions/list */
export async function getDataVersions(options?: { [key: string]: any }) {
  return request<API.ResultListDataVersionResponse>(
    "/system/v1/data-versions/list",
    {
      method: "POST",
      ...(options || {}),
    }
  );
}
