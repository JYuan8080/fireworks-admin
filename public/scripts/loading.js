/**
 * loading 占位
 * 解决首次加载时白屏的问题
 *
 * 本脚本位于 <head> 且同步执行，此时 <body> 里的 #root 还没解析出来，
 * 因此用 MutationObserver 等 #root 出现后再注入；React 挂载后内容被替换，占位自动消失。
 */
(() => {
  const LOADING_HTML = `
    <style>
      html,
      body,
      #root {
        height: 100%;
        margin: 0;
        padding: 0;
      }
      .loading-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
      }
      .loading-title {
        font-size: 1.1rem;
      }
      .loading-sub-title {
        margin-top: 20px;
        font-size: 1rem;
        color: #888;
      }
      .page-loading-warp {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 26px;
      }
      .ant-spin {
        color: #1890ff;
        font-size: 14px;
        line-height: 1.5;
        text-align: center;
      }
      .ant-spin-dot {
        position: relative;
        display: inline-block;
        width: 20px;
        height: 20px;
        font-size: 20px;
      }
      .ant-spin-dot-item {
        position: absolute;
        display: block;
        width: 9px;
        height: 9px;
        background-color: #1890ff;
        border-radius: 100%;
        transform: scale(0.75);
        transform-origin: 50% 50%;
        opacity: 0.3;
        animation: antSpinMove 1s infinite linear alternate;
      }
      .ant-spin-dot-item:nth-child(1) {
        top: 0;
        left: 0;
      }
      .ant-spin-dot-item:nth-child(2) {
        top: 0;
        right: 0;
        animation-delay: 0.4s;
      }
      .ant-spin-dot-item:nth-child(3) {
        right: 0;
        bottom: 0;
        animation-delay: 0.8s;
      }
      .ant-spin-dot-item:nth-child(4) {
        bottom: 0;
        left: 0;
        animation-delay: 1.2s;
      }
      .ant-spin-dot-spin {
        transform: rotate(45deg);
        animation: antRotate 1.2s infinite linear;
      }
      .ant-spin-lg .ant-spin-dot {
        width: 32px;
        height: 32px;
        font-size: 32px;
      }
      .ant-spin-lg .ant-spin-dot i {
        width: 14px;
        height: 14px;
      }
      @keyframes antSpinMove {
        to {
          opacity: 1;
        }
      }
      @keyframes antRotate {
        to {
          transform: rotate(405deg);
        }
      }
    </style>
    <div
      class="loading-wrap"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div class="page-loading-warp">
        <div class="ant-spin ant-spin-lg">
          <span class="ant-spin-dot ant-spin-dot-spin">
            <i class="ant-spin-dot-item"></i>
            <i class="ant-spin-dot-item"></i>
            <i class="ant-spin-dot-item"></i>
            <i class="ant-spin-dot-item"></i>
          </span>
        </div>
      </div>
      <div class="loading-title">正在加载资源</div>
      <div class="loading-sub-title">
        初次加载资源可能需要较多时间 请耐心等待
      </div>
    </div>
  `;

  const mount = () => {
    const root = document.getElementById('root');
    if (!root) {
      return false;
    }
    // 已有内容说明 React 已接管，无需再注入，直接结束监听
    if (root.innerHTML !== '') {
      return true;
    }
    root.innerHTML = LOADING_HTML;
    return true;
  };

  if (mount()) {
    return;
  }

  // 本脚本位于 <head>，执行时 <body> 里的 #root 通常还没解析出来。
  // 监听 DOM 变化，在 #root 出现的那一刻立即注入占位。
  const observer = new MutationObserver(() => {
    if (mount()) {
      observer.disconnect();
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  // 兜底：DOM 解析完成后不再需要监听
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      observer.disconnect();
    },
    { once: true },
  );
})();
