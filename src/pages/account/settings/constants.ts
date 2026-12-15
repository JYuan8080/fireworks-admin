/** 表单字段名，与 ProForm 的 name / initialValues 保持一致 */
export const FORM_FIELDS = {
  email: 'email',
  account: 'account',
  nickname: 'nickname',
  realName: 'realName',
  profile: 'profile',
  country: 'country',
  region: 'region',
  address: 'address',
  phone: 'phone',
} as const;

/** 表单选项与查询参数常量 */
export const COUNTRY_OPTIONS: { label: string; value: string }[] = [
  { label: '中国', value: 'China' },
];
export const ROOT_PARENT_CODE = '';
export const SUBMITTER_INDEX = 1;

/** Cascader 的字段名映射（与 RegionOption 结构一致，可不传，这里显式声明便于理解） */
export const REGION_FIELD_NAMES = {
  label: 'label',
  value: 'value',
  children: 'children',
} as const;

/** 文案集中管理，避免散落的字面量 */
export const MESSAGES = {
  updateSuccess: '更新基本信息成功',
  requiredNickname: '请输入您的昵称!',
  requiredPhone: '请输入您的联系电话!',
} as const;

/** 查询用户信息的 React Query key */
export const CURRENT_USER_QUERY_KEY = ['current-user'] as const;
