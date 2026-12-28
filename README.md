# W'Blog (`whitsats.github.io`)

基于 [Astro 5](https://astro.build) 构建的个人博客与 GitHub Pages 项目导航站，通过 GitHub Actions 自动构建并部署至 https://whitsats.github.io/。

## 日常写作流程

1. 在 `src/content/posts/` 下新建 `<slug>.md`，文章地址为 `/post/<slug>/`。

```markdown
---
title: "文章标题"
summary: "文章列表和搜索结果中的简短介绍"
date: 2026-12-14T10:30:00+08:00
tags: ["AI Agent", "工程实践"]
published: true
unlisted: false
pinned: false
---

摘要内容……

<!-- more -->

正文内容（原生支持 Mermaid 代码块与 GitHub Callout 提示框）。
```

2. 文章配图放到 `public/post-images/`，Markdown 中使用 `/post-images/xxx.png` 引用。
3. `pinned` 控制置顶。`unlisted` 文章可以通过原链接阅读，公开列表、搜索、订阅和站点地图都会跳过它。仅在本地保存的草稿请使用 `published: false`。
4. 本地预览确认后，推送到 `main` 分支会触发 GitHub Actions 构建和发布。

## 维护首页和导航

- 在 `src/data/projects.ts` 维护项目和课程。`interactive` 和 `game` 分别对应游戏与互动、汉化与移植，`course` 纳入课程页。搜索会读取同一份数据。
- `icon` 选择项目图标，`edition` 标注汉化或移植版本，`feature` 用于首页推荐。
- 页头和浏览器图标共用 `public/images/mark.svg` 中的手写 w 和小鸟。更换图案时同步导出 `public/favicon.ico` 和 `public/apple-touch-icon.png`。
- 「关于我」的 `public/images/bird_sticker.png` 与 GitHub Profile 仓库的 `assets/bird_sticker.png` 使用同一张原图。首页星星按钮会打开 `src/components/StarGame.astro` 中的小游戏。

## 本地开发命令

```bash
pnpm install
pnpm dev      # 本地预览 http://localhost:4321
pnpm build    # 生产构建到 dist/
pnpm preview  # 预览构建产物
```

## 作者

- GitHub: [@whitsats](https://github.com/whitsats)
