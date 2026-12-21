import { useQuery } from '@tanstack/react-query';
import { Alert, App, Button, Drawer, Spin, Tree } from 'antd';
import React, { useEffect, useMemo, useState } from 'react';
import {
  assignMenus,
  getRoleMenuIds,
} from '@/services/fireworks-admin/adminRole';
import { ADMIN_QUERY_KEYS, fetchMenuTree } from '@/utils/adminData';

type MenuTreeNode = {
  title: string;
  key: number;
  children?: MenuTreeNode[];
};

const toMenuTreeNodes = (nodes: API.AdminMenuResponse[]): MenuTreeNode[] =>
  nodes.map((node) => ({
    title: node.title ?? String(node.id ?? ''),
    key: node.id as number,
    children: node.children?.length
      ? toMenuTreeNodes(node.children)
      : undefined,
  }));

type MenuAssignDrawerProps = {
  role: API.AdminRoleResponse | null;
  onClose: () => void;
};

const MenuAssignDrawer: React.FC<MenuAssignDrawerProps> = ({
  role,
  onClose,
}) => {
  const { message } = App.useApp();
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
  const [saving, setSaving] = useState(false);
  const roleId = role?.id;

  const {
    data: menuTree = [],
    isLoading: treeLoading,
    isError: treeError,
  } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.menuTree,
    queryFn: fetchMenuTree,
    enabled: roleId !== undefined,
  });

  const { data: menuIds, isLoading: idsLoading } = useQuery({
    queryKey: ['admin', 'roleMenuIds', roleId],
    queryFn: async () => {
      const res = await getRoleMenuIds({ id: roleId as number });
      return res.data ?? [];
    },
    enabled: roleId !== undefined,
  });

  useEffect(() => {
    if (menuIds) {
      setCheckedKeys(menuIds);
    }
  }, [menuIds]);

  const treeData = useMemo(() => toMenuTreeNodes(menuTree), [menuTree]);

  const handleSave = async () => {
    if (roleId === undefined) {
      return;
    }
    setSaving(true);
    try {
      await assignMenus({
        roleId,
        menuIds: checkedKeys
          .map((key) => Number(key))
          .filter((id) => !Number.isNaN(id)),
      });
      message.success('菜单分配成功');
      onClose();
    } catch {
      // 错误提示由全局 errorHandler 处理
    } finally {
      setSaving(false);
    }
  };

  return (
    <Drawer
      title={`分配菜单${role?.roleName ? ` - ${role.roleName}` : ''}`}
      open={!!role}
      width={420}
      destroyOnHidden
      onClose={onClose}
      extra={
        <Button
          type="primary"
          loading={saving}
          disabled={treeError}
          onClick={handleSave}
        >
          保存
        </Button>
      }
    >
      {treeError ? (
        <Alert
          type="error"
          showIcon
          title="菜单树加载失败，请确认是否拥有菜单查看权限"
        />
      ) : treeLoading || idsLoading ? (
        <div className="py-8 text-center">
          <Spin />
        </div>
      ) : (
        <Tree
          key={roleId}
          checkable
          selectable={false}
          defaultExpandAll
          treeData={treeData}
          checkedKeys={checkedKeys}
          onCheck={(keys) =>
            setCheckedKeys(Array.isArray(keys) ? keys : keys.checked)
          }
        />
      )}
    </Drawer>
  );
};

export default MenuAssignDrawer;
