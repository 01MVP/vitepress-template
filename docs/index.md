---
layout: home

hero:
  name: "01MVP VitePress Template"
  text: "专注内容创作的现代化文档模板"
  tagline: 简单、极速、开箱即用。基于 VitePress 构建，为开发者打造的最佳写作体验。
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 部署指南
      link: /guide/deploy-edgeone

features:
  - title: ⚡️ 极致性能
    details: 基于 Vite 的极速热更新 (HMR)，修改即刻生效，无需等待编译。
  - title: 📝 Markdown 优先
    details: 专注于写作本身，无需繁琐的配置。支持标准 Markdown 及扩展语法。
  - title: 🛠️ 开箱即用
    details: 预置自动化侧边栏、PWA 支持、Mermaid 图表等常用功能，拒绝折腾。
---

## 为什么选择这个模板？

在构建这个模板之前，我们尝试了市面上几乎所有的文档工具，但它们都有各自的痛点：

### 🚫 Fumadocs
- **问题**：太容易因为各种 Title 或格式报错。
- **体验**：报错信息非常不清晰，排查困难，打断写作心流。

### 🚫 Astro
- **问题**：学习曲线陡峭。
- **体验**：框架本身很棒，但作为文档工具安装和配置过于繁琐，不够直观。

### 🚫 Nextra
- **问题**：依赖老旧的 Next.js Page Router。
- **体验**：使用逻辑不够直观，维护成本较高。

### 🚫 VuePress
- **问题**：架构较重。
- **体验**：虽然生态丰富，但对于追求极致速度和轻量化的项目来说，显得有些臃肿。

### ✅ VitePress (本模板核心)
- **用起来太爽了！！！** 🚀
- **响应非常快**：基于 Vite，热更新速度极快，几乎无感。
- **零报错**：直接写 Markdown，没有莫名其妙的构建错误。
- **无强制 Front Matter**：不需要给每个文件强制写 title，自由度极高。


## 快速开始

```bash
# Clone 本仓库
git clone https://github.com/01mvp/vitepress-template.git my-docs

# 进入目录
cd my-docs

# 安装依赖
bun install # 或 npm install

# 启动开发服务器
bun dev
```
