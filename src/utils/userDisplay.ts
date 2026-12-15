/** Ant Design Pro 官方默认头像 */
const DEFAULT_AVATAR_URL =
  'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png';

/** 显示名：昵称 > 真实姓名 > 账号 > 兜底文案 */
export const getUserDisplayName = (
  user?: API.CurrentAdminUserResponse,
): string | undefined => user?.nickname || user?.realName || user?.account;

/** 头像地址；无头像时返回 undefined，由各处的默认头像兜底 */
export const getUserAvatarUrl = (
  user?: API.CurrentAdminUserResponse,
): string | undefined => user?.avatarUrl || DEFAULT_AVATAR_URL;
