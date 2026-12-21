import { GridContent } from '@ant-design/pro-components';
import { Menu } from 'antd';
import React, { useLayoutEffect, useRef, useState } from 'react';
import BaseView from './components/base';
import BindingView from './components/binding';
import NotificationView from './components/notification';
import SecurityView from './components/security';

type SettingsStateKeys = 'base' | 'security' | 'binding' | 'notification';
type SettingsState = {
  mode: 'inline' | 'horizontal';
  selectKey: SettingsStateKeys;
};

const menuMap: Record<string, React.ReactNode> = {
  base: '基本设置',
  security: '安全设置',
  binding: '账号绑定',
  notification: '新消息通知',
};
const menuItems = Object.keys(menuMap).map((item) => ({
  key: item,
  label: menuMap[item],
}));

const SettingsContent: React.FC<{ selectKey: SettingsStateKeys }> = ({
  selectKey,
}) => {
  switch (selectKey) {
    case 'base':
      return <BaseView />;
    case 'security':
      return <SecurityView />;
    case 'binding':
      return <BindingView />;
    case 'notification':
      return <NotificationView />;
    default:
      return null;
  }
};

const Settings: React.FC = () => {
  const [initConfig, setInitConfig] = useState<SettingsState>({
    mode: 'inline',
    selectKey: 'base',
  });
  const dom = useRef<HTMLDivElement>(null);

  const resize = () => {
    requestAnimationFrame(() => {
      if (!dom.current) {
        return;
      }
      let mode: 'inline' | 'horizontal' = 'inline';
      const { offsetWidth } = dom.current;
      if (dom.current.offsetWidth < 641 && offsetWidth > 400) {
        mode = 'horizontal';
      }
      if (window.innerWidth < 768 && offsetWidth > 400) {
        mode = 'horizontal';
      }
      setInitConfig((prev) => ({
        ...prev,
        mode: mode as SettingsState['mode'],
      }));
    });
  };

  const resizeRef = useRef(resize);
  resizeRef.current = resize;

  useLayoutEffect(() => {
    const handler = () => resizeRef.current();
    window.addEventListener('resize', handler);
    handler();
    return () => {
      window.removeEventListener('resize', handler);
    };
  }, []);
  return (
    <GridContent>
      <div
        className="flex h-full w-full flex-col bg-surface py-4 md:flex-row [&_.ant-list-item]:py-3.5 [&_.ant-list-split_.ant-list-item:last-child]:border-b [&_.ant-list-split_.ant-list-item:last-child]:border-split"
        ref={(ref) => {
          if (ref) {
            dom.current = ref;
          }
        }}
      >
        <div className="w-full md:w-56 md:shrink-0 [&_.ant-menu-horizontal]:font-bold">
          <Menu
            mode={initConfig.mode}
            selectedKeys={[initConfig.selectKey]}
            onClick={({ key }) => {
              setInitConfig((prev) => ({
                ...prev,
                selectKey: key as SettingsStateKeys,
              }));
            }}
            items={menuItems}
          />
        </div>
        <div className="min-w-0 flex-1 p-10 md:px-10 md:py-2">
          <div className="mb-3 text-xl font-medium leading-7 text-text-primary">
            {menuMap[initConfig.selectKey]}
          </div>
          <SettingsContent selectKey={initConfig.selectKey} />
        </div>
      </div>
    </GridContent>
  );
};

export default Settings;
