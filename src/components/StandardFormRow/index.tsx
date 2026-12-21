import { clsx } from 'clsx';
import React from 'react';

type StandardFormRowProps = {
  title?: string;
  last?: boolean;
  block?: boolean;
  grid?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
};
const StandardFormRow: React.FC<StandardFormRowProps> = ({
  title,
  children,
  last,
  block,
  grid,
  ...rest
}) => {
  const cls = clsx(
    'mb-4 flex w-full border-b border-dashed border-split pb-4',
    '[&_.ant-form-item]:mr-6 [&_.ant-form-item-label>label]:mr-0 [&_.ant-form-item-label>label]:text-text-primary',
    '[&_.ant-form-item-label]:p-0 [&_.ant-form-item-control]:p-0',
    '[&_.ant-form-item-label]:leading-8 [&_.ant-form-item-control]:leading-8',
    {
      'mb-0 border-none pb-0': last,
      '[&_.ant-form-item]:block [&_.ant-form-item_.ant-form-item-control]:block':
        block,
      '[&_.ant-form-item]:block [&_.ant-form-item_.ant-form-item-control]:block [&_.ant-form-item-label]:float-left':
        grid,
    },
  );
  return (
    <div className={cls} {...rest}>
      {title && (
        <div className="mr-6 flex-[0_0_auto] text-right text-sm text-text-primary">
          <span className="inline-block h-8 leading-8">{title}：</span>
        </div>
      )}
      <div className="min-w-0 flex-1 [&_.ant-form-item:last-child]:mr-0 [&_.ant-form-item:last-child]:block">
        {children}
      </div>
    </div>
  );
};
export default StandardFormRow;
