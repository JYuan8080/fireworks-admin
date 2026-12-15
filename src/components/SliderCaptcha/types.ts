/**
 * 天爱验证码 SDK 的最小类型声明。
 *
 * 请求/响应结构复用 OpenAPI 生成的 API 类型，避免 unknown 泛化：
 * - /captcha/generate 请求：API.CaptchaGetRequest
 * - /captcha/generate 响应：API.ResultCaptchaGetResponse
 * - /captcha/check 响应：API.ResultBoolean
 *
 * 注意：SDK 自己发请求，不经过生成的 service 函数，所以这里只能复用类型。
 */

/** generate 接口的请求体 */
export type TacRequestParams = {
  data?: API.CaptchaGetRequest;
};

/** SDK 请求链的响应：generate 返回 ResultCaptchaGetResponse，check 返回 ResultBoolean */
export type TacResponse = API.ResultCaptchaGetResponse | API.ResultBoolean;

export type TacRequestChain = {
  preRequest?: (type: string, requestParam: TacRequestParams) => void;
  postRequest?: (
    type: string,
    requestParam: TacRequestParams,
    response: TacResponse,
  ) => void;
};

export type TacInstance = {
  config: { addRequestChain: (chain: TacRequestChain) => void };
  init: () => TacInstance;
  reloadCaptcha: () => void;
  destroyWindow: () => void;
};

export type TacConfig = {
  bindEl: string;
  requestCaptchaDataUrl: string;
  validCaptchaUrl: string;
  validSuccess?: (
    response: API.ResultBoolean,
    captcha: API.CaptchaGetResponse,
    tac: TacInstance,
  ) => void;
  validFail?: (
    response: API.ResultBoolean,
    captcha: API.CaptchaGetResponse,
    tac: TacInstance,
  ) => void;
};

export type InitTac = (
  basePath: string,
  config: TacConfig,
  style?: Record<string, unknown> | null,
) => Promise<TacInstance>;

declare global {
  interface Window {
    initTAC?: InitTac;
  }
}
