---
title: 部署指南
---

# 部署指南

本指南将介绍如何将你的 VitePress 站点部署到不同的托管平台。

## 🚀 极速部署 (一键部署)

如果你想快速体验，可以使用以下平台的一键部署功能：

- **EdgeOne Pages**: [立即部署](https://console.cloud.tencent.com/edgeone/pages/new) (连接 GitHub 即可)
- **Vercel**: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2F01mvp%2Fvitepress-template)
- **Netlify**: [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/01mvp/vitepress-template)

---

## 1. 构建项目

在部署之前，你首先需要构建项目生成静态文件：

```bash
# 使用 bun
bun run docs:build

# 或使用 npm
npm run docs:build
```

构建完成后，生成的静态文件位于 `docs/.vitepress/dist` 目录。

---

## 2. 部署平台

::: tabs

== 腾讯云 EdgeOne

腾讯云 EdgeOne (边缘安全加速平台) 提供了强大的静态页面托管服务 (EdgeOne Pages)，非常适合部署 VitePress 站点。

### 方式一：连接 GitHub 自动部署 (推荐)

1. 在 EdgeOne 控制台新建项目，选择 **连接 Git 仓库**。
2. 授权 GitHub 并选择你的文档仓库。
3. 配置构建参数：
    - **构建命令**: `npm run docs:build`
    - **输出目录**: `docs/.vitepress/dist`
4. 点击 **部署**。

### 方式二：使用 CLI 部署

如果你喜欢在终端操作，可以使用 [EdgeOne CLI](https://www.npmjs.com/package/edgeone) 快速部署（参考 [EdgeOne CLI 官方文档](https://pages.edgeone.ai/zh/document/edgeone-cli)）：

```bash
# 安装并登录
npx edgeone login

# 部署静态文件
npx edgeone pages deploy --dir docs/.vitepress/dist
```

== Vercel

Vercel 是托管 VitePress 站点的首选平台之一，配置简单且性能卓越。

### 方式一：连接 Git 仓库 (推荐)

1. 登录 [Vercel](https://vercel.com)。
2. 点击 **Add New** -> **Project**。
3. 导入你的 GitHub 仓库。
4. Vercel 会自动检测到 VitePress 项目。
5. 确保 **Output Directory** 设置为 `docs/.vitepress/dist`。
6. 点击 **Deploy**。

### 方式二：使用 Vercel CLI

```bash
# 安装并部署
npx vercel deploy --prod --dir docs/.vitepress/dist
```

== Netlify

Netlify 同样是优秀的静态站点托管选择。

### 方式一：连接 Git 仓库 (推荐)

1. 登录 [Netlify](https://www.netlify.com/)。
2. 点击 **Add new site** -> **Import an existing project**。
3. 连接 GitHub 并选择仓库。
4. 配置构建：
    - **Build command**: `npm run docs:build`
    - **Publish directory**: `docs/.vitepress/dist`
5. 点击 **Deploy site**。

### 方式二：使用 Netlify CLI

```bash
# 安装并部署
npx netlify deploy --prod --dir docs/.vitepress/dist
```

== Cloudflare Pages

Cloudflare Pages 提供极速的全球分发和简单的部署流程。

### 方式一：连接 Git 仓库 (推荐)

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**。
3. 选择仓库并配置构建：
    - **Framework preset**: `VitePress`
    - **Build command**: `npm run docs:build`
    - **Build output directory**: `docs/.vitepress/dist`
4. 点击 **Save and Deploy**。

### 方式二：使用 Wrangler CLI

```bash
# 使用 Wrangler 部署
npx wrangler pages deploy docs/.vitepress/dist
```

== GitHub Pages

你可以使用 GitHub Actions 自动将站点部署到 GitHub Pages。

1. 在 GitHub 仓库的 **Settings** -> **Pages** 中，将 **Source** 设置为 **GitHub Actions**。
2. 在项目根目录创建 `.github/workflows/deploy.yml`（本模板已包含示例，可参考下方）。
3. 每次 push 到 `main` 分支都会自动触发部署。

:::

## 3. GitHub Actions 示例

如果你想自定义 GitHub Actions 部署流程，可以参考以下配置：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run docs:build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## 4. 常见问题

### 404 错误
如果在刷新页面时出现 404，请确保托管平台已正确配置单页应用 (SPA) 的回退路由，或者你的 VitePress 生成的是全量静态 HTML（默认情况）。

### 缓存刷新
在使用 CDN 加速（如 EdgeOne）时，更新部署后可能需要几分钟才能在全球节点生效。你可以在各平台控制台手动刷新缓存。
