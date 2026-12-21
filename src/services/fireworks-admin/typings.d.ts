declare namespace API {
  type AdminDeptResponse = {
    /** 部门ID */
    id?: number;
    /** 父部门ID，根节点为 -1 */
    parentId?: number;
    /** 层级路径 */
    treePath?: string;
    /** 部门名称 */
    deptName?: string;
    /** 同级排序 */
    sortNum?: number;
    /** 负责人用户ID */
    leaderUserId?: number;
    /** 联系电话 */
    contactPhone?: string;
    /** 联系邮箱 */
    contactEmail?: string;
    /** 备注 */
    description?: string;
    /** 是否内置 */
    builtin?: boolean;
    /** 是否启用 */
    enabled?: boolean;
    /** 创建时间 */
    createdAt?: string;
    /** 子部门 */
    children?: any;
  };

  type AdminDeptUpsertRequest = {
    /** 部门ID（更新时必填） */
    id?: number;
    /** 父部门ID，根节点为 -1 */
    parentId?: number;
    /** 部门名称 */
    deptName: string;
    /** 同级排序 */
    sortNum?: number;
    /** 负责人用户ID */
    leaderUserId?: number;
    /** 联系电话 */
    contactPhone?: string;
    /** 联系邮箱 */
    contactEmail?: string;
    /** 备注 */
    description?: string;
    /** 是否启用 */
    enabled?: boolean;
  };

  type AdminLoginLogPageRequest = {
    /** 当前页（Offset模式使用） */
    current?: number;
    /** 每页大小 */
    size?: number;
    /** 上一页返回的游标（Cursor模式使用） */
    cursor?: string;
    /** 用户工号（支持模糊匹配） */
    userNo?: string;
    /** 用户姓名（支持模糊匹配） */
    realName?: string;
    loginType?: LoginType;
    credentialType?: CredentialType;
    /** 是否成功 */
    success?: boolean;
    /** 客户端IP */
    clientIp?: string;
    /** 开始时间 */
    startTime?: string;
    /** 结束时间 */
    endTime?: string;
    /** 排序方式 */
    sortType?: SortType;
  };

  type AdminLoginLogResponse = {
    /** 用户工号 */
    userNo?: string;
    /** 用户姓名 */
    realName?: string;
    loginType?: LoginType;
    credentialType?: CredentialType;
    /** 凭据脱敏值 */
    credentialMask?: string;
    /** 客户端类型 (10:Web, 20:App, 30:小程序, 40:PC, 90:未知) */
    clientType?: number;
    /** 客户端IP */
    clientIp?: string;
    /** 凭据脱敏值 */
    clientVersion?: string;
    /** 客户端IP */
    ipLocation?: string;
    /** 浏览器 */
    browser?: string;
    /** 客户端版本 */
    os?: string;
    /** 浏览器 */
    success?: boolean;
    /** 操作系统 */
    failReason?: string;
    /** 是否成功 */
    createdAt?: string;
  };

  type AdminMenuResponse = {
    /** 菜单ID */
    id?: number;
    /** 父菜单ID，根节点为 -1 */
    parentId?: number;
    /** 层级路径 */
    treePath?: string;
    /** 菜单名称 */
    title?: string;
    /** 前端路由路径 */
    path?: string;
    /** 同级排序 */
    sortNum?: number;
    /** 创建时间 */
    createdAt?: string;
    /** 子菜单 */
    children?: any;
  };

  type AdminMenuUpsertRequest = {
    /** 菜单ID（更新时必填） */
    id?: number;
    /** 父菜单ID，根节点为 -1 */
    parentId: number;
    /** 菜单名称 */
    title: string;
    /** 前端路由路径 */
    path: string;
    /** 同级排序 */
    sortNum?: number;
  };

  type AdminOptLogPageRequest = {
    /** 当前页（Offset模式使用） */
    current?: number;
    /** 每页大小 */
    size?: number;
    /** 上一页返回的游标（Cursor模式使用） */
    cursor?: string;
    /** 操作人工号 */
    operatorNo?: string;
    /** 操作人姓名（模糊匹配） */
    operatorName?: string;
    /** 所属模块 */
    module?: string;
    type?: OptLogType;
    /** 是否成功 */
    success?: boolean;
    /** 客户端IP */
    clientIp?: string;
    /** 开始时间 */
    startTime?: string;
    /** 结束时间 */
    endTime?: string;
    sortType?: SortType;
  };

  type AdminOptLogResponse = {
    /** 所属模块 */
    module?: string;
    type?: OptLogType;
    /** 操作描述 */
    description?: string;
    /** 是否成功 */
    success?: boolean;
    /** 操作人工号 */
    operatorNo?: string;
    /** 操作人姓名 */
    operatorName?: string;
    /** 客户端IP */
    clientIp?: string;
    /** 客户端类型 (10:Web, 20:App, 30:小程序, 40:PC, 90:未知) */
    clientType?: number;
    /** 客户端版本 */
    clientVersion?: string;
    /** User-Agent */
    userAgent?: string;
    /** 浏览器 */
    browser?: string;
    /** 操作系统 */
    os?: string;
    /** 链路追踪ID */
    traceId?: string;
    /** 请求URI */
    requestUri?: string;
    /** 请求方法 */
    requestMethod?: string;
    /** 请求参数 */
    argsJson?: string;
    /** 错误信息 */
    errorMsg?: string;
    /** 执行耗时（毫秒） */
    costMs?: number;
    /** 操作时间 */
    operatedAt?: string;
  };

  type AdminRoleDataScopeRequest = {
    /** 角色ID */
    roleId: number;
    resource: DataScopeResource;
    scopeType?: DataScopeType;
    /** 自定义范围：可见部门ID（scopeType = CUSTOM 时有效） */
    deptIds?: number[];
    /** 自定义范围：可见用户ID（scopeType = CUSTOM 时有效） */
    userIds?: number[];
  };

  type AdminRoleMenuAssignRequest = {
    /** 角色ID */
    roleId: number;
    /** 菜单ID列表 */
    menuIds?: number[];
  };

  type AdminRolePageRequest = {
    /** 当前页（Offset模式使用） */
    current?: number;
    /** 每页大小 */
    size?: number;
    /** 上一页返回的游标（Cursor模式使用） */
    cursor?: string;
    /** 角色名称 */
    roleName?: string;
    /** 角色编码 */
    roleCode?: string;
    /** 是否启用 */
    enabled?: boolean;
    sortType?: SortType;
  };

  type AdminRoleResponse = {
    /** 角色ID */
    id?: number;
    /** 角色名称 */
    roleName?: string;
    /** 角色编码 */
    roleCode?: string;
    /** 描述 */
    description?: string;
    /** 是否启用 */
    enabled?: boolean;
    /** 创建时间 */
    createdAt?: string;
    /** 菜单ID列表 */
    menuIds?: number[];
    /** 「用户」资源上的数据范围（未配置时为 ALL） */
    userDataScopeType?: DataScopeType;
    /** 自定义范围：可见部门ID（userDataScopeType = CUSTOM 时有值） */
    userDataScopeDeptIds?: number[];
    /** 自定义范围：可见用户ID（userDataScopeType = CUSTOM 时有值） */
    userDataScopeUserIds?: number[];
  };

  type AdminRoleUpsertRequest = {
    /** 角色ID (更新时必填) */
    id?: number;
    /** 角色名 */
    roleName: string;
    /** 角色代码 */
    roleCode: string;
    /** 备注 */
    description?: string;
    /** 是否启用 */
    enabled?: boolean;
    /** 菜单ID列表（分配权限时使用） */
    menuIds?: number[];
  };

  type AdminUserPageRequest = {
    /** 当前页（Offset模式使用） */
    current?: number;
    /** 每页大小 */
    size?: number;
    /** 上一页返回的游标（Cursor模式使用） */
    cursor?: string;
    /** 关键字：姓名 / 昵称 */
    keyword?: string;
    /** 所属部门ID */
    deptId?: number;
    status?: UserStatus;
    sortType?: SortType;
  };

  type AdminUserResponse = {
    /** 用户ID */
    id?: number;
    /** 工号（对外标识，同时作为密码登录标识） */
    userNo?: string;
    /** 手机号 */
    phone?: string;
    /** 邮箱 */
    email?: string;
    /** 昵称 */
    nickname?: string;
    /** 真实姓名 */
    realName?: string;
    gender?: Gender;
    /** 生日 */
    birthday?: string;
    /** 头像逻辑 URL */
    avatarUrl?: string;
    status?: UserStatus;
    /** 最后登录时间 */
    lastLoginAt?: string;
    /** 创建时间 */
    createdAt?: string;
    /** 所属部门（admin_user.dept_id，1:1） */
    dept?: DeptInfo;
    /** 角色列表 */
    roles?: RoleInfo[];
  };

  type AdminUserTemporaryPasswordResponse = {
    /** 用户ID */
    userId?: number;
    /** 工号 */
    userNo?: string;
    /** 临时密码（仅本次返回，请通过安全渠道交付用户） */
    temporaryPassword?: string;
    /** 临时密码过期时间 */
    expiresAt?: string;
  };

  type AdminUserUpsertRequest = {
    /** 用户ID（更新时必填） */
    id?: number;
    /** 真实姓名 */
    realName: string;
    /** 昵称 */
    nickname?: string;
    /** 所属部门ID */
    deptId?: number;
    gender?: Gender;
    /** 生日 */
    birthday?: string;
    /** 是否启用 */
    enabled?: boolean;
    /** 手机号（必填登录凭据） */
    phone: string;
    /** 邮箱（可选登录凭据，传空串表示解绑） */
    email?: string;
    /** 所属角色ID */
    roleIds?: number[];
  };

  type BatchDeleteRequest = {
    /** ID列表 */
    ids: number[];
  };

  type cancelUserParams = {
    id: number;
  };

  type CaptchaCheckRequest = {
    /** 验证码 ID（生成接口返回） */
    id: string;
    /** SDK 原样回传的轨迹数据 */
    data: ImageCaptchaTrack;
  };

  type CaptchaGetRequest = {
    captchaType?: CaptchaType;
  };

  type CaptchaGetResponse = {
    /** 验证码ID（校验时回传） */
    id?: string;
    /** tianai 引擎类型标识（如 SLIDER / WORD_IMAGE_CLICK） */
    type?: string;
    /** 背景图（Base64 或 URL，由 SDK 决定） */
    backgroundImage?: string;
    /** 模板图 */
    templateImage?: string;
    /** 背景图标签 */
    backgroundImageTag?: string;
    /** 模板图标签 */
    templateImageTag?: string;
    /** 背景图宽度 */
    backgroundImageWidth?: number;
    /** 背景图高度 */
    backgroundImageHeight?: number;
    /** 模板图宽度 */
    templateImageWidth?: number;
    /** 模板图高度 */
    templateImageHeight?: number;
    /** 验证码类型专属数据（tianai SDK 原样消费） */
    data?: any;
  };

  type CaptchaScene = 10 | 20;

  type CaptchaType = 10 | 20 | 30 | 40 | 50;

  type ChangePasswordRequest = {
    /** 原密码 */
    oldPassword: string;
    /** 新密码（8-20位，须含大小写字母、数字及特殊字符） */
    newPassword: string;
  };

  type ChangeTemporaryPasswordRequest = {
    /** 登录返回的首次改密令牌 */
    changePasswordToken: string;
    /** 临时密码 */
    oldPassword: string;
    /** 新密码（8-20位，须含大小写字母、数字及特殊字符） */
    newPassword: string;
  };

  type CredentialType = 10 | 20 | 30 | 40;

  type CurrentAdminUserResponse = {
    /** 用户ID */
    userId?: number;
    /** 工号 */
    userNo?: string;
    /** 昵称 */
    nickname?: string;
    /** 真实姓名 */
    realName?: string;
    /** 头像 ObjectKey */
    avatarUrl?: string;
    gender?: Gender;
    /** 生日 */
    birthday?: string;
    /** 手机号（脱敏展示） */
    phone?: string;
    /** 邮箱（脱敏展示） */
    email?: string;
    /** 当前密码强度 (10:弱, 20:中, 30:强) */
    passwordStrength?: PasswordStrength;
    status?: UserStatus;
    /** 最后登录时间 */
    lastLoginAt?: string;
    /** 角色列表 */
    roles?: RoleInfo[];
    /** 权限码集合（按钮级权限控制） */
    permissions?: string[];
    /** 所属部门（admin_user.dept_id，1:1） */
    dept?: DeptInfo;
    /** 可见路由树（admin_menu） */
    routers?: RouterResponse[];
  };

  type DataScopeResource = "user";

  type DataScopeType = 10 | 20 | 30 | 40 | 50;

  type DataVersionResponse = {
    /** 数据编码 */
    dataCode?: string;
    /** 版本号 */
    version?: number;
  };

  type deleteDeptParams = {
    id: number;
  };

  type deleteMenuParams = {
    id: number;
  };

  type DeptInfo = {
    /** 部门ID */
    id?: number;
    /** 部门名称 */
    deptName?: string;
  };

  type DictItemPageRequest = {
    /** 当前页（Offset模式使用） */
    current?: number;
    /** 每页大小 */
    size?: number;
    /** 上一页返回的游标（Cursor模式使用） */
    cursor?: string;
    /** 所属字典类型编码 */
    typeCode?: string;
    /** 字典标签（模糊） */
    label?: string;
    /** 是否启用 */
    enabled?: boolean;
    sortType?: SortType;
  };

  type DictItemResponse = {
    /** 字典项ID */
    id?: number;
    /** 所属字典类型编码 */
    typeCode?: string;
    /** 字典标签 */
    label?: string;
    /** 字典值 */
    value?: string;
    /** 样式类名 */
    cssClass?: string;
    /** 同级显示顺序 */
    sortNum?: number;
    /** 是否启用 */
    enabled?: boolean;
    /** 备注 */
    description?: string;
    /** 创建时间 */
    createdAt?: string;
  };

  type DictItemUpsertRequest = {
    /** id（修改时必填） */
    id?: number;
    /** 所属字典类型编码（dict_type.code） */
    typeCode: string;
    /** 字典标签 */
    label: string;
    /** 字典值（同一类型下唯一） */
    value: string;
    /** 样式类名 */
    cssClass?: string;
    /** 同级显示顺序 */
    sortNum: number;
    /** 是否启用（false:停用 true:启用） */
    enabled: boolean;
    /** 备注 */
    description?: string;
  };

  type DictTypeCodeRequest = {
    /** 字典类型编码 */
    code: string;
  };

  type DictTypePageRequest = {
    /** 当前页（Offset模式使用） */
    current?: number;
    /** 每页大小 */
    size?: number;
    /** 上一页返回的游标（Cursor模式使用） */
    cursor?: string;
    /** 字典名称（模糊） */
    name?: string;
    /** 字典类型编码（模糊） */
    code?: string;
    /** 是否启用 */
    enabled?: boolean;
    sortType?: SortType;
  };

  type DictTypeResponse = {
    /** 字典类型ID */
    id?: number;
    /** 字典名称 */
    name?: string;
    /** 字典类型编码 */
    code?: string;
    /** 是否启用 */
    enabled?: boolean;
    /** 是否内置（内置类型禁止删除） */
    builtin?: boolean;
    /** 备注 */
    description?: string;
    /** 创建时间 */
    createdAt?: string;
  };

  type DictTypeUpsertRequest = {
    /** id（修改时必填） */
    id?: number;
    /** 字典名称 */
    name: string;
    /** 字典类型编码（新增时必传，修改时忽略） */
    code?: string;
    /** 是否启用（false:停用 true:启用） */
    enabled: boolean;
    /** 备注 */
    description?: string;
  };

  type disableUserParams = {
    id: number;
  };

  type enableUserParams = {
    id: number;
  };

  type Gender = 10 | 20 | 30;

  type getDeptByIdParams = {
    id: number;
  };

  type getMenuByIdParams = {
    id: number;
  };

  type getRegionChildrenParams = {
    /** 上级行政区划代码；为空查省级根节点 */
    parentCode?: string;
  };

  type getRoleByIdParams = {
    id: number;
  };

  type getRoleMenuIdsParams = {
    id: number;
  };

  type getUserByIdParams = {
    id: number;
  };

  type ImageCaptchaTrack = {
    bgImageWidth?: number;
    bgImageHeight?: number;
    templateImageWidth?: number;
    templateImageHeight?: number;
    startTime?: number;
    stopTime?: number;
    left?: number;
    top?: number;
    trackList?: Track[];
    data?: any;
  };

  type LoginRequest = {
    userType: UserType;
    /** 登录标识（工号 / 手机号 / 邮箱，服务端自动识别） */
    credential: string;
    loginType: LoginType;
    /** 短信验证码（手机验证码登录时必填） */
    code?: string;
    /** 密码（账号密码登录时必填） */
    password?: string;
    /** 行为验证码 ID（/captcha/generate 返回的 captchaId；账号密码登录时必填） */
    captchaId?: string;
  };

  type LoginResponse = {
    /** 访问令牌（JWT，仅承载 sessionId 与 tokenType） */
    accessToken?: string;
    /** 刷新令牌（JWT） */
    refreshToken?: string;
    /** 访问令牌有效期（秒） */
    expire?: number;
    /** 会话标识（门禁与日志排查用） */
    sessionId?: string;
    /** 是否需要修改临时密码；为 true 时不返回正式令牌 */
    mustChangePassword?: boolean;
    /** 首次登录强制改密令牌 */
    changePasswordToken?: string;
  };

  type LoginType = 10 | 20;

  type OptionResponse = {
    /** 选项值：数值枚举为数字，语义码枚举为字符串，字典项为数字 */
    value?: any;
    /** 选项文本 */
    text?: string;
  };

  type OptLogType = 10 | 20 | 30 | 40 | 50;

  type PageResponseAdminLoginLogResponse = {
    /** 分页数据 */
    records?: AdminLoginLogResponse[];
    /** 当前页（Offset模式） */
    current?: number;
    /** 分页大小 */
    size?: number;
    /** 总数（Offset 模式必填） */
    total?: number;
    /** 是否有下一页（Cursor 模式） */
    hasMore?: boolean;
    /** 下一页游标（Cursor模式使用） */
    nextCursor?: string;
  };

  type PageResponseAdminOptLogResponse = {
    /** 分页数据 */
    records?: AdminOptLogResponse[];
    /** 当前页（Offset模式） */
    current?: number;
    /** 分页大小 */
    size?: number;
    /** 总数（Offset 模式必填） */
    total?: number;
    /** 是否有下一页（Cursor 模式） */
    hasMore?: boolean;
    /** 下一页游标（Cursor模式使用） */
    nextCursor?: string;
  };

  type PageResponseAdminRoleResponse = {
    /** 分页数据 */
    records?: AdminRoleResponse[];
    /** 当前页（Offset模式） */
    current?: number;
    /** 分页大小 */
    size?: number;
    /** 总数（Offset 模式必填） */
    total?: number;
    /** 是否有下一页（Cursor 模式） */
    hasMore?: boolean;
    /** 下一页游标（Cursor模式使用） */
    nextCursor?: string;
  };

  type PageResponseAdminUserResponse = {
    /** 分页数据 */
    records?: AdminUserResponse[];
    /** 当前页（Offset模式） */
    current?: number;
    /** 分页大小 */
    size?: number;
    /** 总数（Offset 模式必填） */
    total?: number;
    /** 是否有下一页（Cursor 模式） */
    hasMore?: boolean;
    /** 下一页游标（Cursor模式使用） */
    nextCursor?: string;
  };

  type PageResponseDictItemResponse = {
    /** 分页数据 */
    records?: DictItemResponse[];
    /** 当前页（Offset模式） */
    current?: number;
    /** 分页大小 */
    size?: number;
    /** 总数（Offset 模式必填） */
    total?: number;
    /** 是否有下一页（Cursor 模式） */
    hasMore?: boolean;
    /** 下一页游标（Cursor模式使用） */
    nextCursor?: string;
  };

  type PageResponseDictTypeResponse = {
    /** 分页数据 */
    records?: DictTypeResponse[];
    /** 当前页（Offset模式） */
    current?: number;
    /** 分页大小 */
    size?: number;
    /** 总数（Offset 模式必填） */
    total?: number;
    /** 是否有下一页（Cursor 模式） */
    hasMore?: boolean;
    /** 下一页游标（Cursor模式使用） */
    nextCursor?: string;
  };

  type PasswordStrength = 10 | 20 | 30;

  type PhoneCaptchaRequest = {
    /** 手机号 */
    phone: string;
    scene: CaptchaScene;
    userType: UserType;
    /** 行为验证码 ID（/captcha/generate 返回的 captchaId） */
    captchaId: string;
  };

  type RefreshTokenRequest = {
    /** refreshToken */
    refreshToken: string;
  };

  type RegionResponse = {
    /** 行政区划代码（业务主键） */
    code?: string;
    /** 上级行政区划代码；省级为 null */
    parentCode?: string;
    /** 官方层级：1 省级 / 2 地级 / 3 县级 / 4 乡级，允许跳号 */
    level?: number;
    /** 官方建制类型（省 / 地级市 / 市辖区 / 县 / 街道 / 镇 …） */
    type?: string;
    /** 官方标准名 */
    name?: string;
    /** 简称 */
    shortName?: string;
    /** 展示名（重名消歧） */
    displayName?: string;
    /** 全称 */
    fullName?: string;
    /** 全拼 */
    pinyin?: string;
    /** 拼音首字母（A-Z） */
    firstLetter?: string;
    /** 是否热门城市 */
    hot?: boolean;
    /** 是否启用 */
    enabled?: boolean;
    /** 同级显示顺序 */
    sortNum?: number;
    /** 是否存在启用中的下级；前端级联据此判断是否可继续展开 */
    hasChildren?: boolean;
  };

  type resetPasswordParams = {
    id: number;
  };

  type ResultAdminDeptResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminDeptResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultAdminMenuResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminMenuResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultAdminRoleResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminRoleResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultAdminUserResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminUserResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultAdminUserTemporaryPasswordResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminUserTemporaryPasswordResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultBoolean = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: boolean;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultCaptchaGetResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: CaptchaGetResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultCurrentAdminUserResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: CurrentAdminUserResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListAdminDeptResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminDeptResponse[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListAdminMenuResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminMenuResponse[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListAdminRoleResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: AdminRoleResponse[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListDataVersionResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: DataVersionResponse[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListLong = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: number[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListOptionResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: OptionResponse[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultListRegionResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: RegionResponse[];
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultLoginResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: LoginResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultObject = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: any;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultPageResponseAdminLoginLogResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: PageResponseAdminLoginLogResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultPageResponseAdminOptLogResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: PageResponseAdminOptLogResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultPageResponseAdminRoleResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: PageResponseAdminRoleResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultPageResponseAdminUserResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: PageResponseAdminUserResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultPageResponseDictItemResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: PageResponseDictItemResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultPageResponseDictTypeResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: PageResponseDictTypeResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type ResultUploadCredentialResponse = {
    /** 业务码 */
    code?: number;
    /** 结果集 */
    data?: UploadCredentialResponse;
    /** 错误信息 */
    message?: string;
    /** 出错的系统 */
    system?: string;
  };

  type RoleInfo = {
    /** 角色ID */
    id?: number;
    /** 角色名称 */
    roleName?: string;
    /** 角色编码 */
    roleCode?: string;
  };

  type RouterResponse = {
    /** 菜单ID */
    id?: number;
    /** 父菜单ID（-1=根节点） */
    parentId?: number;
    /** 菜单名称 */
    title?: string;
    /** 前端路由路径（与前端路由表一致） */
    path?: string;
    /** 同级显示顺序 */
    sortNum?: number;
    /** 子路由 */
    children?: any;
  };

  type SortType = 10 | 20 | 30 | 40 | 50 | 60;

  type Track = {
    x?: number;
    y?: number;
    t?: number;
    type?: string;
  };

  type UploadCredentialRequest = {
    dir: UploadDirectory;
    /** 文件名 */
    fileName: string;
    /** 文件 MIME 类型（如 image/jpeg），用于签发凭证及 OSS 签名一致性 */
    contentType?: string;
    /** 凭证有效期（秒），可为空 */
    expireSeconds?: number;
  };

  type UploadCredentialResponse = {
    /** 对象存储 ObjectKey */
    objectKey?: string;
    /** 文件回显地址 */
    displayUrl?: string;
    /** 上传URL */
    url?: string;
    /** 直传时需要携带的额外请求头，可能为空 */
    headers?: Record<string, any>;
    /** 凭证过期时间戳（毫秒） */
    expiration?: number;
  };

  type UploadDirectory = 10 | 20 | 30 | 40;

  type UserStatus = 10 | 20 | 30;

  type UserType = 10;
}
