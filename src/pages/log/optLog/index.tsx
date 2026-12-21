import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import { App, Button, Descriptions, Drawer, Popconfirm, Tag } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import { OptLogType, OptLogTypeLabels } from '@/constants/enums.gen';
import { getOptLogPage } from '@/services/fireworks-admin/adminOptLog';
import { toNumberOptions } from '@/utils/adminData';
import {
  fetchProTablePage,
  formatDateTime,
  toBooleanParam,
  toNumberParam,
} from '@/utils/table';

const typeOptions = toNumberOptions(OptLogTypeLabels);
const successOptions = [
  { label: '成功', value: true },
  { label: '失败', value: false },
];

const typeColorMap: Record<number, string> = {
  [OptLogType.ADD]: 'green',
  [OptLogType.UPDATE]: 'blue',
  [OptLogType.DELETE]: 'red',
  [OptLogType.EXPORT]: 'purple',
  [OptLogType.OTHER]: 'default',
};

const renderTypeTag = (type?: API.OptLogType) => {
  if (type === undefined) {
    return '-';
  }
  return (
    <Tag color={typeColorMap[type] ?? 'default'}>
      {OptLogTypeLabels[type] ?? type}
    </Tag>
  );
};

const renderSuccessTag = (success?: boolean) => {
  if (success === undefined) {
    return '-';
  }
  return success ? (
    <Tag color="success">成功</Tag>
  ) : (
    <Tag color="error">失败</Tag>
  );
};

const OptLogPage: React.FC = () => {
  const access = useAccess();
  const { message } = App.useApp();
  const actionRef = useRef<ActionType | undefined>(undefined);
  const [detail, setDetail] = useState<API.AdminOptLogResponse | undefined>(
    undefined,
  );

  const columns: ProColumns<API.AdminOptLogResponse>[] = [
    {
      title: '操作人工号',
      dataIndex: 'operatorNo',
      width: 130,
      render: (_, record) => record.operatorNo || '-',
    },
    {
      title: '操作人姓名',
      dataIndex: 'operatorName',
      width: 120,
      render: (_, record) => record.operatorName || '-',
    },
    {
      title: '所属模块',
      dataIndex: 'module',
      width: 120,
      render: (_, record) => record.module || '-',
    },
    {
      title: '操作类型',
      dataIndex: 'type',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: typeOptions,
        allowClear: true,
        placeholder: '请选择类型',
      },
      render: (_, record) => renderTypeTag(record.type),
    },
    {
      title: '操作描述',
      dataIndex: 'description',
      width: 220,
      search: false,
      ellipsis: true,
      render: (_, record) => record.description || '-',
    },
    {
      title: '结果',
      dataIndex: 'success',
      width: 90,
      valueType: 'select',
      fieldProps: {
        options: successOptions,
        allowClear: true,
        placeholder: '请选择结果',
      },
      render: (_, record) => renderSuccessTag(record.success),
    },
    {
      title: '客户端IP',
      dataIndex: 'clientIp',
      width: 130,
      render: (_, record) => record.clientIp || '-',
    },
    {
      title: '耗时(ms)',
      dataIndex: 'costMs',
      width: 100,
      align: 'right',
      search: false,
      render: (_, record) => record.costMs ?? '-',
    },
    {
      title: '操作时间',
      dataIndex: 'operatedAt',
      key: 'operatedAt',
      width: 170,
      search: false,
      render: (_, record) => formatDateTime(record.operatedAt),
    },
    {
      title: '时间范围',
      dataIndex: 'operatedAtRange',
      key: 'operatedAtRange',
      hideInTable: true,
      valueType: 'dateTimeRange',
      search: {
        transform: (value: any[]) => ({
          startTime: value?.[0] ? dayjs(value[0]).toISOString() : undefined,
          endTime: value?.[1] ? dayjs(value[1]).toISOString() : undefined,
        }),
      },
    },
    {
      title: '操作',
      valueType: 'option',
      width: 90,
      fixed: 'right',
      render: (_, record) => (
        <Button type="link" size="small" onClick={() => setDetail(record)}>
          详情
        </Button>
      ),
    },
  ];

  return (
    <PageContainer>
      <ProTable<API.AdminOptLogResponse>
        headerTitle="操作日志"
        rowKey={(record) =>
          [
            record.operatedAt ?? '',
            record.operatorNo ?? '',
            record.requestUri ?? '',
            record.clientIp ?? '',
            record.costMs ?? '',
          ].join('|')
        }
        actionRef={actionRef}
        columns={columns}
        search={{ labelWidth: 'auto' }}
        scroll={{ x: 1500 }}
        request={async (params) => {
          const {
            current,
            pageSize,
            operatorNo,
            operatorName,
            module,
            type,
            success,
            clientIp,
            startTime,
            endTime,
          } = params;
          return fetchProTablePage(() =>
            getOptLogPage({
              current,
              size: pageSize,
              operatorNo: operatorNo || undefined,
              operatorName: operatorName || undefined,
              module: module || undefined,
              type: toNumberParam(type) as API.OptLogType | undefined,
              success: toBooleanParam(success),
              clientIp: clientIp || undefined,
              startTime: startTime || undefined,
              endTime: endTime || undefined,
            }),
          );
        }}
      />

      <Drawer
        title="操作日志详情"
        open={!!detail}
        width={560}
        destroyOnHidden
        onClose={() => setDetail(undefined)}
      >
        {detail && (
          <Descriptions
            column={1}
            bordered
            size="small"
            items={[
              {
                key: 'operatorName',
                label: '操作人姓名',
                children: detail.operatorName || '-',
              },
              {
                key: 'operatorNo',
                label: '操作人工号',
                children: detail.operatorNo || '-',
              },
              {
                key: 'module',
                label: '所属模块',
                children: detail.module || '-',
              },
              {
                key: 'type',
                label: '操作类型',
                children: renderTypeTag(detail.type),
              },
              {
                key: 'success',
                label: '结果',
                children: renderSuccessTag(detail.success),
              },
              {
                key: 'description',
                label: '操作描述',
                children: detail.description || '-',
              },
              {
                key: 'clientIp',
                label: '客户端IP',
                children: detail.clientIp || '-',
              },
              {
                key: 'browser',
                label: '浏览器',
                children: detail.browser || '-',
              },
              {
                key: 'os',
                label: '操作系统',
                children: detail.os || '-',
              },
              {
                key: 'requestUri',
                label: '请求地址',
                children: detail.requestUri || '-',
              },
              {
                key: 'costMs',
                label: '耗时(ms)',
                children: detail.costMs ?? '-',
              },
              {
                key: 'operatedAt',
                label: '操作时间',
                children: formatDateTime(detail.operatedAt),
              },
              {
                key: 'argsJson',
                label: '请求参数',
                children: detail.argsJson ? (
                  <pre className="m-0 max-h-[200px] overflow-auto break-all whitespace-pre-wrap">
                    {detail.argsJson}
                  </pre>
                ) : (
                  '-'
                ),
              },
              {
                key: 'errorMsg',
                label: '错误信息',
                children: detail.errorMsg || '-',
              },
            ]}
          />
        )}
      </Drawer>
    </PageContainer>
  );
};

export default OptLogPage;
