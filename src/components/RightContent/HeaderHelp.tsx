import { QuestionCircleOutlined } from '@ant-design/icons';
import { Popover } from 'antd';
import React, { useState } from 'react';
import { HEADER_ACTION_BUTTON_CLASS } from './constants';

const HeaderHelp: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      arrow
      open={open}
      onOpenChange={setOpen}
      title="帮助"
      content={
        <div className="w-60 py-1 text-xs leading-[1.8] text-text-secondary">
          <div>帮助中心功能开发中，后续将提供使用文档与常见问题。</div>
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-border-secondary pt-2 text-text-tertiary">
            <span>当前版本</span>
            <span>v{__APP_VERSION__}</span>
          </div>
        </div>
      }
    >
      <button
        type="button"
        aria-label="帮助"
        className={HEADER_ACTION_BUTTON_CLASS}
      >
        <QuestionCircleOutlined />
      </button>
    </Popover>
  );
};

export default HeaderHelp;
