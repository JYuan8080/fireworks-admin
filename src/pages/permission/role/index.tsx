import { PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import { App, Button, Popconfirm, Space, Tag } from 'antd';
import React, { useRef, useState } from 'react';
import { deleteRoles, getRolePage } from '@/services/fireworks-admin/adminRole';
import {
  fetchProTablePage,
  formatDateTime,
  toBooleanParam,
} from '@/utils/table';
import DataScopeModal from './components/DataScopeModal';
import MenuAssignDrawer from './components/MenuAssignDrawer';
import RoleFormModal, { type RoleFormMode } from './components/RoleFormModal';

const SUPER_ADMIN_CODE = 'SUPER_ADMIN';

const enabledOptions = [
  { label: '启用', value: true },
  { label: '停用', value: false },
];

const renderEnabledTag = (enabled?: boolean) =>
  enabled === false ? <Tag>停用</Tag> : <Tag color="success">启用</Tag>;

const RolePage: React.FC = () => {
  const access = useAccess();
  const { message } = App.useApp();
  const actionRef = useRef<ActionType | undefined>(undefined);
  const [formMode, setFormMode] = useState<RoleFormMode>(null);
  const [assignRole, setAssignRole] = useState<API.AdminRoleResponse | null>(
    null,
  );
  const [dataScopeRole, setDataScopeRole] =
    useState<API.AdminRoleResponse | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const reload = () => {
    actionRef.current?.reload();
  };

  const handleDelete = async (record: API.AdminRoleResponse) => {
    if (record.id === undefined) {
      return;
    }
    try {
      await deleteRoles({ ids: [record.id] });
      message.success('删除成功');
      setSelectedRowKeys((keys) => keys.filter((key) => key !== record.id));
      reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleBatchDelete = async () => {
    const ids = selectedRowKeys
      .map((key) => Number(key))
      .filter((id) => !Number.isNaN(id));
    if (!ids.length) {
      return;
    }
    try {
      await deleteRoles({ ids });
      message.success('删除成功');
      setSelectedRowKeys([]);
      reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const columns: ProColumns<API.AdminRoleResponse>[] = [
    {
      title: '角色名称',
      dataIndex: 'roleName',
      width: 180,
    },
    {
      title: '角色编码',
      dataIndex: 'roleCode',
      width: 180,
    },
    {
      title: '备注',
      dataIndex: 'description',
      search: false,
      ellipsis: true,
      render: (_, record) => record.description || '-',
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: enabledOptions,
        allowClear: true,
        placeholder: '请选择状态',
      },
      render: (_, record) => renderEnabledTag(record.enabled),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 170,
      search: false,
      render: (_, record) => formatDateTime(record.createdAt),
    },
  ];

  if (access.canRoleEdit || access.canRoleDelete) {
    columns.push({
      title: '操作',
      valueType: 'option',
      width: 280,
      fixed: 'right',
      render: (_, record) => (
        <Space size={0} wrap>
          {access.canRoleEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setFormMode({ type: 'edit', record })}
            >
              编辑
            </Button>
          )}
          {access.canRoleEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setAssignRole(record)}
            >
              分配菜单
            </Button>
          )}
          {access.canRoleEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setDataScopeRole(record)}
            >
              数据权限
            </Button>
          )}
          {access.canRoleDelete && record.roleCode !== SUPER_ADMIN_CODE && (
            <Popconfirm
              title="确认删除该角色？"
              description="已绑定用户的内置角色将无法删除"
              onConfirm={() => handleDelete(record)}
            >
              <Button type="link" size="small" danger>
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    });
  }

  return (
    <PageContainer>
      <ProTable<API.AdminRoleResponse>
        headerTitle="角色管理"
        rowKey="id"
        actionRef={actionRef}
        columns={columns}
        search={{ labelWidth: 'auto' }}
        rowSelection={
          access.canRoleDelete
            ? {
                selectedRowKeys,
                onChange: (keys) => setSelectedRowKeys(keys),
              }
            : undefined
        }
        request={async (params) => {
          const { current, pageSize, roleName, roleCode, enabled } = params;
          return fetchProTablePage(() =>
            getRolePage({
              current,
              size: pageSize,
              roleName: roleName || undefined,
              roleCode: roleCode || undefined,
              enabled: toBooleanParam(enabled),
            }),
          );
        }}
        toolBarRender={() => [
          access.canRoleDelete && selectedRowKeys.length > 0 && (
            <Popconfirm
              key="batchDelete"
              title={`确认删除选中的 ${selectedRowKeys.length} 个角色？`}
              onConfirm={handleBatchDelete}
            >
              <Button danger>批量删除</Button>
            </Popconfirm>
          ),
          access.canRoleAdd && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setFormMode({ type: 'create' })}
            >
              新增角色
            </Button>
          ),
        ]}
      />

      <RoleFormModal
        mode={formMode}
        onClose={() => setFormMode(null)}
        onSaved={() => {
          setFormMode(null);
          setSelectedRowKeys([]);
          reload();
        }}
      />

      {assignRole && (
        <MenuAssignDrawer
          role={assignRole}
          onClose={() => setAssignRole(null)}
        />
      )}

      {dataScopeRole && (
        <DataScopeModal
          key={dataScopeRole.id}
          role={dataScopeRole}
          onClose={() => setDataScopeRole(null)}
          onSaved={() => {
            setDataScopeRole(null);
            reload();
          }}
        />
      )}
    </PageContainer>
  );
};

export default RolePage;
