const SUPER_ADMIN = 'SUPER_ADMIN';

/**
 * 鉴权辅助：超级管理员的 permissions 为 ["SUPER_ADMIN"]，视为拥有全部权限码。
 * @see https://umijs.org/docs/max/access#access
 */
export default function access(
  initialState: { currentUser?: API.CurrentAdminUserResponse } | undefined,
) {
  const { currentUser } = initialState ?? {};
  const permissions = new Set(currentUser?.permissions ?? []);
  const isSuperAdmin =
    permissions.has(SUPER_ADMIN) ||
    !!currentUser?.roles?.some((role) => role.roleCode === SUPER_ADMIN);
  const can = (code: string) => isSuperAdmin || permissions.has(code);

  const canSystemMenu = can('system:menu:list');
  const canSystemDict = can('system:dict:list');
  const canPermissionUser = can('system:user:list');
  const canPermissionRole = can('system:role:list');
  const canPermissionDept = can('system:dept:list');
  const canOptLog = can('system:optLog:list');
  const canLoginLog = can('system:loginLog:list');

  return {
    // 菜单目录
    canSystem: canSystemMenu || canSystemDict,
    canPermission: canPermissionUser || canPermissionRole || canPermissionDept,
    canLog: canOptLog || canLoginLog,
    // 页面访问
    canSystemMenu,
    canSystemDict,
    canPermissionUser,
    canPermissionRole,
    canPermissionDept,
    canOptLog,
    canLoginLog,
    // 按钮 / 操作权限码
    canUserAdd: can('system:user:add'),
    canUserEdit: can('system:user:edit'),
    canUserDelete: can('system:user:delete'),
    canRoleAdd: can('system:role:add'),
    canRoleEdit: can('system:role:edit'),
    canRoleDelete: can('system:role:delete'),
    canMenuAdd: can('system:menu:add'),
    canMenuEdit: can('system:menu:edit'),
    canMenuDelete: can('system:menu:delete'),
    canDeptAdd: can('system:dept:add'),
    canDeptEdit: can('system:dept:edit'),
    canDeptDelete: can('system:dept:delete'),
    canDictAdd: can('system:dict:add'),
    canDictEdit: can('system:dict:edit'),
    canDictDelete: can('system:dict:delete'),
  };
}
