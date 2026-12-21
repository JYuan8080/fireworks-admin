import { useModel } from '@umijs/max';
import { App, Button, List } from 'antd';
import React, { startTransition, useState } from 'react';
import { ChangePasswordModal } from '@/components';
import { PasswordStrength } from '@/constants/enums.gen';
import { redirectToLogin } from '@/utils/authToken';

type Unpacked<T> = T extends (infer U)[] ? U : T;

const passwordStrength = {
  [PasswordStrength.STRONG]: <span className="text-success">强</span>,
  [PasswordStrength.MEDIUM]: <span className="text-warning">中</span>,
  [PasswordStrength.WEAK]: <span className="text-error">弱</span>,
};

const SecurityView: React.FC = () => {
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const { initialState, setInitialState } = useModel('@@initialState');
  const { message } = App.useApp();

  /** 改密成功后后端会吊销全部会话，清理本地状态并回到登录页重新登录 */
  const handlePasswordChanged = () => {
    setChangePasswordOpen(false);
    message.success('密码修改成功，请使用新密码重新登录');
    startTransition(() => {
      setInitialState((s) => ({ ...s, currentUser: undefined }));
    });
    redirectToLogin();
  };

  const securityData = [
    {
      title: '账户密码',
      description: (
        <>
          当前密码强度：
          {
            passwordStrength[
              initialState?.currentUser?.passwordStrength ??
                PasswordStrength.MEDIUM
            ]
          }
        </>
      ),
      actions: [
        <Button
          key="Modify"
          type="link"
          onClick={() => setChangePasswordOpen(true)}
        >
          修改
        </Button>,
      ],
    },
    {
      title: '密保手机',
      description: initialState?.currentUser?.phone
        ? `已绑定手机：${initialState?.currentUser?.phone ?? ''}`
        : '未绑定手机',
      actions: [
        <Button key="Modify" type="link">
          修改
        </Button>,
      ],
    },
    // {
    //   title: '密保问题',
    //   description: '未设置密保问题，密保问题可有效保护账户安全',
    //   actions: [
    //     <Button key="Set" type="link">
    //       设置
    //     </Button>,
    //   ],
    // },
    {
      title: '备用邮箱',
      description: initialState?.currentUser?.email
        ? `已绑定邮箱：${initialState?.currentUser?.email}`
        : '未绑定邮箱',
      actions: [
        <Button key="Modify" type="link">
          修改
        </Button>,
      ],
    },
    // {
    //   title: 'MFA 设备',
    //   description: '未绑定 MFA 设备，绑定后，可以进行二次确认',
    //   actions: [
    //     <Button key="bind" type="link">
    //       绑定
    //     </Button>,
    //   ],
    // },
  ];

  return (
    <>
      <List<Unpacked<typeof securityData>>
        itemLayout="horizontal"
        dataSource={securityData}
        renderItem={(item) => (
          <List.Item actions={item.actions}>
            <List.Item.Meta title={item.title} description={item.description} />
          </List.Item>
        )}
      />
      <ChangePasswordModal
        open={changePasswordOpen}
        onCancel={() => setChangePasswordOpen(false)}
        onSuccess={handlePasswordChanged}
      />
    </>
  );
};

export default SecurityView;
