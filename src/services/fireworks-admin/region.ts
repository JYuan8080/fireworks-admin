// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 查询下级行政区域 parentCode 为空时返回省级；传入上级 code 时返回其直接下级，只返回启用节点。 POST /system/regions/children */
export async function getRegionChildren(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getRegionChildrenParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultListRegionResponse>("/system/regions/children", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
