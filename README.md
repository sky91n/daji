# 妲己 · 云盘导航

粉色妲己主题的四网盘导航静态页，通过 GitHub Pages 部署。

线上地址：https://sky91n.github.io/daji/

## 页面结构

1. **四网盘导航**：百度网盘、夸克网盘、UC 网盘、中国移动云盘，点击整张卡片直达分享页（百度提取码 `8888`）。四盘卡片下方合并了一小条 **光遇辅助及教程** 入口，跳转至 GitHub 仓库 https://github.com/sky91n/sky-nav 。
2. **使用教程区**（`#tutorials`）：教程 01 光遇登录相关（华为 / 荣耀 / vivo / 苹果 / 九端登录），教程 02 基础使用说明。

## 文件说明

- `index.html`：页面结构与文案。
- `style.css`：粉色主题样式、桌面与移动端背景切换（`bg.jpg` / `bg-mobile.jpg`）。
- `app.js`：浮动爱心特效与鼠标/触摸交互反馈。

## 更新方法

修改文件后提交并推送到 `main` 分支，GitHub Pages 会自动重新部署。更新 CSS / JS 后可同步递增 `index.html` 中 `style.css?v=` 和 `app.js?v=` 的数字，避免旧缓存。
