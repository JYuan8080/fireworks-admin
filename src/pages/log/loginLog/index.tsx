import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Button, Descriptions, Drawer, Tag } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import { CredentialTypeLabels, LoginTypeLabels } from '@/constants/enums.gen';
import { getLoginLogPage } from '@/services/fireworks-admin/loginLog';
import { toNumberOptions } from '@/utils/adminData';
import {
  fetchProTablePage,
  formatDateTime,
  toBooleanParam,
  toNumberParam,
} from '@/utils/table';

const loginTypeOptions = toNumberOptions(LoginTypeLabels);
const credentialTypeOptions = toNumberOptions(CredentialTypeLabels);
const successOptions = [
  { label: '成功', value: true },
  { label: '失败', value: false },
];

const CLIENT_TYPE_LABELS: Record<number, string> = {
  10: 'Web',
  20: 'App',
  30: '小程序',
  40: 'PC',
  90: '未知',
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

const LoginLogPage: React.FC = () => {
  const actionRef = useRef<ActionType | undefined>(undefined);
  const [detail, setDetail] = useState<API.AdminLoginLogResponse | undefined>(
    undefined,
  );

  const columns: ProColumns<API.AdminLoginLogResponse>[] = [
    {
      title: '用户工号',
      dataIndex: 'userNo',
      width: 130,
      render: (_, record) => record.userNo || '-',
    },
    {
      title: '用户姓名',
      dataIndex: 'realName',
      width: 110,
      render: (_, record) => record.realName || '-',
    },
    {
      title: '登录凭据',
      dataIndex: 'credentialMask',
      width: 150,
      search: false,
      render: (_, record) => record.credentialMask || '-',
    },
    {
      title: '登录方式',
      dataIndex: 'loginType',
      width: 140,
      valueType: 'select',
      fieldProps: {
        options: loginTypeOptions,
        allowClear: true,
        placeholder: '请选择登录方式',
      },
      render: (_, record) =>
        record.loginType === undefined
          ? '-'
          : (LoginTypeLabels[record.loginType] ?? '-'),
    },
    {
      title: '凭据类型',
      dataIndex: 'credentialType',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: credentialTypeOptions,
        allowClear: true,
        placeholder: '请选择凭据类型',
      },
      render: (_, record) =>
        record.credentialType === undefined
          ? '-'
          : (CredentialTypeLabels[record.credentialType] ?? '-'),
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
      title: '失败原因',
      dataIndex: 'failReason',
      width: 160,
      search: false,
      ellipsis: true,
      render: (_, record) => record.failReason || '-',
    },
    {
      title: '客户端IP',
      dataIndex: 'clientIp',
      width: 130,
      render: (_, record) => record.clientIp || '-',
    },
    {
      title: 'IP归属地',
      dataIndex: 'ipLocation',
      width: 140,
      search: false,
      render: (_, record) => record.ipLocation || '-',
    },
    {
      title: '浏览器',
      dataIndex: 'browser',
      width: 140,
      search: false,
      ellipsis: true,
      render: (_, record) => record.browser || '-',
    },
    {
      title: '操作系统',
      dataIndex: 'os',
      width: 130,
      search: false,
      ellipsis: true,
      render: (_, record) => record.os || '-',
    },
    {
      title: '登录时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 170,
      search: false,
      render: (_, record) => formatDateTime(record.createdAt),
    },
    {
      title: '时间范围',
      dataIndex: 'createdAtRange',
      key: 'createdAtRange',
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
      <ProTable<API.AdminLoginLogResponse>
        headerTitle="登录日志"
        rowKey={(record) =>
          [
            record.createdAt ?? '',
            record.userNo ?? '',
            record.clientIp ?? '',
            record.credentialMask ?? '',
            record.success ?? '',
          ].join('|')
        }
        actionRef={actionRef}
        columns={columns}
        search={{ labelWidth: 'auto' }}
        scroll={{ x: 1700 }}
        request={async (params) => {
          const {
            current,
            pageSize,
            userNo,
            realName,
            loginType,
            credentialType,
            success,
            clientIp,
            startTime,
            endTime,
          } = params;
          return fetchProTablePage(() =>
            getLoginLogPage({
              current,
              size: pageSize,
              userNo: userNo || undefined,
              realName: realName || undefined,
              loginType: toNumberParam(loginType) as API.LoginType | undefined,
              credentialType: toNumberParam(credentialType) as
                | API.CredentialType
                | undefined,
              success: toBooleanParam(success),
              clientIp: clientIp || undefined,
              startTime: startTime || undefined,
              endTime: endTime || undefined,
            }),
          );
        }}
      />

      <Drawer
        title="登录日志详情"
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
                key: 'userNo',
                label: '用户工号',
                children: detail.userNo || '-',
              },
              {
                key: 'realName',
                label: '用户姓名',
                children: detail.realName || '-',
              },
              {
                key: 'credentialMask',
                label: '登录凭据',
                children: detail.credentialMask || '-',
              },
              {
                key: 'loginType',
                label: '登录方式',
                children:
                  detail.loginType === undefined
                    ? '-'
                    : (LoginTypeLabels[detail.loginType] ?? '-'),
              },
              {
                key: 'credentialType',
                label: '凭据类型',
                children:
                  detail.credentialType === undefined
                    ? '-'
                    : (CredentialTypeLabels[detail.credentialType] ?? '-'),
              },
              {
                key: 'success',
                label: '结果',
                children: renderSuccessTag(detail.success),
              },
              {
                key: 'failReason',
                label: '失败原因',
                children: detail.failReason || '-',
              },
              {
                key: 'clientIp',
                label: '客户端IP',
                children: detail.clientIp || '-',
              },
              {
                key: 'ipLocation',
                label: 'IP归属地',
                children: detail.ipLocation || '-',
              },
              {
                key: 'clientType',
                label: '客户端类型',
                children:
                  detail.clientType === undefined
                    ? '-'
                    : (CLIENT_TYPE_LABELS[detail.clientType] ??
                      String(detail.clientType)),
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
                key: 'clientVersion',
                label: '客户端版本',
                children: detail.clientVersion || '-',
              },
              {
                key: 'createdAt',
                label: '登录时间',
                children: formatDateTime(detail.createdAt),
              },
            ]}
          />
        )}
      </Drawer>
    </PageContainer>
  );
};

export default LoginLogPage;
