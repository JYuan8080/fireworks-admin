// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 校验行为验证码 POST /captcha/check */
export async function checkBehaviorCaptcha(
  body: API.CaptchaCheckRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultBoolean>("/captcha/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 生成行为验证码 POST /captcha/generate */
export async function getBehaviorCaptcha(
  body: API.CaptchaGetRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultCaptchaGetResponse>("/captcha/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 发送手机验证码 POST /captcha/phone/send */
export async function sendPhoneCaptcha(
  body: API.PhoneCaptchaRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResultObject>("/captcha/phone/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
