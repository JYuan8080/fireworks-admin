// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增用户（返回一次性临时密码） POST /system/users/add */
export async function addUser(
  body: API.AdminUserUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminUserTemporaryPasswordResponse>(
    "/system/users/add",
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

/** 注销用户（释放登录凭据） POST /system/users/cancel */
export async function cancelUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.cancelUserParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/users/cancel", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 删除用户 POST /system/users/delete */
export async function deleteUsers(
  body: API.BatchDeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/users/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取用户详情 POST /system/users/detail */
export async function getUserById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getUserByIdParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminUserResponse>("/system/users/detail", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 禁用用户 POST /system/users/disable */
export async function disableUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.disableUserParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/users/disable", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 启用用户 POST /system/users/enable */
export async function enableUser(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.enableUserParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/users/enable", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 分页查询用户 POST /system/users/page */
export async function getUserPage(
  body: API.AdminUserPageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseAdminUserResponse>(
    "/system/users/page",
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

/** 重置用户密码（返回一次性临时密码） POST /system/users/reset-password */
export async function resetPassword(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.resetPasswordParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminUserTemporaryPasswordResponse>(
    "/system/users/reset-password",
    {
      method: "POST",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 获取当前用户信息 POST /system/users/self */
export async function getUserInfo(options?: { [key: string]: any }) {
  return request<API.ResultCurrentAdminUserResponse>("/system/users/self", {
    method: "POST",
    ...(options || {}),
  });
}

/** 更新用户 POST /system/users/update */
export async function updateUser(
  body: API.AdminUserUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/users/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
