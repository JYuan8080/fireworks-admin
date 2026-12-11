// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增角色 POST /system/v1/roles/add */
export async function addRole(
  body: API.AdminRoleUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/roles/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 分配菜单权限 POST /system/v1/roles/assign-menus */
export async function assignMenus(
  body: API.AdminRoleMenuAssignRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/roles/assign-menus", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 配置角色数据范围 POST /system/v1/roles/data-scope */
export async function updateDataScope(
  body: API.AdminRoleDataScopeRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/roles/data-scope", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除角色 POST /system/v1/roles/delete */
export async function deleteRoles(
  body: API.BatchDeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/roles/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取角色详情 POST /system/v1/roles/detail */
export async function getRoleById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getRoleByIdParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminRoleResponse>("/system/v1/roles/detail", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取角色列表 POST /system/v1/roles/list */
export async function getRoleList(options?: { [key: string]: any }) {
  return request<API.ResultListAdminRoleResponse>("/system/v1/roles/list", {
    method: "POST",
    ...(options || {}),
  });
}

/** 获取角色的菜单ID列表 POST /system/v1/roles/menus */
export async function getRoleMenuIds(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getRoleMenuIdsParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultListLong>("/system/v1/roles/menus", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 分页查询角色 POST /system/v1/roles/page */
export async function getRolePage(
  body: API.AdminRolePageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseAdminRoleResponse>(
    "/system/v1/roles/page",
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

/** 更新角色 POST /system/v1/roles/update */
export async function updateRole(
  body: API.AdminRoleUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/roles/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
