import { Card, Empty, Tag } from 'antd';
import React from 'react';

/** 预留模块：待办接口开发完成后替换为真实数据 */
const TodoPanel: React.FC = () => {
  return (
    <Card
      title="我的待办"
      extra={<Tag>待接入</Tag>}
      className="flex h-full flex-col [&_.ant-card-body]:flex [&_.ant-card-body]:min-h-[320px] [&_.ant-card-body]:flex-1 [&_.ant-card-body]:flex-col [&_.ant-card-body]:items-center [&_.ant-card-body]:justify-center"
    >
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="待办事项功能开发中"
      />
      <div className="mt-1 text-center text-xs text-text-tertiary">
        接口接入后将展示：待我审批、我发起的、抄送我的等事项
      </div>
    </Card>
  );
};

export default TodoPanel;
