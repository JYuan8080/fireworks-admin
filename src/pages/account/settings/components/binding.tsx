import {
  AlipayOutlined,
  DingdingOutlined,
  WechatOutlined,
} from '@ant-design/icons';
import { Button, List } from 'antd';
import React from 'react';

const iconClass = 'block rounded-md text-[48px] leading-[48px]';

const bindingData = [
  {
    title: '绑定微信',
    description: '当前未绑定微信账号',
    actions: [
      <Button key="Bind" type="link">
        绑定
      </Button>,
    ],
    avatar: <WechatOutlined className={iconClass} />,
  },
  {
    title: '绑定支付宝',
    description: '当前未绑定支付宝账号',
    actions: [
      <Button key="Bind" type="link">
        绑定
      </Button>,
    ],
    avatar: <AlipayOutlined className={iconClass} />,
  },
  {
    title: '绑定钉钉',
    description: '当前未绑定钉钉账号',
    actions: [
      <Button key="Bind" type="link">
        绑定
      </Button>,
    ],
    avatar: <DingdingOutlined className={iconClass} />,
  },
];

const BindingView: React.FC = () => {
  return (
    <List
      itemLayout="horizontal"
      dataSource={bindingData}
      renderItem={(item) => (
        <List.Item actions={item.actions}>
          <List.Item.Meta
            avatar={item.avatar}
            title={item.title}
            description={item.description}
          />
        </List.Item>
      )}
    />
  );
};

export default BindingView;
