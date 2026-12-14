export type ProjectCategoryId = 'game' | 'course' | 'interactive';

export interface ProjectCategory {
  id: ProjectCategoryId;
  label: string;
  subtitle: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategoryId;
  badge: string;
  summary: string;
  highlights: string[];
  pagesUrl: string;
  repoUrl: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    id: 'game',
    label: '游戏汉化与跨端移植',
    subtitle: 'GBA / PS2 经典作品的简体中文汉化补丁与现代引擎移植工程（纯源码、补丁与技术记录，不含原版 ROM / ISO）',
  },
  {
    id: 'course',
    label: '开源教材与课程笔记',
    subtitle: '围绕 AI 应用开发、规格驱动开发（SDD）与 LangGraph 智能体的系统讲义与可运行代码库',
  },
  {
    id: 'interactive',
    label: '互动专题',
    subtitle: '纯静态前端构建的专题交互体验站点',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chobits-gba-zh',
    name: '人形电脑天使心｜GBA 简体中文汉化',
    category: 'game',
    badge: 'GBA · v0.9.6',
    summary:
      'GBA《ちょびっツ ～アタシだけのヒト～》（AOCJ / CHOBITS-MMV1）简体中文汉化，提供 IPS 差分补丁、一键打补丁工具与汉化过程技术记录。',
    highlights: ['IPS 差分补丁', '一键打补丁工具', '逆向技术记录'],
    pagesUrl: 'https://whitsats.github.io/chobits-gba-zh/',
    repoUrl: 'https://github.com/whitsats/chobits-gba-zh',
    featured: true,
  },
  {
    id: 'chobits-gba-port',
    name: '人形电脑天使心｜GBA → Godot 4 移植',
    category: 'game',
    badge: 'Godot 4.7 · 安卓 / 桌面',
    summary:
      '将 GBA 汉化版的剧本 VM 解码、日程养成、十结局阈值、小游戏、CG 鉴赏与存档系统完整重建为 Godot 4 触控工程，桌面与安卓共用同一套场景树。',
    highlights: ['剧本 VM 解码', '十结局养成状态机', '安卓触控外壳'],
    pagesUrl: 'https://whitsats.github.io/chobits-gba-port/',
    repoUrl: 'https://github.com/whitsats/chobits-gba-port',
  },
  {
    id: 'chobits-ps2-zh',
    name: '人形电脑天使心｜PS2 简体中文汉化',
    category: 'game',
    badge: 'PS2 · v1.0',
    summary:
      'PS2 日版《ちょびっツ ～ちぃだけのヒト～》（SLPM-65255）全文本汉化工程：13,012 条文本、1,257 个字模，附译文、构建器、xdelta 差分补丁与补丁器。',
    highlights: ['13,012 条文本', '1,257 字模', 'xdelta 差分补丁'],
    pagesUrl: 'https://whitsats.github.io/chobits-ps2-zh/',
    repoUrl: 'https://github.com/whitsats/chobits-ps2-zh',
  },
  {
    id: 'chobits-ps2-port',
    name: '人形电脑天使心｜PS2 → WebGAL 与安卓移植',
    category: 'game',
    badge: 'WebGAL 4.6.6 · Android',
    summary:
      'PS2《人形电脑天使心》跨端移植工程：ELF 控制流与日程状态机还原、Real-ESRGAN 4× 超分画面、60fps RIFE 视频、SPU2 音序重建与移动端适配。',
    highlights: ['Real-ESRGAN 4× 超分', '60fps RIFE 视频', 'SPU2 音序重建'],
    pagesUrl: 'https://whitsats.github.io/chobits-ps2-port/',
    repoUrl: 'https://github.com/whitsats/chobits-ps2-port',
    featured: true,
  },
  {
    id: 'is-pure-zh',
    name: 'I"s Pure｜PS2 简体中文汉化',
    category: 'game',
    badge: 'PS2 · v7.4',
    summary:
      'PS2《I"s Pure》（SLPM-66570）简体中文汉化补丁，基于百度贴吧 IS 吧与 QQ 群前辈 2011–2023 年人工翻译成果完成全剧本重译、系统菜单汉化与字库修补。',
    highlights: ['全剧本重译', '字库与标点精修', '原机可运行'],
    pagesUrl: 'https://whitsats.github.io/is-pure-zh/',
    repoUrl: 'https://github.com/whitsats/is-pure-zh',
  },
  {
    id: 'is-pure-port',
    name: 'I"s Pure｜WebGAL 与安卓移植',
    category: 'game',
    badge: 'WebGAL · Android',
    summary:
      '将 PS2 版《I"s Pure》的场景、演出与流程自动化转换为 WebGAL 工程并封装安卓离线外壳，提供转换脚本、验收脚本与上游引擎源码补丁。',
    highlights: ['场景演出自动转换', '验收脚本', '引擎源码补丁'],
    pagesUrl: 'https://whitsats.github.io/is-pure-port/',
    repoUrl: 'https://github.com/whitsats/is-pure-port',
  },
  {
    id: 'ai-dev-textbook',
    name: 'AI 应用开发就业实战：从语法地基到 Offer',
    category: 'course',
    badge: '10 篇 69 章 · 教材',
    summary:
      '面向就业的 AI 应用开发教材：10 大篇 69 章，配套六棵随章演进的可运行示例树，并内置把全书数字接进提交门禁的自动化对账工具链。',
    highlights: ['10 篇 69 章', '6 棵可运行示例树', '提交门禁对账'],
    pagesUrl: 'https://whitsats.github.io/ai-dev-textbook/',
    repoUrl: 'https://github.com/whitsats/ai-dev-textbook',
    featured: true,
  },
  {
    id: 'sdd-course',
    name: 'SDD（规格驱动开发）实战精修课',
    category: 'course',
    badge: '13 节讲义 · CI 门禁',
    summary:
      '先规格后代码，让 AI 编码有章可循：包含 13 节讲义、3 个由浅入深的递进实战案例、完整真实产物与可直接接入 CI 的自动化检查脚本。',
    highlights: ['13 节讲义', '3 个递进案例', 'CI 门禁脚本'],
    pagesUrl: 'https://whitsats.github.io/sdd-course/',
    repoUrl: 'https://github.com/whitsats/sdd-course',
  },
  {
    id: 'langgraph-agent-course',
    name: 'LangChain + LangGraph 智能体开发教程',
    category: 'course',
    badge: '14 章 · 14 示例',
    summary:
      '从 Chain 到 Graph、从单 Agent 到多 Agent 的工程化智能体教程：14 章讲义搭配 14 个可直接运行的 Python 示例，并附 CrewAI 毕业项目重写案例。',
    highlights: ['14 章实战讲义', '14 个可跑示例', 'CrewAI 综合案例'],
    pagesUrl: 'https://whitsats.github.io/langgraph-agent-course/',
    repoUrl: 'https://github.com/whitsats/langgraph-agent-course',
  },
  {
    id: 'changzheng-memorial',
    name: '长征纪念 · 1921—1949 大事件时间轴',
    category: 'interactive',
    badge: '交互地图 · GPL-3.0',
    summary:
      '纯静态交互地图站点，以《中国共产党简史》（2021 年版）为准整理 171 条史实事件，覆盖红军长征 33 个途经点、按年回溯与右上角域外大事联动。',
    highlights: ['171 条史实溯源', '33 个长征途经点', '域外大事小地图联动'],
    pagesUrl: 'https://whitsats.github.io/changzheng-memorial/',
    repoUrl: 'https://github.com/whitsats/changzheng-memorial',
    featured: true,
  },
];
