import {
  type CSSProperties,
  type ForwardRefRenderFunction,
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
} from 'react';
import { CaptchaType } from '@/constants/enums.gen';
import type { InitTac, TacConfig, TacInstance, TacResponse } from './types';

/**
 * 天爱滑块验证码。
 *
 * 采用官方推荐的按需加载方式：页面只加载 load.min.js，点击时调用
 * window.initTAC 动态加载 tac.min.js / tac.css（已加载则复用），返回实例后 init 弹出。
 * 资源托管在 public/vendor/tianai/tac，由 config/config.ts 的 headScripts 引入加载器。
 *
 * 这两个接口必须在网关白名单中（SDK 自己发请求，无法携带动态 HMAC 签名头）。
 */

const BASE_PATH = '/vendor/tianai/tac';
const GENERATE_URL = '/api/captcha/generate';
const VALIDATE_URL = '/api/captcha/check';

/** SDK 内部硬编码用 200 判断成功，项目后端统一用 0，需要在响应链里对齐 */
const SDK_SUCCESS_CODE = 200;
/** 非 200 且非 4001，SDK 走普通失败提示并重载验证码 */
const SDK_FAIL_CODE = 400;
const BACKEND_SUCCESS_CODE = 0;

/** 挂载点用 fixed 居中，不占用页面布局 */
const CONTAINER_STYLE: CSSProperties = {
  position: 'fixed',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 1200,
};

/**
 * 把后端响应码对齐成 SDK 期望的 200 / 非 200。
 * 注意：check 接口的 code 只代表请求成功，data 才是校验结果。
 */
const normalizeResponseCode = (type: string, response: TacResponse): void => {
  if (response.code !== BACKEND_SUCCESS_CODE) {
    return;
  }
  if (type === 'validCaptcha') {
    const passed = (response as API.ResultBoolean).data;
    response.code = passed ? SDK_SUCCESS_CODE : SDK_FAIL_CODE;
    return;
  }
  response.code = SDK_SUCCESS_CODE;
};

/** 从 generate 接口响应中读取 captchaId */
const extractCaptchaId = (response: TacResponse): string => {
  const data = response.data;
  if (data && typeof data === 'object' && 'id' in data) {
    return typeof data.id === 'string' ? data.id : '';
  }
  return '';
};

export type SliderCaptchaRef = {
  open: () => void;
};

export type SliderCaptchaProps = {
  /** 验证通过，返回 /captcha/generate 的 captchaId */
  onSuccess: (captchaId: string) => void;
  /** 资源加载或初始化失败 */
  onError?: (error: Error) => void;
  /** 底部 logo 地址；传 null 隐藏，默认隐藏 */
  logoUrl?: string | null;
};

const SliderCaptchaInner: ForwardRefRenderFunction<
  SliderCaptchaRef,
  SliderCaptchaProps
> = ({ onSuccess, onError, logoUrl = null }, ref) => {
  const reactId = useId();
  const containerId = `slider-captcha-${reactId.replace(/:/g, '')}`;

  const instanceRef = useRef<TacInstance | null>(null);
  const captchaIdRef = useRef('');
  /** 防止连续点击触发重复加载 */
  const openingRef = useRef(false);
  const isMountedRef = useRef(true);

  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  const createConfig = useCallback(
    (): TacConfig => ({
      bindEl: `#${containerId}`,
      requestCaptchaDataUrl: GENERATE_URL,
      validCaptchaUrl: VALIDATE_URL,
      validSuccess: (_response, _captcha, instance) => {
        const captchaId = captchaIdRef.current;
        captchaIdRef.current = '';
        instance.destroyWindow();
        if (captchaId) {
          onSuccessRef.current(captchaId);
        }
      },
      validFail: (_response, _captcha, instance) => {
        captchaIdRef.current = '';
        instance.reloadCaptcha();
      },
    }),
    [containerId],
  );

  useImperativeHandle(
    ref,
    () => ({
      open: () => {
        const initTAC: InitTac | undefined = window.initTAC;
        if (!initTAC) {
          onErrorRef.current?.(
            new Error(
              '验证码加载器未就绪：请确认 public/vendor/tianai/tac/load.min.js 已由 config/config.ts 引入',
            ),
          );
          return;
        }
        if (openingRef.current) {
          return;
        }
        openingRef.current = true;

        initTAC(BASE_PATH, createConfig(), { logoUrl })
          .then((instance) => {
            if (!isMountedRef.current) {
              instance.destroyWindow();
              return;
            }
            instanceRef.current = instance;
            // 每次 initTAC 都会返回新实例，请求链需在使用前注册
            instance.config.addRequestChain({
              preRequest: (type, params) => {
                if (type === 'requestCaptchaData') {
                  params.data = {
                    ...params.data,
                    captchaType: CaptchaType.SLIDER,
                  };
                }
              },
              postRequest: (type, _params, response) => {
                // SDK 用 code === 200 判断成功，后端用 0，先对齐再交给 SDK
                normalizeResponseCode(type, response);
                if (type === 'requestCaptchaData') {
                  captchaIdRef.current = extractCaptchaId(response);
                }
              },
            });
            instance.init();
          })
          .catch((error: unknown) => {
            onErrorRef.current?.(
              error instanceof Error ? error : new Error(String(error)),
            );
          })
          .finally(() => {
            openingRef.current = false;
          });
      },
    }),
    [createConfig, logoUrl],
  );

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      instanceRef.current?.destroyWindow();
      instanceRef.current = null;
    };
  }, []);

  return <div id={containerId} style={CONTAINER_STYLE} />;
};

export const SliderCaptcha = forwardRef(SliderCaptchaInner);
