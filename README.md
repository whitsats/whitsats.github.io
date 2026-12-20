# W'Blog (`whitsats.github.io`)

基于 [Astro 5](https://astro.build) 构建的个人博客与 GitHub Pages 项目导航站，通过 GitHub Actions 自动构建并部署至 https://whitsats.github.io/。

## 日常写作流程

1. 在 `src/content/posts/` 下新建 `<slug>.md`（文章最终 URL 为 `/post/<slug>/`）：

```markdown
---
title: "文章标题"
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
3. 如需增删「项目导航」页中的 GitHub Pages 卡片，编辑 `src/data/projects.ts`。
4. 提交并推送到 `main` 分支，GitHub Actions 将在约 1 分钟内自动完成构建与发布。

## 本地开发命令

```bash
pnpm install
pnpm dev      # 本地预览 http://localhost:4321
pnpm build    # 生产构建到 dist/
pnpm preview  # 预览构建产物
```

## 作者

- GitHub: [@whitsats](https://github.com/whitsats)
