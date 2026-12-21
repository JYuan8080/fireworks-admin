import { PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProFormDigit,
  ProFormText,
  ProFormTreeSelect,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { useAccess } from '@umijs/max';
import { App, Button, Popconfirm, Space } from 'antd';
import React, { useMemo, useState } from 'react';
import {
  addMenu,
  deleteMenu,
  updateMenu,
} from '@/services/fireworks-admin/adminMenu';
import {
  ADMIN_QUERY_KEYS,
  excludeSubtree,
  fetchMenuTree,
  toMenuTreeData,
} from '@/utils/adminData';

const ROOT_PARENT_ID = -1;

type MenuFormMode =
  | { type: 'create'; parentId: number }
  | { type: 'edit'; record: API.AdminMenuResponse }
  | null;

type MenuFormValues = {
  parentId: number;
  title: string;
  path: string;
  sortNum?: number;
};

const MenuPage: React.FC = () => {
  const access = useAccess();
  const { message } = App.useApp();
  const [formMode, setFormMode] = useState<MenuFormMode>(null);
  const {
    data: menuTree = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.menuTree,
    queryFn: fetchMenuTree,
  });

  const menuTreeData = useMemo(() => toMenuTreeData(menuTree), [menuTree]);

  const parentTreeData = useMemo(() => {
    const excludeId =
      formMode?.type === 'edit' ? formMode.record.id : undefined;
    return [
      {
        title: '根目录',
        value: ROOT_PARENT_ID,
        children: excludeSubtree(menuTreeData, excludeId),
      },
    ];
  }, [menuTreeData, formMode]);

  const handleDelete = async (record: API.AdminMenuResponse) => {
    if (record.id === undefined) {
      return;
    }
    try {
      await deleteMenu({ id: record.id });
      message.success('删除成功');
      await refetch();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleFinish = async (values: MenuFormValues) => {
    if (!formMode) {
      return false;
    }
    const body: API.AdminMenuUpsertRequest = {
      parentId: values.parentId,
      title: values.title,
      path: values.path,
      sortNum: values.sortNum,
    };
    try {
      if (formMode.type === 'edit') {
        body.id = formMode.record.id;
        await updateMenu(body);
      } else {
        await addMenu(body);
      }
      message.success('保存成功');
      setFormMode(null);
      await refetch();
      return true;
    } catch {
      return false;
    }
  };

  const columns: ProColumns<API.AdminMenuResponse>[] = [
    {
      title: '菜单名称',
      dataIndex: 'title',
      width: 240,
    },
    {
      title: '路由路径',
      dataIndex: 'path',
      width: 220,
      render: (_, record) => record.path ?? '-',
    },
    {
      title: '排序',
      dataIndex: 'sortNum',
      width: 90,
      align: 'center',
      render: (_, record) => record.sortNum ?? '-',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      valueType: 'dateTime',
    },
    {
      title: '操作',
      valueType: 'option',
      width: 220,
      render: (_, record) => (
        <Space size={0}>
          {access.canMenuAdd && (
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
              新增子菜单
            </Button>
          )}
          {access.canMenuEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setFormMode({ type: 'edit', record })}
            >
              编辑
            </Button>
          )}
          {access.canMenuDelete && (
            <Popconfirm
              title="确认删除该菜单？"
              description="存在子菜单时将无法删除"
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
      <ProTable<API.AdminMenuResponse>
        headerTitle="菜单管理"
        rowKey="id"
        columns={columns}
        dataSource={menuTree}
        loading={isLoading}
        search={false}
        pagination={false}
        options={false}
        expandable={{ defaultExpandAllRows: true }}
        toolBarRender={() => [
          access.canMenuAdd && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() =>
                setFormMode({ type: 'create', parentId: ROOT_PARENT_ID })
              }
            >
              新增菜单
            </Button>
          ),
        ]}
      />

      <ModalForm<MenuFormValues>
        title={formMode?.type === 'edit' ? '编辑菜单' : '新增菜单'}
        open={!!formMode}
        modalProps={{ destroyOnHidden: true, mask: { closable: false } }}
        initialValues={
          formMode?.type === 'edit'
            ? {
                parentId: formMode.record.parentId ?? ROOT_PARENT_ID,
                title: formMode.record.title,
                path: formMode.record.path,
                sortNum: formMode.record.sortNum,
              }
            : {
                parentId:
                  formMode?.type === 'create'
                    ? formMode.parentId
                    : ROOT_PARENT_ID,
                sortNum: 0,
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
          label="上级菜单"
          rules={[{ required: true, message: '请选择上级菜单' }]}
          fieldProps={{
            treeData: parentTreeData,
            treeDefaultExpandAll: true,
            allowClear: false,
          }}
        />
        <ProFormText
          name="title"
          label="菜单名称"
          rules={[{ required: true, message: '请输入菜单名称' }]}
        />
        <ProFormText
          name="path"
          label="路由路径"
          rules={[{ required: true, message: '请输入路由路径' }]}
          fieldProps={{ placeholder: '如 /system/menu' }}
        />
        <ProFormDigit
          name="sortNum"
          label="同级排序"
          min={0}
          fieldProps={{ precision: 0 }}
        />
      </ModalForm>
    </PageContainer>
  );
};

export default MenuPage;
