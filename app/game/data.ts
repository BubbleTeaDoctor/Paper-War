export type Team = "player" | "enemy";
export type CoreUnitKey =
  | "swordShield"
  | "spearShield"
  | "greatsword"
  | "archer"
  | "skirmisher"
  | "strategist"
  | "warDrum"
  | "ballista"
  | "lassoCavalry"
  | "horseArcher"
  | "cavalry"
  | "warElephant";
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
  | "ruinField"
  | "openPlain"
  | "reedMarsh"
  | "portraitPlain"
  | "portraitHill"
  | "portraitArena";
export type UpgradeKey = "damage" | "health" | "morale" | "speed";

export interface HeroSkillDefinition {
  name: string;
  cooldown: number;
  duration: number;
  effect: string;
  trigger: string;
}

export interface PassiveSkillDefinition {
  key: "spearWall" | "lastStandFrenzy" | "warDrumAura" | "grandStrategy";
  name: string;
  effect: string;
  trigger: string;
}

export interface TraitSkillDefinition {
  name: string;
  effect: string;
  trigger?: string;
}

export interface UnitDefinition {
  key: UnitKey;
  baseType: CoreUnitKey;
  name: string;
  subtitle: string;
  image: string;
  guardImage?: string;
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
  stability: number;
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
  passiveSkill?: PassiveSkillDefinition;
  ai: string;
  traits: TraitSkillDefinition[];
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

export interface MapPoint {
  x: number;
  y: number;
}

export type TerrainShape =
  | { type: "rect"; bounds: Rect }
  | { type: "polygon"; points: MapPoint[] };

export type TerrainFeatureKind = "water" | "bridge" | "ford" | "marsh";

export interface TerrainFeature {
  id: string;
  name: string;
  kind: TerrainFeatureKind;
  shape: TerrainShape;
  image?: string;
  imageMode?: "bounds" | "world";
  imageOpacity?: number;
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
  width?: number;
  height?: number;
  /** Initial/full-view composition; terrain outside this frame remains playable. */
  cameraFrame?: Rect;
  key: MapKey;
  name: string;
  subtitle: string;
  image: string;
  playerDeployment: Rect;
  enemyDeployment: Rect;
  obstacles: MapObstacle[];
  terrain?: TerrainFeature[];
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
  skirmisher: number;
  strategist: number;
  warDrum: number;
  ballista: number;
  lassoCavalry: number;
  horseArcher: number;
  cavalry: number;
  warElephant: number;
  heroInfantry: number;
  heroArcher: number;
  heroCavalry: number;
}

export const MAP_SCALE = 1.4;
export const WORLD_WIDTH = 1600 * MAP_SCALE;
export const WORLD_HEIGHT = 900 * MAP_SCALE;
export const HORSE_ARCHER_MOVING_ACCURACY_PENALTY = 6;
export const SKIRMISHER_LARGE_DAMAGE_MULTIPLIER = 1.35;
export const SKIRMISHER_JAVELIN_IMPACT_FORCE = 110;
export const BALLISTA_RELOAD_DURATION = 16;
export const BALLISTA_BOLT_IMPACT_FORCE = 230;
export const WAR_ELEPHANT_TRAMPLE_DAMAGE = 48;
export const WAR_DRUM_AURA_RADIUS = 420;
export const WAR_DRUM_ACCURACY_BONUS = 6;
export const WAR_DRUM_DAMAGE_BONUS = 2;
export const WAR_DRUM_ARMOR_PIERCE_BONUS = 2;
export const WAR_DRUM_MORALE_LOSS_MULTIPLIER = 0.82;
export const WAR_DRUM_STAMINA_REGEN_PER_SECOND = 4;
export const WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER = 1.25;

export const UNIT_ORDER: UnitKey[] = [
  "swordShield",
  "spearShield",
  "greatsword",
  "archer",
  "skirmisher",
  "strategist",
  "warDrum",
  "ballista",
  "lassoCavalry",
  "horseArcher",
  "cavalry",
  "warElephant",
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
    meleeDamage: 20,
    armorPierce: 6,
    attackInterval: 1.12,
    reach: 27,
    speed: 42,
    morale: 80,
    mass: 1.2,
    stability: 115,
    collisionRadius: 10,
    chargeDamage: 12,
    ai: "保持队形推进，优先保护弓兵；受到箭火时主动朝威胁转向。",
    traits: [
      {
        name: "盾牌防护",
        effect: "正面 120° 内受到远程伤害降低 55%，受到近战伤害降低 22%",
        trigger: "攻击从士兵正面命中时自动生效",
      },
      {
        name: "步兵冲锋",
        effect: "首次接触时获得 12 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
        trigger: "连续移动 3 秒且体力不低于 55% 后首次接敌",
      },
      {
        name: "坚守士气",
        effect: "基础士气 80；阵亡、骑兵碾压与包夹会降低士气，休息与战胜敌人可恢复",
      },
    ],
  },
  spearShield: {
    key: "spearShield",
    baseType: "spearShield",
    name: "盾枪步兵",
    subtitle: "专门阻止骑兵与巨兽冲锋",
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
    stability: 135,
    collisionRadius: 10,
    chargeDamage: 8,
    passiveSkill: {
      key: "spearWall",
      name: "枪阵",
      effect:
        "对骑兵和战象伤害提高至 2.2 倍；正面承受大型单位冲撞时，将其冲击力与冲锋伤害降至 35%，自身稳定提高至 2.6 倍，并造成 24 点反冲伤害",
      trigger: "敌方骑兵或战象进入 190 距离且本队速度低于 8 时自动架枪",
    },
    ai: "优先拦截骑兵与战象；大型单位进入 190 距离且本队速度低于 8 时自动结成枪阵。",
    traits: [
      {
        name: "盾牌防护",
        effect: "正面 120° 内受到远程伤害降低 48%，受到近战伤害降低 22%",
        trigger: "攻击从士兵正面命中时自动生效",
      },
      {
        name: "反骑长枪",
        effect: "普通状态对骑兵和战象伤害提高至 1.9 倍；枪阵生效时提高至 2.2 倍",
        trigger: "攻击骑兵或战象时自动生效",
      },
      {
        name: "步兵冲锋",
        effect: "首次接触时获得 8 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
        trigger: "连续移动 3 秒且体力不低于 55% 后首次接敌",
      },
    ],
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
    speed: 46,
    morale: 72,
    mass: 1.3,
    stability: 85,
    collisionRadius: 10,
    chargeDamage: 19,
    heroSkill: {
      name: "突击冲锋",
      cooldown: 40,
      duration: 4,
      effect: "全军团移动速度提高 50%；首次接触仍结算 19 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
      trigger: "目标进入约 4 秒路程时自动使用",
    },
    passiveSkill: {
      key: "lastStandFrenzy",
      name: "背水狂暴",
      effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
      trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次",
    },
    ai: "优先攻击盾牌步兵和已经交战的敌军，尝试从侧面接近。",
    traits: [
      {
        name: "破甲巨刃",
        effect: "每次近战攻击拥有 22 点穿甲，并从目标护甲中直接扣除后再计算减伤",
      },
      {
        name: "侧翼斩击",
        effect: "从目标侧后方命中时，最终近战伤害提高 25%",
        trigger: "攻击方向与目标正面夹角超过 120°",
      },
      {
        name: "突击冲锋",
        effect: "发动后 4 秒内移动速度提高 50%；首次接触时获得 19 点基础冲锋伤害，并按质量与相对速度追加冲击伤害；冷却 40 秒",
        trigger: "目标进入约 4 秒路程时自动发动；连续移动 3 秒且体力不低于 55% 后首次接敌可造成冲击",
      },
      {
        name: "无遮防护",
        effect: "没有盾牌，无法获得正面远程或近战盾牌减伤",
      },
    ],
  },
  archer: {
    key: "archer",
    baseType: "archer",
    name: "弓兵",
    subtitle: "停稳后齐射的远程火力",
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
    stability: 45,
    collisionRadius: 9,
    chargeDamage: 4,
    rangedDamage: 23,
    range: 340,
    reload: 2.25,
    projectileSpeed: 285,
    ammo: 40,
    ai: "每名弓兵携带 40 支箭；必须全队停稳后才会装填和射击，近战敌人逼近时停止射击并撤离，无法脱离或箭矢耗尽时改用近战武器。",
    traits: [
      {
        name: "个人箭袋",
        effect: "每名弓兵携带 40 支箭；发射时独立消耗个人弹药",
      },
      {
        name: "高地射击",
        effect: "本方独占高地且目标不在同一高地时，有效射程提高 30%",
      },
      {
        name: "定点齐射",
        effect: "只有军团和射手都停稳时才会装填和放箭；移动与撤退期间完全停止远程攻击",
      },
      {
        name: "撤离近敌",
        effect: "近战敌人逼近时停止射击并拉开距离；无法脱离或个人弹药耗尽时改用较弱近战武器",
      },
      {
        name: "无遮防护",
        effect: "没有盾牌，无法获得正面远程或近战盾牌减伤",
      },
    ],
  },
  skirmisher: {
    key: "skirmisher",
    baseType: "skirmisher",
    name: "标枪散兵",
    subtitle: "中程重投、游击撤退与骑兵冲锋压制",
    image: "/assets/tokens/skirmisher.png",
    cost: 440,
    soldiers: 16,
    health: 78,
    armor: 12,
    shield: 0,
    accuracy: 64,
    evasion: 18,
    meleeDamage: 14,
    armorPierce: 20,
    attackInterval: 1.25,
    reach: 30,
    speed: 50,
    morale: 58,
    mass: 0.8,
    stability: 42,
    collisionRadius: 9,
    chargeDamage: 5,
    rangedDamage: 48,
    range: 240,
    reload: 3.1,
    projectileSpeed: 240,
    ammo: 5,
    ai: "保持在标枪射程边缘，优先向正在蓄势或冲锋的骑兵齐射；近敌逼迫时边撤边投，弹药耗尽后才使用短矛近战。",
    traits: [
      {
        name: "重型标枪",
        effect: `全队同时投掷，命中产生 ${SKIRMISHER_JAVELIN_IMPACT_FORCE} 点冲击力；对骑兵与战象的远程伤害提高至 ${SKIRMISHER_LARGE_DAMAGE_MULTIPLIER} 倍，每名散兵携带 5 支`,
        trigger: "远程命中骑兵、骑射手或战象时自动生效",
      },
      {
        name: "断马齐射",
        effect: "标枪命中正在蓄势或冲锋的骑兵时，打断该军团当前一轮冲锋并迫使其重新拉开距离",
        trigger: "远程命中处于冲锋状态的骑兵或骑射手时自动生效",
      },
      {
        name: "行进投掷",
        effect: "移动和后撤时仍可投掷，但命中率降低 8 个百分点；停稳后不受此惩罚",
      },
      {
        name: "轻装游击",
        effect: "移速与闪避高于弓兵，但生命、护甲、稳定和弹药量都很低",
      },
    ],
  },
  strategist: {
    key: "strategist",
    baseType: "strategist",
    name: "军师",
    subtitle: "军师与二十名精锐亲卫统筹全军",
    image: "/assets/tokens/strategist.png",
    guardImage: "/assets/tokens/sword-shield.png",
    cost: 250,
    soldiers: 21,
    health: 158,
    armor: 66,
    shield: 62,
    accuracy: 55,
    evasion: 14,
    meleeDamage: 10,
    armorPierce: 2,
    attackInterval: 1.6,
    reach: 27,
    speed: 30,
    morale: 100,
    mass: 1.55,
    stability: 175,
    collisionRadius: 11,
    chargeDamage: 0,
    heroRetinue: 20,
    commanderHealthMultiplier: 0.38,
    commanderDamageMultiplier: 0,
    passiveSkill: {
      key: "grandStrategy",
      name: "全军统筹",
      effect:
        "军师存活时先把盾枪、突击兵与远程分层部署，再识别安全集火、局部合击、短距离绕后与溃军追歼窗口；两支远程同时命中或两支近战共同压住目标时，军令可瓦解其士气并迫使受创军团彻底溃败。玩家指令始终优先，完成 5 秒后军师重新接管。不会提高伤害、命中或防御。",
      trigger: "军师存活且战斗已经开始时持续生效",
    },
    ai: "默认部署在全军最后方，由二十名亲卫在前方护卫；主动跟随主阵线并与敌军保持安全距离。军师阵亡后所有军团立即恢复各自默认 AI。",
    traits: [
      {
        name: "最高军令",
        effect:
          "除玩家外拥有最高指挥权；自动部署时让盾枪在前、突击兵居中、远程与军师在后，并按沿途火力、截击风险、机动时间和放弃当前任务的代价决定集火、合击、短途绕后或追歼。",
      },
      {
        name: "玩家优先",
        effect:
          "玩家发布的移动或攻击指令不会被覆盖；指令完成后等待 5 秒，军师才重新接管该军团。",
      },
      {
        name: "亲卫盾牌",
        effect:
          "亲卫正面 120° 内受到远程伤害降低 62%，受到近战伤害降低 22%",
        trigger: "攻击从亲卫正面命中时自动生效",
      },
      {
        name: "亲卫护主",
        effect:
          "军师本人仅有约 60 生命且攻击力为 0，受到伤害时由最近亲卫承担 70%；二十名亲卫保留步兵主帅亲卫的生命、护甲、盾牌与稳定，但近战伤害、命中、穿甲和攻击速度大幅降低，也没有“剑术”和“背水狂暴”。",
      },
    ],
  },
  warDrum: {
    key: "warDrum",
    baseType: "warDrum",
    name: "战鼓队",
    subtitle: "维持阵线、提高命中并协助友军重整",
    image: "/assets/tokens/war-drum.png",
    cost: 520,
    soldiers: 10,
    health: 82,
    armor: 20,
    shield: 0,
    accuracy: 55,
    evasion: 8,
    meleeDamage: 13,
    armorPierce: 3,
    attackInterval: 1.45,
    reach: 24,
    speed: 52,
    morale: 82,
    mass: 0.9,
    stability: 65,
    collisionRadius: 9,
    chargeDamage: 4,
    passiveSkill: {
      key: "warDrumAura",
      name: "行阵鼓点",
      effect: `半径 ${WAR_DRUM_AURA_RADIUS} 内每名友军独立获得命中 +${WAR_DRUM_ACCURACY_BONUS}、攻击 +${WAR_DRUM_DAMAGE_BONUS}、破甲 +${WAR_DRUM_ARMOR_PIERCE_BONUS}，战斗中也会缓慢恢复体力，士气损失降低 18%；多队战鼓不会叠加`,
      trigger: "战鼓队尚未溃败且范围内存在友军时持续生效",
    },
    ai: "在主阵线后方保持安全距离，利用扩大后的乐曲范围覆盖多个友军；敌军接近时提前快速撤离，成为最后一支友军时停止撤退并投入近战。",
    traits: [
      {
        name: "重整战鼓",
        effect: "每场战斗一次，使范围内一支暂时溃逃但尚未败退的友军恢复 30% 士气并进入短暂重整；不治疗、不复活",
        trigger: "范围内出现可重整友军时自动发动",
      },
      {
        name: "非战斗单位",
        effect: "人数、伤害、闪避与稳定均较低；被骑兵或远程火力切入后很难自保",
      },
      {
        name: "鼓点不可叠加",
        effect: "同一军团无论同时处于多少支战鼓队范围内，都只获得一层增益",
      },
    ],
  },
  ballista: {
    key: "ballista",
    baseType: "ballista",
    name: "弩炮",
    subtitle: "部署后钉死阵地的超远程穿甲火力",
    image: "/assets/tokens/ballista.png",
    cost: 760,
    soldiers: 3,
    health: 52,
    armor: 8,
    shield: 0,
    accuracy: 68,
    evasion: 2,
    meleeDamage: 0,
    armorPierce: 42,
    attackInterval: 4.6,
    reach: 0,
    speed: 0,
    morale: 46,
    mass: 2.8,
    stability: 24,
    collisionRadius: 18,
    chargeDamage: 0,
    rangedDamage: 168,
    range: 680,
    reload: 4.6,
    projectileSpeed: 520,
    ammo: 12,
    ai: "部署阶段可选择位置与朝向；战斗开始后炮架固定，优先射击可见的骑兵、战象和密集高价值目标。36 枚重弩耗尽后原地装填 16 秒恢复全组弹药；近战敌人贴身或射线被地物遮挡时都不会移动或改用近战武器。",
    traits: [
      {
        name: "固定炮架",
        effect: "仅部署阶段可移动和转向；开战后不能接受移动、阵型或军师机动指令。",
      },
      {
        name: "超远重弩",
        effect: "有效射程 680，每名炮组携带 12 枚重弩；齐射伤害和破甲极高，重弩命中后还能贯穿身后一名敌兵。",
      },
      {
        name: "整备补矢",
        effect: `全组 36 枚重弩耗尽后仍固定在原地，花费 ${BALLISTA_RELOAD_DURATION} 秒重新填装 12 枚/人；整备期间不能射击。`,
      },
      {
        name: "零近战能力",
        effect: "近战伤害、冲锋伤害与攻击距离均为 0；敌军接触后仍留在原地，只能等待友军掩护。",
      },
      {
        name: "脆弱炮组",
        effect: "仅 3 人、低生命、低护甲、低士气与极低稳定；骑兵突击或远程反制都十分致命。",
      },
    ],
  },
  lassoCavalry: {
    key: "lassoCavalry",
    baseType: "lassoCavalry",
    name: "套索骑兵",
    subtitle: "掳走孤兵、送入友军刀下",
    image: "/assets/tokens/lasso-cavalry.png",
    cost: 680,
    soldiers: 8,
    health: 142,
    armor: 30,
    shield: 0,
    accuracy: 74,
    evasion: 23,
    meleeDamage: 28,
    armorPierce: 8,
    attackInterval: 1.18,
    reach: 28,
    speed: 86,
    morale: 78,
    mass: 1.8,
    stability: 112,
    collisionRadius: 15,
    chargeDamage: 10,
    ammo: 6,
    ai: "每名骑兵携带 6 根套索，并预留距离自己最近的不同敌兵。进入射程后各自套取、各自反向拖离，不带动整团撤退；附近有友方近战兵团时把目标押送过去，没有接应时只攻击自己已经拖离阵型的目标。一次流程结束后整备 5 秒再使用下一根；拖拽骑兵时双方都会因重量而减速。套索耗尽前不会冲入敌阵近战。",
    traits: [
      {
        name: "掠阵套索",
        effect: "在 230 距离内各自套住最近的普通敌兵，使其无法正常移动与攻击；每个目标只允许一根有效套索，不能套取战象或弩炮",
        trigger: "最近的未受控目标进入有效距离时自动生效",
      },
      {
        name: "反向掠阵",
        effect: "命中后仅持绳骑兵朝敌方阵型的反方向加速脱离，其他骑兵继续各自追猎；每人只拖拽自己的目标",
      },
      {
        name: "连续押送",
        effect: "附近有友方近战兵团时把各自目标拖向其阵线；每次命中消耗一根套索，完整流程结束后整备 5 秒再寻找下一批目标",
      },
      {
        name: "拒绝接战",
        effect: "有友军时把目标送去补刀；没有友军时只攻击已经被自己拖离阵型的目标。全团 48 根套索耗尽前不会冲入敌阵普通近战",
      },
      {
        name: "轻装捕手",
        effect: "拥有 86 移速和较高闪避，但只有 8 人、无盾且不享受冲击骑兵的重骑冲锋加成；套中骑兵时持绳者与目标都会因重量降速，被反骑兵或持续远程集火仍会迅速减员",
      },
    ],
  },
  horseArcher: {
    key: "horseArcher",
    baseType: "horseArcher",
    name: "骑射手",
    subtitle: "高速环射与远程骚扰",
    image: "/assets/tokens/horse-archer.png",
    cost: 620,
    soldiers: 12,
    health: 112,
    armor: 22,
    shield: 0,
    accuracy: 64,
    evasion: 18,
    meleeDamage: 15,
    armorPierce: 4,
    attackInterval: 1.42,
    reach: 27,
    speed: 78,
    morale: 74,
    mass: 1.9,
    stability: 105,
    collisionRadius: 15,
    chargeDamage: 14,
    rangedDamage: 26,
    range: 310,
    reload: 2.35,
    projectileSpeed: 295,
    ammo: 40,
    ai: "有弹药时保持 235—305 距离环射，对有盾目标优先绕向侧后方；移动蓄势后接触敌人会造成轻骑冲撞，全团弹药耗尽后改用冲击骑兵的凿穿、脱离与再冲锋逻辑。",
    traits: [
      {
        name: "骑射环游",
        effect: "在 235—305 距离绕目标持续移动并射击；环绕路线受阻时自动反向",
        trigger: "拥有弹药、视线且战场空间允许时自动生效",
      },
      {
        name: "背盾迂回",
        effect: "目标拥有盾牌时，根据其当前朝向选择更快的环绕方向，尽量停留在目标背后射击，避开正面 120° 盾牌减伤区",
        trigger: "拥有弹药且当前射击目标拥有盾牌时自动生效",
      },
      {
        name: "马上射术",
        effect: `全体存活骑射手都能在移动中装填并同时放箭，移动射击命中率只降低 ${HORSE_ARCHER_MOVING_ACCURACY_PENALTY} 个百分点`,
      },
      {
        name: "个人箭袋",
        effect: "每名骑射手携带 40 支箭；全团弹药耗尽后改用 15 点近战伤害的短刀，并切换为冲击骑兵的循环冲锋 AI",
      },
      {
        name: "轻骑冲撞",
        effect: "连续移动 3 秒且体力不低于 55% 后蓄势；接触敌兵时按 1.9 质量×双方相对速度结算冲击力，达到敌兵实时稳定值即可击倒",
      },
      {
        name: "轻骑体魄",
        effect: "拥有 200 点体力与 78 移速，适合长时间骚扰；冲锋伤害没有冲击骑兵的额外加值，正面破阵能力较弱",
      },
    ],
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
    stability: 170,
    collisionRadius: 16,
    chargeDamage: 52,
    ai: "优先攻击弓兵、双手剑等非反骑兵单位，主动避开盾枪兵；至少四分之三骑兵打出冲击后才脱离，冲击足够时先凿穿阵线。",
    traits: [
      {
        name: "骑兵盾牌",
        effect: "正面 120° 内受到远程伤害降低 18%，受到近战伤害降低 22%",
        trigger: "攻击从骑兵正面命中时自动生效",
      },
      {
        name: "集体循环冲锋",
        effect: "至少 3/4 的存活骑兵完成冲锋命中后，军团才会拉开并准备下一轮冲锋",
      },
      {
        name: "凿穿阵线",
        effect: "冲击力达到目标稳定并造成击倒或击杀时，优先穿过敌阵再掉头",
      },
      {
        name: "重骑冲锋",
        effect: "冲锋伤害获得额外 60×速度比例，并叠加 52 点兵种冲锋值和冲击伤害",
        trigger: "连续移动 3 秒且体力不低于 55% 后接触敌人",
      },
    ],
  },
  warElephant: {
    key: "warElephant",
    baseType: "warElephant",
    name: "战象",
    subtitle: "碾碎阵线的巨兽单位",
    image: "/assets/tokens/war-elephant.png",
    cost: 1150,
    soldiers: 4,
    health: 1050,
    armor: 58,
    shield: 0,
    accuracy: 72,
    evasion: 2,
    meleeDamage: 220,
    armorPierce: 42,
    attackInterval: 1.85,
    reach: 50,
    speed: 48,
    morale: 96,
    mass: 9.5,
    stability: 430,
    collisionRadius: 31,
    chargeDamage: 300,
    ai: "优先冲击密集的无枪阵步兵和弓兵；凭高质量连续碾过多人并扰乱士气，但会主动降低对已架枪盾枪兵的目标优先级。",
    traits: [
      {
        name: "巨兽冲撞",
        effect: "质量 9.5；一次冲锋最多连续撞击 4 名不同敌人，每次都按相对速度独立计算冲击、伤害与击倒",
        trigger: "连续移动 3 秒且体力不低于 55% 后接触敌人",
      },
      {
        name: "象鼻横扫",
        effect: "近战命中后，对主目标 64 距离内最多 2 名敌人各造成本次基础伤害的 30%",
      },
      {
        name: "巨兽践踏",
        effect: `移动碾过敌兵时额外造成 ${WAR_ELEPHANT_TRAMPLE_DAMAGE} 点基础伤害；同一次接触不会逐帧重复触发，脱离后再次碾过可重新触发`,
        trigger: "战象实际移动并与敌兵发生穿越接触时自动生效，无需冲锋蓄势",
      },
      {
        name: "恐惧巨兽",
        effect: "成功冲撞造成的士气打击额外增加 8 点；自身高士气但仍会因严重伤亡溃逃",
      },
      {
        name: "庞大目标",
        effect: "4 头/队，每头 1050 生命且稳定极高，但碰撞体积大、闪避低；盾枪对其伤害与正面枪阵效果完整生效",
      },
    ],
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
    stability: 175,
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
    passiveSkill: {
      key: "lastStandFrenzy",
      name: "背水狂暴",
      effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
      trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次",
    },
    ai: "主帅带领二十名精锐亲卫接战；亲卫紧随主帅且永不溃逃，半数伤亡后背水狂暴。",
    traits: [
      {
        name: "精制盾牌",
        effect: "正面 120° 内受到远程伤害降低 62%，受到近战伤害降低 22%",
        trigger: "攻击从士兵正面命中时自动生效",
      },
      {
        name: "亲卫护主",
        effect: "主帅受到伤害时，70% 转移给最近的存活亲卫，主帅只承受剩余 30%",
        trigger: "主帅受击且仍有存活亲卫时自动生效",
      },
      {
        name: "不动摇",
        effect: "主帅与亲卫士气固定为最大值，不会因士气溃逃",
      },
    ],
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
    stability: 75,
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
      effect: "远程与近战攻击速度翻倍，穿甲提高 50%",
      trigger: "进入有效射程并取得视线时自动使用",
    },
    passiveSkill: {
      key: "lastStandFrenzy",
      name: "背水狂暴",
      effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
      trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次",
    },
    ai: "主帅带领十六名精锐射手停稳后集中射击；移动与撤退时不装填、不放箭，亲卫不会远离主帅，近身时使用精锐短兵器。",
    traits: [
      {
        name: "亲卫护主",
        effect: "主帅受到伤害时，70% 转移给最近的存活亲卫，主帅只承受剩余 30%",
        trigger: "主帅受击且仍有存活亲卫时自动生效",
      },
      {
        name: "精锐箭袋",
        effect: "每名射手携带 40 支箭；每支箭使用本军团实时远程伤害与穿甲",
      },
      {
        name: "定点齐射",
        effect: "作为步行弓兵，只有全队停稳后才能装填和放箭；移动期间完全停止远程攻击",
      },
      {
        name: "不动摇",
        effect: "主帅与亲卫士气固定为最大值，不会因士气溃逃",
      },
      {
        name: "无遮防护",
        effect: "没有盾牌，无法获得正面远程或近战盾牌减伤",
      },
    ],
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
    stability: 225,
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
    passiveSkill: {
      key: "lastStandFrenzy",
      name: "背水狂暴",
      effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
      trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次",
    },
    ai: "主帅带领十名精锐重骑共同冲锋；亲卫紧随主帅，达到参战门槛后优先凿穿敌阵。",
    traits: [
      {
        name: "重骑盾牌",
        effect: "正面 120° 内受到远程伤害降低 24%，受到近战伤害降低 22%",
        trigger: "攻击从骑兵正面命中时自动生效",
      },
      {
        name: "亲卫护主",
        effect: "主帅受到伤害时，70% 转移给最近的存活亲卫，主帅只承受剩余 30%",
        trigger: "主帅受击且仍有存活亲卫时自动生效",
      },
      {
        name: "不动摇",
        effect: "主帅与亲卫士气固定为最大值，不会因士气溃逃",
      },
      {
        name: "精锐重骑冲锋",
        effect: "冲锋伤害获得额外 60×速度比例，并叠加 72 点兵种冲锋值和冲击伤害",
        trigger: "连续移动 3 秒且体力不低于 55% 后接触敌人",
      },
    ],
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

function scaledPolygon(points: MapPoint[]): MapPoint[] {
  return points.map((point) => ({
    x: point.x * MAP_SCALE,
    y: point.y * MAP_SCALE,
  }));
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
  portraitArena: {
    key: "portraitArena",
    name: "竖屏 · 方寸竞技场",
    subtitle: "小型封闭场地，上下交锋，四周不可越界",
    image: "/assets/terrain/open-plain-v3.png",
    width: 480,
    height: 780,
    cameraFrame: { x: -20, y: -20, width: 520, height: 820 },
    playerDeployment: { x: 24, y: 434, width: 432, height: 322 },
    enemyDeployment: { x: 24, y: 24, width: 432, height: 322 },
    obstacles: [
      { name: "西侧矮栏", kind: "fence", collisionShape: "rect", blocksProjectiles: false,
        image: "/assets/obstacles/village-props.png", x: 108, y: 379, width: 68, height: 22,
        sprite: { x: 381, y: 700, width: 407, height: 171 } },
      { name: "东侧矮栏", kind: "fence", collisionShape: "rect", blocksProjectiles: false,
        image: "/assets/obstacles/village-props.png", x: 304, y: 379, width: 68, height: 22,
        sprite: { x: 381, y: 700, width: 407, height: 171 } },
    ],
    notes: ["480 × 780 的真实竖向场地，四周为不可越界边界", "两道矮栏阻挡移动但不挡箭，中间及两侧均可通行", "推荐每方 4–8 个军团；默认全场视野覆盖战场，手动放大后显示局部"],
  },
  portraitPlain: {
    key: "portraitPlain",
    name: "竖屏 · 长野对阵",
    subtitle: "上下纵深布阵，中央接战，两翼可迂回",
    image: "/assets/terrain/open-plain-v3.png",
    cameraFrame: scaledRect(580, 100, 440, 700),
    playerDeployment: scaledRect(620, 540, 360, 240),
    enemyDeployment: scaledRect(620, 120, 360, 240),
    obstacles: [],
    notes: ["为竖屏安排上下布阵与默认取景", "每方建议 4–8 个军团，大军可使用纵深阵型", "两翼仍可通行，必要时平移或缩小视野"],
  },
  portraitHill: {
    key: "portraitHill",
    name: "竖屏 · 中丘争夺",
    subtitle: "沿纵向争夺中央高地，弓兵与步兵协同推进",
    image: "/assets/maps/hill.webp",
    cameraFrame: scaledRect(580, 100, 440, 700),
    playerDeployment: scaledRect(620, 540, 360, 240),
    enemyDeployment: scaledRect(620, 120, 360, 240),
    obstacles: [],
    hill: scaledEllipse(800, 450, 270, 145),
    notes: ["为竖屏集中布阵，中央丘陵提供交战焦点", "高地弓兵射程 +30%", "两翼可绕行；每方建议 4–8 个军团"],
  },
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
    image: "/assets/terrain/river-neutral-v3.webp",
    ...deployment,
    obstacles: [],
    terrain: [
      {
        id: "river-water",
        name: "墨河深水",
        kind: "water",
        shape: {
          type: "polygon",
          points: scaledPolygon([
            { x: 0, y: 300 },
            { x: 150, y: 322 },
            { x: 320, y: 310 },
            { x: 480, y: 338 },
            { x: 650, y: 320 },
            { x: 800, y: 345 },
            { x: 960, y: 328 },
            { x: 1130, y: 346 },
            { x: 1290, y: 320 },
            { x: 1450, y: 300 },
            { x: 1600, y: 315 },
            { x: 1600, y: 565 },
            { x: 1450, y: 548 },
            { x: 1300, y: 575 },
            { x: 1130, y: 552 },
            { x: 960, y: 570 },
            { x: 800, y: 548 },
            { x: 640, y: 568 },
            { x: 490, y: 548 },
            { x: 320, y: 572 },
            { x: 150, y: 550 },
            { x: 0, y: 570 },
          ]),
        },
        image: "/assets/terrain/river-water-v2.webp",
      },
      {
        id: "river-ford",
        name: "东侧浅滩",
        kind: "ford",
        shape: {
          type: "polygon",
          points: scaledPolygon([
            { x: 1220, y: 275 },
            { x: 1550, y: 270 },
            { x: 1600, y: 285 },
            { x: 1600, y: 600 },
            { x: 1540, y: 610 },
            { x: 1220, y: 605 },
          ]),
        },
        image: "/assets/terrain/river-ford-v2.webp",
      },
      {
        id: "river-stone-bridge",
        name: "中央石桥",
        kind: "bridge",
        shape: {
          type: "rect",
          bounds: scaledRect(700, 285, 200, 305),
        },
        image: "/assets/terrain/river-stone-bridge-v3.webp",
      },
    ],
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
  openPlain: {
    key: "openPlain",
    name: "风痕平原",
    subtitle: "没有遮挡与地形惩罚，只比拼阵型、机动与正面战力",
    image: "/assets/terrain/open-plain-v3.png",
    ...deployment,
    obstacles: [],
    notes: ["全图无障碍，可自由展开大型阵型", "没有高地、深水或减速区域", "适合测试兵种强度与纯正面交锋"],
  },
  reedMarsh: {
    key: "reedMarsh",
    name: "芦泽汊口",
    subtitle: "三片浅沼切开中央平地，骑兵可绕行或冒险强渡",
    image: "/assets/terrain/reed-marsh-ground-v3.png",
    ...deployment,
    obstacles: [],
    terrain: [
      {
        id: "reed-marsh-west",
        name: "西侧浅沼",
        kind: "marsh",
        shape: {
          type: "polygon",
          points: scaledPolygon([
            { x: 90, y: 350 },
            { x: 120, y: 315 },
            { x: 180, y: 292 },
            { x: 255, y: 286 },
            { x: 335, y: 298 },
            { x: 410, y: 318 },
            { x: 490, y: 350 },
            { x: 545, y: 390 },
            { x: 550, y: 425 },
            { x: 525, y: 465 },
            { x: 470, y: 495 },
            { x: 395, y: 515 },
            { x: 310, y: 510 },
            { x: 235, y: 495 },
            { x: 170, y: 470 },
            { x: 120, y: 435 },
            { x: 92, y: 395 },
          ]),
        },
        image: "/assets/terrain/reed-marsh-wetland-v4.png",
        imageMode: "world",
        imageOpacity: 0.78,
      },
      {
        id: "reed-marsh-center",
        name: "中央浅沼",
        kind: "marsh",
        shape: {
          type: "polygon",
          points: scaledPolygon([
            { x: 600, y: 440 },
            { x: 620, y: 400 },
            { x: 660, y: 365 },
            { x: 720, y: 340 },
            { x: 790, y: 328 },
            { x: 860, y: 334 },
            { x: 930, y: 355 },
            { x: 995, y: 385 },
            { x: 1035, y: 425 },
            { x: 1025, y: 470 },
            { x: 990, y: 515 },
            { x: 945, y: 550 },
            { x: 875, y: 575 },
            { x: 800, y: 570 },
            { x: 730, y: 550 },
            { x: 675, y: 520 },
            { x: 635, y: 485 },
          ]),
        },
        image: "/assets/terrain/reed-marsh-wetland-v4.png",
        imageMode: "world",
        imageOpacity: 0.78,
      },
      {
        id: "reed-marsh-east",
        name: "东侧浅沼",
        kind: "marsh",
        shape: {
          type: "polygon",
          points: scaledPolygon([
            { x: 1070, y: 355 },
            { x: 1095, y: 315 },
            { x: 1140, y: 286 },
            { x: 1210, y: 278 },
            { x: 1290, y: 290 },
            { x: 1370, y: 310 },
            { x: 1440, y: 340 },
            { x: 1490, y: 375 },
            { x: 1520, y: 415 },
            { x: 1510, y: 455 },
            { x: 1475, y: 485 },
            { x: 1415, y: 505 },
            { x: 1340, y: 512 },
            { x: 1265, y: 500 },
            { x: 1195, y: 475 },
            { x: 1140, y: 445 },
            { x: 1095, y: 405 },
          ]),
        },
        image: "/assets/terrain/reed-marsh-wetland-v4.png",
        imageMode: "world",
        imageOpacity: 0.78,
      },
    ],
    notes: ["浅沼不会阻挡移动，但会破坏冲锋节奏", "步兵移速 -38% · 骑兵约 -55%", "三片浅沼之间保留可供大型单位穿行的干燥通道"],
  },
};

export const EMPTY_COUNTS: ArmyCounts = {
  swordShield: 0,
  spearShield: 0,
  greatsword: 0,
  archer: 0,
  skirmisher: 0,
  strategist: 0,
  warDrum: 0,
  ballista: 0,
  lassoCavalry: 0,
  horseArcher: 0,
  cavalry: 0,
  warElephant: 0,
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
        ? ["spearShield", "swordShield", "archer", "skirmisher", "greatsword", "cavalry", "lassoCavalry", "horseArcher", "warDrum", "ballista", ...heroWeights]
      : map === "hill"
        ? ["archer", "ballista", "horseArcher", "skirmisher", "swordShield", "spearShield", "greatsword", "cavalry", "lassoCavalry", "warDrum", ...heroWeights]
        : ["swordShield", "greatsword", "spearShield", "archer", "ballista", "skirmisher", "cavalry", "lassoCavalry", "horseArcher", "warDrum", ...heroWeights];
  if (budget >= 2600 && map !== "river") weighted.push("warElephant");

  while (remaining >= 300 && result.length < 14) {
    const affordable = weighted.filter(
      (key) =>
        UNITS[key].cost <= remaining &&
        (key !== "warDrum" || !result.some((item) => item.type === "warDrum")),
    );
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
