import {
  CalendarOutlined,
  ClockCircleOutlined,
  IdcardOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useModel } from '@umijs/max';
import { Avatar, Card, Space, Tag } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { formatDateTime } from '@/utils/table';
import { getUserAvatarUrl, getUserDisplayName } from '@/utils/userDisplay';

const getGreeting = (hour: number): string => {
  if (hour < 6) return '夜深了';
  if (hour < 9) return '早上好';
  if (hour < 12) return '上午好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  return '晚上好';
};

const GreetingBanner: React.FC = () => {
  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;
  const now = dayjs();
  const greeting = getGreeting(now.hour());
  const displayName =
    getUserDisplayName(currentUser) || currentUser?.userNo || '管理员';
  const roles = currentUser?.roles ?? [];

  return (
    <Card className="border-none bg-linear-to-r from-primary-bg via-surface to-surface">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-5">
          <Avatar
            size={64}
            src={getUserAvatarUrl(currentUser)}
            className="shrink-0 bg-surface ring-4 ring-surface"
          />
          <div className="min-w-0">
            <div className="mb-2 text-xl font-semibold text-text-primary">
              {greeting}，{displayName}，欢迎回来
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <IdcardOutlined /> 工号：{currentUser?.userNo || '-'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TeamOutlined /> 部门：
                {currentUser?.dept?.deptName || '未分配'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockCircleOutlined /> 上次登录：
                {formatDateTime(currentUser?.lastLoginAt)}
              </span>
            </div>
            {roles.length > 0 && (
              <Space size={[4, 4]} wrap className="mt-2.5">
                {roles.map((role) => (
                  <Tag key={role.id} color="blue">
                    {role.roleName}
                  </Tag>
                ))}
              </Space>
            )}
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="inline-flex items-center gap-1.5 text-base font-medium text-text-primary">
            <CalendarOutlined />
            {now.format('YYYY年M月D日 dddd')}
          </div>
          <div className="mt-1.5 text-xs text-text-tertiary">
            祝你今天工作顺利
          </div>
        </div>
      </div>
    </Card>
  );
};

export default GreetingBanner;
