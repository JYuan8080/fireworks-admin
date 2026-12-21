import { App, Typography } from 'antd';
import React from 'react';
import { formatDateTime } from '@/utils/table';

/**
 * 展示临时密码结果的弹窗（新增用户 / 重置密码共用）。
 * 临时密码仅本次返回，需提醒管理员通过安全渠道交付。
 */
export const useTempPasswordNotice = () => {
  const { modal } = App.useApp();

  return (data?: API.AdminUserTemporaryPasswordResponse) => {
    if (!data) {
      return;
    }
    modal.success({
      title: '临时密码已生成',
      width: 480,
      content: (
        <div>
          <p className="mb-2">
            请通过安全渠道将以下信息告知用户，首次登录后需修改密码：
          </p>
          <p className="mb-2">
            工号：
            <Typography.Text copyable>{data.userNo || '-'}</Typography.Text>
          </p>
          <p className="mb-2">
            临时密码：
            <Typography.Text strong copyable>
              {data.temporaryPassword || '-'}
            </Typography.Text>
          </p>
          <p className="mb-0">有效期至：{formatDateTime(data.expiresAt)}</p>
        </div>
      ),
    });
  };
};
