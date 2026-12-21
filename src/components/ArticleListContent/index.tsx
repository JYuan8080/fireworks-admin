import { Avatar } from 'antd';
import dayjs from 'dayjs';
import React from 'react';

export type ArticleListContentProps = {
  data: {
    content?: React.ReactNode;
    updatedAt?: number;
    avatar?: string;
    owner?: string;
    href?: string;
  };
};

const ArticleListContent: React.FC<ArticleListContentProps> = ({
  data: { content, updatedAt, avatar, owner, href },
}) => {
  return (
    <div>
      <div className="max-w-[720px] leading-[22px]">{content}</div>
      <div className="mt-4 flex items-center gap-2 leading-[22px] text-text-secondary">
        <Avatar src={avatar} size="small" />
        <a href={href}>{owner}</a> 发布在 <a href={href}>{href}</a>
        <em className="not-italic text-text-quaternary max-[480px]:mt-2 max-[480px]:ml-0 max-[480px]:block">
          {dayjs(updatedAt).format('YYYY-MM-DD HH:mm')}
        </em>
      </div>
    </div>
  );
};

export default ArticleListContent;
