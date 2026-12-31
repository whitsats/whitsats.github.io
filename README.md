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
- 点首页笔记本上的蓝心或「关于我」里的「全机制霸」打开收藏架。选中的机器会摆到首页书堆上，点书堆可轮换。当前标签页用 `sessionStorage` 记住选择。机型和台词在 `src/components/ConsoleShelf.astro`，像素图在 `public/images/consoles.svg`。

## 博客彩蛋

- 在公开文章末尾点击小旗标记通关，再点一次撤销。归档标题旁的软盘显示进度，「随机下一关」只在未通关的公开文章里选。标记按文章路径保存在当前浏览器的 `localStorage`，禁用存储时只在站内切页期间保留。
- 「项目 → 汉化与移植」里的掌机、手柄和信封可以点，按 A 或点对话框翻页。小鸟的台词在 `src/components/EditionHeading.astro`。
- 在 404 页面点卡带，从最早的公开文章开始翻阅。点击页脚的版权信息播放 `src/components/Credits.astro` 中的片尾字幕。

## 背景音乐

点击页面右下角的小耳机展开播放器。点击播放或选曲后才加载音频，按歌单顺序循环。收起面板或站内切页时音乐会继续播放。刷新页面后保留音量，需要重新点击播放。

- 默认的《风过山丘》和《月下溪流》由 Sound 生成，经剪辑、响度调整后导出为 MP3。
- 新增曲目时，把可公开使用的 MP3 放在 `public/music/`，在 `src/data/music.ts` 的 `tracks` 数组里添加一项，例如 `{ title: '午后', src: '/music/afternoon.mp3' }`。
- 可选的 `subtitle` 显示在曲名下方，`scene` 选择白天（`day`）或夜晚（`night`）封面，`seconds` 用于加载前显示时长。将 `tracks` 设为空数组可隐藏播放器。

## 本地开发命令

```bash
pnpm install
pnpm dev      # 本地预览 http://localhost:4321
pnpm build    # 生产构建到 dist/
pnpm preview  # 预览构建产物
```

## 作者

- GitHub: [@whitsats](https://github.com/whitsats)
