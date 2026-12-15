// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增字典数据项 POST /system/dict-items/add */
export async function saveDictItem(
  body: API.DictItemUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/dict-items/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除字典类型 POST /system/dict-items/delete */
export async function deleteDictItem(
  body: API.BatchDeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/dict-items/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取字典数据项的列表 POST /system/dict-items/page */
export async function getDictItemPage(
  body: API.DictItemPageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseDictItemResponse>(
    "/system/dict-items/page",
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

/** 获取字典类型的列表 POST /system/dict-items/update */
export async function updateDictItem(
  body: API.DictItemUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/dict-items/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 新增字典类型 POST /system/dict-types/add */
export async function saveDictType(
  body: API.DictTypeUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/dict-types/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 修改字典数据项 POST /system/dict-types/delete */
export async function deleteDictType(
  body: API.BatchDeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/dict-types/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取选项列表 传入枚举类名（如 Gender）或字典编码（如 user_sex），返回统一格式的选项列表 POST /system/dict-types/options */
export async function getOptionList(
  body: API.DictTypeCodeRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultListOptionResponse>("/system/dict-types/options", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取字典类型的列表 POST /system/dict-types/page */
export async function getDictTypePage(
  body: API.DictTypePageRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultPageResponseDictTypeResponse>(
    "/system/dict-types/page",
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

/** 修改字典类型 POST /system/dict-types/update */
export async function updateDictType(
  body: API.DictTypeUpsertRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/system/dict-types/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
