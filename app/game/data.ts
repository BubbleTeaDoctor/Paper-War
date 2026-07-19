export type Team = "player" | "enemy";
export type UnitKey =
  | "swordShield"
  | "spearShield"
  | "greatsword"
  | "archer"
  | "cavalry";
export type MapKey = "hill" | "river" | "village";
export type UpgradeKey = "damage" | "health" | "morale" | "speed";

export interface UnitDefinition {
  key: UnitKey;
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

export interface MapDefinition {
  key: MapKey;
  name: string;
  subtitle: string;
  image: string;
  playerDeployment: Rect;
  enemyDeployment: Rect;
  obstacles: Rect[];
  water?: Rect;
  bridge?: Rect;
  ford?: Rect;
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
}

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 900;

export const UNIT_ORDER: UnitKey[] = [
  "swordShield",
  "spearShield",
  "greatsword",
  "archer",
  "cavalry",
];

export const UNITS: Record<UnitKey, UnitDefinition> = {
  swordShield: {
    key: "swordShield",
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
    traits: ["正面箭伤 -55%", "近战盾挡 -22%", "高士气"],
  },
  spearShield: {
    key: "spearShield",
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
    traits: ["对骑兵伤害 ×1.9", "枪阵反冲锋 ×2.2", "侧后方脆弱"],
  },
  greatsword: {
    key: "greatsword",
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
    traits: ["高穿甲", "侧击伤害 +25%", "无盾"],
  },
  archer: {
    key: "archer",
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
    ammo: 18,
    ai: "保持在有效射程边缘，优先射击无盾和高价值目标；敌军逼近时后撤。",
    traits: ["高地射程 +20%", "高地命中 +8", "近战极弱"],
  },
  cavalry: {
    key: "cavalry",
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
    ai: "避开正面枪阵，优先寻找弓兵和暴露侧翼；接战后会拉开距离再次冲锋。",
    traits: ["移动 140 后蓄满冲击", "高质量碰撞", "惧怕枪阵"],
  },
};

const deployment = {
  playerDeployment: { x: 80, y: 630, width: 1440, height: 220 },
  enemyDeployment: { x: 80, y: 50, width: 1440, height: 220 },
};

export const MAPS: Record<MapKey, MapDefinition> = {
  hill: {
    key: "hill",
    name: "纸丘阵地",
    subtitle: "抢占中部高坡，让弓兵俯射",
    image: "/assets/maps/hill.webp",
    ...deployment,
    obstacles: [],
    hill: { x: 800, y: 450, radiusX: 555, radiusY: 205 },
    notes: ["坡面移速 -14%", "高地弓兵射程 +20%", "由高向低命中 +8"],
  },
  river: {
    key: "river",
    name: "墨河古桥",
    subtitle: "中央石桥正面争夺，右侧浅滩可绕行",
    image: "/assets/maps/river.webp",
    ...deployment,
    obstacles: [],
    water: { x: 0, y: 315, width: 1600, height: 245 },
    bridge: { x: 675, y: 300, width: 250, height: 275 },
    ford: { x: 1220, y: 315, width: 330, height: 245 },
    notes: ["深水完全阻挡", "浅滩移速 -45%", "石桥形成真实碰撞瓶颈"],
  },
  village: {
    key: "village",
    name: "旧村岔路",
    subtitle: "房屋阻挡移动与箭矢，巷道适合伏击",
    image: "/assets/maps/village.webp",
    ...deployment,
    obstacles: [
      { x: 430, y: 220, width: 245, height: 190 },
      { x: 895, y: 230, width: 245, height: 190 },
      { x: 420, y: 485, width: 280, height: 205 },
      { x: 875, y: 490, width: 280, height: 210 },
    ],
    hill: { x: 800, y: 135, radiusX: 430, radiusY: 115 },
    notes: ["房屋阻挡单位和箭矢", "道路提供四条接敌路线", "北侧小坡可供弓兵占领"],
  },
};

export const EMPTY_COUNTS: ArmyCounts = {
  swordShield: 0,
  spearShield: 0,
  greatsword: 0,
  archer: 0,
  cavalry: 0,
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
  const weighted: UnitKey[] =
    map === "river"
      ? ["spearShield", "swordShield", "archer", "greatsword", "cavalry"]
      : map === "hill"
        ? ["archer", "swordShield", "spearShield", "greatsword", "cavalry"]
        : ["swordShield", "greatsword", "spearShield", "archer", "cavalry"];

  while (remaining >= 300 && result.length < 14) {
    const affordable = weighted.filter((key) => UNITS[key].cost <= remaining);
    if (!affordable.length) break;
    const key = affordable[Math.floor(random() * affordable.length)];
    result.push(armyItem(key, `enemy-${seed}-${result.length}`));
    remaining -= UNITS[key].cost;
  }

  if (!result.some((item) => item.type === "swordShield" || item.type === "spearShield")) {
    const replace = result.findIndex((item) => item.type !== "swordShield");
    if (replace >= 0) result[replace] = armyItem("swordShield", `enemy-${seed}-front`);
  }
  return result;
}
