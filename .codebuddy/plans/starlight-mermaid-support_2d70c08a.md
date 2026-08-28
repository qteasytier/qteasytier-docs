---
name: starlight-mermaid-support
overview: 为 QtEasyTier 文档站（Astro 5 + Starlight）集成 Mermaid 流程图渲染：安装 mermaid 依赖、在自定义 Head 组件中加入客户端渲染脚本（兼容 ViewTransitions 与暗色主题），并修正 subnet-proxy.md 中非标准的 mermaid 换行语法。
todos:
  - id: add-mermaid-dep
    content: 安装 mermaid 依赖并更新 package.json（pnpm add mermaid）
    status: completed
  - id: mermaid-script
    content: 在 Head.astro 新增 mermaid 客户端渲染脚本，兼容 ViewTransitions 与主题切换
    status: completed
    dependencies:
      - add-mermaid-dep
  - id: fix-mermaid-syntax
    content: 修正中英文 subnet-proxy.md 中 mermaid 的
    status: completed
---


## 用户需求
修复 QtEasyTier 文档网站中 Mermaid 流程图无法渲染的问题，使 `src/content/docs/instructions/subnet-proxy.md`（及对应英文版）中的 ` ```mermaid ``` ` 网络拓扑图正常显示为流程图。

## 产品概述
当前站点基于 Astro 5 + Starlight 0.37，未集成任何 Mermaid 渲染能力，` ```mermaid ``` ` 代码块被当作普通代码块展示（Starlight 默认行为），导致 `subnet-proxy.md` 第 11-25 行的拓扑图显示异常。

## 核心功能
- 全站支持 ` ```mermaid ``` ` 代码块的自动渲染为流程图/图表
- 渲染兼容站点的明暗主题切换（跟随 `data-theme` 自动切换图表主题）
- 渲染兼容站点的 View Transitions（`astro:after-swap` 后重新渲染，防止切换页面后图表丢失）
- 修复两处 Mermaid 源码中的非法换行标签 `</br>`（改为 `<br/>`），确保图表语法正确
- 渲染失败时降级展示原始代码，避免内容丢失



## 技术栈
- 沿用现有 Astro 5.6 + Starlight 0.37 + pnpm 技术栈
- 新增依赖：`mermaid`（^11.x，仅作为客户端运行时依赖）

## 实现方案
采用**纯客户端渲染 + 动态按需加载**方案，不引入构建期渲染（避免 remark-mermaidjs 依赖 playwright 下载浏览器导致的构建过重问题）。

核心思路：在 `src/components/override/Head.astro` 中新增一个**非 inline 的 `<script>`**（Astro 会将其打包），脚本运行时查找页面中的 mermaid 代码块，将其替换为渲染容器并调用 Mermaid 渲染。该方案无需改动构建管线，兼容 Astro 5 与 Starlight。

### 关键设计决策
1. **脚本必须为非 inline**：`is:inline` 脚本不会被 Vite 处理，`import('mermaid')` 无法解析；非 inline 脚本会被打包成独立 chunk。
2. **动态 import 按需加载**：mermaid 包体积较大（约 500KB gzip），仅当页面检测到 mermaid 代码块时才 `await import('mermaid')`，避免影响全站首屏性能。
3. **View Transitions 兼容**：注册 `astro:after-swap` 监听，页面切换后重新收集并渲染新 DOM 中的 mermaid 块。
4. **主题切换兼容**：复用项目中已有的 `document.documentElement.dataset.theme` 判断方式，用 `MutationObserver` 监听 `data-theme` 变化，切换后清空重渲染（`theme: 'dark' | 'default'`）。
5. **安全与降级**：文档内容为站点维护者编写的可信内容，设置 `securityLevel: 'loose'` 以启用 HTML 标签渲染（使 `<br/>` 正确换行）；渲染失败时 try/catch 兜底，恢复显示原始代码块。

### 脚本核心流程（写入 Head.astro）
- 查找 `document.querySelectorAll('pre > code.language-mermaid, pre > code[data-language="mermaid"]')`
- 对每个匹配项：提取 `code.textContent` 作为图源，用 `<div class="mermaid">` 替换整个 `<pre>`，并在 WeakMap/元素属性中保存图源（用于主题切换时重渲染）
- 初始化 `mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: isDark ? 'dark' : 'default' })`，调用 `mermaid.run({ nodes })` 渲染
- 监听 `astro:after-swap`（重新收集渲染）与 `data-theme` 变化（恢复图源后重渲染）
- 渲染异常时，将容器还原为原始 `pre > code` 结构并保留原代码文本

### 文档源码修正
`subnet-proxy.md` 与 `en/instructions/subnet-proxy.md` 中：
- `nodeA[EasyTier</br>10.144.144.1]` 与 `nodeB[EasyTier</br>10.144.144.2]` 的 `</br>` 改为 `<br/>`（`</br>` 非合法 HTML，会导致 Mermaid 标签渲染异常）

## 性能说明
- 首屏不加载 mermaid chunk，仅含 mermaid 的页面按需加载，其余页面零开销
- 渲染失败兜底 + 非空检查，避免无效 DOM 操作

## 目录结构
```
project-root/
├── package.json                       # [MODIFY] 新增 mermaid 依赖（pnpm add mermaid）
├── src/
│   ├── components/
│   │   └── override/
│   │       └── Head.astro             # [MODIFY] 新增非 inline mermaid 渲染脚本（打包后的独立 chunk）
│   ├── styles/
│   │   └── global.css                 # [MODIFY] 新增 .mermaid 容器样式（居中、横向滚动防溢出、暗色适配）
│   └── content/
│       └── docs/
│           ├── instructions/
│           │   └── subnet-proxy.md    # [MODIFY] 修正 mermaid 语法 </br> → <br/>
│           └── en/
│               └── instructions/
│                   └── subnet-proxy.md # [MODIFY] 修正 mermaid 语法 </br> → <br/>
```

## 实施注意事项
- 不要在 `Head.astro` 的粒子动画 inline 脚本中混入 mermaid 逻辑（inline 脚本无法解析动态 import）
- `astro.config.mjs` 无需改动（无构建期插件）
- 验证方式：`pnpm dev` 打开 subnet-proxy 页面确认流程图渲染、明暗主题切换、跨页面跳转（View Transitions）后图表仍正常；`pnpm build` 确认构建通过（纯客户端渲染，构建不依赖浏览器）
- 遵循项目约定，不新增目录；PR 提交至 master 分支


## Agent Extensions
### Skill
- **cnb-code-commit**
  - 用途：修复完成后提交代码变更并创建 PR，符合项目"PR 提交到 master 分支"的协作规范
  - 预期结果：生成包含修改文件列表与内容简述的提交，并创建指向 master 的 PR
