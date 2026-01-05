# 01MVP VitePress Template

一个基于 VitePress 的中文文档模板，专为追求极致速度和写作体验的开发者打造。

- [在线预览](https://vitepress-template.01mvp.cn)
- [在线预览-备用链接](vitepress-template-tau.vercel.app)

## 核心特性

- **自动化侧边栏**：自动扫描 `docs` 目录生成导航。
- **丰富插件集成**：Mermaid 流程图、任务列表、Tabs 选项卡、NProgress 进度条等。
- **PWA 支持**：可安装到桌面的离线体验。
- **一键部署**：完美支持腾讯云 EdgeOne Pages、Vercel、Netlify 等。
- **中文优化**：默认中文 UI 文案与搜索提示，详见 [中文优化](docs/guide/technical/chinese-optimizations.md)。

有关与其他工具（如 Notion, Astro, Nextra）的详细对比，请参阅 [工具对比](docs/guide/technical/comparison.md)。

## 一键部署

| 平台 | 部署按钮 |
| :--- | :--- |
| **EdgeOne** | [![](https://img.shields.io/badge/Deploy%20to-EdgeOne-blue?logo=tencent-cloud&logoColor=white)](https://console.cloud.tencent.com/edgeone/pages/new) |
| **Vercel** | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2F01mvp%2Fvitepress-template) |
| **Netlify** | [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/01mvp%2Fvitepress-template) |

## 快速开始

### 1. 获取模板

```bash
git clone https://github.com/01mvp/vitepress-template.git my-docs
cd my-docs
```

### 2. 安装依赖

推荐使用 Bun 

```bash
bun install
```

### 3. 启动开发

```bash
bun dev
```

## 部署

详细指南请参考 [部署文档](docs/guide/deploy.md)。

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
