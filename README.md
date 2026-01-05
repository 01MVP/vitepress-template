# 01MVP VitePress Template

一个基于 VitePress 的中文文档模板，专为追求极致速度和写作体验的开发者打造。

[在线预览](https://vitepress-template.01mvp.com) (示例链接)

## 为什么选择这个模板？

我们更偏向 docs-as-code 的写作方式：本地 Markdown + Git 版本管理，并可以直接在 Cursor / Trae / Claude Code 里编辑。

下面是偏中立的工具对比（适用场景 / 取舍）：

- **Notion**: 适合非技术团队快速协作；取舍是本地 IDE/AI 编辑、版本化和目录化能力有限。
- **Fumadocs**: 适合严格结构化和类型约束；取舍是规则较多、出错定位成本较高。
- **Astro**: 适合追求强定制能力的站点；取舍是概念和配置更多。
- **Nextra**: 适合熟悉 Next 生态的人；取舍是与 Next 的路由/版本节奏耦合。
- **VuePress**: 适合偏 Vue 生态、重插件的项目；取舍是体量和配置成本相对更重。

**VitePress + 本模板更适合：**
- 🚀 **极速响应**：基于 Vite 的秒级热更新。
- 📝 **Markdown 友好**：无强制 Front Matter，写作负担低。
- 🧠 **IDE/AI 友好**：Cursor / Trae / Claude Code 里直接编辑，流程顺滑。
- 🇨🇳 **中文默认体验**：导航、搜索和 UI 文案已中文化。

## 核心特性

- **自动化侧边栏**：自动扫描 `docs` 目录生成导航。
- **丰富插件集成**：
  - Mermaid 流程图/时序图
  - Markdown 任务列表
  - Tabs 选项卡
  - NProgress 进度条
- **PWA 支持**：可安装到桌面的离线体验。
- **一键部署**：完美支持腾讯云 EdgeOne Pages。
- **中文优化**：默认中文 UI 文案与搜索提示，详见 [中文优化](docs/chinese-optimizations.md)。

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
