# 快速开始

01MVP VitePress Template 是一个为追求速度和简单性的开发者设计的文档模板。它基于 VitePress，提供了极速的开发体验和现代化的默认配置。

## 获取模板

### 方式一：直接 Clone (推荐)

```bash
git clone https://github.com/01mvp/vitepress-template.git my-docs
cd my-docs
```

### 方式二：下载 ZIP

直接点击 GitHub 仓库的 [Download ZIP](https://github.com/01mvp/vitepress-template/archive/refs/heads/main.zip) 按钮下载并解压。

## 安装依赖

我们推荐使用 [Bun](https://bun.sh) 或 [pnpm](https://pnpm.io) 来管理依赖，因为它们速度更快。

```bash
# 使用 Bun
bun install

# 使用 pnpm
pnpm install

# 使用 npm
npm install
```

## 启动开发环境

```bash
bun dev
# 或
npm run dev
```

启动后，访问 `http://localhost:5173` (或终端显示的端口) 即可看到文档站点。

## 目录结构

```
.
├── docs/
│   ├── .vitepress/        # 核心配置
│   │   ├── config.mts     # 站点配置 (标题、侧边栏等)
│   │   └── theme/         # 主题定制
│   ├── guide/             # 示例文档目录
│   ├── public/            # 静态资源 (图片、图标)
│   └── index.md           # 首页
├── scripts/               # 辅助脚本
├── package.json
└── README.md
```

## 编写文档

只需在 `docs` 目录下创建 Markdown 文件 (`.md`) 即可。

- `docs/hello.md` -> 路由 `/hello`
- `docs/guide/setup.md` -> 路由 `/guide/setup`

侧边栏会自动根据文件结构生成（因为我们默认启用了 `vitepress-sidebar` 插件）

## 让 AI 帮你修改必要的内容

当你打开这个项目时，请把下面的内容复制给 Cursor / Trae / Claude Code 等 AI 助手，AI 可以帮你快速完成项目的个性化配置。

```
## 🎯 项目初始化指令

请按照以下步骤帮助我初始化这个 VitePress 文档项目：

1.  **项目基础信息更新**：
    *   检查 `package.json`，询问我新的项目名称 (`name`)、描述 (`description`) 和作者 (`author`)，并进行更新。
    *   检查 `docs/.vitepress/config.mts`，更新站点的 `title` 和 `description`。

2.  **社交链接配置**：
    *   在 `docs/.vitepress/config.mts` 中找到 `socialLinks` 配置（如果没有请添加）。
    *   询问我的 GitHub 仓库地址和 Twitter/X 地址，并更新图标链接。

3.  **PWA 配置**：
    *   检查 `docs/.vitepress/config.mts` 中的 PWA 配置 (`VitePWA`)。
    *   将 `manifest` 中的 `name`, `short_name`, `description` 更新为我的项目信息。
    *   提醒我替换 `docs/public` 目录下的 `pwa-192x192.png` 和 `pwa-512x512.png` 图标。

4.  **清理示例内容**：
    *   询问是否需要保留 `docs/guide` 下的示例文件（如 `deploy.md`, `images.md`）。
    *   如果不需要，请帮我删除它们。

请一步步引导我完成以上操作。

```