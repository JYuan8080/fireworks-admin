import { Dropdown } from 'antd';
import type { DropDownProps } from 'antd/es/dropdown';
import { clsx } from 'clsx';
import React from 'react';

export type HeaderDropdownProps = {
  overlayClassName?: string;
  placement?:
    | 'bottomLeft'
    | 'bottomRight'
    | 'topLeft'
    | 'topCenter'
    | 'topRight'
    | 'bottomCenter';
} & Omit<DropDownProps, 'overlay'>;

const HeaderDropdown: React.FC<HeaderDropdownProps> = ({
  overlayClassName: cls,
  ...restProps
}) => {
  return (
    <Dropdown
      classNames={{
        root: clsx(
          'max-[575px]:w-full',
          '[&_.ant-dropdown-menu-item_.anticon]:inline-flex',
          '[&_.ant-dropdown-menu-item_.anticon]:items-center',
          '[&_.ant-dropdown-menu-submenu-title_.anticon]:inline-flex',
          '[&_.ant-dropdown-menu-submenu-title_.anticon]:items-center',
          '[&_.ant-dropdown-menu-submenu-title_.anticon]:text-text-secondary',
          cls,
        ),
      }}
      {...restProps}
    />
  );
};

export default HeaderDropdown;
