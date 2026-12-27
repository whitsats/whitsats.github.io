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
  meta: string;
  summary: string;
  pagesUrl: string;
  repoUrl?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    id: 'game',
    label: '游戏汉化与跨端移植',
    subtitle: 'GBA / PS2 经典作品的简体中文汉化补丁与现代引擎移植工程，仓库不含原版 ROM / ISO。',
  },
  {
    id: 'course',
    label: '教材、讲义与求职指导',
    subtitle: 'AI 应用开发、Java 全栈、规格驱动开发（SDD）、LangGraph 智能体与简历面试资料站。',
  },
  {
    id: 'interactive',
    label: '互动专题与小游戏',
    subtitle: '纯静态前端构建的专题交互页与浏览器即玩小游戏。',
  },
];

export const PROJECTS: ProjectItem[] = [
  // 游戏汉化与跨端移植（6）
  {
    id: 'chobits-gba-zh',
    name: '人形电脑天使心｜GBA 简体中文汉化',
    category: 'game',
    meta: 'GBA · v0.9.6',
    summary: '日版 AOCJ 简体中文汉化，含 IPS 差分补丁、一键打补丁工具与逆向技术记录。',
    pagesUrl: 'https://whitsats.github.io/chobits-gba-zh/',
    repoUrl: 'https://github.com/whitsats/chobits-gba-zh',
  },
  {
    id: 'chobits-gba-port',
    name: '人形电脑天使心｜GBA → Godot 4 移植',
    category: 'game',
    meta: 'Godot 4 · 安卓 / 桌面',
    summary: '剧本 VM 解码、日程养成、十结局阈值、小游戏与安卓触控外壳重建工程。',
    pagesUrl: 'https://whitsats.github.io/chobits-gba-port/',
    repoUrl: 'https://github.com/whitsats/chobits-gba-port',
  },
  {
    id: 'chobits-ps2-zh',
    name: '人形电脑天使心｜PS2 简体中文汉化',
    category: 'game',
    meta: 'PS2 · v1.0',
    summary: 'SLPM-65255 全文本汉化（13,012 条文本、1,257 个字模），附 xdelta 补丁与构建器。',
    pagesUrl: 'https://whitsats.github.io/chobits-ps2-zh/',
    repoUrl: 'https://github.com/whitsats/chobits-ps2-zh',
  },
  {
    id: 'chobits-ps2-port',
    name: '人形电脑天使心｜PS2 → WebGAL 与安卓移植',
    category: 'game',
    meta: 'WebGAL 4.6.6 · Android',
    summary: 'ELF 控制流还原、Real-ESRGAN 4× 超分、60fps RIFE 视频、SPU2 音序重建与移动端适配。',
    pagesUrl: 'https://whitsats.github.io/chobits-ps2-port/',
    repoUrl: 'https://github.com/whitsats/chobits-ps2-port',
  },
  {
    id: 'is-pure-promo',
    name: 'I"s Pure｜简体中文汉化与移植宣传页',
    category: 'game',
    meta: 'Freebuff · 宣传页',
    summary: 'PS2《I"s Pure》汉化补丁 v7.4 与 WebGAL／安卓移植 v0.8 综合宣传页，收录全 16 章汉化历程、剧情介绍与技术文档。',
    pagesUrl: 'https://i-s-pure-btdbrh.freebuff.site/',
  },
  {
    id: 'is-pure-zh',
    name: 'I"s Pure｜PS2 简体中文汉化',
    category: 'game',
    meta: 'PS2 · v7.4',
    summary: 'SLPM-66570 简体中文汉化，基于贴吧与 QQ 群前辈 2011–2023 年翻译成果完成全剧本重译与字库精修。',
    pagesUrl: 'https://whitsats.github.io/is-pure-zh/',
    repoUrl: 'https://github.com/whitsats/is-pure-zh',
  },
  {
    id: 'is-pure-port',
    name: 'I"s Pure｜WebGAL 与安卓移植',
    category: 'game',
    meta: 'WebGAL · Android',
    summary: 'PS2 场景与演出自动转换脚本、验收脚本、引擎源码补丁与安卓离线运行外壳。',
    pagesUrl: 'https://whitsats.github.io/is-pure-port/',
    repoUrl: 'https://github.com/whitsats/is-pure-port',
  },

  // 教材、讲义与求职指导（5）
  {
    id: 'Project-models',
    name: 'Java + AI 全栈简历项目讲义站',
    category: 'course',
    meta: '20 课 · 60 图 · 10 Demo',
    summary: 'Java + AI 全栈简历项目通用模块讲义与 10 个可启动单场景微 Demo（8 Java / 2 Python）。',
    pagesUrl: 'https://whitsats.github.io/Project-models/',
    repoUrl: 'https://github.com/whitsats/Project-models',
  },
  {
    id: 'teaching-materials',
    name: '研发简历与面试指导',
    category: 'course',
    meta: 'Java 后端 · AI 应用方向',
    summary: '完整简历范本、JD 拆解、项目深挖与三套实战 Agent Skills。',
    pagesUrl: 'https://whitsats.github.io/teaching-materials/',
  },
  {
    id: 'ai-dev-textbook',
    name: 'AI 应用开发就业实战：从语法地基到 Offer',
    category: 'course',
    meta: '10 篇 69 章',
    summary: '面向就业的 AI 应用开发教材，配套六棵随章演进的可运行示例树与自动化对账工具链。',
    pagesUrl: 'https://whitsats.github.io/ai-dev-textbook/',
    repoUrl: 'https://github.com/whitsats/ai-dev-textbook',
  },
  {
    id: 'sdd-course',
    name: 'SDD（规格驱动开发）实战精修课',
    category: 'course',
    meta: '13 节讲义 · 3 案例',
    summary: '先规格后代码：13 节讲义、3 个递进实战案例与可直接接入 CI 的自动化门禁脚本。',
    pagesUrl: 'https://whitsats.github.io/sdd-course/',
    repoUrl: 'https://github.com/whitsats/sdd-course',
  },
  {
    id: 'langgraph-agent-course',
    name: 'LangChain + LangGraph 智能体开发教程',
    category: 'course',
    meta: '14 章 · 14 示例',
    summary: '从 Chain 到 Graph、从单 Agent 到多 Agent 的实战教程，附 CrewAI 毕业项目重写案例。',
    pagesUrl: 'https://whitsats.github.io/langgraph-agent-course/',
    repoUrl: 'https://github.com/whitsats/langgraph-agent-course',
  },

  // 互动专题与小游戏（4）
  {
    id: 'skill-draft-brawl',
    name: '选技大乱斗｜AI 拟人自走棋',
    category: 'interactive',
    meta: '自走棋 · 浏览器即玩',
    summary: '像素 2D 竖屏自动战斗自走棋，含 8 名大模型拟人选手、16 流派 164 张技能与 30 件宝物，支持星灯祈愿、试炼首领战、新手演练、8 首配乐与《放榜日》开场动画。',
    pagesUrl: 'https://whitsats.github.io/skill-draft-brawl/',
    repoUrl: 'https://github.com/whitsats/skill-draft-brawl',
  },
  {
    id: 'margin',
    name: '余白 · Margin｜三维漫步与胶片拍照',
    category: 'interactive',
    meta: 'Three.js · 浏览器即玩',
    summary: '程序化三维第一人称漫步体验，含海岬灯塔、雪夜小站、秋林庭院与云海风车四处场景，支持昼夜流转、环境音电台、胶片取景与本地相册。',
    pagesUrl: 'https://whitsats.github.io/margin/',
    repoUrl: 'https://github.com/whitsats/margin',
  },
  {
    id: 'neon-rift',
    name: '霓虹裂隙｜浏览器像素肉鸽',
    category: 'interactive',
    meta: 'Roguelike · 介绍页与在线游玩',
    summary: '六名大模型拟人主角、12 区裂隙远征与 60 层经典爬塔双模式，含 31 种可收编怪物、五大核心与 29 段演出。',
    pagesUrl: 'https://whitsats.github.io/neon-rift/',
    repoUrl: 'https://github.com/whitsats/neon-rift',
  },
  {
    id: 'changzheng-memorial',
    name: '长征纪念 · 1921—1949 大事件时间轴',
    category: 'interactive',
    meta: '交互地图 · GPL-3.0',
    summary: '以《中国共产党简史》为准整理 171 条史实事件，含红军长征 33 个途经点与同期域外大事联动。',
    pagesUrl: 'https://whitsats.github.io/changzheng-memorial/',
    repoUrl: 'https://github.com/whitsats/changzheng-memorial',
  },
];
