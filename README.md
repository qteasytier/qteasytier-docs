# QtEasyTier 官网源码库 | Official Website Source

**QtEasyTier项目地址 / Project Repository：**

QtEasyTier 项目在以下三个平台同步开源，您可以在自己熟悉的平台 fork 本项目

|   平台   | 开源地址                                                                                             |
|:--------:|:-----------------------------------------------------------------------------------------------------|
| 腾讯 CNB | [https://cnb.cool/myqfeng/qteasytier/qt-easy-tier](https://cnb.cool/myqfeng/qteasytier/qt-easy-tier) |
|  Gitee   | [https://gitee.com/qteasytier/qt-easy-tier](https://gitee.com/qteasytier/qt-easy-tier)               |
|  GitHub  | [https://github.com/qteasytier/qt-easy-tier](https://github.com/qteasytier/qt-easy-tier)             |

网站支持**简体中文**（默认）和 **English** 双语切换。

The website supports both **Simplified Chinese** (default) and **English**.

---

## 想为QtEasyTier的文档做贡献？ / Want to Contribute?

如果您想为文档做贡献，欢迎提交Pull Request，作者将感激不尽。

**重要提醒：提交 PR 请前往 [https://cnb.cool/myqfeng/qteasytier/qteasytier-docs](https://cnb.cool/myqfeng/qteasytier/qteasytier-docs) Gitee 不再支持文档的 PR 提交**

If you'd like to contribute to the documentation, pull requests are welcome and greatly appreciated.

### 文档目录 / Directory Structure

文档保存在`src/content/docs`目录下：

```
src/content/docs/
├── index.mdx              # 首页 (中文)
├── docs-home.md           # 文档首页 (中文)
├── instructions/          # "使用说明" — 使用方法
├── servers/               # "服务器指南" — 服务器部署与使用
├── using/                 # "部分使用场景" — 具体场景应用
├── other/                 # "其他" — 声明/许可/赞助等
└── en/                    # English translations (mirrors the above structure)
```

- 中文内容在根目录下直接编写；英文翻译在 `en/` 子目录中对应创建。
- Chinese content is placed directly under the root; English translations go into the `en/` subdirectory.

### 添加图片 / Adding Images

**所有文章图片统一存放在 `public/images/` 目录下**，按文章目录结构组织：

```
public/images/
├── instructions/
│   ├── simple-using/
│   ├── oneclick/
│   └── web-dashboard/
└── servers/
    ├── deploy-personal/
    ├── deploy-public/
    └── nat-traversal/
```

在文章中使用绝对路径引用图片：
```
![图片描述](/images/instructions/simple-using/add-network-1.png)
```

> 图片请使用有意义的英文命名，避免时间戳数字（如 `1770984181583.png`）或 QQ 截图默认命名。

**All article images are placed in `public/images/`** organized by article directory. Use absolute paths to reference them in both Chinese and English articles.

### 添加新文章 / Adding a New Article

1. 在对应目录下创建 `.md` 或 `.mdx` 文件
2. 在 `astro.config.mjs` 的 `sidebar` 中添加路由
3. 如需英文版本，在 `en/` 对应目录下创建翻译

Create files in the appropriate directory, add the route in `astro.config.mjs` sidebar, and create the English translation in `en/` if needed.

示例/Example：

```javascript
sidebar: [
  { slug: "docs-home" },
  {
    label: "使用说明",
    translations: { en: "Instructions" },
    items: [
      { slug: "instructions/install" },
      { slug: "instructions/simple-using" },
    ],
  },
  // ...
],
```

- **在未经作者允许的情况下请勿擅自添加目录**
- **Do not add new directories without the author's permission**

### 文章格式 / Article Format

文章必须包含 YAML Front Matter：

```yaml
---
title: 文章标题
---
```

- `title` 作为文章显示标题和侧边栏文字
- 正文从 **H2** 标题开始，勿写 H1
- Body content should start from **H2** level headings.

### 提交 PR 规范 / PR Guidelines

文章完成确认无误后提交 Pull Request 到 master 分支。

PR 应包含：
```markdown
### 修改/添加的文件 / Modified/Added Files
  1. xxx
  2. xxx
### 修改/添加的内容简述 / Brief Description
  1. xxx
  2. xxx
### 修改/添加的目的 / Purpose
  1. xxx
  2. xxx
```

> 英文翻译 PR 请注明是对中文原文的同步翻译。
> For English translation PRs, please indicate which Chinese article(s) the translation corresponds to.
docs
├── instructions   # 对应“使用说明”目录，主要是介绍QtEasyTier的使用方法
├── servers        # 对应“服务器指南”目录，主要是介绍QtEasyTier的服务器部署与使用方法
├── using          # 对应“部分使用场景”目录，主要是介绍QtEasyTier在具体场景下的使用
├── docs-home.md   # 对应“QtEasyTier 帮助文档”页面，是帮助文档的首页
```

如果你想修改已有文章，在对应目录下找到并修改即可，若是想添加图片，请将图片储存于文章目录的assets文件夹下，最好进行有意义的重命名。

如果你想添加新文章，请在对应目录下创建新的Markdown文件，同时根目录的`astro.config.mjs`文件中添加新文章的路由, 其格式如下( 直接修改源文件即可 )。

```javascript
  // 导航栏配置
  sidebar: [
    { slug: "docs-home" },
    {
      label: "使用说明",
      items: [
        "instructions/install",
        "instructions/simple-using",
        "instructions/oneclick",
      ],
    },
    {
      label: "服务器指南",
      items: [
        "servers/server-instruction",
        "servers/deploy-personal",
        "servers/deploy-public",
      ],
    },
    {
      label: "部分使用场景",
      items: ["using/mc"],
    },
    {
      label: "其他",
      items: [
        "other/donate", 
        "other/disclaimer"
      ],
    },
  ],
```

- **在未经作者允许的情况下请勿擅自添加目录**

### 文章格式

文章总体采用Markdown格式，但每个文章的开头都需要包含一个YAML Front Matter，其格式如下。

```yaml
---
title: 文章标题
---
```

该标题将作为文章的显示标题，同时也会作为侧边导航栏显示的文字，因此，文章无需在写大标题，若在文章中使用标题文字，应从**H2**开始。

### 提交 Pr 规范

文章完成并确认无误后，便可以提交 Pull Request 到 master 分支，作者将审核并合并。

Pr 应包含以下信息：
```markdown
### 修改/添加的文件
  1. xxx
  2. xxx
### 修改/添加的内容简述
  1. xxx
  2. xxx
### 修改/添加的目的
  1. xxx
  2. xxx
```
