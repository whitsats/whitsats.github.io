---
title: "我的 GitHub Pages 项目整理：游戏汉化、跨端移植与互动专题"
date: 2026-12-14T10:15:00+08:00
tags: ["开源项目"]
published: true
unlisted: false
pinned: true
isPage: false
---

> 整理一下近期发布到 GitHub Pages 的 7 个独立项目：包含 GBA / PS2 经典游戏的简体中文汉化与跨端移植工程，以及一个 1921—1949 长征纪念互动地图。每项均附在线主页与源码仓库入口。

<!-- more -->

## 🎮 一、游戏汉化与跨端移植（6 个）

以下 6 个项目按作品分为 3 组（原机汉化 + 现代引擎跨端移植）。各仓库均仅提供源码、差分补丁、转换脚本与技术记录，**不包含原版 ROM / ISO 或提取素材**。

### 1. 《人形电脑天使心》GBA 汉化 & Godot 4 移植

- **GBA 原机简体中文汉化（v0.9.6）**
  - 面向日版 `AOCJ / CHOBITS-MMV1` 的简体中文汉化，提供 IPS 差分补丁、一键打补丁工具与汉化过程技术记录。
  - 🌐 在线主页：[whitsats.github.io/chobits-gba-zh](https://whitsats.github.io/chobits-gba-zh/)　|　👉 仓库：[github.com/whitsats/chobits-gba-zh](https://github.com/whitsats/chobits-gba-zh)
- **GBA → Godot 4 安卓 / 桌面移植**
  - 基于 Godot 4.7.2 重建剧本 VM 解码、日程养成、十结局阈值、小游戏、CG 鉴赏与存档系统，桌面与安卓共用同一套场景树。
  - 🌐 在线主页：[whitsats.github.io/chobits-gba-port](https://whitsats.github.io/chobits-gba-port/)　|　👉 仓库：[github.com/whitsats/chobits-gba-port](https://github.com/whitsats/chobits-gba-port)

### 2. 《人形电脑天使心》PS2 汉化 & WebGAL / 安卓移植

- **PS2 原机简体中文汉化（v1.0）**
  - 日版 `SLPM-65255` 全文本汉化（13,012 条文本、1,257 个字模），提供译文、构建器、xdelta 差分补丁与补丁器。
  - 🌐 在线主页：[whitsats.github.io/chobits-ps2-zh](https://whitsats.github.io/chobits-ps2-zh/)　|　👉 仓库：[github.com/whitsats/chobits-ps2-zh](https://github.com/whitsats/chobits-ps2-zh)
- **PS2 → WebGAL 与安卓离线移植**
  - 涵盖 ELF 控制流与日程状态机还原、Real-ESRGAN 4× 超分画面、60fps RIFE 视频、SPU2 音序重建，以及 WebGAL 4.6.6 与 Android 离线外壳适配。
  - 🌐 在线主页：[whitsats.github.io/chobits-ps2-port](https://whitsats.github.io/chobits-ps2-port/)　|　👉 仓库：[github.com/whitsats/chobits-ps2-port](https://github.com/whitsats/chobits-ps2-port)

### 3. 《I"s Pure》PS2 汉化 & WebGAL / 安卓移植

- **综合宣传页（汉化 v7.4 + 移植 v0.8）**
  - 收录全 16 章汉化历程、作品剧情介绍与技术文档总览。
  - 🌐 在线宣传页：[i-s-pure-btdbrh.freebuff.site](https://i-s-pure-btdbrh.freebuff.site/)
- **PS2 原机简体中文汉化（v7.4）**
  - 日版 `SLPM-66570`（桂正和原作《I"s》改编），在百度贴吧 IS 吧与 QQ 群前辈 2011–2023 年人工翻译成果基础上完成全剧本重译、系统菜单汉化与字库修补。
  - 🌐 在线主页：[whitsats.github.io/is-pure-zh](https://whitsats.github.io/is-pure-zh/)　|　👉 仓库：[github.com/whitsats/is-pure-zh](https://github.com/whitsats/is-pure-zh)
- **PS2 → WebGAL 与安卓离线移植**
  - 记录并自动化将 PS2 版场景、演出和流程转换到 WebGAL 并通过安卓外壳离线运行，提供转换与验收脚本及上游引擎源码补丁。
  - 🌐 在线主页：[whitsats.github.io/is-pure-port](https://whitsats.github.io/is-pure-port/)　|　👉 仓库：[github.com/whitsats/is-pure-port](https://github.com/whitsats/is-pure-port)

---

## 🗺️ 二、互动专题（1 个）

### 长征纪念 · 1921—1949 大事件时间轴

纯静态交互地图站点（GPL-3.0）：以《中国共产党简史》（2021 年版）为准整理 171 条史实事件，覆盖红军长征（瑞金至会宁 33 个途经点）、遵义会议、抗日战争与开国大典；支持时间轴播放、按年回溯、点地溯源，以及右上角同期域外大事小地图联动。

🌐 在线访问：[whitsats.github.io/changzheng-memorial](https://whitsats.github.io/changzheng-memorial/)　|　👉 仓库：[github.com/whitsats/changzheng-memorial](https://github.com/whitsats/changzheng-memorial)

---

## 📑 快速索引

| 项目 | 类别 | 在线主页 | 源码仓库 |
| :--- | :--- | :--- | :--- |
| 人形电脑天使心（GBA 汉化 v0.9.6） | 游戏汉化 | [Pages](https://whitsats.github.io/chobits-gba-zh/) | [chobits-gba-zh](https://github.com/whitsats/chobits-gba-zh) |
| 人形电脑天使心（GBA → Godot 4） | 跨端移植 | [Pages](https://whitsats.github.io/chobits-gba-port/) | [chobits-gba-port](https://github.com/whitsats/chobits-gba-port) |
| 人形电脑天使心（PS2 汉化 v1.0） | 游戏汉化 | [Pages](https://whitsats.github.io/chobits-ps2-zh/) | [chobits-ps2-zh](https://github.com/whitsats/chobits-ps2-zh) |
| 人形电脑天使心（PS2 → WebGAL/安卓） | 跨端移植 | [Pages](https://whitsats.github.io/chobits-ps2-port/) | [chobits-ps2-port](https://github.com/whitsats/chobits-ps2-port) |
| I"s Pure（汉化与移植综合宣传页） | 宣传专题 | [宣传页](https://i-s-pure-btdbrh.freebuff.site/) | — |
| I"s Pure（PS2 汉化 v7.4） | 游戏汉化 | [Pages](https://whitsats.github.io/is-pure-zh/) | [is-pure-zh](https://github.com/whitsats/is-pure-zh) |
| I"s Pure（PS2 → WebGAL/安卓） | 跨端移植 | [Pages](https://whitsats.github.io/is-pure-port/) | [is-pure-port](https://github.com/whitsats/is-pure-port) |
| 长征纪念 · 1921—1949 大事件时间轴 | 互动专题 | [Pages](https://whitsats.github.io/changzheng-memorial/) | [changzheng-memorial](https://github.com/whitsats/changzheng-memorial) |

> 另外 3 个技术教材与课程站点（`ai-dev-textbook`、`sdd-course`、`langgraph-agent-course`）已单独整理在另一篇置顶文章：[我的三个开源笔记仓库：AI 教材 · SDD 课程 · LangGraph 教程](/post/my-note-repos/)。
