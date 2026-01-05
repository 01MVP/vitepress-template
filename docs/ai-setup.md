# AI 助手配置指南

你好！我是你的 AI 编程助手。当你打开这个项目时，请把下面的内容复制给我，我可以帮你快速完成项目的个性化配置。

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
    *   询问是否需要保留 `docs/guide` 下的示例文件（如 `deploy-edgeone.md`, `getting-started.md`）。
    *   如果不需要，请帮我删除它们，并创建一个空的 `introduction.md`。

5.  **部署配置**：
    *   确认 `.github/workflows/deploy.yml` 是否存在。
    *   如果我要部署到 GitHub Pages，请确保该工作流配置正确。

请一步步引导我完成以上操作。
