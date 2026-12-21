import {
  ApartmentOutlined,
  BookOutlined,
  FileOutlined,
  FileSearchOutlined,
  FileTextOutlined,
  HomeOutlined,
  MenuOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  SettingOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import routes from '@root/config/routes';
import { history, useAccess } from '@umijs/max';
import type { InputRef } from 'antd';
import { Empty, Input, Modal, Tooltip, Typography } from 'antd';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { HEADER_ACTION_BUTTON_CLASS } from './constants';

type MenuRoute = {
  path?: string;
  name?: string;
  icon?: string;
  access?: string;
  hideInMenu?: boolean;
  redirect?: string;
  component?: string;
  layout?: boolean;
  routes?: MenuRoute[];
};

type PageSearchItem = {
  path: string;
  name: string;
  group?: string;
  accessKey?: string;
};

/** 不参与搜索的路由 */
const IGNORED_PATHS = new Set(['/user/login', '/403']);

/** 页面图标（路由配置里的 icon 只给一级菜单用，这里按路径补充叶子页面图标） */
const PAGE_ICONS: Record<string, React.ReactNode> = {
  '/welcome': <HomeOutlined />,
  '/permission/user': <TeamOutlined />,
  '/permission/role': <SafetyCertificateOutlined />,
  '/permission/dept': <ApartmentOutlined />,
  '/system/menu': <MenuOutlined />,
  '/system/dict': <BookOutlined />,
  '/log/optLog': <FileTextOutlined />,
  '/log/loginLog': <FileSearchOutlined />,
  '/account/settings': <SettingOutlined />,
};

/** 把嵌套路由拍平成可搜索的页面列表 */
const collectPages = (
  list: MenuRoute[],
  parent?: { name: string; access?: string },
  result: PageSearchItem[] = [],
): PageSearchItem[] => {
  for (const route of list) {
    if (!route.path) {
      continue;
    }
    if (route.routes?.length) {
      const nextParent = route.name
        ? { name: route.name, access: route.access ?? parent?.access }
        : parent;
      collectPages(route.routes, nextParent, result);
      continue;
    }
    if (
      !route.name ||
      route.redirect ||
      route.path.includes('*') ||
      IGNORED_PATHS.has(route.path)
    ) {
      continue;
    }
    result.push({
      path: route.path,
      name: route.name,
      group: parent?.name,
      accessKey: route.access ?? parent?.access,
    });
  }
  return result;
};

const HeaderSearch: React.FC = () => {
  const access = useAccess();
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<InputRef>(null);

  const pages = useMemo(() => collectPages(routes as MenuRoute[]), []);

  /** 按权限过滤可搜索页面 */
  const availablePages = useMemo(() => {
    const accessMap = access as Record<string, boolean> | undefined;
    return pages.filter((page) =>
      page.accessKey ? Boolean(accessMap?.[page.accessKey]) : true,
    );
  }, [pages, access]);

  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredPages = useMemo(() => {
    if (!normalizedKeyword) {
      return availablePages;
    }
    return availablePages.filter(
      (page) =>
        page.name.toLowerCase().includes(normalizedKeyword) ||
        page.path.toLowerCase().includes(normalizedKeyword) ||
        (page.group?.toLowerCase().includes(normalizedKeyword) ?? false),
    );
  }, [availablePages, normalizedKeyword]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalizedKeyword, open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [open]);

  /** 全局快捷键：Ctrl / ⌘ + K 打开搜索 */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setKeyword('');
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeModal = () => {
    setOpen(false);
    setKeyword('');
  };

  const handleSelect = (item: PageSearchItem) => {
    closeModal();
    history.push(item.path);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) =>
        filteredPages.length ? (index + 1) % filteredPages.length : 0,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) =>
        filteredPages.length
          ? (index - 1 + filteredPages.length) % filteredPages.length
          : 0,
      );
    } else if (event.key === 'Enter') {
      const target = filteredPages[activeIndex];
      if (target) {
        event.preventDefault();
        handleSelect(target);
      }
    }
  };

  const renderHighlight = (text: string) => {
    if (!normalizedKeyword) {
      return text;
    }
    const index = text.toLowerCase().indexOf(normalizedKeyword);
    if (index < 0) {
      return text;
    }
    return (
      <>
        {text.slice(0, index)}
        <span className="font-semibold text-primary">
          {text.slice(index, index + normalizedKeyword.length)}
        </span>
        {text.slice(index + normalizedKeyword.length)}
      </>
    );
  };

  return (
    <>
      <Tooltip title="搜索页面（Ctrl / ⌘ + K）">
        <button
          type="button"
          aria-label="搜索页面"
          className={HEADER_ACTION_BUTTON_CLASS}
          onClick={() => {
            setKeyword('');
            setOpen(true);
          }}
        >
          <SearchOutlined />
        </button>
      </Tooltip>
      <Modal
        open={open}
        footer={null}
        closable={false}
        width={560}
        style={{ top: 96 }}
        destroyOnHidden
        styles={{ body: { padding: 0 } }}
        onCancel={closeModal}
      >
        <Input
          ref={inputRef}
          variant="borderless"
          size="large"
          allowClear
          prefix={<SearchOutlined />}
          placeholder="搜索页面名称或路径..."
          aria-label="搜索页面"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          onKeyDown={handleInputKeyDown}
          style={{ padding: '10px 16px' }}
        />
        <div className="max-h-[360px] overflow-y-auto p-2" role="listbox">
          {filteredPages.length === 0 ? (
            <div className="py-8">
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="未找到匹配的页面"
              />
            </div>
          ) : (
            filteredPages.map((item, index) => (
              <button
                type="button"
                key={item.path}
                role="option"
                aria-selected={index === activeIndex}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-md border-0 bg-transparent px-3 py-2 text-left transition-colors hover:bg-fill-tertiary ${
                  index === activeIndex
                    ? 'bg-primary-bg hover:bg-primary-bg'
                    : ''
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => handleSelect(item)}
              >
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-fill-quaternary text-sm text-text-secondary">
                  {PAGE_ICONS[item.path] ?? <FileOutlined />}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm leading-normal text-text-primary">
                    {renderHighlight(item.name)}
                  </span>
                  <span className="truncate text-xs leading-snug text-text-tertiary">
                    {item.group ? `${item.group} · ` : ''}
                    {item.path}
                  </span>
                </span>
                {index === activeIndex && (
                  <span className="shrink-0">
                    <Typography.Text keyboard>Enter</Typography.Text>
                  </span>
                )}
              </button>
            ))
          )}
        </div>
        <div className="flex items-center gap-4 border-t border-border-secondary px-4 py-2.5 text-xs text-text-tertiary [&>span]:inline-flex [&>span]:items-center [&>span]:gap-1">
          <span>
            <Typography.Text keyboard>↑</Typography.Text>
            <Typography.Text keyboard>↓</Typography.Text> 选择
          </span>
          <span>
            <Typography.Text keyboard>Enter</Typography.Text> 打开
          </span>
          <span>
            <Typography.Text keyboard>Esc</Typography.Text> 关闭
          </span>
        </div>
      </Modal>
    </>
  );
};

export default HeaderSearch;
