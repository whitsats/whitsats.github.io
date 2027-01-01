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
  edition?: string;
  icon?: 'dawnline' | 'orbit' | 'swords' | 'coast' | 'rift' | 'console' | 'map' | 'pad' | 'letter' | 'laptop' | 'case' | 'robot' | 'checklist' | 'graph';
  feature?: { title: string; subtitle: string };
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    id: 'interactive',
    label: '游戏与互动',
    subtitle: '在浏览器里玩一局，去山海间散步，飞进代码星系，或沿着地图回看历史。',
  },
  {
    id: 'game',
    label: '汉化与移植',
    subtitle: 'GBA 与 PS2 的简体中文补丁和移植工程。仓库不含原版 ROM 或 ISO。',
  },
  {
    id: 'course',
    label: '课程与讲义',
    subtitle: 'AI 应用开发、工程实践和求职准备。',
  },
];

export const PROJECTS: ProjectItem[] = [
  // 游戏汉化与跨端移植
  {
    id: 'chobits-gba-zh',
    icon: 'console',
    edition: '人形电脑天使心 · GBA',
    feature: { title: '人形电脑天使心', subtitle: 'GBA 简体中文汉化补丁' },
    name: '人形电脑天使心｜GBA 简体中文汉化',
    category: 'game',
    meta: 'GBA · v0.9.6',
    summary: '日版 AOCJ 简体中文汉化，含 IPS 差分补丁、一键打补丁工具与逆向技术记录。',
    pagesUrl: 'https://whitsats.github.io/chobits-gba-zh/',
    repoUrl: 'https://github.com/whitsats/chobits-gba-zh',
  },
  {
    id: 'chobits-gba-port',
    icon: 'console',
    edition: '人形电脑天使心 · GBA',
    name: '人形电脑天使心｜GBA → Godot 4 移植',
    category: 'game',
    meta: 'Godot 4 · 安卓 / 桌面',
    summary: '剧本 VM 解码、日程养成、十结局阈值、小游戏与安卓触控外壳重建工程。',
    pagesUrl: 'https://whitsats.github.io/chobits-gba-port/',
    repoUrl: 'https://github.com/whitsats/chobits-gba-port',
  },
  {
    id: 'chobits-ps2-zh',
    icon: 'pad',
    edition: '人形电脑天使心 · PS2',
    name: '人形电脑天使心｜PS2 简体中文汉化',
    category: 'game',
    meta: 'PS2 · v1.0',
    summary: 'SLPM-65255 全文本汉化（13,012 条文本、1,257 个字模），附 xdelta 补丁与构建器。',
    pagesUrl: 'https://whitsats.github.io/chobits-ps2-zh/',
    repoUrl: 'https://github.com/whitsats/chobits-ps2-zh',
  },
  {
    id: 'chobits-ps2-port',
    icon: 'pad',
    edition: '人形电脑天使心 · PS2',
    name: '人形电脑天使心｜PS2 → WebGAL 与安卓移植',
    category: 'game',
    meta: 'WebGAL 4.6.6 · Android',
    summary: 'ELF 控制流还原、Real-ESRGAN 4× 超分、60fps RIFE 视频、SPU2 音序重建与移动端适配。',
    pagesUrl: 'https://whitsats.github.io/chobits-ps2-port/',
    repoUrl: 'https://github.com/whitsats/chobits-ps2-port',
  },
  {
    id: 'is-pure-promo',
    icon: 'letter',
    edition: 'I’s Pure · PS2',
    name: 'I’s Pure｜简体中文汉化与移植宣传页',
    category: 'game',
    meta: 'Freebuff · 宣传页',
    summary: 'PS2《I’s Pure》汉化补丁 v7.4 与 WebGAL／安卓移植 v0.8 综合宣传页，收录全 16 章汉化历程、剧情介绍与技术文档。',
    pagesUrl: 'https://i-s-pure-btdbrh.freebuff.site/',
  },
  {
    id: 'is-pure-zh',
    icon: 'letter',
    edition: 'I’s Pure · PS2',
    name: 'I’s Pure｜PS2 简体中文汉化',
    category: 'game',
    meta: 'PS2 · v7.4',
    summary: 'SLPM-66570 简体中文汉化，基于贴吧与 QQ 群前辈 2011–2023 年翻译成果完成全剧本重译与字库精修。',
    pagesUrl: 'https://whitsats.github.io/is-pure-zh/',
    repoUrl: 'https://github.com/whitsats/is-pure-zh',
  },
  {
    id: 'is-pure-port',
    icon: 'letter',
    edition: 'I’s Pure · PS2',
    name: 'I’s Pure｜WebGAL 与安卓移植',
    category: 'game',
    meta: 'WebGAL · Android',
    summary: 'PS2 场景与演出自动转换脚本、验收脚本、引擎源码补丁与安卓离线运行外壳。',
    pagesUrl: 'https://whitsats.github.io/is-pure-port/',
    repoUrl: 'https://github.com/whitsats/is-pure-port',
  },

  // 教材、讲义与求职指导
  {
    id: 'Project-models',
    icon: 'laptop',
    name: 'Java + AI 全栈简历项目讲义',
    category: 'course',
    meta: '20 课 · 60 图 · 10 Demo',
    summary: 'Java + AI 全栈简历项目通用模块讲义与 10 个可启动单场景微 Demo（8 Java / 2 Python）。',
    pagesUrl: 'https://whitsats.github.io/Project-models/',
    repoUrl: 'https://github.com/whitsats/Project-models',
  },
  {
    id: 'teaching-materials',
    icon: 'case',
    name: '研发简历与面试指导',
    category: 'course',
    meta: 'Java 后端 · AI 应用方向',
    summary: '对照职位要求修改简历，练习讲清项目细节。含简历范本和三套实战 Agent Skills。',
    pagesUrl: 'https://whitsats.github.io/teaching-materials/',
  },
  {
    id: 'ai-dev-textbook',
    icon: 'robot',
    name: 'AI 应用开发就业实战',
    category: 'course',
    meta: '10 篇 69 章',
    summary: '从基础语法到 AI 应用，跟着六组示例项目边学边写，每一阶段都有可以运行的代码。',
    pagesUrl: 'https://whitsats.github.io/ai-dev-textbook/',
    repoUrl: 'https://github.com/whitsats/ai-dev-textbook',
  },
  {
    id: 'sdd-course',
    icon: 'checklist',
    name: 'SDD（规格驱动开发）实战精修课',
    category: 'course',
    meta: '13 节讲义 · 3 案例',
    summary: '通过三个案例练习先写规格再编码，并把自动检查脚本接入 CI。',
    pagesUrl: 'https://whitsats.github.io/sdd-course/',
    repoUrl: 'https://github.com/whitsats/sdd-course',
  },
  {
    id: 'langgraph-agent-course',
    icon: 'graph',
    name: 'LangGraph 智能体开发',
    category: 'course',
    meta: '14 章 · 14 示例',
    summary: '从 Chain 到 Graph、从单 Agent 到多 Agent 的实战教程，附 CrewAI 毕业项目重写案例。',
    pagesUrl: 'https://whitsats.github.io/langgraph-agent-course/',
    repoUrl: 'https://github.com/whitsats/langgraph-agent-course',
  },

  // 互动专题与小游戏
  {
    id: 'neon-nexus-last-bastion',
    icon: 'dawnline',
    feature: { title: '曙光防线', subtitle: '60 站铁道防线弹幕动作游戏' },
    name: '曙光防线｜铁道防线弹幕防守',
    category: 'interactive',
    meta: '动作防守 · 浏览器即玩',
    summary: '携手 4 位大模型吉祥物搭档守住黄昏站台，通过横移、完美闪避与主动派车打通 10 章 60 站与 3 站道岔试炼。',
    pagesUrl: 'https://whitsats.github.io/neon-nexus-last-bastion/',
    repoUrl: 'https://github.com/whitsats/neon-nexus-last-bastion',
  },
  {
    id: 'github-galaxy',
    icon: 'orbit',
    feature: { title: '星码漫游 · CodeOrbit', subtitle: '在 3D 星系里逛 GitHub 仓库' },
    name: '星码漫游 · CodeOrbit｜3D 代码星系',
    category: 'interactive',
    meta: 'Three.js · 浏览器即玩',
    summary: '输入任意 GitHub 用户名，和 W 帽小鸟一起着陆仓库星球、逛档案馆与时间河流，拍明信片留念。',
    pagesUrl: 'https://whitsats.github.io/github-galaxy/',
    repoUrl: 'https://github.com/whitsats/github-galaxy',
  },
  {
    id: 'skill-draft-brawl',
    icon: 'swords',
    feature: { title: '选技大乱斗', subtitle: 'AI 拟人角色的像素自走棋' },
    name: '选技大乱斗｜AI 拟人自走棋',
    category: 'interactive',
    meta: '自走棋 · 浏览器即玩',
    summary: '从 8 位 AI 选手中挑一个，搭配技能和宝物，挑战试炼首领。内含新手演练与开场动画《放榜日》。',
    pagesUrl: 'https://whitsats.github.io/skill-draft-brawl/',
    repoUrl: 'https://github.com/whitsats/skill-draft-brawl',
  },
  {
    id: 'margin',
    icon: 'coast',
    feature: { title: '余白 · Margin', subtitle: '三维漫步与胶片摄影' },
    name: '余白 · Margin｜三维漫步',
    category: 'interactive',
    meta: 'Three.js · 浏览器即玩',
    summary: '漫步海岬灯塔、雪夜小站、秋林庭院和云海风车，听环境电台，用胶片相机把风景存进本地相册。',
    pagesUrl: 'https://whitsats.github.io/margin/',
    repoUrl: 'https://github.com/whitsats/margin',
  },
  {
    id: 'neon-rift',
    icon: 'rift',
    feature: { title: '霓虹裂隙', subtitle: '像素风 Roguelike 动作游戏' },
    name: '霓虹裂隙｜浏览器像素肉鸽',
    category: 'interactive',
    meta: 'Roguelike · 介绍页与在线游玩',
    summary: '从 8 位主角中选择一位，挑战 15 区裂隙远征或 90 层经典爬塔，途中可以收编怪物。',
    pagesUrl: 'https://whitsats.github.io/neon-rift/',
    repoUrl: 'https://github.com/whitsats/neon-rift',
  },
  {
    id: 'changzheng-memorial',
    icon: 'map',
    name: '长征纪念 · 1921—1949 大事件时间轴',
    category: 'interactive',
    meta: '交互地图 · GPL-3.0',
    summary: '以《中国共产党简史》为准整理 171 条史实事件，含红军长征 33 个途经点与同期域外大事联动。',
    pagesUrl: 'https://whitsats.github.io/changzheng-memorial/',
    repoUrl: 'https://github.com/whitsats/changzheng-memorial',
  },
];

export const courses = PROJECTS.filter((item) => item.category === 'course');
export const projects = PROJECTS.filter((item) => item.category !== 'course');
