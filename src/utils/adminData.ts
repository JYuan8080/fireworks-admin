import { getDeptTree } from '@/services/fireworks-admin/adminDept';
import { getMenuTree } from '@/services/fireworks-admin/adminMenu';
import { getRoleList } from '@/services/fireworks-admin/adminRole';
import { getUserPage } from '@/services/fireworks-admin/adminUser';

export type SelectOption = { label: string; value: number };

export type OptionTreeNode = {
  title: string;
  value: number;
  children?: OptionTreeNode[];
};

export const ADMIN_QUERY_KEYS = {
  deptTree: ['admin', 'deptTree'] as const,
  menuTree: ['admin', 'menuTree'] as const,
  roleOptions: ['admin', 'roleOptions'] as const,
  userOptions: ['admin', 'userOptions'] as const,
};

/** 部门树（主数据，失败由全局 errorHandler 提示） */
export const fetchDeptTree = async (): Promise<API.AdminDeptResponse[]> => {
  const res = await getDeptTree();
  return res.data ?? [];
};

/** 部门树（筛选/下拉等辅助场景，无权限时静默降级为空） */
export const fetchDeptTreeSafe = async (): Promise<API.AdminDeptResponse[]> => {
  try {
    const res = await getDeptTree({ skipErrorHandler: true });
    return res.data ?? [];
  } catch {
    return [];
  }
};

/** 菜单树（主数据，失败由全局 errorHandler 提示） */
export const fetchMenuTree = async (): Promise<API.AdminMenuResponse[]> => {
  const res = await getMenuTree();
  return res.data ?? [];
};

/** 角色下拉选项（辅助数据，无权限时静默降级为空） */
export const fetchRoleOptions = async (): Promise<SelectOption[]> => {
  try {
    const res = await getRoleList({ skipErrorHandler: true });
    return (res.data ?? [])
      .filter((role) => role.id !== undefined)
      .map((role) => ({
        label: `${role.roleName ?? ''}${role.roleCode ? `（${role.roleCode}）` : ''}`,
        value: role.id as number,
      }));
  } catch {
    return [];
  }
};

/** 用户下拉选项（辅助数据，无权限时静默降级为空） */
export const fetchUserOptions = async (): Promise<SelectOption[]> => {
  try {
    const res = await getUserPage(
      { current: 1, size: 200 },
      { skipErrorHandler: true },
    );
    return (res.data?.records ?? [])
      .filter((user) => user.id !== undefined)
      .map((user) => ({
        label: `${user.realName ?? user.nickname ?? ''}${user.userNo ? `（${user.userNo}）` : ''}`,
        value: user.id as number,
      }));
  } catch {
    return [];
  }
};

export const toDeptTreeData = (
  nodes?: API.AdminDeptResponse[],
): OptionTreeNode[] =>
  (nodes ?? []).map((node) => ({
    title: node.deptName ?? String(node.id ?? ''),
    value: node.id as number,
    children: node.children?.length ? toDeptTreeData(node.children) : undefined,
  }));

export const toMenuTreeData = (
  nodes?: API.AdminMenuResponse[],
): OptionTreeNode[] =>
  (nodes ?? []).map((node) => ({
    title: node.title ?? String(node.id ?? ''),
    value: node.id as number,
    children: node.children?.length ? toMenuTreeData(node.children) : undefined,
  }));

/** 从树中剔除指定节点及其子树（编辑时避免把自己/后代选为上级） */
export const excludeSubtree = (
  nodes: OptionTreeNode[],
  excludeId?: number,
): OptionTreeNode[] => {
  if (excludeId === undefined) {
    return nodes;
  }
  return nodes
    .filter((node) => node.value !== excludeId)
    .map((node) => ({
      ...node,
      children: node.children
        ? excludeSubtree(node.children, excludeId)
        : undefined,
    }));
};

/** 将后端枚举标签对象（如 GenderLabels）转为数值选项数组 */
export const toNumberOptions = <K extends number>(
  labels: Record<K, string>,
): SelectOption[] =>
  (Object.entries(labels) as [string, string][]).map(([value, label]) => ({
    label,
    value: Number(value),
  }));
