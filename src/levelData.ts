import { CharacterConfig, CharacterId, Checkpoint, Glim, Mushroom, Platform, SecretArea, Tome } from './types';

export const CHARACTERS: Record<CharacterId, CharacterConfig> = {
  mickey: {
    id: 'mickey',
    name: 'Mickey Mouse',
    nameZh: '米奇',
    title: '探險小隊領袖',
    avatarIcon: '🐭',
    color: '#ef4444',
    accentColor: '#fbbf24',
    earColor: '#18181b',
    skillName: '二段跳 (Double Jump)',
    skillDesc: '在空中再次起跳，輕盈騰空跨越高聳平台與寬廣間隙。',
    skillKeyHint: '空中再按 [W / Space / ↑]',
    jumpPower: -11.8,
    speed: 5.6,
    weight: 0.52
  },
  minnie: {
    id: 'minnie',
    name: 'Minnie Mouse',
    nameZh: '米妮',
    title: '浪漫優雅滑翔家',
    avatarIcon: '🎀',
    color: '#ec4899',
    accentColor: '#f472b6',
    earColor: '#18181b',
    skillName: '洋傘滑翔 (Parasol Glide)',
    skillDesc: '空中撐開粉色洋傘緩緩滑翔，輕鬆跨越超遠坑洞與荊棘地形。',
    skillKeyHint: '空中按住 [W / Space / ↑]',
    jumpPower: -11.5,
    speed: 5.4,
    weight: 0.46
  },
  donald: {
    id: 'donald',
    name: 'Donald Duck',
    nameZh: '唐老鴨',
    title: '脾氣火爆衝鋒手',
    avatarIcon: '🦆',
    color: '#0284c7',
    accentColor: '#f59e0b',
    earColor: '#f8fafc',
    skillName: '羽毛衝刺 (Feather Dash)',
    skillDesc: '憤怒向前方直線高速噴射衝刺，突破長距離並穿越障礙！',
    skillKeyHint: '按 [J / Shift / 技能鈕]',
    jumpPower: -11.4,
    speed: 5.8,
    weight: 0.54
  },
  goofy: {
    id: 'goofy',
    name: 'Goofy',
    nameZh: '高飛',
    title: '長腿奇蹟彈跳王',
    avatarIcon: '🐕',
    color: '#16a34a',
    accentColor: '#ea580c',
    earColor: '#18181b',
    skillName: '超級高跳 (Super Spring Jump)',
    skillDesc: '利用修長的大長腿蓄力彈射，跳躍高度達到一般角色的 1.4 倍！',
    skillKeyHint: '普通跳躍即為超級彈力跳',
    jumpPower: -14.8,
    speed: 5.0,
    weight: 0.58
  }
};

export const LEVEL_BOUNDS = {
  width: 3800,
  height: 900
};

// 平台地圖資料
export const INITIAL_PLATFORMS: Platform[] = [
  // 底部基礎地面
  { x: 0, y: 720, w: 1200, h: 180, type: 'ground', label: '帕沃尼亞林地' },
  { x: 1250, y: 740, w: 1050, h: 160, type: 'cog', label: '吉茲莫齒輪底層' },
  { x: 2360, y: 720, w: 900, h: 180, type: 'crystal', label: '星象天文台群島' },
  { x: 3300, y: 700, w: 500, h: 200, type: 'stone', label: '莫諾斯神廟聖壇' },

  // --- Zone 1: Pavonia (帕沃尼亞花園 x: 0 ~ 1200) ---
  { x: 180, y: 620, w: 130, h: 24, type: 'wood' },
  { x: 360, y: 530, w: 150, h: 24, type: 'wood' },
  { x: 220, y: 430, w: 140, h: 24, type: 'wood' },
  { x: 420, y: 350, w: 160, h: 24, type: 'wood' },
  // 高處懸崖 (放置第 1 本魔法書)
  { x: 620, y: 260, w: 220, h: 28, type: 'crystal', label: '知識聖壇高台' },
  { x: 890, y: 360, w: 150, h: 24, type: 'wood' },
  { x: 670, y: 480, w: 160, h: 24, type: 'wood' },
  { x: 880, y: 570, w: 170, h: 24, type: 'wood' },
  { x: 1080, y: 470, w: 140, h: 24, type: 'wood' },

  // 移動平台 1 (Pavonia 往 Gizmopolis)
  {
    x: 1100, y: 620, w: 130, h: 22, type: 'wood',
    moving: { axis: 'x', distance: 130, speed: 1.2, initialX: 1100, initialY: 620 }
  },

  // --- Zone 2: Gizmopolis (吉茲莫城遺跡 x: 1200 ~ 2300) ---
  // 蹬牆跳高塔結構
  { x: 1340, y: 400, w: 30, h: 320, type: 'cog' }, // 左高牆
  { x: 1480, y: 400, w: 30, h: 320, type: 'cog' }, // 右高牆 (蹬牆跳通道)
  { x: 1380, y: 370, w: 160, h: 24, type: 'cog' }, // 高塔頂端平台

  { x: 1600, y: 610, w: 140, h: 24, type: 'cog' },
  { x: 1800, y: 530, w: 150, h: 24, type: 'cog' },
  { x: 1660, y: 430, w: 140, h: 24, type: 'cog' },
  // 移動平台 2 (垂直升降機)
  {
    x: 1860, y: 350, w: 130, h: 22, type: 'cog',
    moving: { axis: 'y', distance: 120, speed: 1.4, initialX: 1860, initialY: 350 }
  },
  // 工藝之書平台
  { x: 2040, y: 240, w: 200, h: 26, type: 'cog', label: '工藝齒輪殿堂' },
  { x: 2150, y: 450, w: 140, h: 24, type: 'cog' },
  { x: 2050, y: 600, w: 150, h: 24, type: 'cog' },

  // --- Zone 3: Astrono (星象天文台高地 x: 2300 ~ 3300) ---
  { x: 2380, y: 610, w: 140, h: 24, type: 'cloud' },
  { x: 2570, y: 520, w: 150, h: 24, type: 'crystal' },
  { x: 2450, y: 410, w: 130, h: 24, type: 'cloud' },
  { x: 2650, y: 320, w: 160, h: 24, type: 'crystal' },
  // 移動平台 3 (Astrono 星雲滑行板)
  {
    x: 2840, y: 250, w: 140, h: 22, type: 'crystal',
    moving: { axis: 'x', distance: 160, speed: 1.6, initialX: 2840, initialY: 250 }
  },
  // 星象之書高台 (最高峰)
  { x: 3080, y: 160, w: 200, h: 26, type: 'crystal', label: '星象星河穹頂' },
  { x: 3120, y: 380, w: 140, h: 24, type: 'cloud' },
  { x: 3000, y: 540, w: 150, h: 24, type: 'cloud' },
  { x: 3200, y: 600, w: 120, h: 24, type: 'crystal' },

  // --- Zone 4: Great Temple of Monoth (莫諾斯大聖殿 x: 3300 ~ 3800) ---
  { x: 3360, y: 620, w: 100, h: 24, type: 'stone' },
  { x: 3500, y: 540, w: 260, h: 30, type: 'stone', label: '神廟終點台' }
];

// 彈跳蘑菇與蒸汽彈射口
export const INITIAL_MUSHROOMS: Mushroom[] = [
  { x: 500, y: 690, w: 50, h: 32, bouncePower: -16.8, color: '#f43f5e', squishTime: 0 },
  { x: 1000, y: 690, w: 50, h: 32, bouncePower: -16.5, color: '#ec4899', squishTime: 0 },
  { x: 1720, y: 710, w: 52, h: 32, bouncePower: -17.2, color: '#f59e0b', squishTime: 0 },
  { x: 2240, y: 710, w: 50, h: 32, bouncePower: -16.0, color: '#10b981', squishTime: 0 },
  { x: 2780, y: 690, w: 52, h: 32, bouncePower: -17.5, color: '#a855f7', squishTime: 0 }
];

// 三本失落魔法書
export const INITIAL_TOMES: Tome[] = [
  {
    id: 1,
    name: 'Tome of Knowledge',
    titleZh: '帕沃尼亞·知識之書',
    zone: '帕沃尼亞花園高台',
    x: 710,
    y: 195,
    w: 38,
    h: 46,
    color: '#06b6d4', // 翠藍光輝
    rune: '🌱',
    collected: false
  },
  {
    id: 2,
    name: 'Tome of Engineering',
    titleZh: '吉茲莫·工藝之書',
    zone: '吉茲莫齒輪殿堂',
    x: 2125,
    y: 175,
    w: 38,
    h: 46,
    color: '#f59e0b', // 金燦澄黃
    rune: '⚙️',
    collected: false
  },
  {
    id: 3,
    name: 'Tome of Astrono',
    titleZh: '天文·星象之書',
    zone: '星象星河穹頂',
    x: 3165,
    y: 95,
    w: 38,
    h: 46,
    color: '#ec4899', // 璀璨星粉
    rune: '✨',
    collected: false
  }
];

// 信標存檔點
export const INITIAL_CHECKPOINTS: Checkpoint[] = [
  { id: 1, x: 90, y: 660, w: 32, h: 60, name: '帕沃尼亞入口', activated: true },
  { id: 2, x: 1280, y: 680, w: 32, h: 60, name: '吉茲莫大門前哨', activated: false },
  { id: 3, x: 2380, y: 660, w: 32, h: 60, name: '星象天文台階', activated: false },
  { id: 4, x: 3340, y: 640, w: 32, h: 60, name: '聖殿大祭壇階梯', activated: false }
];

// 隱藏藤蔓秘境 (穿透式遮罩)
export const INITIAL_SECRET_AREAS: SecretArea[] = [
  { x: 340, y: 460, w: 120, h: 180, revealed: false, opacity: 0.95 },
  { x: 1840, y: 420, w: 140, h: 160, revealed: false, opacity: 0.95 }
];

// 生成分布全島的 Glims 螢光微粒 (約 50 個)
export function generateInitialGlims(): Glim[] {
  const glims: Glim[] = [];
  let id = 1;

  // 1. Pavonia 林間弧線
  const pavoniaArcs = [
    { x: 120, y: 660 }, { x: 150, y: 640 }, { x: 180, y: 600 },
    { x: 250, y: 570 }, { x: 290, y: 550 },
    { x: 420, y: 470 }, { x: 460, y: 440 }, { x: 500, y: 400 },
    { x: 620, y: 390 }, { x: 660, y: 350 }, { x: 700, y: 310 },
    { x: 800, y: 220 }, { x: 840, y: 240 },
    { x: 920, y: 510 }, { x: 960, y: 490 }, { x: 1000, y: 450 },
    // 蘑菇彈跳軌跡上的 Glims
    { x: 500, y: 600 }, { x: 505, y: 520 }, { x: 510, y: 440 }
  ];

  pavoniaArcs.forEach(pt => {
    glims.push({
      id: id++,
      x: pt.x,
      y: pt.y,
      radius: 6,
      collected: false,
      color: '#38bdf8',
      sparkleOffset: Math.random() * 10
    });
  });

  // 2. Gizmopolis 蹬牆通道 & 移動平台周圍
  const gizmoPts = [
    { x: 1390, y: 620 }, { x: 1430, y: 560 }, { x: 1390, y: 500 }, { x: 1430, y: 440 }, { x: 1410, y: 340 },
    { x: 1620, y: 560 }, { x: 1670, y: 520 }, { x: 1720, y: 480 },
    { x: 1820, y: 480 }, { x: 1870, y: 440 }, { x: 1920, y: 400 },
    { x: 1980, y: 300 }, { x: 2020, y: 270 },
    { x: 2180, y: 390 }, { x: 2210, y: 360 }, { x: 2240, y: 330 },
    // 蘑菇高空軌跡
    { x: 1725, y: 620 }, { x: 1725, y: 540 }
  ];

  gizmoPts.forEach(pt => {
    glims.push({
      id: id++,
      x: pt.x,
      y: pt.y,
      radius: 6,
      collected: false,
      color: '#fbbf24',
      sparkleOffset: Math.random() * 10
    });
  });

  // 3. Astrono 天文台星河高空
  const astronoPts = [
    { x: 2420, y: 560 }, { x: 2460, y: 520 }, { x: 2500, y: 480 },
    { x: 2600, y: 460 }, { x: 2650, y: 420 }, { x: 2700, y: 380 },
    { x: 2780, y: 600 }, { x: 2785, y: 510 }, { x: 2790, y: 420 },
    { x: 2880, y: 200 }, { x: 2930, y: 190 }, { x: 2980, y: 180 },
    { x: 3100, y: 320 }, { x: 3140, y: 280 }, { x: 3180, y: 240 },
    { x: 3260, y: 540 }, { x: 3300, y: 500 }
  ];

  astronoPts.forEach(pt => {
    glims.push({
      id: id++,
      x: pt.x,
      y: pt.y,
      radius: 6,
      collected: false,
      color: '#c084fc',
      sparkleOffset: Math.random() * 10
    });
  });

  // 4. 聖殿入口前列
  const templePts = [
    { x: 3420, y: 560 }, { x: 3460, y: 520 }, { x: 3500, y: 480 }
  ];
  templePts.forEach(pt => {
    glims.push({
      id: id++,
      x: pt.x,
      y: pt.y,
      radius: 7,
      collected: false,
      color: '#4ade80',
      sparkleOffset: Math.random() * 10
    });
  });

  return glims;
}

// 莫諾斯神廟終點門
export const TEMPLE_GATE = {
  x: 3540,
  y: 350,
  w: 160,
  h: 190
};
