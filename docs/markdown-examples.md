# Markdown 示例

本模板支持标准的 Markdown 语法以及 VitePress 特有的扩展功能。

## 基础排版

**加粗**、*斜体*、`行内代码`、[链接](https://vitepress.dev)。

> 引用文本：VitePress is awesome!

## 列表

### 无序列表
- 项目 1
- 项目 2

### 有序列表
1. 第一步
2. 第二步

### 任务列表 (Task Lists)
- [ ] 待办事项 A
- [x] 已完成事项 B

## 代码块

```typescript
function hello(name: string) {
  console.log(`Hello, ${name}!`);
}
```

## 表格

| 名称 | 类型 | 描述 |
| :--- | :--- | :--- |
| title | string | 页面标题 |
| editLink | boolean | 是否显示编辑链接 |

## 自定义容器

::: info
这是一个信息提示块。
:::

::: tip
这是一个成功/提示块。
:::

::: warning
这是一个警告块。
:::

::: danger
这是一个危险/错误块。
:::

## 选项卡 (Tabs)

::: tabs
== npm
```bash
npm install
```
== yarn
```bash
yarn install
```
== bun
```bash
bun install
```
:::

## Mermaid 图表

```mermaid
graph TD;
    A[开始] --> B{判断};
    B -- 是 --> C[执行操作];
    B -- 否 --> D[结束];
```
