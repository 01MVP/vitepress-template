# 快速开始

## 简介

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

侧边栏会自动根据文件结构生成（如果启用了 `vitepress-sidebar`），或者你可以在 `.vitepress/config.mts` 中手动配置。
