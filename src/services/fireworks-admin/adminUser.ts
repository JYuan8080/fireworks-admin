// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增用户 POST /system/v1/users/add */
export async function addUser(
  body: API.AdminUserUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/users/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 注销用户（释放登录凭据） POST /system/v1/users/cancel */
export async function cancelUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.cancelUserParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/users/cancel", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 删除用户 POST /system/v1/users/delete */
export async function deleteUsers(
  body: API.BatchDeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/users/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取用户详情 POST /system/v1/users/detail */
export async function getUserById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getUserByIdParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminUserResponse>("/system/v1/users/detail", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 禁用用户 POST /system/v1/users/disable */
export async function disableUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.disableUserParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/users/disable", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 启用用户 POST /system/v1/users/enable */
export async function enableUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.enableUserParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/users/enable", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取当前用户信息 POST /system/v1/users/info */
export async function getUserInfo(options?: { [key: string]: any }) {
  return request<API.ResultCurrentAdminUserResponse>("/system/v1/users/info", {
    method: "POST",
    ...(options || {}),
  });
}

/** 分页查询用户 POST /system/v1/users/page */
export async function getUserPage(
  body: API.AdminUserPageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseAdminUserResponse>(
    "/system/v1/users/page",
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

/** 更新用户 POST /system/v1/users/update */
export async function updateUser(
  body: API.AdminUserUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/v1/users/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
