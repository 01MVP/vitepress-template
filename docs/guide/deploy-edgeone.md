# 部署到腾讯云 EdgeOne

腾讯云 EdgeOne (边缘安全加速平台) 提供了强大的静态页面托管服务 (EdgeOne Pages)，非常适合部署 VitePress 站点。

## 1. 构建项目

首先，在本地构建你的文档项目：

```bash
# 使用 bun
bun run docs:build

# 或使用 npm
npm run docs:build
```

构建完成后，生成的静态文件位于 `docs/.vitepress/dist` 目录。

## 2. 使用 EdgeOne Pages 部署

### 方式一：通过控制台上传 (简单)

1. 登录 [腾讯云 EdgeOne 控制台](https://console.cloud.tencent.com/edgeone)。
2. 进入 **Pages (页面托管)** 服务。
3. 点击 **新建项目**。
4. 选择 **手动上传**。
5. 将 `docs/.vitepress/dist` 目录下的所有文件打包成 `zip` 压缩包。
6. 上传该 zip 包。
7. 等待部署完成，EdgeOne 会提供一个默认的访问域名。

### 方式二：连接 GitHub 自动部署 (推荐)

如果你的代码托管在 GitHub，可以使用 EdgeOne 的自动构建功能。

1. 在 EdgeOne 控制台新建项目，选择 **连接 Git 仓库**。
2. 授权 GitHub 并选择你的文档仓库。
3. 配置构建参数：
    - **构建命令**: `npm run docs:build` (或 `bun run docs:build`)
    - **输出目录**: `docs/.vitepress/dist`
    - **Node 版本**: 建议选择 `18` 或更高。
4. 点击 **部署**。

以后每次 push 代码到仓库，EdgeOne 都会自动触发构建并更新站点。

## 3. 常见问题

### 404 错误
如果在刷新页面时出现 404，通常是因为静态托管服务没有正确处理 SPA (单页应用) 路由。VitePress 默认生成静态 HTML，通常不会有问题。如果遇到，请确保 EdgeOne 配置中没有错误的重定向规则。

### 缓存问题
EdgeOne 默认有 CDN 加速，更新部署后可能需要几分钟才能在全球节点生效。如果想立即看到效果，可以在控制台手动刷新预热缓存。
