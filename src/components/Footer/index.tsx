import React from 'react';

const ICP_NUMBER = '皖ICP备2026020947号';
const POLICE_NUMBER = '皖公网安备34112502000243号';

const linkClass =
  'inline-flex items-center gap-1 text-text-tertiary no-underline transition-colors hover:text-text-primary';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const yearRange =
    currentYear > 2024 ? `2024-${currentYear}` : String(currentYear);

  return (
    <footer className="flex flex-col items-center gap-1.5 bg-transparent px-6 py-4 text-center text-xs leading-normal text-text-tertiary">
      <p className="m-0">
        © {yearRange} Fireworks Technologies Inc. All rights reserved.
      </p>
      <p className="m-0 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>ICP备案/许可证号：</span>
        <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {ICP_NUMBER}
        </a>
        <a
          href="https://beian.mps.gov.cn/#/query/webSearch?code=34112502000243"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <img
            src="https://qcloudimg.tencent-cloud.cn/raw/eed02831a0e201b8d794c8282c40cf2e.png"
            alt="国徽"
            className="inline-block size-4 shrink-0"
          />
          <span>{POLICE_NUMBER}</span>
        </a>
      </p>
    </footer>
  );
};

export default Footer;
