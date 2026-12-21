import { useQuery } from '@tanstack/react-query';
import { history } from '@umijs/max';
import { Button, Card, Empty, Skeleton, Tag, Tooltip } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { OptLogType, OptLogTypeLabels } from '@/constants/enums.gen';
import { getOptLogPage } from '@/services/fireworks-admin/adminOptLog';
import { formatDateTime } from '@/utils/table';

const OPT_LOG_TYPE_COLORS: Record<number, string> = {
  [OptLogType.ADD]: 'green',
  [OptLogType.UPDATE]: 'blue',
  [OptLogType.DELETE]: 'red',
  [OptLogType.EXPORT]: 'purple',
  [OptLogType.OTHER]: 'default',
};

/** 近 7 天显示相对时间，更早显示月日时分 */
const formatRelativeTime = (value?: string): string => {
  if (!value) {
    return '';
  }
  const target = dayjs(value);
  if (!target.isValid()) {
    return '';
  }
  return dayjs().diff(target, 'day') < 7
    ? target.fromNow()
    : target.format('MM-DD HH:mm');
};

const LIST_CLASS = 'flex flex-col';
const ITEM_CLASS =
  'flex items-start justify-between gap-3 border-b border-border-secondary py-2.5 first:pt-0 last:border-b-0 last:pb-0';
const ITEM_MAIN_CLASS = 'min-w-0 flex-1';
const ITEM_TITLE_CLASS =
  'flex flex-wrap items-center gap-1.5 break-all text-sm leading-normal text-text-primary [&_.ant-tag]:me-0';
const ITEM_META_CLASS = 'mt-0.5 break-all text-xs text-text-tertiary';
const ITEM_TIME_CLASS = 'shrink-0 whitespace-nowrap text-xs text-text-tertiary';

const RecentOptLogs: React.FC = () => {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ['welcome', 'recentOptLogs'],
    queryFn: async () => {
      const res = await getOptLogPage(
        { current: 1, size: 6 },
        { skipErrorHandler: true },
      );
      return res.data?.records ?? [];
    },
    staleTime: 30 * 1000,
    retry: false,
  });

  return (
    <Card
      title="最近操作"
      className="flex h-full flex-col"
      extra={
        <Button
          type="link"
          size="small"
          onClick={() => history.push('/log/optLog')}
        >
          查看全部
        </Button>
      }
    >
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 5 }} title={false} />
      ) : logs.length === 0 ? (
        <div className="py-6">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="暂无操作日志"
          />
        </div>
      ) : (
        <div className={LIST_CLASS}>
          {logs.map((log) => (
            <div
              key={[
                log.operatedAt ?? '',
                log.operatorNo ?? '',
                log.requestUri ?? '',
                log.clientIp ?? '',
              ].join('|')}
              className={ITEM_CLASS}
            >
              <div className={ITEM_MAIN_CLASS}>
                <div className={ITEM_TITLE_CLASS}>
                  <Tag
                    color={
                      log.type === undefined
                        ? 'default'
                        : (OPT_LOG_TYPE_COLORS[log.type] ?? 'default')
                    }
                  >
                    {log.type === undefined
                      ? '操作'
                      : (OptLogTypeLabels[log.type] ?? '操作')}
                  </Tag>
                  {log.success === false && <Tag color="error">失败</Tag>}
                  <span>{log.description || log.module || '-'}</span>
                </div>
                <div className={ITEM_META_CLASS}>
                  {log.operatorName || log.operatorNo || '-'} ·{' '}
                  {log.clientIp || '-'}
                </div>
              </div>
              <Tooltip title={formatDateTime(log.operatedAt)}>
                <span className={ITEM_TIME_CLASS}>
                  {formatRelativeTime(log.operatedAt)}
                </span>
              </Tooltip>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentOptLogs;
