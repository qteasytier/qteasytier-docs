# 全站丝滑动效设计方案

**日期**: 2026-05-03  
**状态**: 已确认，待实施

## 概述

为 EasyTier Pro 文档站添加全站范围的微妙克制动效，纯 CSS 实现，不引入额外依赖。

## 技术路线

- 纯 CSS transition / @keyframes，不引入 JS 动效库
- 所有样式写入 `src/styles/custom.css`
- 在 `astro.config.mjs` 注入 Astro ViewTransitions 组件
- 所有动效包裹在 `@media (prefers-reduced-motion: no-preference)` 中

## 改动文件

| 文件 | 变更 |
|------|------|
| `src/styles/custom.css` | 写入全部动画样式 |
| `astro.config.mjs` | 注入 ViewTransitions 组件（head 方式） |

## 动效分层

### 第一层：交互微过渡
- 侧边栏链接 hover/active：颜色、背景色 transition 200ms
- 顶部导航按钮 hover：颜色、边框过渡
- Card / LinkCard hover：translateY(-2px) + box-shadow 增强
- 主题切换按钮：颜色过渡
- 搜索按钮/输入框 hover

### 第二层：入场动画
- Hero 标题/描述：fadeInUp 400ms
- CardGrid 卡片：staggered 依次淡入，间隔 50ms
- 主内容区 fadeIn 300ms

### 第三层：页面切换过渡
- Astro ViewTransitions 启用页面间交叉淡入淡出

### 第四层：可访问性
- 所有动效包裹在 `prefers-reduced-motion: no-preference` 中

## 缓动参数

| 用途 | 时长 | 缓动 |
|------|------|------|
| 微交互 transition | 150-200ms | ease-out |
| 入场动画 | 400-600ms | ease-out |
| 卡片上浮距离 | 2px-4px | - |
