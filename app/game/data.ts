export type Team = "player" | "enemy";
export type CoreUnitKey =
  | "swordShield"
  | "spearShield"
  | "greatsword"
  | "archer"
  | "cavalry";
export type HeroUnitKey =
  | "heroInfantry"
  | "heroArcher"
  | "heroCavalry";
export type UnitKey = CoreUnitKey | HeroUnitKey;
export type MapKey =
  | "hill"
  | "river"
  | "village"
  | "pinePass"
  | "doubleBridge"
  | "ruinField";
export type UpgradeKey = "damage" | "health" | "morale" | "speed";

export interface HeroSkillDefinition {
  name: string;
  cooldown: number;
  duration: number;
  effect: string;
  trigger: string;
}

export interface UnitDefinition {
  key: UnitKey;
  baseType: CoreUnitKey;
  name: string;
  subtitle: string;
  image: string;
  cost: number;
  soldiers: number;
  health: number;
  armor: number;
  shield: number;
  accuracy: number;
  evasion: number;
  meleeDamage: number;
  armorPierce: number;
  attackInterval: number;
  reach: number;
  speed: number;
  morale: number;
  mass: number;
  collisionRadius: number;
  chargeDamage: number;
  rangedDamage?: number;
  range?: number;
  reload?: number;
  projectileSpeed?: number;
  ammo?: number;
  heroRetinue?: number;
  commanderHealthMultiplier?: number;
  commanderDamageMultiplier?: number;
  heroSkill?: HeroSkillDefinition;
  ai: string;
  traits: string[];
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Ellipse {
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
}

export type ObstacleKind = "building" | "tree" | "fence";
export type ObstacleCollisionShape = "rect" | "ellipse";

export interface MapObstacle extends Rect {
  name: string;
  kind: ObstacleKind;
  collisionShape: ObstacleCollisionShape;
  blocksProjectiles: boolean;
  image: string;
  sprite: Rect;
}

export interface MapDefinition {
  key: MapKey;
  name: string;
  subtitle: string;
  image: string;
  playerDeployment: Rect;
  enemyDeployment: Rect;
  obstacles: MapObstacle[];
  water?: Rect;
  bridge?: Rect;
  bridges?: Rect[];
  ford?: Rect;
  fords?: Rect[];
  hill?: Ellipse;
  notes: string[];
}

export interface ArmyItem {
  id: string;
  type: UnitKey;
  upgrades: Partial<Record<UpgradeKey, number>>;
}

export interface ArmyCounts {
  swordShield: number;
  spearShield: number;
  greatsword: number;
  archer: number;
  cavalry: number;
  heroInfantry: number;
  heroArcher: number;
  heroCavalry: number;
}

export const MAP_SCALE = 1.4;
export const WORLD_WIDTH = 1600 * MAP_SCALE;
export const WORLD_HEIGHT = 900 * MAP_SCALE;

export const UNIT_ORDER: UnitKey[] = [
  "swordShield",
  "spearShield",
  "greatsword",
  "archer",
  "cavalry",
  "heroInfantry",
  "heroArcher",
  "heroCavalry",
];

export const UNITS: Record<UnitKey, UnitDefinition> = {
  swordShield: {
    key: "swordShield",
    baseType: "swordShield",
    name: "盾剑步兵",
    subtitle: "稳固的正面防线",
    image: "/assets/tokens/sword-shield.png",
    cost: 300,
    soldiers: 24,
    health: 112,
    armor: 48,
    shield: 55,
    accuracy: 68,
    evasion: 8,
    meleeDamage: 24,
    armorPierce: 6,
    attackInterval: 1.12,
    reach: 27,
    speed: 42,
    morale: 80,
    mass: 1.2,
    collisionRadius: 10,
    chargeDamage: 12,
    ai: "保持队形推进，优先保护弓兵；受到箭火时主动朝威胁转向。",
    traits: ["正面箭伤 -55%", "冲锋伤害 12", "高士气"],
  },
  spearShield: {
    key: "spearShield",
    baseType: "spearShield",
    name: "盾枪步兵",
    subtitle: "专门阻止骑兵冲锋",
    image: "/assets/tokens/spear-shield.png",
    cost: 320,
    soldiers: 24,
    health: 102,
    armor: 40,
    shield: 48,
    accuracy: 63,
    evasion: 6,
    meleeDamage: 20,
    armorPierce: 9,
    attackInterval: 1.32,
    reach: 42,
    speed: 38,
    morale: 76,
    mass: 1.25,
    collisionRadius: 10,
    chargeDamage: 8,
    ai: "优先拦截骑兵；骑兵进入正面 180 距离且本队静止时自动结成枪阵。",
    traits: ["对骑兵伤害 ×1.9", "枪阵反冲锋 ×2.2", "冲锋伤害 8"],
  },
  greatsword: {
    key: "greatsword",
    baseType: "greatsword",
    name: "双手剑步兵",
    subtitle: "撕开重甲的突击队",
    image: "/assets/tokens/greatsword.png",
    cost: 420,
    soldiers: 18,
    health: 106,
    armor: 34,
    shield: 0,
    accuracy: 74,
    evasion: 10,
    meleeDamage: 36,
    armorPierce: 22,
    attackInterval: 1.42,
    reach: 34,
    speed: 41,
    morale: 72,
    mass: 1.3,
    collisionRadius: 10,
    chargeDamage: 19,
    ai: "优先攻击盾牌步兵和已经交战的敌军，尝试从侧面接近。",
    traits: ["高穿甲", "冲锋伤害 19", "无盾"],
  },
  archer: {
    key: "archer",
    baseType: "archer",
    name: "弓兵",
    subtitle: "能看见每一支箭的远程火力",
    image: "/assets/tokens/archer.png",
    cost: 380,
    soldiers: 20,
    health: 74,
    armor: 15,
    shield: 0,
    accuracy: 56,
    evasion: 12,
    meleeDamage: 10,
    armorPierce: 2,
    attackInterval: 1.55,
    reach: 24,
    speed: 40,
    morale: 60,
    mass: 0.85,
    collisionRadius: 9,
    chargeDamage: 4,
    rangedDamage: 23,
    range: 340,
    reload: 2.25,
    projectileSpeed: 285,
    ammo: 40,
    ai: "每名弓兵携带 40 支箭；优先射击最近可见目标，无法脱离接战或个人箭矢耗尽时改用较弱近战武器。",
    traits: ["每人 40 支箭", "高地射程 +30%", "无法脱离时转近战"],
  },
  cavalry: {
    key: "cavalry",
    baseType: "cavalry",
    name: "冲击骑兵",
    subtitle: "高速侧击与循环冲锋",
    image: "/assets/tokens/cavalry.png",
    cost: 560,
    soldiers: 10,
    health: 172,
    armor: 44,
    shield: 18,
    accuracy: 67,
    evasion: 15,
    meleeDamage: 29,
    armorPierce: 11,
    attackInterval: 1.24,
    reach: 31,
    speed: 84,
    morale: 84,
    mass: 2.6,
    collisionRadius: 16,
    chargeDamage: 52,
    ai: "避开正面枪阵，优先寻找弓兵和暴露侧翼；至少四分之三骑兵打出冲击后才脱离，冲击足够时先凿穿阵线。",
    traits: ["全团 3/4 接战后脱离", "高冲击优先凿穿", "骑兵冲锋额外 +60"],
  },
  heroInfantry: {
    key: "heroInfantry",
    baseType: "swordShield",
    name: "步兵主帅亲卫",
    subtitle: "主帅与二十名不动摇的精锐",
    image: "/assets/tokens/hero-infantry.png",
    cost: 980,
    soldiers: 21,
    health: 158,
    armor: 66,
    shield: 62,
    accuracy: 82,
    evasion: 14,
    meleeDamage: 38,
    armorPierce: 16,
    attackInterval: 0.98,
    reach: 31,
    speed: 45,
    morale: 100,
    mass: 1.55,
    collisionRadius: 11,
    chargeDamage: 25,
    heroRetinue: 20,
    commanderHealthMultiplier: 3.2,
    commanderDamageMultiplier: 1.8,
    heroSkill: {
      name: "剑术",
      cooldown: 30,
      duration: 10,
      effect: "命中率固定为 100%，穿甲提高 50%",
      trigger: "首次贴近可攻击的敌军时自动使用",
    },
    ai: "主帅带领二十名精锐亲卫接战；亲卫紧随主帅且永不溃逃，主帅阵亡后进入狂暴。",
    traits: ["剑术 · 30 秒冷却", "伤害转移给亲卫", "主帅阵亡后狂暴"],
  },
  heroArcher: {
    key: "heroArcher",
    baseType: "archer",
    name: "弓兵主帅亲卫",
    subtitle: "主帅与十六名精锐射手",
    image: "/assets/tokens/hero-archer.png",
    cost: 1080,
    soldiers: 17,
    health: 112,
    armor: 34,
    shield: 0,
    accuracy: 78,
    evasion: 18,
    meleeDamage: 19,
    armorPierce: 7,
    attackInterval: 1.18,
    reach: 26,
    speed: 44,
    morale: 100,
    mass: 1,
    collisionRadius: 10,
    chargeDamage: 8,
    rangedDamage: 32,
    range: 385,
    reload: 1.8,
    projectileSpeed: 315,
    ammo: 40,
    heroRetinue: 16,
    commanderHealthMultiplier: 2.8,
    commanderDamageMultiplier: 1.7,
    heroSkill: {
      name: "极速射击",
      cooldown: 40,
      duration: 15,
      effect: "远程与近战攻击速度翻倍",
      trigger: "进入有效射程并取得视线时自动使用",
    },
    ai: "主帅带领十六名精锐射手集中射击；亲卫不会远离主帅，近身时使用精锐短兵器。",
    traits: ["极速射击 · 40 秒冷却", "每人 40 支箭", "主帅阵亡后狂暴"],
  },
  heroCavalry: {
    key: "heroCavalry",
    baseType: "cavalry",
    name: "骑兵主帅亲卫",
    subtitle: "主帅与十名精锐重骑",
    image: "/assets/tokens/hero-cavalry.png",
    cost: 1260,
    soldiers: 11,
    health: 224,
    armor: 60,
    shield: 24,
    accuracy: 80,
    evasion: 20,
    meleeDamage: 43,
    armorPierce: 18,
    attackInterval: 1.02,
    reach: 35,
    speed: 88,
    morale: 100,
    mass: 3.1,
    collisionRadius: 17,
    chargeDamage: 72,
    heroRetinue: 10,
    commanderHealthMultiplier: 3,
    commanderDamageMultiplier: 1.85,
    heroSkill: {
      name: "骑术",
      cooldown: 30,
      duration: 5,
      effect: "全军团移动速度提高 60%",
      trigger: "目标进入约 4 秒路程时自动使用",
    },
    ai: "主帅带领十名精锐重骑共同冲锋；亲卫紧随主帅，达到参战门槛后优先凿穿敌阵。",
    traits: ["骑术 · 30 秒冷却", "精锐重骑冲击", "主帅阵亡后狂暴"],
  },
};

function scaledRect(x: number, y: number, width: number, height: number): Rect {
  return {
    x: x * MAP_SCALE,
    y: y * MAP_SCALE,
    width: width * MAP_SCALE,
    height: height * MAP_SCALE,
  };
}

function scaledEllipse(
  x: number,
  y: number,
  radiusX: number,
  radiusY: number,
): Ellipse {
  return {
    x: x * MAP_SCALE,
    y: y * MAP_SCALE,
    radiusX: radiusX * MAP_SCALE,
    radiusY: radiusY * MAP_SCALE,
  };
}

function scaledObstacle(
  name: string,
  kind: ObstacleKind,
  collisionShape: ObstacleCollisionShape,
  blocksProjectiles: boolean,
  image: string,
  x: number,
  y: number,
  width: number,
  height: number,
  sprite: Rect,
): MapObstacle {
  return {
    ...scaledRect(x, y, width, height),
    name,
    kind,
    collisionShape,
    blocksProjectiles,
    image,
    sprite,
  };
}

const deployment = {
  playerDeployment: scaledRect(80, 630, 1440, 220),
  enemyDeployment: scaledRect(80, 50, 1440, 220),
};

export const MAPS: Record<MapKey, MapDefinition> = {
  hill: {
    key: "hill",
    name: "纸丘阵地",
    subtitle: "抢占中部高坡，让弓兵俯射",
    image: "/assets/maps/hill.webp",
    ...deployment,
    obstacles: [],
    hill: scaledEllipse(800, 450, 555, 155),
    notes: ["上坡逐渐减速 · 下坡逐渐加速", "高地弓兵射程 +30%", "只有一高一低时才计算高打低攻防加成"],
  },
  river: {
    key: "river",
    name: "墨河古桥",
    subtitle: "中央石桥正面争夺，右侧浅滩可绕行",
    image: "/assets/maps/river.webp",
    ...deployment,
    obstacles: [],
    water: scaledRect(0, 315, 1600, 245),
    bridge: scaledRect(675, 300, 250, 275),
    ford: scaledRect(1220, 315, 330, 245),
    notes: ["深水完全阻挡", "浅滩步兵移速 -45% · 骑兵约 -57%", "石桥保持正常移速但形成瓶颈"],
  },
  village: {
    key: "village",
    name: "旧村岔路",
    subtitle: "房屋阻挡移动与箭矢，巷道适合伏击",
    image: "/assets/maps/village-clear.png",
    ...deployment,
    obstacles: [
      scaledObstacle(
        "黄草顶纸屋",
        "building",
        "rect",
        true,
        "/assets/obstacles/village-buildings-v2.png",
        490,
        258,
        125,
        113,
        { x: 97, y: 163, width: 510, height: 462 },
      ),
      scaledObstacle(
        "红瓦窄楼",
        "building",
        "rect",
        true,
        "/assets/obstacles/village-buildings-v2.png",
        973,
        258,
        88,
        134,
        { x: 722, y: 28, width: 395, height: 603 },
      ),
      scaledObstacle(
        "黑瓦工坊",
        "building",
        "rect",
        true,
        "/assets/obstacles/village-buildings-v2.png",
        492,
        534,
        135,
        107,
        { x: 61, y: 717, width: 582, height: 461 },
      ),
      scaledObstacle(
        "石墙谷仓",
        "building",
        "rect",
        true,
        "/assets/obstacles/village-buildings-v2.png",
        950,
        541,
        130,
        108,
        { x: 696, y: 758, width: 493, height: 408 },
      ),
      scaledObstacle(
        "松树纸片",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        325,
        285,
        55,
        95,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
      scaledObstacle(
        "阔叶树纸片",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        1225,
        300,
        75,
        83,
        { x: 378, y: 121, width: 374, height: 413 },
      ),
      scaledObstacle(
        "白桦树纸片",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        320,
        520,
        60,
        98,
        { x: 804, y: 95, width: 268, height: 439 },
      ),
      scaledObstacle(
        "小树林纸片",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        1210,
        520,
        100,
        98,
        { x: 1120, y: 162, width: 380, height: 372 },
      ),
      scaledObstacle(
        "木栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        390,
        430,
        100,
        32,
        { x: 23, y: 698, width: 311, height: 183 },
      ),
      scaledObstacle(
        "编枝长栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        1080,
        430,
        125,
        35,
        { x: 381, y: 700, width: 407, height: 171 },
      ),
      scaledObstacle(
        "尖桩栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        650,
        405,
        75,
        48,
        { x: 816, y: 663, width: 248, height: 220 },
      ),
      scaledObstacle(
        "矮编枝栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        845,
        480,
        115,
        35,
        { x: 1103, y: 684, width: 403, height: 193 },
      ),
    ],
    hill: scaledEllipse(800, 135, 430, 115),
    notes: ["纸屋与树木阻挡单位和箭矢", "栅栏阻挡单位但不会挡箭", "北侧坡地同样区分上坡、下坡与高打低"],
  },
  pinePass: {
    key: "pinePass",
    name: "松林隘口",
    subtitle: "中央缓坡适合争夺，两翼松林迫使军团收拢",
    image: "/assets/maps/pine-pass.png",
    ...deployment,
    obstacles: [
      scaledObstacle(
        "西北松树",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        145,
        280,
        72,
        112,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
      scaledObstacle(
        "西侧松树",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        245,
        410,
        68,
        108,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
      scaledObstacle(
        "西南松树",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        120,
        525,
        76,
        118,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
      scaledObstacle(
        "东北松树",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        1375,
        280,
        72,
        112,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
      scaledObstacle(
        "东侧松树",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        1275,
        410,
        68,
        108,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
      scaledObstacle(
        "东南松树",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        1400,
        525,
        76,
        118,
        { x: 72, y: 83, width: 267, height: 459 },
      ),
    ],
    hill: scaledEllipse(800, 450, 310, 170),
    notes: ["中央缓坡上坡慢、下坡快", "两翼松树阻挡单位与箭矢", "中路宽阔但高地会形成远程优势"],
  },
  doubleBridge: {
    key: "doubleBridge",
    name: "双桥河湾",
    subtitle: "窄木桥、宽石桥与中央浅滩形成三条争夺线",
    image: "/assets/maps/double-bridge.png",
    ...deployment,
    obstacles: [],
    water: scaledRect(0, 310, 1600, 255),
    bridges: [
      scaledRect(445, 295, 105, 285),
      scaledRect(1065, 295, 150, 285),
    ],
    ford: scaledRect(700, 310, 210, 255),
    notes: ["两座桥保持正常移速，宽度与画面一致", "中央浅滩步兵移速 -45% · 骑兵约 -57%", "深水阻挡移动，迫使军团分路"],
  },
  ruinField: {
    key: "ruinField",
    name: "废墟围场",
    subtitle: "断墙、旧栏与稀疏树丛把中央战场切成数个缺口",
    image: "/assets/maps/ruin-field.png",
    ...deployment,
    obstacles: [
      scaledObstacle(
        "西侧旧栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        390,
        350,
        150,
        34,
        { x: 381, y: 700, width: 407, height: 171 },
      ),
      scaledObstacle(
        "北侧断栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        670,
        300,
        115,
        38,
        { x: 816, y: 663, width: 248, height: 220 },
      ),
      scaledObstacle(
        "东侧旧栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        1010,
        350,
        160,
        34,
        { x: 381, y: 700, width: 407, height: 171 },
      ),
      scaledObstacle(
        "南侧矮栏",
        "fence",
        "rect",
        false,
        "/assets/obstacles/village-props.png",
        720,
        555,
        150,
        34,
        { x: 1103, y: 684, width: 403, height: 193 },
      ),
      scaledObstacle(
        "废弃工坊",
        "building",
        "rect",
        true,
        "/assets/obstacles/village-buildings-v2.png",
        485,
        455,
        116,
        92,
        { x: 61, y: 717, width: 582, height: 461 },
      ),
      scaledObstacle(
        "旧石谷仓",
        "building",
        "rect",
        true,
        "/assets/obstacles/village-buildings-v2.png",
        990,
        470,
        112,
        92,
        { x: 696, y: 758, width: 493, height: 408 },
      ),
      scaledObstacle(
        "西侧白桦",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        315,
        470,
        58,
        96,
        { x: 804, y: 95, width: 268, height: 439 },
      ),
      scaledObstacle(
        "东侧树丛",
        "tree",
        "ellipse",
        true,
        "/assets/obstacles/village-props.png",
        1230,
        430,
        92,
        94,
        { x: 1120, y: 162, width: 380, height: 372 },
      ),
    ],
    notes: ["房屋与树木阻挡单位和箭矢", "旧栏只阻挡单位，不会挡箭", "中央共有四个缺口，可分兵包抄或集中突破"],
  },
};

export const EMPTY_COUNTS: ArmyCounts = {
  swordShield: 0,
  spearShield: 0,
  greatsword: 0,
  archer: 0,
  cavalry: 0,
  heroInfantry: 0,
  heroArcher: 0,
  heroCavalry: 0,
};

export const CAMPAIGN_ENEMY_BUDGETS = [
  1200, 1450, 1700, 2000, 2300, 2600, 3000, 3500,
];

export const UPGRADE_LABELS: Record<
  UpgradeKey,
  { name: string; summary: string; cost: number }
> = {
  damage: { name: "磨亮兵刃", summary: "伤害 +15%", cost: 250 },
  health: { name: "加厚纸板", summary: "生命 +15%", cost: 250 },
  morale: { name: "写下誓言", summary: "士气 +20", cost: 250 },
  speed: { name: "裁短底边", summary: "移速与攻速 +10%", cost: 250 },
};

export function armyItem(type: UnitKey, id = crypto.randomUUID()): ArmyItem {
  return { id, type, upgrades: {} };
}

export function armyFromCounts(counts: ArmyCounts, prefix: string): ArmyItem[] {
  return UNIT_ORDER.flatMap((type) =>
    Array.from({ length: counts[type] }, (_, index) =>
      armyItem(type, `${prefix}-${type}-${index}`),
    ),
  );
}

export function totalArmyValue(army: ArmyItem[]): number {
  return army.reduce((sum, item) => sum + UNITS[item.type].cost, 0);
}

export function makeEnemyArmy(
  budget: number,
  map: MapKey,
  seed: number,
): ArmyItem[] {
  const result: ArmyItem[] = [];
  let remaining = budget;
  let state = seed || 1;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const heroWeights: UnitKey[] =
    budget >= 2200
      ? ["heroInfantry", "heroArcher", "heroCavalry"]
      : [];
  const weighted: UnitKey[] =
    map === "river"
      ? ["spearShield", "swordShield", "archer", "greatsword", "cavalry", ...heroWeights]
      : map === "hill"
        ? ["archer", "swordShield", "spearShield", "greatsword", "cavalry", ...heroWeights]
        : ["swordShield", "greatsword", "spearShield", "archer", "cavalry", ...heroWeights];

  while (remaining >= 300 && result.length < 14) {
    const affordable = weighted.filter((key) => UNITS[key].cost <= remaining);
    if (!affordable.length) break;
    const key = affordable[Math.floor(random() * affordable.length)];
    result.push(armyItem(key, `enemy-${seed}-${result.length}`));
    remaining -= UNITS[key].cost;
  }

  if (
    !result.some((item) =>
      ["swordShield", "spearShield"].includes(UNITS[item.type].baseType),
    )
  ) {
    const replace = result.findIndex((item) => item.type !== "swordShield");
    if (replace >= 0) result[replace] = armyItem("swordShield", `enemy-${seed}-front`);
  }
  return result;
}
