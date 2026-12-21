import { PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Col,
  Empty,
  Popconfirm,
  Row,
  Space,
  Tag,
} from 'antd';
import React, { useRef, useState } from 'react';
import {
  deleteDictItem,
  deleteDictType,
  getDictItemPage,
  getDictTypePage,
} from '@/services/fireworks-admin/dict';
import { fetchProTablePage, toBooleanParam } from '@/utils/table';
import DictItemFormModal, {
  type DictItemFormMode,
} from './components/DictItemFormModal';
import DictTypeFormModal, {
  type DictTypeFormMode,
} from './components/DictTypeFormModal';

const enabledOptions = [
  { label: '启用', value: true },
  { label: '停用', value: false },
];

const renderEnabledTag = (enabled?: boolean) =>
  enabled === false ? <Tag>停用</Tag> : <Tag color="success">启用</Tag>;

const DictPage: React.FC = () => {
  const access = useAccess();
  const { message } = App.useApp();
  const typeActionRef = useRef<ActionType | undefined>(undefined);
  const itemActionRef = useRef<ActionType | undefined>(undefined);
  const [selectedType, setSelectedType] = useState<
    API.DictTypeResponse | undefined
  >(undefined);
  const [typeFormMode, setTypeFormMode] = useState<DictTypeFormMode>(null);
  const [itemFormMode, setItemFormMode] = useState<DictItemFormMode>(null);
  const [selectedTypeKeys, setSelectedTypeKeys] = useState<React.Key[]>([]);
  const [selectedItemKeys, setSelectedItemKeys] = useState<React.Key[]>([]);

  const selectType = (record: API.DictTypeResponse) => {
    setSelectedType(record);
    setSelectedItemKeys([]);
  };

  const deleteTypes = async (ids: number[]) => {
    try {
      await deleteDictType({ ids });
      message.success('删除成功');
      setSelectedTypeKeys([]);
      if (selectedType?.id !== undefined && ids.includes(selectedType.id)) {
        setSelectedType(undefined);
      }
      typeActionRef.current?.reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleDeleteType = async (record: API.DictTypeResponse) => {
    if (record.id === undefined) {
      return;
    }
    await deleteTypes([record.id]);
  };

  const handleBatchDeleteTypes = async () => {
    const ids = selectedTypeKeys
      .map((key) => Number(key))
      .filter((id) => !Number.isNaN(id));
    if (!ids.length) {
      return;
    }
    await deleteTypes(ids);
  };

  const deleteItems = async (ids: number[]) => {
    try {
      await deleteDictItem({ ids });
      message.success('删除成功');
      setSelectedItemKeys([]);
      itemActionRef.current?.reload();
    } catch {
      // 错误提示由全局 errorHandler 处理
    }
  };

  const handleDeleteItem = async (record: API.DictItemResponse) => {
    if (record.id === undefined) {
      return;
    }
    await deleteItems([record.id]);
  };

  const handleBatchDeleteItems = async () => {
    const ids = selectedItemKeys
      .map((key) => Number(key))
      .filter((id) => !Number.isNaN(id));
    if (!ids.length) {
      return;
    }
    await deleteItems(ids);
  };

  const typeColumns: ProColumns<API.DictTypeResponse>[] = [
    {
      title: '字典名称',
      dataIndex: 'name',
      width: 160,
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          className="p-0!"
          onClick={() => selectType(record)}
        >
          {record.name || '-'}
        </Button>
      ),
    },
    {
      title: '类型编码',
      dataIndex: 'code',
      width: 160,
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      width: 90,
      valueType: 'select',
      fieldProps: {
        options: enabledOptions,
        allowClear: true,
        placeholder: '请选择状态',
      },
      render: (_, record) => renderEnabledTag(record.enabled),
    },
    {
      title: '备注',
      dataIndex: 'description',
      search: false,
      ellipsis: true,
      render: (_, record) => record.description || '-',
    },
  ];

  if (access.canDictEdit || access.canDictDelete) {
    typeColumns.push({
      title: '操作',
      valueType: 'option',
      width: 130,
      fixed: 'right',
      render: (_, record) => (
        <Space size={0}>
          {access.canDictEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setTypeFormMode({ type: 'edit', record })}
            >
              编辑
            </Button>
          )}
          {access.canDictDelete && !record.builtin && (
            <Popconfirm
              title="确认删除该字典类型？"
              description="其下字典项也会受影响"
              onConfirm={() => handleDeleteType(record)}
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

  const itemColumns: ProColumns<API.DictItemResponse>[] = [
    {
      title: '字典标签',
      dataIndex: 'label',
      width: 160,
    },
    {
      title: '字典值',
      dataIndex: 'value',
      search: false,
      width: 120,
    },
    {
      title: '显示顺序',
      dataIndex: 'sortNum',
      search: false,
      width: 90,
      align: 'center',
      render: (_, record) => record.sortNum ?? '-',
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      width: 90,
      valueType: 'select',
      fieldProps: {
        options: enabledOptions,
        allowClear: true,
        placeholder: '请选择状态',
      },
      render: (_, record) => renderEnabledTag(record.enabled),
    },
    {
      title: '样式类名',
      dataIndex: 'cssClass',
      search: false,
      width: 120,
      render: (_, record) => record.cssClass || '-',
    },
    {
      title: '备注',
      dataIndex: 'description',
      search: false,
      ellipsis: true,
      render: (_, record) => record.description || '-',
    },
  ];

  if (access.canDictEdit || access.canDictDelete) {
    itemColumns.push({
      title: '操作',
      valueType: 'option',
      width: 130,
      fixed: 'right',
      render: (_, record) => (
        <Space size={0}>
          {access.canDictEdit && (
            <Button
              type="link"
              size="small"
              onClick={() => setItemFormMode({ type: 'edit', record })}
            >
              编辑
            </Button>
          )}
          {access.canDictDelete && (
            <Popconfirm
              title="确认删除该字典项？"
              onConfirm={() => handleDeleteItem(record)}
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
      <Row gutter={16}>
        <Col xs={24} xl={10}>
          <ProTable<API.DictTypeResponse>
            headerTitle="字典类型"
            rowKey="id"
            actionRef={typeActionRef}
            columns={typeColumns}
            search={{ labelWidth: 'auto' }}
            scroll={{ x: 640 }}
            rowSelection={
              access.canDictDelete
                ? {
                    selectedRowKeys: selectedTypeKeys,
                    onChange: (keys) => setSelectedTypeKeys(keys),
                  }
                : undefined
            }
            onLoad={(dataSource) => {
              if (!selectedType && dataSource.length > 0) {
                setSelectedType(dataSource[0]);
              }
            }}
            request={async (params) => {
              const { current, pageSize, name, code, enabled } = params;
              return fetchProTablePage(() =>
                getDictTypePage({
                  current,
                  size: pageSize,
                  name: name || undefined,
                  code: code || undefined,
                  enabled: toBooleanParam(enabled),
                }),
              );
            }}
            toolBarRender={() => [
              access.canDictDelete && selectedTypeKeys.length > 0 && (
                <Popconfirm
                  key="batchDeleteTypes"
                  title={`确认删除选中的 ${selectedTypeKeys.length} 个字典类型？`}
                  onConfirm={handleBatchDeleteTypes}
                >
                  <Button danger>批量删除</Button>
                </Popconfirm>
              ),
              access.canDictAdd && (
                <Button
                  key="addType"
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => setTypeFormMode({ type: 'create' })}
                >
                  新增类型
                </Button>
              ),
            ]}
          />
        </Col>
        <Col xs={24} xl={14}>
          {selectedType ? (
            <ProTable<API.DictItemResponse>
              headerTitle={`字典项 - ${selectedType.name ?? ''}（${selectedType.code ?? ''}）`}
              rowKey="id"
              actionRef={itemActionRef}
              columns={itemColumns}
              search={{ labelWidth: 'auto' }}
              scroll={{ x: 700 }}
              params={{ typeCode: selectedType.code }}
              rowSelection={
                access.canDictDelete
                  ? {
                      selectedRowKeys: selectedItemKeys,
                      onChange: (keys) => setSelectedItemKeys(keys),
                    }
                  : undefined
              }
              request={async (params) => {
                const { current, pageSize, label, enabled, typeCode } = params;
                return fetchProTablePage(() =>
                  getDictItemPage({
                    current,
                    size: pageSize,
                    typeCode: typeCode || undefined,
                    label: label || undefined,
                    enabled: toBooleanParam(enabled),
                  }),
                );
              }}
              toolBarRender={() => [
                access.canDictDelete && selectedItemKeys.length > 0 && (
                  <Popconfirm
                    key="batchDeleteItems"
                    title={`确认删除选中的 ${selectedItemKeys.length} 个字典项？`}
                    onConfirm={handleBatchDeleteItems}
                  >
                    <Button danger>批量删除</Button>
                  </Popconfirm>
                ),
                access.canDictAdd && (
                  <Button
                    key="addItem"
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setItemFormMode({ type: 'create' })}
                  >
                    新增字典项
                  </Button>
                ),
              ]}
            />
          ) : (
            <Card>
              <Empty description="请选择左侧字典类型查看字典项" />
            </Card>
          )}
        </Col>
      </Row>

      <DictTypeFormModal
        mode={typeFormMode}
        onClose={() => setTypeFormMode(null)}
        onSaved={() => {
          setTypeFormMode(null);
          setSelectedTypeKeys([]);
          typeActionRef.current?.reload();
        }}
      />

      <DictItemFormModal
        mode={itemFormMode}
        typeCode={selectedType?.code}
        onClose={() => setItemFormMode(null)}
        onSaved={() => {
          setItemFormMode(null);
          setSelectedItemKeys([]);
          itemActionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default DictPage;
