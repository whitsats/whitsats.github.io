---
title: "三个开源笔记仓库：AI 应用、SDD 与 LangGraph"
summary: "三个仓库各自适合谁、包含哪些笔记，以及从哪里开始跑第一个示例。"
date: 2026-09-26T16:49:21+08:00
tags: ["笔记仓库"]
published: true
unlisted: false
pinned: true
isPage: false
---

我把 AI 应用开发、SDD 和 LangGraph 的笔记与示例整理成了三个开源仓库。下面按学习目标介绍各自的内容，更多资料见[课程与讲义](/courses/)。

<!-- more -->

![三个笔记仓库总览](/post-images/hero.png)

## AI 应用开发教材（就业向）

![ai-dev-textbook](/post-images/repo-ai-dev-textbook.png)

面向就业的 AI 应用开发教材：10 篇 69 章，配套六棵可运行的示例树，还有一套把全书手写的数字接进提交门的"对账工具链"。

- 🎯 定位：看得懂的就业向教材，不是 API 文档翻译
- 🌲 结构：10 大篇 · 69 章 · 六棵示例树随章演进
- ✅ 质量：数字可对账、代码可运行、提交可门禁

[源码仓库](https://github.com/whitsats/ai-dev-textbook)　[在线阅读](https://whitsats.github.io/ai-dev-textbook/)

## SDD（规格驱动开发）实战精修课

![sdd-course](/post-images/repo-sdd-course.png)

规格驱动开发实战课：13 节讲义 + 3 个递进案例，全部附真实产物，门禁脚本可以直接接进 CI。

- 📐 理念：先规格后代码，让 AI 编码有章可循
- 🧪 案例：3 个由浅入深、层层递进的实战案例
- 🚦 门禁：可接入 CI 的自动化检查脚本

[源码仓库](https://github.com/whitsats/sdd-course)　[在线阅读](https://whitsats.github.io/sdd-course/)

## LangGraph 智能体开发教程

![langgraph-agent-course](/post-images/repo-langgraph-agent-course.png)

LangChain + LangGraph 智能体开发教程：14 章讲义 + 14 个可运行示例，附一个用于毕业项目重写的 CrewAI 案例工程。

- 🦜 链路：从 Chain 到 Graph，从单 Agent 到多 Agent
- ▶️ 示例：每章一个可直接 `python` 跑起来的示例
- 🎓 毕业项目：CrewAI 案例工程带你走完最后一公里

[源码仓库](https://github.com/whitsats/langgraph-agent-course)　[在线阅读](https://whitsats.github.io/langgraph-agent-course/)

## 怎么选？

| 你想…… | 推荐仓库 |
| --- | --- |
| 系统补齐 AI 应用开发知识栈、准备求职 | ai-dev-textbook |
| 学习用规格驱动的方式驾驭 AI 编码 | sdd-course |
| 上手智能体开发、吃透 LangGraph | langgraph-agent-course |

三个仓库互相独立，也互为表里：教材打底、课程立方法、教程练实战。欢迎 Star、提 Issue、提 PR。
