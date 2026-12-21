import { BellOutlined } from '@ant-design/icons';
import { Badge, Empty, Popover } from 'antd';
import React, { useState } from 'react';
import { HEADER_ACTION_BUTTON_CLASS } from './constants';

/** 占位未读数：消息中心（通知/消息/待办）接口接入后替换为真实未读汇总 */
const PLACEHOLDER_UNREAD_COUNT = 3;

const HeaderNotification: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      arrow
      open={open}
      onOpenChange={setOpen}
      title="消息中心"
      content={
        <div className="flex min-h-[176px] w-[280px] flex-col items-center justify-center py-2">
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="暂无通知" />
          <div className="mt-1 text-center text-xs text-text-tertiary">
            通知、消息与待办功能开发中
          </div>
        </div>
      }
    >
      <button
        type="button"
        aria-label="消息中心"
        className={HEADER_ACTION_BUTTON_CLASS}
      >
        <Badge count={PLACEHOLDER_UNREAD_COUNT} size="small">
          <BellOutlined />
        </Badge>
      </button>
    </Popover>
  );
};

export default HeaderNotification;
