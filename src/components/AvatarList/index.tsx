import { Avatar, Tooltip } from 'antd';
import { clsx } from 'clsx';
import React from 'react';

export declare type SizeType = number | 'small' | 'default' | 'large';

export type AvatarItemProps = {
  tips: React.ReactNode;
  src: string;
  size?: SizeType;
  style?: React.CSSProperties;
  onClick?: () => void;
};

export type AvatarListProps = {
  Item?: React.ReactElement<AvatarItemProps>;
  size?: SizeType;
  maxLength?: number;
  excessItemsStyle?: React.CSSProperties;
  style?: React.CSSProperties;
  children:
    | React.ReactElement<AvatarItemProps>
    | React.ReactElement<AvatarItemProps>[];
};

const avatarSizeToClassName = (size?: SizeType | 'mini') =>
  clsx(
    'inline-block -ml-2 text-sm [&_.ant-avatar]:border [&_.ant-avatar]:border-border',
    {
      'size-10': size === 'large',
      'size-6': size === 'small',
      'size-5 [&_.ant-avatar]:size-5 [&_.ant-avatar]:leading-5 [&_.ant-avatar-string]:text-xs [&_.ant-avatar-string]:leading-[18px]':
        size === 'mini',
      'size-8': size !== 'large' && size !== 'small' && size !== 'mini',
    },
  );

const Item: React.FC<AvatarItemProps> = ({ src, size, tips, onClick }) => {
  const cls = avatarSizeToClassName(size);
  const avatar = tips ? (
    <Tooltip title={tips}>
      <Avatar
        src={src}
        size={size}
        className={onClick ? 'cursor-pointer' : undefined}
      />
    </Tooltip>
  ) : (
    <Avatar src={src} size={size} />
  );

  return (
    <li className={cls}>
      {onClick ? (
        <button
          type="button"
          className="cursor-pointer border-0 bg-transparent p-0"
          onClick={onClick}
        >
          {avatar}
        </button>
      ) : (
        avatar
      )}
    </li>
  );
};

const AvatarList: React.FC<AvatarListProps> & {
  Item: typeof Item;
} = ({ children, size, maxLength = 5, excessItemsStyle, ...other }) => {
  const numOfChildren = React.Children.count(children);
  const numToShow = Math.min(maxLength, numOfChildren);
  const childrenArray = React.Children.toArray(
    children,
  ) as React.ReactElement<AvatarItemProps>[];
  const childrenWithProps = childrenArray.slice(0, numToShow).map((child) =>
    React.cloneElement(child, {
      size,
    }),
  );
  if (numToShow < numOfChildren) {
    const cls = avatarSizeToClassName(size);
    childrenWithProps.push(
      <li key="exceed" className={cls}>
        <Avatar
          size={size}
          style={excessItemsStyle}
        >{`+${numOfChildren - maxLength}`}</Avatar>
      </li>,
    );
  }
  return (
    <div
      {...other}
      className="inline-block [&_ul]:ml-2 [&_ul]:inline-block [&_ul]:text-[0px]"
    >
      <ul> {childrenWithProps} </ul>
    </div>
  );
};

AvatarList.Item = Item;

export default AvatarList;
