// 此文件由 scripts/gen-openapi-enums.mjs 自动生成，请勿手动修改。
// 重新生成：npm run openapi
// 数据来源：http://localhost:8080/v3/api-docs
/* eslint-disable */
/* tslint:disable */

/** 登录 / 重置密码 */
export const CaptchaScene = {
  /** 登录 */
  LOGIN: 10,
  /** 重置密码 */
  RESET_PASSWORD: 20,
} as const;
export type CaptchaScene = (typeof CaptchaScene)[keyof typeof CaptchaScene];

export const CaptchaSceneLabels: Record<CaptchaScene, string> = {
  [CaptchaScene.LOGIN]: '登录',
  [CaptchaScene.RESET_PASSWORD]: '重置密码',
};

/** 滑块验证码 / 旋转验证码 / 滑动还原验证码 / 文字点选验证码 / 工作量证明 */
export const CaptchaType = {
  /** 滑块验证码 */
  SLIDER: 10,
  /** 旋转验证码 */
  ROTATE: 20,
  /** 滑动还原验证码 */
  CONCAT: 30,
  /** 文字点选验证码 */
  WORD_IMAGE_CLICK: 40,
  /** 工作量证明 */
  POW: 50,
} as const;
export type CaptchaType = (typeof CaptchaType)[keyof typeof CaptchaType];

export const CaptchaTypeLabels: Record<CaptchaType, string> = {
  [CaptchaType.SLIDER]: '滑块验证码',
  [CaptchaType.ROTATE]: '旋转验证码',
  [CaptchaType.CONCAT]: '滑动还原验证码',
  [CaptchaType.WORD_IMAGE_CLICK]: '文字点选验证码',
  [CaptchaType.POW]: '工作量证明',
};

/** 手机号 / 邮箱 / 工号 / 微信 */
export const CredentialType = {
  /** 手机号 */
  PHONE: 10,
  /** 邮箱 */
  EMAIL: 20,
  /** 工号 */
  USER_NO: 30,
  /** 微信 */
  WECHAT: 40,
} as const;
export type CredentialType = (typeof CredentialType)[keyof typeof CredentialType];

export const CredentialTypeLabels: Record<CredentialType, string> = {
  [CredentialType.PHONE]: '手机号',
  [CredentialType.EMAIL]: '邮箱',
  [CredentialType.USER_NO]: '工号',
  [CredentialType.WECHAT]: '微信',
};

/** 用户 */
export const DataScopeResource = {
  /** 用户 */
  USER: 'user',
} as const;
export type DataScopeResource = (typeof DataScopeResource)[keyof typeof DataScopeResource];

export const DataScopeResourceLabels: Record<DataScopeResource, string> = {
  [DataScopeResource.USER]: '用户',
};

/** 全部 / 本人 / 本部门 / 本部门及下级 / 自定义 */
export const DataScopeType = {
  /** 全部 */
  ALL: 10,
  /** 本人 */
  SELF_ONLY: 20,
  /** 本部门 */
  DEPT_ONLY: 30,
  /** 本部门及下级 */
  DEPT_AND_BELOW: 40,
  /** 自定义 */
  CUSTOM: 50,
} as const;
export type DataScopeType = (typeof DataScopeType)[keyof typeof DataScopeType];

export const DataScopeTypeLabels: Record<DataScopeType, string> = {
  [DataScopeType.ALL]: '全部',
  [DataScopeType.SELF_ONLY]: '本人',
  [DataScopeType.DEPT_ONLY]: '本部门',
  [DataScopeType.DEPT_AND_BELOW]: '本部门及下级',
  [DataScopeType.CUSTOM]: '自定义',
};

/** 未知 / 男 / 女 */
export const Gender = {
  /** 未知 */
  UNKNOWN: 10,
  /** 男 */
  MALE: 20,
  /** 女 */
  FEMALE: 30,
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];

export const GenderLabels: Record<Gender, string> = {
  [Gender.UNKNOWN]: '未知',
  [Gender.MALE]: '男',
  [Gender.FEMALE]: '女',
};

/** 手机验证码登录 / 账号密码登录 */
export const LoginType = {
  /** 手机验证码登录 */
  PHONE_CODE: 10,
  /** 账号密码登录 */
  PASSWORD: 20,
} as const;
export type LoginType = (typeof LoginType)[keyof typeof LoginType];

export const LoginTypeLabels: Record<LoginType, string> = {
  [LoginType.PHONE_CODE]: '手机验证码登录',
  [LoginType.PASSWORD]: '账号密码登录',
};

/** 新增 / 修改 / 删除 / 导出 / 其他 */
export const OptLogType = {
  /** 新增 */
  ADD: 10,
  /** 修改 */
  UPDATE: 20,
  /** 删除 */
  DELETE: 30,
  /** 导出 */
  EXPORT: 40,
  /** 其他 */
  OTHER: 50,
} as const;
export type OptLogType = (typeof OptLogType)[keyof typeof OptLogType];

export const OptLogTypeLabels: Record<OptLogType, string> = {
  [OptLogType.ADD]: '新增',
  [OptLogType.UPDATE]: '修改',
  [OptLogType.DELETE]: '删除',
  [OptLogType.EXPORT]: '导出',
  [OptLogType.OTHER]: '其他',
};

/** 弱 / 中 / 强 */
export const PasswordStrength = {
  /** 弱 */
  WEAK: 10,
  /** 中 */
  MEDIUM: 20,
  /** 强 */
  STRONG: 30,
} as const;
export type PasswordStrength = (typeof PasswordStrength)[keyof typeof PasswordStrength];

export const PasswordStrengthLabels: Record<PasswordStrength, string> = {
  [PasswordStrength.WEAK]: '弱',
  [PasswordStrength.MEDIUM]: '中',
  [PasswordStrength.STRONG]: '强',
};

/** 最新加入 / 最早加入 / 最新操作 / 最早操作 / 最新登录 / 最早登录 */
export const SortType = {
  /** 最新加入 */
  COMMON_LATEST: 10,
  /** 最早加入 */
  COMMON_OLDEST: 20,
  /** 最新操作 */
  OPT_LOG_LATEST: 30,
  /** 最早操作 */
  OPT_LOG_OLDEST: 40,
  /** 最新登录 */
  LOGIN_LOG_LATEST: 50,
  /** 最早登录 */
  LOGIN_LOG_OLDEST: 60,
} as const;
export type SortType = (typeof SortType)[keyof typeof SortType];

export const SortTypeLabels: Record<SortType, string> = {
  [SortType.COMMON_LATEST]: '最新加入',
  [SortType.COMMON_OLDEST]: '最早加入',
  [SortType.OPT_LOG_LATEST]: '最新操作',
  [SortType.OPT_LOG_OLDEST]: '最早操作',
  [SortType.LOGIN_LOG_LATEST]: '最新登录',
  [SortType.LOGIN_LOG_OLDEST]: '最早登录',
};

/** 用户头像 / 用户上传的附件 / 商品图片 / 文章封面图 */
export const UploadDirectory = {
  /** 用户头像 */
  AVATAR: 10,
  /** 用户上传的附件 */
  USER_ATTACHMENT: 20,
  /** 商品图片 */
  PRODUCT_IMAGE: 30,
  /** 文章封面图 */
  ARTICLE_COVER: 40,
} as const;
export type UploadDirectory = (typeof UploadDirectory)[keyof typeof UploadDirectory];

export const UploadDirectoryLabels: Record<UploadDirectory, string> = {
  [UploadDirectory.AVATAR]: '用户头像',
  [UploadDirectory.USER_ATTACHMENT]: '用户上传的附件',
  [UploadDirectory.PRODUCT_IMAGE]: '商品图片',
  [UploadDirectory.ARTICLE_COVER]: '文章封面图',
};

/** 正常 / 锁定 / 停用 */
export const UserStatus = {
  /** 正常 */
  NORMAL: 10,
  /** 锁定 */
  LOCKED: 20,
  /** 停用 */
  DISABLED: 30,
} as const;
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export const UserStatusLabels: Record<UserStatus, string> = {
  [UserStatus.NORMAL]: '正常',
  [UserStatus.LOCKED]: '锁定',
  [UserStatus.DISABLED]: '停用',
};

/** 管理端用户 */
export const UserType = {
  /** 管理端用户 */
  ADMIN: 10,
} as const;
export type UserType = (typeof UserType)[keyof typeof UserType];

export const UserTypeLabels: Record<UserType, string> = {
  [UserType.ADMIN]: '管理端用户',
};
