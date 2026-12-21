import { PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { useAccess } from '@umijs/max';
import { App, Button, Popconfirm, Space, Tag } from 'antd';
import React, { useMemo, useRef, useState } from 'react';
import {
  GenderLabels,
  UserStatus,
  UserStatusLabels,
} from '@/constants/enums.gen';
import {
  cancelUser,
  deleteUsers,
  disableUser,
  enableUser,
  getUserPage,
  resetPassword,
} from '@/services/fireworks-admin/adminUser';
import {
  ADMIN_QUERY_KEYS,
  fetchDeptTreeSafe,
  toDeptTreeData,
  toNumberOptions,
} from '@/utils/adminData';
import {
  fetchProTablePage,
  formatDateTime,
  toNumberParam,
} from '@/utils/table';
import UserFormModal, { type UserFormMode } from './components/UserFormModal';
import { useTempPasswordNotice } from './tempPassword';

const statusOptions = toNumberOptions(UserStatusLabels);

const renderStatusTag = (status?: API.UserStatus) => {
  switch (status) {
    case UserStatus.NORMAL:
      return <Tag color="success">正常</Tag>;
    case UserStatus.LOCKED:
      return <Tag color="warning">锁定</Tag>;
    case UserStatus.DISABLED:
      return <Tag>停用</Tag>;
    default:
      return '-';
  }
};

const UserPage: React.FC = () => {
  const access = useAccess();
  const { message } = App.useApp();
  const actionRef = useRef<ActionType | undefined>(undefined);
  const showTempPassword = useTempPasswordNotice();
  const [formMode, setFormMode] = useState<UserFormMode>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const { data: deptTree = [] } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.deptTree,
    queryFn: fetchDeptTreeSafe,
  });
  const deptTreeData = useMemo(() => toDeptTreeData(deptTree), [deptTree]);

  const handleResetPassword = async (record: API.AdminUserResponse) => {
    if (record.id === undefined) {
      return;
    }
    try {
      const res = await resetPassword({ id: record.id });
      showTempPassword(res.data);
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleToggleStatus = async (
    record: API.AdminUserResponse,
    enable: boolean,
  ) => {
    if (record.id === undefined) {
      return;
    }
    try {
      if (enable) {
        await enableUser({ id: record.id });
      } else {
        await disableUser({ id: record.id });
      }
      message.success(enable ? '已启用' : '已停用');
      actionRef.current?.reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleCancel = async (record: API.AdminUserResponse) => {
    if (record.id === undefined) {
      return;
    }
    try {
      await cancelUser({ id: record.id });
      message.success('注销成功');
      setSelectedRowKeys((keys) => keys.filter((key) => key !== record.id));
      actionRef.current?.reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleBatchCancel = async () => {
    const ids = selectedRowKeys
      .map((key) => Number(key))
      .filter((id) => !Number.isNaN(id));
    if (!ids.length) {
      return;
    }
    try {
      await deleteUsers({ ids });
      message.success('注销成功');
      setSelectedRowKeys([]);
      actionRef.current?.reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const columns: ProColumns<API.AdminUserResponse>[] = [
    {
      title: '工号',
      dataIndex: 'userNo',
      width: 100,
      search: false,
    },
    {
      title: '姓名',
      dataIndex: 'realName',
      width: 110,
      search: false,
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      width: 110,
      search: false,
    },
    {
      title: '关键字',
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: '姓名 / 昵称' },
    },
    {
      title: '部门',
      dataIndex: 'deptId',
      hideInTable: true,
      valueType: 'treeSelect',
      fieldProps: {
        treeData: deptTreeData,
        treeDefaultExpandAll: true,
        allowClear: true,
        placeholder: '请选择部门',
      },
    },
    {
      title: '所属部门',
      dataIndex: 'dept',
      width: 140,
      search: false,
      render: (_, record) => record.dept?.deptName ?? '-',
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      width: 130,
      search: false,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      width: 180,
      search: false,
      render: (_, record) => record.email || '-',
    },
    {
      title: '性别',
      dataIndex: 'gender',
      width: 80,
      search: false,
      render: (_, record) =>
        record.gender ? (GenderLabels[record.gender] ?? '-') : '-',
    },
    {
      title: '角色',
      dataIndex: 'roles',
      width: 180,
      search: false,
      render: (_, record) =>
        record.roles?.length
          ? record.roles.map((role) => <Tag key={role.id}>{role.roleName}</Tag>)
          : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: statusOptions,
        allowClear: true,
        placeholder: '请选择状态',
      },
      render: (_, record) => renderStatusTag(record.status),
    },
    {
      title: '最后登录时间',
      dataIndex: 'lastLoginAt',
      width: 170,
      search: false,
      render: (_, record) => formatDateTime(record.lastLoginAt),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 170,
      search: false,
      render: (_, record) => formatDateTime(record.createdAt),
    },
  ];

  if (access.canUserEdit || access.canUserDelete) {
    columns.push({
      title: '操作',
      valueType: 'option',
      width: 260,
      fixed: 'right',
      render: (_, record) => (
        <Space size={0} wrap>
          {access.canUserEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setFormMode({ type: 'edit', record })}
            >
              编辑
            </Button>
          )}
          {access.canUserEdit && (
            <Popconfirm
              title="确认重置该用户密码？"
              description="将生成新的临时密码，原密码立即失效"
              onConfirm={() => handleResetPassword(record)}
            >
              <Button type="link" size="small">
                重置密码
              </Button>
            </Popconfirm>
          )}
          {access.canUserEdit &&
            (record.status === UserStatus.DISABLED ? (
              <Popconfirm
                title="确认启用该用户？"
                onConfirm={() => handleToggleStatus(record, true)}
              >
                <Button type="link" size="small">
                  启用
                </Button>
              </Popconfirm>
            ) : (
              <Popconfirm
                title="确认停用该用户？"
                description="停用后该用户将无法登录"
                onConfirm={() => handleToggleStatus(record, false)}
              >
                <Button type="link" size="small">
                  停用
                </Button>
              </Popconfirm>
            ))}
          {access.canUserDelete && (
            <Popconfirm
              title="确认注销该用户？"
              description="注销后该用户将无法登录"
              onConfirm={() => handleCancel(record)}
            >
              <Button type="link" size="small" danger>
                注销
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    });
  }

  return (
    <PageContainer>
      <ProTable<API.AdminUserResponse>
        headerTitle="用户管理"
        rowKey="id"
        actionRef={actionRef}
        columns={columns}
        scroll={{ x: 1500 }}
        search={{ labelWidth: 'auto' }}
        rowSelection={
          access.canUserDelete
            ? {
                selectedRowKeys,
                onChange: (keys) => setSelectedRowKeys(keys),
              }
            : undefined
        }
        request={async (params) => {
          const { current, pageSize, keyword, deptId, status } = params;
          return fetchProTablePage(() =>
            getUserPage({
              current,
              size: pageSize,
              keyword: keyword || undefined,
              deptId: toNumberParam(deptId),
              status: toNumberParam(status) as UserStatus | undefined,
            }),
          );
        }}
        toolBarRender={() => [
          access.canUserDelete && selectedRowKeys.length > 0 && (
            <Popconfirm
              key="batchCancel"
              title={`确认注销选中的 ${selectedRowKeys.length} 名用户？`}
              description="注销后这些用户将无法登录"
              onConfirm={handleBatchCancel}
            >
              <Button danger>批量注销</Button>
            </Popconfirm>
          ),
          access.canUserAdd && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setFormMode({ type: 'create' })}
            >
              新增用户
            </Button>
          ),
        ]}
      />

      <UserFormModal
        mode={formMode}
        onClose={() => setFormMode(null)}
        onSaved={() => {
          setFormMode(null);
          setSelectedRowKeys([]);
          actionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default UserPage;
