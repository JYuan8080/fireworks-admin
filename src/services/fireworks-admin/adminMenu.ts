// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增菜单 POST /system/v1/menus/add */
export async function addMenu(
  body: API.AdminMenuUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/menus/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除菜单 POST /system/v1/menus/delete */
export async function deleteMenu(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteMenuParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/menus/delete", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取菜单详情 POST /system/v1/menus/detail */
export async function getMenuById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getMenuByIdParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminMenuResponse>("/system/v1/menus/detail", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取菜单树 POST /system/v1/menus/tree */
export async function getMenuTree(options?: { [key: string]: any }) {
  return request<API.ResultListAdminMenuResponse>("/system/v1/menus/tree", {
    method: "POST",
    ...(options || {}),
  });
}

/** 更新菜单 POST /system/v1/menus/update */
export async function updateMenu(
  body: API.AdminMenuUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/menus/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
