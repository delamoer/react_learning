# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React 学习项目，跟随黑马程序员 React 18 课程。只使用函数组件 + Hooks，不写 Class 组件。

## Commands

- `npm start` — 启动开发服务器 (localhost:3000)
- `npm test` — 运行测试 (Jest + React Testing Library, watch mode)
- `npm run build` — 生产构建

## Tech Stack

- React 19 + CRA (create-react-app)
- ESLint: react-app preset
- Testing: Jest + @testing-library/react

## Conventions

- 函数组件 + Hooks only，禁止 Class 组件
- 入口：`src/index.js` → `src/App.js`
- 样式：CSS 文件与组件同名放一起

## Architecture

项目是一个学习笔记站，侧边栏导航 + 右侧 demo 展示（效果 + 源码并排）。

```
src/
  App.js            # 主布局（侧边栏 + 内容区，useState 控制当前选中）
  config.js         # Demo 注册表，侧边栏从此读取模块列表
  components/       # 通用组件（DemoViewer, CodeBlock）
  demos/            # 按模块分文件夹，每个文件是一个独立 demo
    jsx/            # 模块1：JSX 基础
    components/     # 模块2：组件通信（待添加）
    hooks/          # 模块3：Hooks（待添加）
    redux/          # 模块4：Redux（待添加）
    router/         # 模块5：Router（待添加，届时重构导航为路由）
    advanced/       # 模块6：进阶 Hooks（待添加）
```

### 添加新 Demo 的步骤

1. 在 `src/demos/<模块>/` 下新建文件，导出 `{ ComponentName, code }`
2. 在 `src/config.js` 的对应模块 children 中注册
3. 完成，无需改其他文件

### Demo 文件格式

```jsx
function MyDemo() {
  return <div>效果内容</div>
}

const code = `源码字符串（显示在右侧代码区）`

export { MyDemo, code }
```
