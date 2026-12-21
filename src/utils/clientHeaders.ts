/**
 * 后端 ClientInfoUtil 解析的客户端上下文请求头。
 * Web 管理端固定上报 ClientType.WEB(10)，版本取应用版本，设备 ID 在浏览器本地持久化。
 */

const CLIENT_TYPE_WEB = '10';
const DEVICE_ID_STORAGE_KEY = 'fireworks-admin:device-id';

/** localStorage 不可用时的进程内兜底，保证同一会话内设备 ID 稳定 */
let memoryDeviceId: string | undefined;

const createDeviceId = (): string => {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
    return cryptoApi.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
};

/** 获取稳定设备 ID：优先 localStorage，失败时退化到内存缓存 */
export const getDeviceId = (): string => {
  if (typeof window === 'undefined') {
    memoryDeviceId ??= createDeviceId();
    return memoryDeviceId;
  }

  try {
    let deviceId = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (!deviceId) {
      deviceId = createDeviceId();
      window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, deviceId);
    }
    memoryDeviceId = deviceId;
    return deviceId;
  } catch {
    memoryDeviceId ??= createDeviceId();
    return memoryDeviceId;
  }
};

/** 构造所有请求都需要携带的客户端上下文请求头 */
export const getClientHeaders = (): Record<string, string> => ({
  'X-Client-Type': CLIENT_TYPE_WEB,
  'X-Client-Version': __APP_VERSION__,
  'X-Device-Id': getDeviceId(),
});
