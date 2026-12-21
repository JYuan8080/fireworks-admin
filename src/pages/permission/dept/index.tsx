import { PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProFormTreeSelect,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { useAccess } from '@umijs/max';
import { App, Button, Popconfirm, Space, Tag } from 'antd';
import React, { useMemo, useState } from 'react';
import {
  addDept,
  deleteDept,
  updateDept,
} from '@/services/fireworks-admin/adminDept';
import {
  ADMIN_QUERY_KEYS,
  excludeSubtree,
  fetchDeptTree,
  fetchUserOptions,
  toDeptTreeData,
} from '@/utils/adminData';

const ROOT_PARENT_ID = -1;

type DeptFormMode =
  | { type: 'create'; parentId: number }
  | { type: 'edit'; record: API.AdminDeptResponse }
  | null;

type DeptFormValues = {
  deptName: string;
  parentId: number;
  sortNum?: number;
  leaderUserId?: number;
  contactPhone?: string;
  contactEmail?: string;
  description?: string;
  enabled: boolean;
};

const DeptPage: React.FC = () => {
  const access = useAccess();
  const { message } = App.useApp();
  const [formMode, setFormMode] = useState<DeptFormMode>(null);
  const {
    data: deptTree = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.deptTree,
    queryFn: fetchDeptTree,
  });
  const { data: userOptions = [] } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.userOptions,
    queryFn: fetchUserOptions,
  });

  const userOptionMap = useMemo(
    () => new Map(userOptions.map((item) => [item.value, item.label])),
    [userOptions],
  );

  const deptTreeData = useMemo(() => toDeptTreeData(deptTree), [deptTree]);

  const parentTreeData = useMemo(() => {
    const excludeId =
      formMode?.type === 'edit' ? formMode.record.id : undefined;
    return [
      {
        title: '顶级部门',
        value: ROOT_PARENT_ID,
        children: excludeSubtree(deptTreeData, excludeId),
      },
    ];
  }, [deptTreeData, formMode]);

  const handleDelete = async (record: API.AdminDeptResponse) => {
    if (record.id === undefined) {
      return;
    }
    try {
      await deleteDept({ id: record.id });
      message.success('删除成功');
      await refetch();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleFinish = async (values: DeptFormValues) => {
    if (!formMode) {
      return false;
    }
    const body: API.AdminDeptUpsertRequest = {
      deptName: values.deptName,
      parentId: values.parentId,
      sortNum: values.sortNum,
      leaderUserId: values.leaderUserId,
      contactPhone: values.contactPhone || undefined,
      contactEmail: values.contactEmail || undefined,
      description: values.description || undefined,
      enabled: values.enabled,
    };
    try {
      if (formMode.type === 'edit') {
        body.id = formMode.record.id;
        await updateDept(body);
      } else {
        await addDept(body);
      }
      message.success('保存成功');
      setFormMode(null);
      await refetch();
      return true;
    } catch {
      return false;
    }
  };

  const columns: ProColumns<API.AdminDeptResponse>[] = [
    {
      title: '部门名称',
      dataIndex: 'deptName',
      width: 240,
    },
    {
      title: '负责人',
      dataIndex: 'leaderUserId',
      width: 140,
      render: (_, record) =>
        record.leaderUserId === undefined
          ? '-'
          : (userOptionMap.get(record.leaderUserId) ??
            String(record.leaderUserId)),
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      width: 140,
      render: (_, record) => record.contactPhone || '-',
    },
    {
      title: '联系邮箱',
      dataIndex: 'contactEmail',
      width: 180,
      render: (_, record) => record.contactEmail || '-',
    },
    {
      title: '排序',
      dataIndex: 'sortNum',
      width: 80,
      align: 'center',
      render: (_, record) => record.sortNum ?? '-',
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      width: 90,
      align: 'center',
      render: (_, record) =>
        record.enabled === false ? (
          <Tag>停用</Tag>
        ) : (
          <Tag color="success">启用</Tag>
        ),
    },
    {
      title: '备注',
      dataIndex: 'description',
      ellipsis: true,
      render: (_, record) => record.description || '-',
    },
    {
      title: '操作',
      valueType: 'option',
      width: 220,
      fixed: 'right',
      render: (_, record) => (
        <Space size={0}>
          {access.canDeptAdd && (
            <Button
              type="link"
              size="small"
              onClick={() =>
                setFormMode({
                  type: 'create',
                  parentId: record.id ?? ROOT_PARENT_ID,
                })
              }
            >
              新增子部门
            </Button>
          )}
          {access.canDeptEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setFormMode({ type: 'edit', record })}
            >
              编辑
            </Button>
          )}
          {access.canDeptDelete && !record.builtin && (
            <Popconfirm
              title="确认删除该部门？"
              description="存在子部门或成员时将无法删除"
              onConfirm={() => handleDelete(record)}
            >
              <Button type="link" size="small" danger>
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <ProTable<API.AdminDeptResponse>
        headerTitle="部门管理"
        rowKey="id"
        columns={columns}
        dataSource={deptTree}
        loading={isLoading}
        search={false}
        pagination={false}
        options={false}
        scroll={{ x: 1200 }}
        expandable={{ defaultExpandAllRows: true }}
        toolBarRender={() => [
          access.canDeptAdd && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() =>
                setFormMode({ type: 'create', parentId: ROOT_PARENT_ID })
              }
            >
              新增部门
            </Button>
          ),
        ]}
      />

      <ModalForm<DeptFormValues>
        title={formMode?.type === 'edit' ? '编辑部门' : '新增部门'}
        open={!!formMode}
        modalProps={{ destroyOnHidden: true, mask: { closable: false } }}
        initialValues={
          formMode?.type === 'edit'
            ? {
                deptName: formMode.record.deptName,
                parentId: formMode.record.parentId ?? ROOT_PARENT_ID,
                sortNum: formMode.record.sortNum,
                leaderUserId: formMode.record.leaderUserId,
                contactPhone: formMode.record.contactPhone,
                contactEmail: formMode.record.contactEmail,
                description: formMode.record.description,
                enabled: formMode.record.enabled !== false,
              }
            : {
                parentId:
                  formMode?.type === 'create'
                    ? formMode.parentId
                    : ROOT_PARENT_ID,
                sortNum: 0,
                enabled: true,
              }
        }
        onOpenChange={(open) => {
          if (!open) {
            setFormMode(null);
          }
        }}
        onFinish={handleFinish}
      >
        <ProFormTreeSelect
          name="parentId"
          label="上级部门"
          rules={[{ required: true, message: '请选择上级部门' }]}
          fieldProps={{
            treeData: parentTreeData,
            treeDefaultExpandAll: true,
            allowClear: false,
          }}
        />
        <ProFormText
          name="deptName"
          label="部门名称"
          rules={[{ required: true, message: '请输入部门名称' }]}
        />
        <ProFormDigit
          name="sortNum"
          label="同级排序"
          min={0}
          fieldProps={{ precision: 0 }}
        />
        <ProFormSelect
          name="leaderUserId"
          label="负责人"
          options={userOptions}
          fieldProps={{
            showSearch: true,
            optionFilterProp: 'label',
            allowClear: true,
            placeholder: '请选择负责人',
          }}
        />
        <ProFormText name="contactPhone" label="联系电话" />
        <ProFormText
          name="contactEmail"
          label="联系邮箱"
          rules={[{ type: 'email', message: '请输入正确的邮箱地址' }]}
        />
        <ProFormTextArea name="description" label="备注" />
        <ProFormSwitch name="enabled" label="是否启用" />
      </ModalForm>
    </PageContainer>
  );
};

export default DeptPage;
