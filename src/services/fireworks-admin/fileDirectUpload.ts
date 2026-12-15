// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 获取直传凭证 POST /upload/presigned-put */
export async function getPresignedPutCredential(
  body: API.UploadCredentialRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultUploadCredentialResponse>("/upload/presigned-put", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
