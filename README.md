# 01MVP VitePress Template

一个基于 VitePress 的现代化文档模板，专为追求极致速度和写作体验的开发者打造。

[在线预览](https://vitepress-template.01mvp.com) (示例链接)

## 为什么选择这个模板？

在构建这个模板之前，我们尝试了市面上几乎所有的文档工具，但它们都有各自的痛点：

- **Fumadocs**: 报错信息模糊，格式要求严格，容易打断心流。
- **Astro**: 框架优秀但配置繁琐，学习曲线较陡。
- **Nextra**: 依赖老旧的 Page Router，不够直观。
- **VuePress**: 架构较重，不够轻量。

**VitePress 的优势：**
- 🚀 **极速响应**：基于 Vite 的秒级热更新。
- 📝 **Markdown 友好**：无强制 Front Matter，专注写作。
- 🛠️ **零配置上手**：开箱即用的最佳实践配置。

## 核心特性

- **自动化侧边栏**：自动扫描 `docs` 目录生成导航。
- **丰富插件集成**：
  - Mermaid 流程图/时序图
  - Markdown 任务列表
  - Tabs 选项卡
  - NProgress 进度条
- **PWA 支持**：可安装到桌面的离线体验。
- **一键部署**：完美支持腾讯云 EdgeOne Pages。

## 一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2F01mvp%2Fvitepress-template)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/01mvp/vitepress-template)

[![](https://edgeone.ai/assets/images/logo.svg) **部署到 EdgeOne Pages**](https://console.cloud.tencent.com/edgeone/pages/new)

## 快速开始

### 1. 获取模板

```bash
git clone https://github.com/01mvp/vitepress-template.git my-docs
cd my-docs
```

### 2. 安装依赖

推荐使用 Bun 或 pnpm：

```bash
bun install
```

### 3. 启动开发

```bash
bun dev
```

## 部署

详细指南请参考 [部署文档](docs/guide/deploy-edgeone.md)。

### 腾讯云 EdgeOne

1. 构建：`bun run docs:build`
2. 将 `docs/.vitepress/dist` 目录部署到 EdgeOne Pages。

## 目录结构

```
.
├── docs/
│   ├── .vitepress/        # 配置中心
│   ├── guide/             # 示例文档
│   └── index.md           # 首页
├── scripts/               # 工具脚本
└── package.json
```

## License

MIT
