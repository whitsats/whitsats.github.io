---
title: "我的游戏汉化、跨端移植与互动地图项目"
summary: "整理《人形电脑天使心》和《I’s Pure》的补丁与移植工程，附长征互动地图。"
date: 2026-12-14T10:15:00+08:00
tags: ["开源项目"]
published: true
unlisted: false
pinned: true
isPage: false
---

我把《人形电脑天使心》和《I’s Pure》的汉化补丁、移植工具按原机平台整理在一起，文末还记录了长征纪念互动地图。想找其他作品，可以直接看[全部项目](/projects/)。

<!-- more -->

## 游戏汉化与跨端移植

每个版本都有原机汉化和现代引擎移植两套工程。仓库仅提供源码、差分补丁、转换脚本与技术记录，**不包含原版 ROM / ISO 或提取素材**。

### 1. 《人形电脑天使心》GBA 汉化 与 Godot 4 移植

- **GBA 原机简体中文汉化（v0.9.6）**
  - 面向日版 `AOCJ / CHOBITS-MMV1` 的简体中文汉化，提供 IPS 差分补丁、一键打补丁工具与汉化过程技术记录。
  - [项目主页](https://whitsats.github.io/chobits-gba-zh/)　[源码仓库](https://github.com/whitsats/chobits-gba-zh)
- **GBA → Godot 4 安卓 / 桌面移植**
  - 基于 Godot 4.7.2 重建剧本 VM 解码、日程养成、十结局阈值、小游戏、CG 鉴赏与存档系统，桌面与安卓共用同一套场景树。
  - [项目主页](https://whitsats.github.io/chobits-gba-port/)　[源码仓库](https://github.com/whitsats/chobits-gba-port)

### 2. 《人形电脑天使心》PS2 汉化 与 WebGAL / 安卓移植

- **PS2 原机简体中文汉化（v1.0）**
  - 日版 `SLPM-65255` 全文本汉化（13,012 条文本、1,257 个字模），提供译文、构建器、xdelta 差分补丁与补丁器。
  - [项目主页](https://whitsats.github.io/chobits-ps2-zh/)　[源码仓库](https://github.com/whitsats/chobits-ps2-zh)
- **PS2 → WebGAL 与安卓离线移植**
  - 涵盖 ELF 控制流与日程状态机还原、Real-ESRGAN 4× 超分画面、60fps RIFE 视频、SPU2 音序重建，以及 WebGAL 4.6.6 与 Android 离线外壳适配。
  - [项目主页](https://whitsats.github.io/chobits-ps2-port/)　[源码仓库](https://github.com/whitsats/chobits-ps2-port)

### 3. 《I’s Pure》PS2 汉化 与 WebGAL / 安卓移植

- **综合宣传页（汉化 v7.4 + 移植 v0.8）**
  - 收录全 16 章汉化历程、作品剧情介绍与技术文档总览。
  - [项目主页](https://i-s-pure-btdbrh.freebuff.site/)
- **PS2 原机简体中文汉化（v7.4）**
  - 日版 `SLPM-66570`（桂正和原作《I"s》改编），在百度贴吧 IS 吧与 QQ 群前辈 2011–2023 年人工翻译成果基础上完成全剧本重译、系统菜单汉化与字库修补。
  - [项目主页](https://whitsats.github.io/is-pure-zh/)　[源码仓库](https://github.com/whitsats/is-pure-zh)
- **PS2 → WebGAL 与安卓离线移植**
  - 记录并自动化将 PS2 版场景、演出和流程转换到 WebGAL 并通过安卓外壳离线运行，提供转换与验收脚本及上游引擎源码补丁。
  - [项目主页](https://whitsats.github.io/is-pure-port/)　[源码仓库](https://github.com/whitsats/is-pure-port)

---

## 互动专题

### 长征纪念 · 1921—1949 大事件时间轴

纯静态交互地图站点（GPL-3.0）：以《中国共产党简史》（2021 年版）为准整理 171 条史实事件，覆盖红军长征（瑞金至会宁 33 个途经点）、遵义会议、抗日战争与开国大典；支持时间轴播放、按年回溯、点地溯源，以及右上角同期域外大事小地图联动。

[项目主页](https://whitsats.github.io/changzheng-memorial/)　[源码仓库](https://github.com/whitsats/changzheng-memorial)

更多内容见[游戏与互动](/projects/#interactive)和[汉化与移植](/projects/#game)。如果你想找我的编程讲义，可以读[三个开源笔记仓库](/post/my-note-repos/)。
