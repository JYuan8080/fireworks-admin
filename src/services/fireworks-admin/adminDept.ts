// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增部门 POST /system/depts/add */
export async function addDept(
  body: API.AdminDeptUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/depts/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除部门 POST /system/depts/delete */
export async function deleteDept(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deleteDeptParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/depts/delete", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取部门详情 POST /system/depts/detail */
export async function getDeptById(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getDeptByIdParams,
  options?: { [key: string]: any }
) {
  return request<API.ResultAdminDeptResponse>("/system/depts/detail", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取部门树 POST /system/depts/tree */
export async function getDeptTree(options?: { [key: string]: any }) {
  return request<API.ResultListAdminDeptResponse>("/system/depts/tree", {
    method: "POST",
    ...(options || {}),
  });
}

/** 更新部门 POST /system/depts/update */
export async function updateDept(
  body: API.AdminDeptUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/depts/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
