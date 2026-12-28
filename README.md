# 妲己 · 云盘导航

粉色妲己主题的四网盘导航静态页，通过 GitHub Pages 部署。

线上地址：https://sky91n.github.io/daji/

## 文件说明

- `index.html`：页面结构、四个网盘链接与分享文案（`window.SHARE_TEXTS`）。
- `style.css`：粉色主题样式、桌面与移动端背景切换（`bg.jpg` / `bg-mobile.jpg`）。
- `app.js`：复制链接/分享文案、浮动爱心特效与交互反馈。
- `bg.jpg`：桌面端裁切背景（2560×1440，人物居右、左侧留白给导航面板）。
- `bg-mobile.jpg`：移动端裁切背景（1080×1920，上方保留完整人物与狐耳）。
- `index.html` 中 `id="tutorials"` 的 `tutorial-section` 为预留教程区，可直接在 `tutorial-grid` 内修改或替换卡片补充教程内容。

## 更新网盘链接

修改 `index.html` 里卡片 `<a class="card-main" href="...">` 的地址、`data-copy` 链接，以及底部 `window.SHARE_TEXTS` 中的分享文案后，推送 `main` 分支即可自动部署。
