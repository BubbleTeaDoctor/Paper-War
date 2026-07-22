import {
  HORSE_ARCHER_MOVING_ACCURACY_PENALTY,
  MAPS,
  MAP_SCALE,
  SKIRMISHER_JAVELIN_IMPACT_FORCE,
  SKIRMISHER_LARGE_DAMAGE_MULTIPLIER,
  UNITS,
  WAR_DRUM_ACCURACY_BONUS,
  WAR_DRUM_ARMOR_PIERCE_BONUS,
  WAR_DRUM_AURA_RADIUS,
  WAR_DRUM_DAMAGE_BONUS,
  WAR_DRUM_MORALE_LOSS_MULTIPLIER,
  WAR_DRUM_STAMINA_REGEN_PER_SECOND,
  WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  type ArmyItem,
  type MapDefinition,
  type MapObstacle,
  type Team,
  type UnitDefinition,
  type UnitKey,
  type UpgradeKey,
} from "./data";
import {
  circleInsideTerrain,
  circleIntersectsTerrain,
  cloneTerrainFeature,
  pointInTerrain,
} from "./terrain";

export type BattlePhase = "deployment" | "battle" | "ended";
export type FormationKey =
  | "line"
  | "shieldWall"
  | "loose"
  | "column"
  | "square"
  | "wedge";

export interface FormationOption {
  key: FormationKey;
  name: string;
  summary: string;
  effect: string;
}

export const FORMATION_OPTIONS: FormationOption[] = [
  {
    key: "line",
    name: "横列",
    summary: "均衡展开",
    effect: "标准间距与速度，没有额外加成或惩罚。",
  },
  {
    key: "shieldWall",
    name: "盾墙",
    summary: "抗冲击，慢速",
    effect:
      "仅有盾单位可用；间距缩小 18%，稳定提高 30%，移动速度降低 25%。盾牌仍只保护正面 120°。",
  },
  {
    key: "loose",
    name: "松散",
    summary: "防箭，怕冲锋",
    effect:
      "士兵间距扩大 65%，敌方远程命中率降低 15 个百分点；稳定降低 15%。",
  },
  {
    key: "column",
    name: "纵列",
    summary: "快速穿行",
    effect:
      "军团缩为三列，移动速度提高 10%；密集纵深使敌方远程命中率提高 8 个百分点。",
  },
  {
    key: "square",
    name: "方阵",
    summary: "全向抗冲",
    effect:
      "军团收成方形，稳定提高 35%；移动速度降低 30%，敌方远程命中率提高 8 个百分点。",
  },
  {
    key: "wedge",
    name: "楔形",
    summary: "骑兵破阵",
    effect:
      "军团排成尖楔，移动速度提高 5%、稳定降低 10%；骑兵冲击力额外提高 20%。",
  },
];

export function formationAllowed(type: UnitKey, formation: FormationKey) {
  return formation !== "shieldWall" || UNITS[type].shield > 0;
}

export function formationSpeedMultiplier(formation: FormationKey) {
  if (formation === "shieldWall") return 0.75;
  if (formation === "loose") return 1;
  if (formation === "column") return 1.1;
  if (formation === "square") return 0.7;
  if (formation === "wedge") return 1.05;
  return 1;
}

export function formationStabilityMultiplier(formation: FormationKey) {
  if (formation === "shieldWall") return 1.3;
  if (formation === "loose") return 0.85;
  if (formation === "square") return 1.35;
  if (formation === "wedge") return 0.9;
  return 1;
}

export function formationIncomingRangedAccuracyModifier(
  formation: FormationKey,
) {
  if (formation === "loose") return -15;
  if (formation === "column" || formation === "square") return 8;
  return 0;
}

export function formationChargeForceMultiplier(
  type: UnitKey,
  formation: FormationKey,
) {
  return formation === "wedge" && isCavalryType(type) ? 1.2 : 1;
}

export type RegimentMode =
  | "部署"
  | "移动"
  | "坚守"
  | "推进"
  | "射击"
  | "游击投掷"
  | "战鼓支援"
  | "环射"
  | "绕后射击"
  | "接战"
  | "枪阵"
  | "边退边射"
  | "弓兵近战"
  | "拉开距离"
  | "凿穿"
  | "追击"
  | "溃逃"
  | "重整"
  | "败退";

export interface Point {
  x: number;
  y: number;
}

export interface Soldier {
  id: number;
  regimentId: string;
  team: Team;
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  facing: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  routed: boolean;
  attackTimer: number;
  attackPulse: number;
  hitPulse: number;
  hitAngle: number;
  movingTime: number;
  impactReadyUntil: number;
  impactSpeed: number;
  chargeHitIds: number[];
  knockedUntil: number;
  knockdownStarted: number;
  knockbackX: number;
  knockbackY: number;
  velocityX: number;
  velocityY: number;
  ammo: number;
  stamina: number;
  maxStamina: number;
  lastAttackAt: number;
  isCommander: boolean;
  attackAttempts: number;
  shotsFired: number;
  targetSoldierId?: number;
  path: Point[];
  pathTargetX: number;
  pathTargetY: number;
  stuckTime: number;
  avoidDirection: number;
  pathRetryAt: number;
  deathTime: number;
  kills: number;
}

export interface Regiment {
  id: string;
  item: ArmyItem;
  type: UnitKey;
  team: Team;
  x: number;
  y: number;
  facing: number;
  desiredFacing: number;
  columns: number;
  formation: FormationKey;
  soldiers: Soldier[];
  morale: number;
  maxMorale: number;
  targetId?: string;
  orderedTargetId?: string;
  moveOrder?: Point;
  moveOrderArrived: boolean;
  mode: RegimentMode;
  brace: boolean;
  ammo: number;
  shotTimer: number;
  chargeDistance: number;
  retreatTimer: number;
  kills: number;
  casualties: number;
  damageDealt: number;
  knockdowns: number;
  chargeImpacts: number;
  speedNow: number;
  statMultiplier: number;
  routeLane: number;
  chargeCycles: number;
  heroFrenzy: boolean;
  skillActiveUntil: number;
  skillReadyAt: number;
  skillUses: number;
  chargeParticipantIds: number[];
  chargeResolved: boolean;
  breakthroughUntil: number;
  breakthroughX?: number;
  breakthroughY?: number;
  lastChargeImpact: number;
  routedAt: number;
  rallyProgress: number;
  rallyUntil: number;
  routCount: number;
  lastDamageAt: number;
  lastChargeShockAt: number;
  casualtyRoutTriggered: boolean;
  shattered: boolean;
  withdrawn: boolean;
  rallyProtectionUntil: number;
  path: Point[];
  pathTargetX: number;
  pathTargetY: number;
  stuckTime: number;
  orbitDirection: -1 | 1;
  orbitBlockedTime: number;
}

export interface Projectile {
  id: number;
  team: Team;
  sourceRegimentId: string;
  targetSoldierId: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  ttl: number;
  damage: number;
  armorPierce: number;
  impactForce: number;
  hit: boolean;
  kind: "arrow" | "javelin";
}

export interface ImpactEffect {
  id: number;
  x: number;
  y: number;
  angle: number;
  force: number;
  stability: number;
  ttl: number;
  maxTtl: number;
  knockdown: boolean;
}

export type DamageKind = "melee" | "ranged" | "charge" | "brace";

export interface DamageEffect {
  id: number;
  x: number;
  y: number;
  damage: number;
  kind: DamageKind;
  ttl: number;
  maxTtl: number;
  killed: boolean;
}

export interface BattleNotice {
  id: number;
  team: Team;
  text: string;
  ttl: number;
  maxTtl: number;
}

export interface SelectionView {
  regiment: Regiment;
  definition: UnitDefinition;
  alive: number;
  max: number;
  averageHp: number;
  averageStamina: number;
  fatigueName: string;
  effectiveRange: number;
  hitChance: number;
  supportAccuracyBonus: number;
  supportCoverage: number;
  targetName: string;
  orderedTarget: boolean;
  commanderAlive: boolean;
  guardCount: number;
  terrainName: string;
  terrainDetail: string;
  terrainTone: "neutral" | "advantage" | "penalty";
  impactReady: number;
  impactRelativeSpeed: number;
  impactForce: number;
  impactDamage: number;
  effectiveStability: number;
  rallyProtectionRemaining: number;
  effectiveMeleeDamage: number;
  effectiveRangedDamage: number;
  effectiveArmorPierce: number;
  skillActiveRemaining: number;
  skillCooldownRemaining: number;
}

export interface BattleResult {
  winner: Team | "draw";
  playerRemaining: number;
  enemyRemaining: number;
  duration: number;
  playerKills: number;
  enemyKills: number;
  regiments: RegimentBattleResult[];
}

export interface RegimentBattleResult {
  id: string;
  team: Team;
  type: UnitKey;
  initialSoldiers: number;
  survivors: number;
  casualties: number;
  damageDealt: number;
  kills: number;
  knockdowns: number;
  chargeImpacts: number;
  chargeCycles: number;
  attackAttempts: number;
  shotsFired: number;
}

export interface BattleOverview {
  player: number;
  enemy: number;
  playerInitial: number;
  enemyInitial: number;
}

export interface EngineOptions {
  mapKey: keyof typeof MAPS;
  playerArmy: ArmyItem[];
  enemyArmy: ArmyItem[];
  seed: number;
  allowEnemyDeployment: boolean;
  enemyStatMultiplier?: number;
  onEnd?: (result: BattleResult) => void;
}

const TAU = Math.PI * 2;
const ROUT_SPEED_MULTIPLIER = 0.78;
export const STAMINA_DRAIN_MULTIPLIER = 0.5;
export const STAMINA_RECOVERY_MULTIPLIER = 2;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function angleTo(a: Point, b: Point) {
  return Math.atan2(b.y - a.y, b.x - a.x);
}

export const ROTATION_HANDLE_DISTANCE = 75;

export function rotationHandlePosition(regiment: Pick<Regiment, "x" | "y" | "facing">) {
  return {
    x: regiment.x + Math.cos(regiment.facing) * ROTATION_HANDLE_DISTANCE,
    y: regiment.y + Math.sin(regiment.facing) * ROTATION_HANDLE_DISTANCE,
  };
}

function normalizeAngle(angle: number) {
  while (angle > Math.PI) angle -= TAU;
  while (angle < -Math.PI) angle += TAU;
  return angle;
}

export function isInShieldFrontArc(
  attacker: Point,
  defender: Point & { facing: number },
) {
  return (
    Math.abs(normalizeAngle(angleTo(defender, attacker) - defender.facing)) <
    Math.PI / 3
  );
}

function pointInRect(point: Point, rect: { x: number; y: number; width: number; height: number }) {
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.width &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.height
  );
}

function pointInEllipse(
  point: Point,
  ellipse: { x: number; y: number; radiusX: number; radiusY: number },
) {
  const dx = (point.x - ellipse.x) / ellipse.radiusX;
  const dy = (point.y - ellipse.y) / ellipse.radiusY;
  return dx * dx + dy * dy <= 1;
}

function pointIntersectsObstacle(
  point: Point,
  obstacle: MapObstacle,
  radius = 0,
) {
  if (obstacle.collisionShape === "ellipse") {
    const centerX = obstacle.x + obstacle.width / 2;
    const centerY = obstacle.y + obstacle.height / 2;
    const radiusX = obstacle.width / 2 + radius;
    const radiusY = obstacle.height / 2 + radius;
    const dx = (point.x - centerX) / radiusX;
    const dy = (point.y - centerY) / radiusY;
    return dx * dx + dy * dy < 1;
  }
  return (
    point.x > obstacle.x - radius &&
    point.x < obstacle.x + obstacle.width + radius &&
    point.y > obstacle.y - radius &&
    point.y < obstacle.y + obstacle.height + radius
  );
}

function segmentIntersectsObstacle(
  start: Point,
  end: Point,
  obstacle: MapObstacle,
  radius = 0,
) {
  const steps = Math.ceil(distance(start, end) / 22);
  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / Math.max(1, steps);
    if (
      pointIntersectsObstacle(
        {
          x: start.x + (end.x - start.x) * ratio,
          y: start.y + (end.y - start.y) * ratio,
        },
        obstacle,
        radius,
      )
    ) {
      return true;
    }
  }
  return false;
}

export function segmentIsWalkable(
  map: MapDefinition,
  start: Point,
  end: Point,
  radius = 0,
) {
  const steps = Math.ceil(distance(start, end) / 16);
  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / Math.max(1, steps);
    if (
      !isPointWalkable(
        map,
        {
          x: start.x + (end.x - start.x) * ratio,
          y: start.y + (end.y - start.y) * ratio,
        },
        radius,
      )
    ) {
      return false;
    }
  }
  return true;
}

export function findPath(
  map: MapDefinition,
  start: Point,
  destination: Point,
  radius = 0,
) {
  if (segmentIsWalkable(map, start, destination, radius)) {
    return [{ ...destination }];
  }

  const cellSize = 42;
  const columns =
    Math.floor((WORLD_WIDTH - radius * 2) / cellSize) + 1;
  const rows =
    Math.floor((WORLD_HEIGHT - radius * 2) / cellSize) + 1;
  const keyFor = (column: number, row: number) => `${column},${row}`;
  const pointFor = (column: number, row: number): Point => ({
    x: clamp(radius + column * cellSize, radius, WORLD_WIDTH - radius),
    y: clamp(radius + row * cellSize, radius, WORLD_HEIGHT - radius),
  });
  const walkableCache = new Map<string, boolean>();
  const nodeIsWalkable = (column: number, row: number) => {
    if (column < 0 || row < 0 || column >= columns || row >= rows) return false;
    const key = keyFor(column, row);
    const cached = walkableCache.get(key);
    if (cached !== undefined) return cached;
    const walkable = isPointWalkable(map, pointFor(column, row), radius);
    walkableCache.set(key, walkable);
    return walkable;
  };
  const nearestNode = (point: Point) => {
    const candidates: Array<{
      column: number;
      row: number;
      point: Point;
      distance: number;
    }> = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if (!nodeIsWalkable(column, row)) continue;
        const candidate = pointFor(column, row);
        const candidateDistance =
          (candidate.x - point.x) ** 2 + (candidate.y - point.y) ** 2;
        candidates.push({
          column,
          row,
          point: candidate,
          distance: candidateDistance,
        });
      }
    }
    candidates.sort((first, second) => first.distance - second.distance);
    return candidates
      .slice(0, 32)
      .find((candidate) =>
        segmentIsWalkable(map, point, candidate.point, radius),
      );
  };

  const startNode = nearestNode(start);
  const goalNode = nearestNode(destination);
  if (!startNode || !goalNode) return [];
  const startKey = keyFor(startNode.column, startNode.row);
  const goalKey = keyFor(goalNode.column, goalNode.row);
  const open = new Set([startKey]);
  const cameFrom = new Map<string, string>();
  const positions = new Map<string, Point>([
    [startKey, startNode.point],
    [goalKey, goalNode.point],
  ]);
  const scores = new Map<string, number>([[startKey, 0]]);
  const estimates = new Map<string, number>([
    [startKey, distance(startNode.point, goalNode.point)],
  ]);
  const directions = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
  ] as const;

  while (open.size) {
    let currentKey = "";
    let bestEstimate = Number.POSITIVE_INFINITY;
    for (const key of open) {
      const estimate = estimates.get(key) ?? Number.POSITIVE_INFINITY;
      if (estimate < bestEstimate) {
        currentKey = key;
        bestEstimate = estimate;
      }
    }
    if (!currentKey) break;
    if (currentKey === goalKey) {
      const raw: Point[] = [];
      let key: string | undefined = currentKey;
      while (key) {
        const point = positions.get(key);
        if (point) raw.push(point);
        key = cameFrom.get(key);
      }
      raw.reverse();
      if (raw.length && distance(raw[0], start) < cellSize) raw.shift();
      if (
        raw.length &&
        segmentIsWalkable(map, raw[raw.length - 1], destination, radius)
      ) {
        raw.push({ ...destination });
      }
      const smoothed: Point[] = [];
      let cursor = { ...start };
      let index = 0;
      while (index < raw.length) {
        let furthest = -1;
        for (let candidate = raw.length - 1; candidate >= index; candidate -= 1) {
          if (segmentIsWalkable(map, cursor, raw[candidate], radius)) {
            furthest = candidate;
            break;
          }
        }
        if (furthest < 0) return [];
        smoothed.push(raw[furthest]);
        cursor = raw[furthest];
        index = furthest + 1;
      }
      return smoothed;
    }

    open.delete(currentKey);
    const [currentColumn, currentRow] = currentKey.split(",").map(Number);
    const currentPoint =
      positions.get(currentKey) ?? pointFor(currentColumn, currentRow);
    for (const [offsetColumn, offsetRow] of directions) {
      const column = currentColumn + offsetColumn;
      const row = currentRow + offsetRow;
      if (!nodeIsWalkable(column, row)) continue;
      if (
        offsetColumn !== 0 &&
        offsetRow !== 0 &&
        (!nodeIsWalkable(currentColumn + offsetColumn, currentRow) ||
          !nodeIsWalkable(currentColumn, currentRow + offsetRow))
      ) {
        continue;
      }
      const key = keyFor(column, row);
      const point = pointFor(column, row);
      positions.set(key, point);
      const candidateScore =
        (scores.get(currentKey) ?? Number.POSITIVE_INFINITY) +
        distance(currentPoint, point);
      if (candidateScore >= (scores.get(key) ?? Number.POSITIVE_INFINITY)) {
        continue;
      }
      cameFrom.set(key, currentKey);
      scores.set(key, candidateScore);
      estimates.set(
        key,
        candidateScore + distance(point, goalNode.point),
      );
      open.add(key);
    }
  }
  return [];
}

export function damageAfterArmor(
  damage: number,
  armor: number,
  armorPierce: number,
) {
  const effectiveArmor = Math.max(0, armor - armorPierce);
  return damage * (1 - effectiveArmor / (effectiveArmor + 100));
}

export function shieldDamageMultiplier(
  shield: number,
  frontal: boolean,
  kind: "melee" | "ranged",
) {
  if (!frontal || shield <= 0) return 1;
  return kind === "ranged" ? 1 - shield / 100 : 0.78;
}

export function calculatedHitChance(
  accuracy: number,
  evasion: number,
  modifier = 0,
) {
  return clamp(accuracy - evasion + modifier, 25, 95);
}

export function matchupMultiplier(
  attacker: UnitKey,
  defender: UnitKey,
  braced = false,
) {
  const attackerBase = baseUnitType(attacker);
  const defenderBase = baseUnitType(defender);
  if (attackerBase === "spearShield" && isLargeType(defender)) {
    return braced ? 2.2 : 1.9;
  }
  if (attackerBase === "greatsword" && defenderBase === "swordShield") return 1.15;
  if (attackerBase === "cavalry" && isArcherType(defender)) return 1.12;
  return 1;
}

export function calculatedImpactForce(mass: number, speed: number) {
  return Math.max(0, mass * speed);
}

export function calculatedStability(
  type: UnitKey,
  stamina: number,
  braced = false,
  nearbySupport = 0,
  formation: FormationKey = "line",
) {
  const definition = UNITS[type];
  const fatigueMultiplier = 0.7 + clamp(stamina, 0, 1) * 0.3;
  const braceMultiplier =
    braced && baseUnitType(type) === "spearShield" ? 2.6 : 1;
  const supportMultiplier = 1 + clamp(nearbySupport, 0, 4) * 0.08;
  return (
    definition.stability *
    fatigueMultiplier *
    braceMultiplier *
    supportMultiplier *
    formationStabilityMultiplier(formation)
  );
}

export function calculatedRelativeSpeed(
  attackerVelocity: Point,
  defenderVelocity: Point,
) {
  return Math.hypot(
    attackerVelocity.x - defenderVelocity.x,
    attackerVelocity.y - defenderVelocity.y,
  );
}

export function sweptRelativeDistance(
  attackerStart: Point,
  attackerEnd: Point,
  defenderStart: Point,
  defenderEnd: Point,
) {
  const startX = attackerStart.x - defenderStart.x;
  const startY = attackerStart.y - defenderStart.y;
  const deltaX =
    attackerEnd.x - attackerStart.x - (defenderEnd.x - defenderStart.x);
  const deltaY =
    attackerEnd.y - attackerStart.y - (defenderEnd.y - defenderStart.y);
  const lengthSquared = deltaX * deltaX + deltaY * deltaY;
  const ratio =
    lengthSquared > 0.0001
      ? clamp(-(startX * deltaX + startY * deltaY) / lengthSquared, 0, 1)
      : 0;
  return Math.hypot(startX + deltaX * ratio, startY + deltaY * ratio);
}

export function terrainElevation(map: MapDefinition, point: Point) {
  if (!map.hill) return 0;
  const dx = (point.x - map.hill.x) / map.hill.radiusX;
  const dy = (point.y - map.hill.y) / map.hill.radiusY;
  return clamp(1 - Math.hypot(dx, dy), 0, 1);
}

export function slopeSpeedMultiplier(
  map: MapDefinition,
  from: Point,
  to: Point,
) {
  const travel = distance(from, to);
  if (!map.hill || travel < 0.01) return 1;
  const elevationChange =
    terrainElevation(map, to) - terrainElevation(map, from);
  const directionalSlope = clamp((elevationChange / travel) * 180, -1, 1);
  return directionalSlope > 0
    ? 1 - directionalSlope * 0.3
    : 1 + -directionalSlope * 0.2;
}

export function calculatedHighGroundAdvantage(
  map: MapDefinition,
  attacker: Point,
  defender: Point,
) {
  const attackerElevation = terrainElevation(map, attacker);
  const defenderElevation = terrainElevation(map, defender);
  if (attackerElevation > 0.08 && defenderElevation > 0.08) return 0;
  return clamp((attackerElevation - defenderElevation - 0.08) / 0.55, 0, 1);
}

export function calculatedChargeDamage(type: UnitKey, speed: number) {
  const definition = UNITS[type];
  const force = calculatedImpactForce(definition.mass, speed);
  const speedRatio = clamp(speed / Math.max(1, definition.speed), 0, 1.35);
  return (
    definition.chargeDamage * speedRatio +
    force * 0.12 +
    (isShockCavalryType(type) ? 60 * speedRatio : 0)
  );
}

export function isPointWalkable(
  map: MapDefinition,
  point: Point,
  radius = 0,
) {
  if (
    point.x < radius ||
    point.x > WORLD_WIDTH - radius ||
    point.y < radius ||
    point.y > WORLD_HEIGHT - radius
  ) {
    return false;
  }
  for (const obstacle of map.obstacles) {
    if (pointIntersectsObstacle(point, obstacle, radius)) return false;
  }
  if (circleIntersectsTerrain(map, "water", point, radius)) {
    const crossing =
      circleInsideTerrain(map, "bridge", point, radius) ||
      circleInsideTerrain(map, "ford", point, radius);
    if (!crossing) return false;
  }
  return true;
}

function upgradedStat(
  item: ArmyItem,
  stat: UpgradeKey,
  base: number,
): number {
  const levels = item.upgrades[stat] ?? 0;
  if (!levels) return base;
  if (stat === "morale") return base + levels * 20;
  return base * (1 + levels * (stat === "speed" ? 0.1 : 0.15));
}

function regimentStats(regiment: Regiment) {
  const definition = UNITS[regiment.type];
  const multiplier = regiment.statMultiplier;
  return {
    health: upgradedStat(regiment.item, "health", definition.health) * multiplier,
    damage: upgradedStat(regiment.item, "damage", definition.meleeDamage) * multiplier,
    speed: upgradedStat(regiment.item, "speed", definition.speed) * multiplier,
    attackInterval:
      definition.attackInterval /
      ((1 + (regiment.item.upgrades.speed ?? 0) * 0.1) * multiplier),
    morale: upgradedStat(regiment.item, "morale", definition.morale) * multiplier,
  };
}

function baseUnitType(type: UnitKey) {
  return UNITS[type].baseType;
}

function isArcherType(type: UnitKey) {
  return (
    baseUnitType(type) === "archer" ||
    type === "horseArcher" ||
    type === "skirmisher"
  );
}

function isCavalryType(type: UnitKey) {
  return baseUnitType(type) === "cavalry" || type === "horseArcher";
}

function isShockCavalryType(type: UnitKey) {
  return baseUnitType(type) === "cavalry";
}

function isHorseArcherOrbitMode(regiment: Pick<Regiment, "type" | "mode">) {
  return (
    regiment.type === "horseArcher" &&
    (regiment.mode === "环射" ||
      regiment.mode === "绕后射击" ||
      regiment.mode === "边退边射")
  );
}

function usesCoordinatedCavalryCharge(
  regiment: Pick<Regiment, "type" | "mode" | "ammo">,
) {
  return (
    isShockCavalryType(regiment.type) ||
    (regiment.type === "horseArcher" &&
      regiment.ammo <= 0 &&
      !isHorseArcherOrbitMode(regiment))
  );
}

function isWarElephantType(type: UnitKey) {
  return type === "warElephant";
}

function isLargeType(type: UnitKey) {
  return isCavalryType(type) || isWarElephantType(type);
}

function isHeroType(type: UnitKey) {
  return UNITS[type].heroRetinue !== undefined;
}

function staminaRatio(soldier: Soldier) {
  return clamp(soldier.stamina / Math.max(1, soldier.maxStamina), 0, 1);
}

function fatigueSpeedMultiplier(soldier: Soldier) {
  return 0.62 + staminaRatio(soldier) * 0.38;
}

function fatigueCombatMultiplier(soldier: Soldier) {
  return 0.72 + staminaRatio(soldier) * 0.28;
}

function hasChargeStamina(soldier: Soldier) {
  return staminaRatio(soldier) >= 0.55;
}

class SeededRandom {
  constructor(private state: number) {}

  next() {
    this.state = (this.state * 1664525 + 1013904223) >>> 0;
    return this.state / 4294967296;
  }

  between(min: number, max: number) {
    return min + (max - min) * this.next();
  }
}

function seededUpdateOrder(seed: number) {
  let mixed = seed >>> 0;
  mixed ^= mixed >>> 16;
  mixed = Math.imul(mixed, 0x7feb352d);
  mixed ^= mixed >>> 15;
  mixed = Math.imul(mixed, 0x846ca68b);
  mixed ^= mixed >>> 16;
  return mixed & 1;
}

let projectileSequence = 1;
let impactSequence = 1;
let damageSequence = 1;
let noticeSequence = 1;

function formationColumns(
  type: UnitKey,
  size: number,
  formation: FormationKey = "line",
) {
  if (formation === "shieldWall") {
    return Math.min(isCavalryType(type) ? 6 : 10, size);
  }
  if (formation === "column") return Math.min(3, size);
  if (formation === "square") return Math.min(Math.ceil(Math.sqrt(size)), size);
  if (isWarElephantType(type)) return Math.min(2, size);
  if (isCavalryType(type)) return Math.min(5, size);
  return Math.min(8, size);
}

export function formationSlotPosition(
  regiment: Pick<
    Regiment,
    "x" | "y" | "facing" | "columns" | "type" | "formation"
  >,
  index: number,
) {
  const definition = UNITS[regiment.type];
  if (definition.heroRetinue !== undefined && index === 0) {
    return { x: regiment.x, y: regiment.y };
  }
  const formationIndex =
    definition.heroRetinue !== undefined ? index - 1 : index;
  const spacingMultiplier =
    regiment.formation === "shieldWall"
      ? 0.82
      : regiment.formation === "loose"
        ? 1.65
        : regiment.formation === "square"
          ? 0.9
          : regiment.formation === "wedge"
            ? 0.95
            : 1;
  const spacing =
    (definition.collisionRadius * 2 +
      (isCavalryType(regiment.type) ? 4 : 2)) *
    spacingMultiplier;
  let column = formationIndex % regiment.columns;
  let row = Math.floor(formationIndex / regiment.columns);
  let rowWidth = regiment.columns;
  if (regiment.formation === "wedge") {
    row = Math.floor((Math.sqrt(8 * formationIndex + 1) - 1) / 2);
    const rowStart = (row * (row + 1)) / 2;
    column = formationIndex - rowStart;
    rowWidth = row + 1;
  }
  if (definition.heroRetinue !== undefined) row += 1;
  const lateral = (column - (rowWidth - 1) / 2) * spacing;
  const depth = row * spacing;
  const forwardX = Math.cos(regiment.facing);
  const forwardY = Math.sin(regiment.facing);
  const rightX = -forwardY;
  const rightY = forwardX;
  return {
    x: regiment.x + rightX * lateral - forwardX * depth,
    y: regiment.y + rightY * lateral - forwardY * depth,
  };
}

function boundsForSlots(slots: Point[], radius: number) {
  const xs = slots.map((point) => point.x);
  const ys = slots.map((point) => point.y);
  return {
    x: Math.min(...xs) - radius,
    y: Math.min(...ys) - radius,
    width: Math.max(...xs) - Math.min(...xs) + radius * 2,
    height: Math.max(...ys) - Math.min(...ys) + radius * 2,
  };
}

function boundsOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
) {
  return !(
    a.x + a.width <= b.x ||
    a.x >= b.x + b.width ||
    a.y + a.height <= b.y ||
    a.y >= b.y + b.height
  );
}

function routeLaneFor(regiment: Regiment) {
  const lanes =
    isCavalryType(regiment.type)
      ? [305 * MAP_SCALE, 1295 * MAP_SCALE]
      : [305 * MAP_SCALE, 790 * MAP_SCALE, 1295 * MAP_SCALE];
  return lanes.reduce((best, lane) =>
    Math.abs(lane - regiment.x) < Math.abs(best - regiment.x) ? lane : best,
  );
}

function arrangeDeployment(
  regiments: Regiment[],
  map: MapDefinition,
  deployment: { x: number; y: number; width: number; height: number },
  team: Team,
) {
  const placed: Array<{ x: number; y: number; width: number; height: number }> = [];
  const xCandidates = Array.from(
    { length: Math.floor(deployment.width / 10) + 1 },
    (_, index) => deployment.x + index * 10,
  );
  const yCandidates = Array.from(
    { length: Math.floor(deployment.height / 8) + 1 },
    (_, index) =>
      team === "player"
        ? deployment.y + index * 8
        : deployment.y + deployment.height - index * 8,
  );

  for (const regiment of regiments) {
    const radius = UNITS[regiment.type].collisionRadius;
    let found:
      | {
          x: number;
          y: number;
          slots: Point[];
          bounds: { x: number; y: number; width: number; height: number };
        }
      | undefined;

    for (const y of yCandidates) {
      for (const x of xCandidates) {
        const anchor = { ...regiment, x, y };
        const slots = regiment.soldiers.map((_, index) =>
          formationSlotPosition(anchor, index),
        );
        if (
          !slots.every(
            (point) =>
              pointInRect(point, deployment) &&
              isPointWalkable(map, point, radius),
          )
        ) {
          continue;
        }
        const bounds = boundsForSlots(slots, radius + 2);
        if (placed.some((other) => boundsOverlap(bounds, other))) continue;
        found = { x, y, slots, bounds };
        break;
      }
      if (found) break;
    }

    if (!found) continue;
    regiment.x = found.x;
    regiment.y = found.y;
    regiment.soldiers.forEach((soldier, index) => {
      soldier.x = found!.slots[index].x;
      soldier.y = found!.slots[index].y;
    });
    regiment.routeLane = routeLaneFor(regiment);
    placed.push(found.bounds);
  }
}

function createRegiments(
  army: ArmyItem[],
  team: Team,
  map: MapDefinition,
  enemyMultiplier: number,
) {
  let nextSoldierId = team === "player" ? 1 : 100_003;
  const deployment =
    team === "player" ? map.playerDeployment : map.enemyDeployment;
  const facing = team === "player" ? -Math.PI / 2 : Math.PI / 2;
  const perRow = Math.min(6, Math.max(1, Math.ceil(army.length / 2)));

  const regiments = army.map((item, index): Regiment => {
    const definition = UNITS[item.type];
    const row = Math.floor(index / perRow);
    const column = index % perRow;
    const x =
      deployment.x +
      ((column + 1) / (perRow + 1)) * deployment.width +
      (row % 2 ? 24 : 0);
    const y =
      team === "player"
        ? deployment.y + 52 + row * 94
        : deployment.y + deployment.height - 52 - row * 94;
    const statMultiplier = team === "enemy" ? enemyMultiplier : 1;
    const maxMorale =
      upgradedStat(item, "morale", definition.morale) * statMultiplier;
    const regiment: Regiment = {
      id: `${team}-${item.id}`,
      item,
      type: item.type,
      team,
      x,
      y,
      facing,
      desiredFacing: facing,
      columns: formationColumns(item.type, definition.soldiers),
      formation: "line",
      soldiers: [],
      morale: maxMorale,
      maxMorale,
      mode: "部署",
      orderedTargetId: undefined,
      moveOrder: undefined,
      moveOrderArrived: false,
      brace: false,
      ammo: (definition.ammo ?? 0) * definition.soldiers,
      shotTimer: 0.4 + index * 0.13,
      chargeDistance: 0,
      retreatTimer: 0,
      kills: 0,
      casualties: 0,
      damageDealt: 0,
      knockdowns: 0,
      chargeImpacts: 0,
      speedNow: 0,
      statMultiplier,
      routeLane: 790 * MAP_SCALE,
      chargeCycles: 0,
      heroFrenzy: false,
      skillActiveUntil: 0,
      skillReadyAt: 0,
      skillUses: 0,
      chargeParticipantIds: [],
      chargeResolved: false,
      breakthroughUntil: 0,
      lastChargeImpact: -100,
      routedAt: -1,
      rallyProgress: 0,
      rallyUntil: 0,
      routCount: 0,
      lastDamageAt: -100,
      lastChargeShockAt: -100,
      casualtyRoutTriggered: false,
      shattered: false,
      withdrawn: false,
      rallyProtectionUntil: 0,
      path: [],
      pathTargetX: x,
      pathTargetY: y,
      stuckTime: 0,
      orbitDirection: (index + (team === "player" ? 0 : 1)) % 2 ? -1 : 1,
      orbitBlockedTime: 0,
    };
    const baseMaxHp =
      upgradedStat(item, "health", definition.health) * statMultiplier;
    regiment.soldiers = Array.from(
      { length: definition.soldiers },
      (_, soldierIndex): Soldier => {
        const slot = formationSlotPosition(regiment, soldierIndex);
        const isCommander = isHeroType(item.type) && soldierIndex === 0;
        const maxHp =
          baseMaxHp *
          (isCommander ? definition.commanderHealthMultiplier ?? 1 : 1);
        const maxStamina = isCavalryType(item.type)
          ? 200
          : isWarElephantType(item.type)
            ? 160
            : 100;
        return {
          id: nextSoldierId++,
          regimentId: regiment.id,
          team,
          x: slot.x,
          y: slot.y,
          previousX: slot.x,
          previousY: slot.y,
          facing,
          hp: maxHp,
          maxHp,
          alive: true,
          routed: false,
          attackTimer: (soldierIndex % 6) * 0.08,
          attackPulse: 0,
          hitPulse: 0,
          hitAngle: facing,
          movingTime: 0,
          impactReadyUntil: 0,
          impactSpeed: 0,
          chargeHitIds: [],
          knockedUntil: 0,
          knockdownStarted: 0,
          knockbackX: 0,
          knockbackY: 0,
          velocityX: 0,
          velocityY: 0,
          ammo: definition.ammo ?? 0,
          stamina: maxStamina,
          maxStamina,
          lastAttackAt: -100,
          isCommander,
          attackAttempts: 0,
          shotsFired: 0,
          path: [],
          pathTargetX: slot.x,
          pathTargetY: slot.y,
          stuckTime: 0,
          avoidDirection: soldierIndex % 2 ? 1 : -1,
          pathRetryAt: 0,
          deathTime: 0,
          kills: 0,
        };
      },
    );
    return regiment;
  });

  arrangeDeployment(regiments, map, deployment, team);
  return regiments;
}

export class BattleEngine {
  readonly map: MapDefinition;
  readonly regiments: Regiment[];
  readonly projectiles: Projectile[] = [];
  readonly impacts: ImpactEffect[] = [];
  readonly damageEffects: DamageEffect[] = [];
  readonly notices: BattleNotice[] = [];
  readonly options: EngineOptions;
  phase: BattlePhase = "deployment";
  elapsed = 0;
  speed = 1;
  paused = false;
  inspect = false;
  selectedId?: string;
  selectedObstacleName?: string;
  hoverSoldierId?: number;
  private random: SeededRandom;
  private accumulator = 0;
  private stepSequence: number;
  private ended = false;

  constructor(options: EngineOptions) {
    this.options = options;
    this.stepSequence = seededUpdateOrder(options.seed);
    const sourceMap = MAPS[options.mapKey];
    this.map = {
      ...sourceMap,
      playerDeployment: { ...sourceMap.playerDeployment },
      enemyDeployment: { ...sourceMap.enemyDeployment },
      obstacles: sourceMap.obstacles.map((obstacle) => ({
        ...obstacle,
        sprite: { ...obstacle.sprite },
      })),
      terrain: sourceMap.terrain?.map(cloneTerrainFeature),
      water: sourceMap.water ? { ...sourceMap.water } : undefined,
      bridge: sourceMap.bridge ? { ...sourceMap.bridge } : undefined,
      bridges: sourceMap.bridges?.map((bridge) => ({ ...bridge })),
      ford: sourceMap.ford ? { ...sourceMap.ford } : undefined,
      fords: sourceMap.fords?.map((ford) => ({ ...ford })),
      hill: sourceMap.hill ? { ...sourceMap.hill } : undefined,
      notes: [...sourceMap.notes],
    };
    this.random = new SeededRandom(options.seed);
    this.regiments = [
      ...createRegiments(options.playerArmy, "player", this.map, 1),
      ...createRegiments(
        options.enemyArmy,
        "enemy",
        this.map,
        options.enemyStatMultiplier ?? 1,
      ),
    ];
  }

  get soldiers() {
    return this.regiments.flatMap((regiment) => regiment.soldiers);
  }

  startBattle() {
    if (this.phase !== "deployment") return;
    this.phase = "battle";
    this.selectedObstacleName = undefined;
    for (const regiment of this.regiments) regiment.mode = "推进";
  }

  update(deltaSeconds: number) {
    if (this.paused || this.phase !== "battle" || this.ended) return;
    this.accumulator += Math.min(deltaSeconds, 0.05) * this.speed;
    const fixedStep = 1 / 30;
    let loops = 0;
    while (this.accumulator >= fixedStep && loops < 5) {
      this.step(fixedStep);
      this.accumulator -= fixedStep;
      loops += 1;
    }
  }

  private step(dt: number) {
    this.elapsed += dt;
    for (let index = this.impacts.length - 1; index >= 0; index -= 1) {
      this.impacts[index].ttl -= dt;
      if (this.impacts[index].ttl <= 0) this.impacts.splice(index, 1);
    }
    for (let index = this.damageEffects.length - 1; index >= 0; index -= 1) {
      this.damageEffects[index].ttl -= dt;
      if (this.damageEffects[index].ttl <= 0) {
        this.damageEffects.splice(index, 1);
      }
    }
    for (let index = this.notices.length - 1; index >= 0; index -= 1) {
      this.notices[index].ttl -= dt;
      if (this.notices[index].ttl <= 0) this.notices.splice(index, 1);
    }
    for (const soldier of this.soldiers) {
      soldier.previousX = soldier.x;
      soldier.previousY = soldier.y;
      soldier.attackPulse = Math.max(0, soldier.attackPulse - dt * 3.4);
      soldier.hitPulse = Math.max(0, soldier.hitPulse - dt * 2.6);
      this.updateKnockdown(soldier, dt);
    }
    const updateOrder =
      this.stepSequence % 2 === 0
        ? this.regiments
        : [...this.regiments].reverse();
    this.stepSequence += 1;
    for (const regiment of updateOrder) {
      this.updateRegiment(regiment, dt);
    }
    for (const regiment of this.regiments) {
      this.updateStamina(regiment, dt);
    }
    this.resolveChargeContacts();
    this.resolveSoldierCollisions();
    for (const regiment of this.regiments) {
      this.recenterFormation(regiment, dt);
    }
    this.updateProjectiles(dt);
    this.updateMorale(dt);
    this.checkEnd();
  }

  private updateStamina(regiment: Regiment, dt: number) {
    for (const soldier of this.survivingSoldiers(regiment)) {
      const speed = Math.hypot(soldier.velocityX, soldier.velocityY);
      const recentlyFought = this.elapsed - soldier.lastAttackAt < 1.4;
      const warDrumSupported = this.hasWarDrumSupport(regiment, soldier);
      if (speed > 8) {
        const movementDrain = isCavalryType(regiment.type) ? 3.1 : 2.35;
        soldier.stamina = Math.max(
          0,
          soldier.stamina -
            movementDrain * STAMINA_DRAIN_MULTIPLIER * dt,
        );
      } else if (recentlyFought) {
        soldier.stamina = Math.max(
          0,
          soldier.stamina - 1.1 * STAMINA_DRAIN_MULTIPLIER * dt,
        );
      } else {
        const recovery = isCavalryType(regiment.type)
          ? isHeroType(regiment.type)
            ? 11.5
            : 10
          : isHeroType(regiment.type)
            ? 6.2
            : 5.1;
        soldier.stamina = Math.min(
          soldier.maxStamina,
          soldier.stamina +
            recovery *
              STAMINA_RECOVERY_MULTIPLIER *
              this.warDrumStaminaRecoveryMultiplier(regiment, soldier) *
              dt,
        );
      }
      if (warDrumSupported) {
        soldier.stamina = Math.min(
          soldier.maxStamina,
          soldier.stamina + WAR_DRUM_STAMINA_REGEN_PER_SECOND * dt,
        );
      }
      if (!hasChargeStamina(soldier)) {
        soldier.movingTime = 0;
        soldier.impactReadyUntil = 0;
        soldier.impactSpeed = 0;
        soldier.chargeHitIds = [];
      }
    }
  }

  private updateKnockdown(soldier: Soldier, dt: number) {
    if (soldier.knockedUntil <= this.elapsed) {
      soldier.knockbackX = 0;
      soldier.knockbackY = 0;
      return;
    }
    const regiment = this.regiments.find(
      (candidate) => candidate.id === soldier.regimentId,
    );
    if (!regiment) return;
    const radius = UNITS[regiment.type].collisionRadius;
    const next = {
      x: soldier.x + soldier.knockbackX * dt,
      y: soldier.y + soldier.knockbackY * dt,
    };
    if (isPointWalkable(this.map, next, radius)) {
      soldier.x = next.x;
      soldier.y = next.y;
      soldier.velocityX = soldier.knockbackX;
      soldier.velocityY = soldier.knockbackY;
    } else {
      soldier.knockbackX = 0;
      soldier.knockbackY = 0;
      soldier.velocityX = 0;
      soldier.velocityY = 0;
    }
    const slowdown = Math.max(0, 1 - dt * 3.8);
    soldier.knockbackX *= slowdown;
    soldier.knockbackY *= slowdown;
  }

  private activeRegiments(team: Team) {
    return this.regiments.filter(
      (regiment) =>
        regiment.team === team &&
        !regiment.withdrawn &&
        regiment.morale > 0 &&
        regiment.soldiers.some((soldier) => soldier.alive && !soldier.routed),
    );
  }

  private routedRegiments(team: Team) {
    return this.regiments.filter(
      (regiment) =>
        regiment.team === team &&
        !regiment.withdrawn &&
        (regiment.mode === "溃逃" || regiment.mode === "败退") &&
        regiment.soldiers.some((soldier) => soldier.alive),
    );
  }

  private survivingSoldiers(regiment: Regiment) {
    if (regiment.withdrawn) return [];
    return regiment.soldiers.filter((soldier) => soldier.alive);
  }

  private livingSoldiers(regiment: Regiment) {
    return regiment.soldiers.filter((soldier) => soldier.alive && !soldier.routed);
  }

  private activeWarDrums(team: Team) {
    return this.regiments.filter(
      (candidate) =>
        candidate.type === "warDrum" &&
        candidate.team === team &&
        !candidate.withdrawn &&
        candidate.morale > 0 &&
        candidate.mode !== "溃逃" &&
        candidate.mode !== "败退" &&
        this.livingSoldiers(candidate).length > 0,
    );
  }

  hasWarDrumSupport(regiment: Regiment, soldier?: Soldier) {
    const recipients = soldier ? [soldier] : this.livingSoldiers(regiment);
    return this.activeWarDrums(regiment.team).some(
      (candidate) =>
        candidate.id !== regiment.id &&
        recipients.some(
          (recipient) =>
            recipient.alive &&
            !recipient.routed &&
            distance(candidate, recipient) <= WAR_DRUM_AURA_RADIUS,
        ),
    );
  }

  private warDrumSupportCoverage(regiment: Regiment) {
    const living = this.livingSoldiers(regiment);
    if (!living.length) return 0;
    return (
      living.filter((soldier) => this.hasWarDrumSupport(regiment, soldier))
        .length / living.length
    );
  }

  private warDrumAccuracyBonus(regiment: Regiment, soldier?: Soldier) {
    const coverage = soldier
      ? this.hasWarDrumSupport(regiment, soldier)
        ? 1
        : 0
      : this.warDrumSupportCoverage(regiment);
    return WAR_DRUM_ACCURACY_BONUS * coverage;
  }

  private warDrumDamageBonus(regiment: Regiment, soldier?: Soldier) {
    const coverage = soldier
      ? this.hasWarDrumSupport(regiment, soldier)
        ? 1
        : 0
      : this.warDrumSupportCoverage(regiment);
    return WAR_DRUM_DAMAGE_BONUS * coverage;
  }

  private warDrumArmorPierceBonus(regiment: Regiment, soldier?: Soldier) {
    const coverage = soldier
      ? this.hasWarDrumSupport(regiment, soldier)
        ? 1
        : 0
      : this.warDrumSupportCoverage(regiment);
    return WAR_DRUM_ARMOR_PIERCE_BONUS * coverage;
  }

  private warDrumMoraleLossMultiplier(
    regiment: Regiment,
    soldier?: Soldier,
  ) {
    const coverage = soldier
      ? this.hasWarDrumSupport(regiment, soldier)
        ? 1
        : 0
      : this.warDrumSupportCoverage(regiment);
    return 1 - (1 - WAR_DRUM_MORALE_LOSS_MULTIPLIER) * coverage;
  }

  private warDrumStaminaRecoveryMultiplier(
    regiment: Regiment,
    soldier: Soldier,
  ) {
    return this.hasWarDrumSupport(regiment, soldier)
      ? WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER
      : 1;
  }

  private tryWarDrumRally(drum: Regiment) {
    if (
      drum.type !== "warDrum" ||
      drum.skillUses > 0 ||
      drum.morale <= 0 ||
      !this.livingSoldiers(drum).length
    ) {
      return;
    }
    const routed = this.regiments
      .filter(
        (candidate) =>
          candidate.id !== drum.id &&
          candidate.team === drum.team &&
          !candidate.withdrawn &&
          !candidate.shattered &&
          (candidate.mode === "溃逃" ||
            (candidate.morale <= 0 && candidate.casualtyRoutTriggered)) &&
          this.survivingSoldiers(candidate).length > 0 &&
          this.survivingSoldiers(candidate).some(
            (soldier) => distance(soldier, drum) <= WAR_DRUM_AURA_RADIUS,
          ),
      )
      .sort(
        (first, second) =>
          distance(first, drum) - distance(second, drum),
      )[0];
    if (!routed) return;

    drum.skillUses = 1;
    routed.morale = Math.max(routed.morale, routed.maxMorale * 0.3);
    routed.routedAt = -1;
    routed.rallyProgress = 0;
    routed.rallyUntil = this.elapsed + 2.2;
    routed.rallyProtectionUntil = this.elapsed + 8;
    routed.mode = "重整";
    routed.speedNow = 0;
    this.notices.push({
      id: noticeSequence++,
      team: drum.team,
      text: `${drum.team === "player" ? "我方" : "敌军"}战鼓重整！${UNITS[routed.type].name}恢复 30% 士气`,
      ttl: 3.6,
      maxTtl: 3.6,
    });
    for (const soldier of this.survivingSoldiers(routed)) {
      soldier.routed = false;
      soldier.movingTime = 0;
      soldier.impactReadyUntil = 0;
      soldier.impactSpeed = 0;
      soldier.chargeHitIds = [];
      soldier.velocityX = 0;
      soldier.velocityY = 0;
      soldier.path = [];
      soldier.stuckTime = 0;
    }
  }

  private preRoutMoraleFloor(regiment: Regiment, survivorCount: number) {
    if (isHeroType(regiment.type) && survivorCount > 0) {
      return regiment.maxMorale;
    }
    if (
      regiment.shattered ||
      regiment.casualtyRoutTriggered ||
      survivorCount <= 0
    ) {
      return 0;
    }
    const casualtyRatio = 1 - survivorCount / regiment.soldiers.length;
    return (
      regiment.maxMorale *
      clamp((0.74 - casualtyRatio) * 0.65, 0, 0.36)
    );
  }

  private heroSkillActive(regiment: Regiment) {
    return Boolean(
      UNITS[regiment.type].heroSkill &&
        regiment.skillActiveUntil > this.elapsed,
    );
  }

  private heroAttackIntervalMultiplier(regiment: Regiment) {
    const skillMultiplier =
      regiment.type === "heroArcher" && this.heroSkillActive(regiment)
        ? 0.5
        : 1;
    return skillMultiplier * (regiment.heroFrenzy ? 1 / 1.3 : 1);
  }

  private heroMovementMultiplier(regiment: Regiment) {
    return regiment.type === "heroCavalry" && this.heroSkillActive(regiment)
      ? 1.6
      : 1;
  }

  private tryActivateHeroSkill(
    regiment: Regiment,
    target: Regiment,
    contactDistance: number,
    targetDistance: number,
  ) {
    const definition = UNITS[regiment.type];
    const skill = definition.heroSkill;
    if (
      !skill ||
      this.heroSkillActive(regiment) ||
      this.elapsed < regiment.skillReadyAt
    ) {
      return;
    }
    const shouldActivate =
      regiment.type === "heroCavalry"
        ? targetDistance <= regimentStats(regiment).speed * 4
        : regiment.type === "heroArcher"
          ? targetDistance <= this.effectiveRange(regiment) &&
            this.hasLineOfSight(regiment, target)
          : contactDistance <=
            definition.reach + UNITS[target.type].collisionRadius + 28;
    if (!shouldActivate) return;

    regiment.skillActiveUntil = this.elapsed + skill.duration;
    regiment.skillReadyAt = this.elapsed + skill.cooldown;
    regiment.skillUses += 1;
    if (regiment.type === "heroArcher") {
      regiment.shotTimer *= 0.5;
    }
  }

  private tryActivateCasualtyFrenzy(regiment: Regiment) {
    if (
      regiment.heroFrenzy ||
      UNITS[regiment.type].passiveSkill?.key !== "lastStandFrenzy"
    ) {
      return;
    }
    const survivors = regiment.soldiers.filter(
      (soldier) => soldier.alive,
    );
    if (
      !survivors.length ||
      survivors.length / regiment.soldiers.length > 0.5
    ) {
      return;
    }
    regiment.heroFrenzy = true;
    for (const soldier of survivors) {
      soldier.stamina = soldier.maxStamina;
    }
  }

  private updateRegiment(regiment: Regiment, dt: number) {
    const survivors = this.survivingSoldiers(regiment);
    if (!survivors.length) {
      regiment.speedNow = 0;
      return;
    }
    this.tryActivateCasualtyFrenzy(regiment);
    if (regiment.type === "warDrum") this.tryWarDrumRally(regiment);
    if (isArcherType(regiment.type)) {
      regiment.ammo = survivors.reduce(
        (total, soldier) => total + soldier.ammo,
        0,
      );
    }
    if (isHeroType(regiment.type)) {
      regiment.morale = regiment.maxMorale;
      for (const soldier of survivors) soldier.routed = false;
    }

    regiment.morale = Math.max(
      regiment.morale,
      this.preRoutMoraleFloor(regiment, survivors.length),
    );
    if (
      regiment.morale <= 0 &&
      regiment.rallyProtectionUntil > this.elapsed &&
      !regiment.shattered
    ) {
      regiment.morale = regiment.maxMorale * 0.22;
    }

    if (regiment.morale <= 0 || survivors.some((soldier) => soldier.routed)) {
      this.updateRouting(regiment, survivors, dt);
      return;
    }

    if (regiment.rallyUntil > this.elapsed) {
      regiment.mode = "重整";
      regiment.speedNow = 0;
      regiment.morale = Math.min(
        regiment.maxMorale,
        regiment.morale + dt * 2.2,
      );
      const target = this.pickTarget(regiment);
      if (target) {
        regiment.targetId = target.id;
        this.updateSoldiers(regiment, target, dt);
      }
      return;
    }

    if (regiment.moveOrder) {
      this.updateMoveOrder(regiment, survivors, dt);
      return;
    }

    const target = this.pickTarget(regiment);
    if (!target) {
      regiment.speedNow = 0;
      return;
    }
    const contactDistance = this.regimentDistance(regiment, target);
    regiment.targetId = target.id;
    const targetLiving =
      target.mode === "溃逃" || target.mode === "败退"
        ? this.survivingSoldiers(target)
        : this.livingSoldiers(target);
    if (!targetLiving.length) return;
    const targetPoint = this.targetPointFor(regiment, target);
    const targetDistance = distance(regiment, targetPoint);
    regiment.desiredFacing = angleTo(regiment, targetPoint);
    this.tryActivateHeroSkill(
      regiment,
      target,
      contactDistance,
      targetDistance,
    );

    if (
      (target.mode === "溃逃" || target.mode === "败退") &&
      !isArcherType(regiment.type)
    ) {
      const meleeDistance = UNITS[regiment.type].reach + 22;
      regiment.mode = "追击";
      regiment.brace = false;
      if (targetDistance > meleeDistance) {
        this.moveRegiment(regiment, targetPoint, dt, 1.25);
      } else {
        regiment.speedNow = 0;
      }
    } else if (regiment.type === "horseArcher") {
      this.updateHorseArcher(regiment, target, dt);
    } else if (regiment.type === "skirmisher") {
      this.updateSkirmisher(regiment, target, dt);
    } else if (isArcherType(regiment.type)) {
      this.updateArcher(regiment, target, dt);
    } else if (regiment.type === "warDrum") {
      this.updateWarDrum(regiment, target, dt);
    } else if (isShockCavalryType(regiment.type)) {
      this.updateCavalry(regiment, target, targetDistance, dt);
    } else {
      const definition = UNITS[regiment.type];
      const meleeDistance = definition.reach + 22;
      const continuingEngagement =
        regiment.mode === "接战" && contactDistance < 260;
      regiment.brace =
        regiment.type === "spearShield" &&
        isLargeType(target.type) &&
        targetDistance < 190 &&
        regiment.speedNow < 8;
      regiment.mode = regiment.brace
        ? "枪阵"
        : contactDistance <= meleeDistance + 18 || continuingEngagement
          ? "接战"
          : "推进";
      if (targetDistance > meleeDistance) {
        this.moveRegiment(regiment, targetPoint, dt);
      } else {
        regiment.speedNow = 0;
        regiment.facing +=
          normalizeAngle(regiment.desiredFacing - regiment.facing) *
          Math.min(1, dt * 4);
      }
    }

    this.updateSoldiers(regiment, target, dt);
  }

  private updateMoveOrder(
    regiment: Regiment,
    survivors: Soldier[],
    dt: number,
  ) {
    const order = regiment.moveOrder;
    if (!order) return;
    const definition = UNITS[regiment.type];
    const remaining = distance(regiment, order);
    regiment.orderedTargetId = undefined;
    regiment.targetId = undefined;
    regiment.brace = false;

    if (!regiment.moveOrderArrived) {
      regiment.mode = "移动";
      regiment.desiredFacing = angleTo(regiment, order);
      if (remaining > Math.max(18, definition.collisionRadius * 1.4)) {
        this.moveRegiment(regiment, order, dt);
      } else {
        regiment.x = order.x;
        regiment.y = order.y;
        regiment.speedNow = 0;
        regiment.moveOrderArrived = true;
      }
    }

    const threat = this.closestThreat(regiment);
    const threatDistance = threat
      ? this.regimentDistance(regiment, threat)
      : Number.POSITIVE_INFINITY;
    if (threat) {
      const threatPoint = this.targetPointFor(regiment, threat);
      this.tryActivateHeroSkill(
        regiment,
        threat,
        threatDistance,
        distance(regiment, threatPoint),
      );
    }
    if (regiment.moveOrderArrived) {
      const meleeDistance = threat
        ? definition.reach + UNITS[threat.type].collisionRadius + 18
        : 0;
      regiment.brace = Boolean(
        threat &&
          baseUnitType(regiment.type) === "spearShield" &&
          isCavalryType(threat.type) &&
          threatDistance < 190 &&
          regiment.speedNow < 8,
      );
      regiment.mode = regiment.brace
        ? "枪阵"
        : threatDistance <= meleeDistance
          ? "接战"
          : "坚守";
      regiment.speedNow = 0;
      if (
        threat &&
        isArcherType(regiment.type) &&
        regiment.ammo > 0 &&
        threatDistance <= this.effectiveRange(regiment) &&
        this.hasLineOfSight(regiment, threat)
      ) {
        regiment.mode = "射击";
        regiment.desiredFacing = angleTo(regiment, this.targetPointFor(regiment, threat));
        regiment.facing +=
          normalizeAngle(regiment.desiredFacing - regiment.facing) *
          Math.min(1, dt * 5);
        regiment.shotTimer -= dt;
        if (regiment.shotTimer <= 0) {
          const fired = this.fireVolley(regiment, threat);
          if (fired > 0) {
            regiment.shotTimer =
              (definition.reload ?? 2.25) *
              this.heroAttackIntervalMultiplier(regiment);
          }
        }
      }
    }

    this.updateSoldiers(
      regiment,
      threat,
      dt,
      regiment.moveOrderArrived,
    );

    if (!regiment.moveOrderArrived) return;
    const settled = survivors.filter((soldier, index) =>
      distance(soldier, formationSlotPosition(regiment, index)) <=
        definition.collisionRadius * 3,
    ).length;
    if (settled < Math.ceil(survivors.length * 0.75)) {
      regiment.mode = "移动";
    }
  }

  private updateRouting(
    regiment: Regiment,
    survivors: Soldier[],
    dt: number,
  ) {
    if (regiment.routedAt < 0) {
      regiment.routedAt = this.elapsed;
      regiment.rallyProgress = 0;
      regiment.routCount += 1;
      regiment.targetId = undefined;
      regiment.orderedTargetId = undefined;
      regiment.moveOrder = undefined;
      regiment.moveOrderArrived = false;
      this.restoreMoraleForVictory(
        regiment.team === "player" ? "enemy" : "player",
      );
      for (const soldier of survivors) {
        soldier.path = [];
        soldier.stuckTime = 0;
      }
    }
    regiment.mode = regiment.shattered ? "败退" : "溃逃";
    regiment.brace = false;
    regiment.morale = 0;
    for (const soldier of survivors) {
      soldier.routed = true;
      soldier.movingTime = 0;
      soldier.impactReadyUntil = 0;
      soldier.impactSpeed = 0;
      soldier.chargeHitIds = [];
    }

    const enemies = this.activeRegiments(
      regiment.team === "player" ? "enemy" : "player",
    );
    const nearestEnemy = enemies.reduce(
      (nearest, enemy) => Math.min(nearest, distance(regiment, enemy)),
      Number.POSITIVE_INFINITY,
    );
    const exit = {
      x: regiment.shattered
        ? clamp(regiment.x, 50, WORLD_WIDTH - 50)
        : clamp(regiment.routeLane, 50, WORLD_WIDTH - 50),
      y: regiment.team === "player" ? WORLD_HEIGHT - 44 : 44,
    };
    this.moveRegiment(regiment, exit, dt, ROUT_SPEED_MULTIPLIER);
    this.moveRoutingSoldiers(regiment, survivors, dt);
    if (
      regiment.shattered &&
      Math.abs(regiment.y - exit.y) < 10
    ) {
      regiment.withdrawn = true;
      regiment.speedNow = 0;
      return;
    }
    if (regiment.shattered) return;

    const hasFledLongEnough = this.elapsed - regiment.routedAt >= 3.5;
    if (hasFledLongEnough && nearestEnemy > 260) {
      regiment.rallyProgress += dt;
    } else {
      regiment.rallyProgress = Math.max(0, regiment.rallyProgress - dt * 0.45);
    }
    if (regiment.rallyProgress < 4.5) return;

    const survivalRatio = survivors.length / regiment.soldiers.length;
    regiment.morale =
      regiment.maxMorale * clamp(0.54 + survivalRatio * 0.18, 0.58, 0.72);
    regiment.routedAt = -1;
    regiment.rallyProgress = 0;
    regiment.rallyUntil = this.elapsed + 1.8;
    regiment.rallyProtectionUntil = this.elapsed + 12;
    regiment.mode = "重整";
    regiment.speedNow = 0;
    for (const soldier of survivors) {
      soldier.routed = false;
      soldier.movingTime = 0;
      soldier.impactReadyUntil = 0;
      soldier.impactSpeed = 0;
      soldier.chargeHitIds = [];
      soldier.velocityX = 0;
      soldier.velocityY = 0;
      soldier.path = [];
      soldier.stuckTime = 0;
    }
  }

  private restoreMoraleForVictory(team: Team) {
    for (const regiment of this.regiments) {
      if (
        regiment.team !== team ||
        regiment.morale <= 0 ||
        !this.survivingSoldiers(regiment).length
      ) {
        continue;
      }
      regiment.morale = Math.min(regiment.maxMorale, regiment.morale + 8);
    }
  }

  private moveRoutingSoldiers(
    regiment: Regiment,
    survivors: Soldier[],
    dt: number,
  ) {
    const definition = UNITS[regiment.type];
    for (let index = 0; index < survivors.length; index += 1) {
      const soldier = survivors[index];
      if (soldier.knockedUntil > this.elapsed) continue;
      const slot = formationSlotPosition(regiment, index);
      const waypoint = this.localWaypointFor(
        soldier,
        slot,
        definition.collisionRadius,
      );
      const direction = angleTo(soldier, waypoint);
      const probe = {
        x: soldier.x + Math.cos(direction) * 24,
        y: soldier.y + Math.sin(direction) * 24,
      };
      const slotDistance = distance(soldier, slot);
      const catchUpMultiplier =
        slotDistance > 260
          ? 2.8
          : slotDistance > 160
            ? 2.15
            : slotDistance > 90
              ? 1.45
              : 1;
      const speed =
        regimentStats(regiment).speed *
        this.terrainSpeed(soldier, regiment.type, probe) *
        ROUT_SPEED_MULTIPLIER *
        catchUpMultiplier;
      const move = Math.min(distance(soldier, waypoint), speed * dt);
      const next = {
        x: soldier.x + Math.cos(direction) * move,
        y: soldier.y + Math.sin(direction) * move,
      };
      const previous = { x: soldier.x, y: soldier.y };
      if (isPointWalkable(this.map, next, definition.collisionRadius)) {
        soldier.x = next.x;
        soldier.y = next.y;
      }
      const moved = distance(previous, soldier);
      if (slotDistance > definition.collisionRadius * 2 && moved < 0.08) {
        soldier.stuckTime += dt;
      } else {
        soldier.stuckTime = Math.max(0, soldier.stuckTime - dt * 2.5);
      }
      const nudged =
        soldier.stuckTime > 0.55 &&
        this.nudgeStuckSoldier(soldier, slot, definition.collisionRadius);
      soldier.velocityX = nudged
        ? 0
        : (soldier.x - previous.x) / Math.max(dt, 0.001);
      soldier.velocityY = nudged
        ? 0
        : (soldier.y - previous.y) / Math.max(dt, 0.001);
      soldier.facing = regiment.facing;
    }
  }

  private targetableSoldiers(regiment: Regiment) {
    return regiment.mode === "溃逃" || regiment.mode === "败退"
      ? this.survivingSoldiers(regiment)
      : this.livingSoldiers(regiment);
  }

  private closestSoldierPair(attacker: Regiment, target: Regiment) {
    const attackers = this.livingSoldiers(attacker);
    const targets = this.targetableSoldiers(target);
    let sourceSoldier: Soldier | undefined;
    let targetSoldier: Soldier | undefined;
    let closestDistance = Number.POSITIVE_INFINITY;
    for (const source of attackers) {
      for (const candidate of targets) {
        const pairDistance = distance(source, candidate);
        if (pairDistance >= closestDistance) continue;
        sourceSoldier = source;
        targetSoldier = candidate;
        closestDistance = pairDistance;
      }
    }
    return {
      sourceSoldier,
      targetSoldier,
      distance: sourceSoldier && targetSoldier
        ? closestDistance
        : distance(attacker, target),
    };
  }

  private regimentDistance(attacker: Regiment, target: Regiment) {
    return this.closestSoldierPair(attacker, target).distance;
  }

  private targetPointFor(attacker: Regiment, target: Regiment): Point {
    return this.closestSoldierPair(attacker, target).targetSoldier ?? target;
  }

  private pickTarget(regiment: Regiment) {
    const enemyTeam = regiment.team === "player" ? "enemy" : "player";
    const ordered = regiment.orderedTargetId
      ? this.regiments.find(
          (candidate) =>
            candidate.id === regiment.orderedTargetId &&
            candidate.team === enemyTeam &&
            this.survivingSoldiers(candidate).length > 0,
        )
      : undefined;
    if (ordered) return ordered;
    regiment.orderedTargetId = undefined;
    const activeEnemies = this.activeRegiments(enemyTeam);
    const enemies = activeEnemies.length
      ? activeEnemies
      : this.routedRegiments(enemyTeam);
    if (!enemies.length) return undefined;
    const enemyDistances = new Map(
      enemies.map((enemy) => [
        enemy.id,
        this.regimentDistance(regiment, enemy),
      ]),
    );
    const closestEnemy = enemies.reduce((closest, enemy) =>
      enemyDistances.get(enemy.id)! < enemyDistances.get(closest.id)!
        ? enemy
        : closest,
    );
    const closestDistance = enemyDistances.get(closestEnemy.id)!;
    const current = enemies.find((enemy) => enemy.id === regiment.targetId);
    const currentDistance = current
      ? enemyDistances.get(current.id)!
      : Number.POSITIVE_INFINITY;
    const usingRangedTactics =
      isArcherType(regiment.type) &&
      !(regiment.type === "horseArcher" && regiment.ammo <= 0);
    if (
      usingRangedTactics &&
      closestDistance <
        (isCavalryType(closestEnemy.type) ? 285 : 205)
    ) {
      return regiment.type === "horseArcher" &&
        current &&
        currentDistance <= closestDistance + 48
        ? current
        : closestEnemy;
    }
    const currentMeleeLockDistance = current
      ? UNITS[regiment.type].reach +
        UNITS[current.type].collisionRadius +
        24
      : 0;
    const shouldAvoidCurrentAntiCavalry =
      Boolean(current) &&
      isLargeType(regiment.type) &&
      baseUnitType(current!.type) === "spearShield" &&
      currentDistance > currentMeleeLockDistance &&
      enemies.some(
        (enemy) => baseUnitType(enemy.type) !== "spearShield",
      );
    if (
      current &&
      !shouldAvoidCurrentAntiCavalry &&
      currentDistance < 520 &&
      currentDistance <= closestDistance + 90 &&
      (!usingRangedTactics || this.hasLineOfSight(regiment, current))
    ) {
      return current;
    }
    let best = enemies[0];
    let bestScore = Number.POSITIVE_INFINITY;
    for (const enemy of enemies) {
      const enemyDistance = enemyDistances.get(enemy.id)!;
      let score = enemyDistance;
      if (baseUnitType(regiment.type) === "spearShield" && isLargeType(enemy.type)) score -= 260;
      if (isCavalryType(regiment.type)) {
        if (baseUnitType(enemy.type) === "spearShield") {
          score += enemy.brace ? 720 : 480;
        } else {
          score -= 180;
          if (isArcherType(enemy.type)) score -= 220;
        }
      }
      if (isWarElephantType(regiment.type)) {
        score -= Math.min(24, this.livingSoldiers(enemy).length) * 7;
        if (baseUnitType(enemy.type) === "spearShield") {
          score += enemy.brace ? 620 : 310;
        } else if (isArcherType(enemy.type)) {
          score -= 210;
        } else {
          score -= 90;
        }
      }
      if (baseUnitType(regiment.type) === "greatsword" && baseUnitType(enemy.type) === "swordShield") score -= 130;
      if (regiment.type === "skirmisher" && isLargeType(enemy.type)) {
        score -= 180;
      }
      if (isCavalryType(regiment.type) && enemy.type === "warDrum") {
        score -= 240;
      }
      if (usingRangedTactics) {
        if (enemy.type === "greatsword") score -= 90;
        if (enemy.type === "warDrum") score -= 70;
        if (UNITS[enemy.type].shield === 0) score -= 45;
        if (enemyDistance <= this.effectiveRange(regiment)) {
          if (this.hasLineOfSight(regiment, enemy)) {
            score -= 260;
          } else {
            score += 220;
          }
        }
      }
      if (score < bestScore) {
        best = enemy;
        bestScore = score;
      }
    }
    return best;
  }

  private closestThreat(regiment: Regiment, preferred?: Regiment) {
    const enemies = this.activeRegiments(
      regiment.team === "player" ? "enemy" : "player",
    );
    const closest = enemies.reduce<Regiment | undefined>((closest, enemy) => {
      if (!closest) return enemy;
      return this.regimentDistance(regiment, enemy) <
        this.regimentDistance(regiment, closest)
        ? enemy
        : closest;
    }, undefined);
    const preferredThreat = preferred
      ? enemies.find((enemy) => enemy.id === preferred.id)
      : undefined;
    if (
      closest &&
      preferredThreat &&
      this.regimentDistance(regiment, preferredThreat) <=
        this.regimentDistance(regiment, closest) + 48
    ) {
      return preferredThreat;
    }
    return closest;
  }

  private escapePoint(
    regiment: Regiment,
    threat: Point,
    amount: number,
    threats: Point[] = [threat],
  ) {
    const away = angleTo(threat, regiment);
    const radius = UNITS[regiment.type].collisionRadius;
    const angles = [
      away,
      away + Math.PI / 3,
      away - Math.PI / 3,
      away + Math.PI / 2,
      away - Math.PI / 2,
    ];
    const candidates = angles.map((angle) => ({
      x: clamp(
        regiment.x + Math.cos(angle) * amount,
        radius + 4,
        WORLD_WIDTH - radius - 4,
      ),
      y: clamp(
        regiment.y + Math.sin(angle) * amount,
        radius + 4,
        WORLD_HEIGHT - radius - 4,
      ),
    }));
    return (
      candidates
        .filter((point) => isPointWalkable(this.map, point, radius))
        .sort(
          (a, b) =>
            Math.min(...threats.map((candidate) => distance(b, candidate))) -
            Math.min(...threats.map((candidate) => distance(a, candidate))),
        )[0] ??
      candidates[0]
    );
  }

  private updateArcher(
    regiment: Regiment,
    target: Regiment,
    dt: number,
  ) {
    const definition = UNITS[regiment.type];
    const effectiveRange = this.effectiveRange(regiment);
    const threat = this.closestThreat(regiment) ?? target;
    const threatDistance = this.regimentDistance(regiment, threat);
    const dangerDistance = isCavalryType(threat.type) ? 220 : 155;
    const firingTarget = threatDistance < dangerDistance ? threat : target;
    const firingPoint = this.targetPointFor(regiment, firingTarget);
    const firingDistance = this.regimentDistance(regiment, firingTarget);
    const stationary = regiment.speedNow <= 1;
    const escape = this.escapePoint(
      regiment,
      this.targetPointFor(regiment, threat),
      isCavalryType(threat.type) ? 340 : 265,
    );
    const canDisengage =
      threatDistance > 55 &&
      (segmentIsWalkable(
        this.map,
        regiment,
        escape,
        definition.collisionRadius,
      ) ||
        regiment.stuckTime < 0.38);
    regiment.brace = false;
    if (regiment.ammo <= 0 || (threatDistance < dangerDistance && !canDisengage)) {
      regiment.mode = "弓兵近战";
      regiment.desiredFacing = angleTo(regiment, firingPoint);
      const meleeDistance =
        definition.reach + UNITS[firingTarget.type].collisionRadius;
      if (distance(regiment, firingPoint) > meleeDistance) {
        this.moveRegiment(regiment, firingPoint, dt, 1.04);
      } else {
        regiment.speedNow = 0;
      }
      return;
    }
    if (threatDistance < dangerDistance) {
      regiment.mode = "拉开距离";
      this.moveRegiment(
        regiment,
        escape,
        dt,
        1.32,
      );
      regiment.desiredFacing = angleTo(regiment, firingPoint);
      regiment.facing +=
        normalizeAngle(regiment.desiredFacing - regiment.facing) *
        Math.min(1, dt * 8);
      return;
    }
    if (
      firingDistance <= effectiveRange &&
      this.hasLineOfSight(regiment, target)
    ) {
      regiment.mode = "射击";
      regiment.speedNow = 0;
      regiment.facing +=
        normalizeAngle(regiment.desiredFacing - regiment.facing) *
        Math.min(1, dt * 5);
      if (!stationary) {
        regiment.shotTimer = Math.max(regiment.shotTimer, 0.12);
        return;
      }
      regiment.shotTimer -= dt;
      if (regiment.shotTimer <= 0 && regiment.ammo > 0) {
        const fired = this.fireVolley(regiment, target);
        if (fired > 0) {
          regiment.shotTimer =
            (definition.reload ?? 2.25) *
            this.heroAttackIntervalMultiplier(regiment);
        }
      }
      return;
    }
    regiment.mode = "推进";
    this.moveRegiment(regiment, firingPoint, dt);
  }

  private updateSkirmisher(
    regiment: Regiment,
    target: Regiment,
    dt: number,
  ) {
    const definition = UNITS[regiment.type];
    const threat = this.closestThreat(regiment) ?? target;
    const threatDistance = this.regimentDistance(regiment, threat);
    const firingTarget = threatDistance < 115 ? threat : target;
    const firingPoint = this.targetPointFor(regiment, firingTarget);
    regiment.brace = false;
    regiment.desiredFacing = angleTo(regiment, firingPoint);

    if (regiment.ammo <= 0) {
      regiment.mode = "弓兵近战";
      const meleeDistance =
        definition.reach + UNITS[firingTarget.type].collisionRadius;
      if (this.regimentDistance(regiment, firingTarget) > meleeDistance) {
        this.moveRegiment(regiment, firingPoint, dt, 1.08);
      } else {
        regiment.speedNow = 0;
      }
      return;
    }

    const effectiveRange = this.effectiveRange(regiment);
    if (threatDistance < 105) {
      const escape = this.escapePoint(
        regiment,
        this.targetPointFor(regiment, threat),
        245,
      );
      regiment.mode = "游击投掷";
      this.moveRegiment(regiment, escape, dt, 1.28);
    } else if (
      this.regimentDistance(regiment, firingTarget) > effectiveRange * 0.9 ||
      !this.hasLineOfSight(regiment, firingTarget)
    ) {
      regiment.mode = "推进";
      this.moveRegiment(regiment, firingPoint, dt, 1.08);
    } else {
      regiment.mode = "游击投掷";
      regiment.speedNow = 0;
    }

    regiment.facing +=
      normalizeAngle(regiment.desiredFacing - regiment.facing) *
      Math.min(1, dt * 8);
    regiment.shotTimer -= dt;
    const firingDistance = this.regimentDistance(regiment, firingTarget);
    if (
      firingDistance <= effectiveRange &&
      this.hasLineOfSight(regiment, firingTarget) &&
      regiment.shotTimer <= 0
    ) {
      const fired = this.fireVolley(
        regiment,
        firingTarget,
        regiment.speedNow > 1 ? -8 : 0,
        1,
        definition.soldiers,
        true,
      );
      if (fired > 0) regiment.shotTimer = definition.reload ?? 3.1;
    }
  }

  private updateWarDrum(
    regiment: Regiment,
    target: Regiment,
    dt: number,
  ) {
    const definition = UNITS[regiment.type];
    const threat = this.closestThreat(regiment) ?? target;
    const threatDistance = this.regimentDistance(regiment, threat);
    const allies = this.activeRegiments(regiment.team).filter(
      (candidate) =>
        candidate.id !== regiment.id && candidate.type !== "warDrum",
    );
    regiment.brace = false;
    regiment.desiredFacing = angleTo(regiment, this.targetPointFor(regiment, threat));

    if (!allies.length) {
      const targetPoint = this.targetPointFor(regiment, target);
      const meleeDistance =
        definition.reach + UNITS[target.type].collisionRadius;
      regiment.mode =
        this.regimentDistance(regiment, target) <= meleeDistance
          ? "接战"
          : "推进";
      if (regiment.mode === "推进") {
        this.moveRegiment(regiment, targetPoint, dt);
      } else {
        regiment.speedNow = 0;
      }
      return;
    }

    if (threatDistance < 190) {
      const escape = this.escapePoint(
        regiment,
        this.targetPointFor(regiment, threat),
        300,
      );
      if (
        segmentIsWalkable(
          this.map,
          regiment,
          escape,
          definition.collisionRadius,
        )
      ) {
        regiment.mode = "战鼓支援";
        this.moveRegiment(regiment, escape, dt, 1.35);
      } else {
        regiment.mode = "接战";
        regiment.speedNow = 0;
      }
      return;
    }

    const frontline = allies.reduce((best, candidate) =>
      this.regimentDistance(candidate, target) <
      this.regimentDistance(best, target)
        ? candidate
        : best,
    );
    const behindAngle = angleTo(target, frontline);
    const supportPoint = {
      x: clamp(
        frontline.x + Math.cos(behindAngle) * 190,
        definition.collisionRadius + 4,
        WORLD_WIDTH - definition.collisionRadius - 4,
      ),
      y: clamp(
        frontline.y + Math.sin(behindAngle) * 190,
        definition.collisionRadius + 4,
        WORLD_HEIGHT - definition.collisionRadius - 4,
      ),
    };
    regiment.mode = "战鼓支援";
    if (distance(regiment, supportPoint) > 58) {
      this.moveRegiment(regiment, supportPoint, dt);
    } else {
      regiment.speedNow = 0;
    }
  }

  private updateHorseArcher(
    regiment: Regiment,
    target: Regiment,
    dt: number,
  ) {
    const definition = UNITS[regiment.type];
    if (regiment.ammo <= 0) {
      if (isHorseArcherOrbitMode(regiment)) {
        regiment.path = [];
        regiment.pathTargetX = regiment.x;
        regiment.pathTargetY = regiment.y;
        regiment.orbitBlockedTime = 0;
        regiment.chargeDistance = 0;
        regiment.chargeParticipantIds = [];
        regiment.chargeResolved = false;
        regiment.breakthroughUntil = 0;
        regiment.breakthroughX = undefined;
        regiment.breakthroughY = undefined;
        for (const soldier of this.livingSoldiers(regiment)) {
          soldier.movingTime = 0;
          soldier.impactReadyUntil = 0;
          soldier.impactSpeed = 0;
          soldier.chargeHitIds = [];
        }
      }
      const targetPoint = this.targetPointFor(regiment, target);
      this.updateCavalry(
        regiment,
        target,
        distance(regiment, targetPoint),
        dt,
      );
      return;
    }
    const effectiveRange = this.effectiveRange(regiment);
    const threat = this.closestThreat(regiment, target) ?? target;
    const threatPoint = this.targetPointFor(regiment, threat);
    const threatDistance = this.regimentDistance(regiment, threat);
    const nearbyThreats = this.activeRegiments(
      regiment.team === "player" ? "enemy" : "player",
    ).filter((enemy) => this.regimentDistance(regiment, enemy) < 420);
    const crossPressured = nearbyThreats.some((first, firstIndex) =>
      nearbyThreats.some(
        (second, secondIndex) =>
          secondIndex > firstIndex &&
          Math.abs(
            normalizeAngle(
              angleTo(regiment, first) - angleTo(regiment, second),
            ),
          ) >
            Math.PI * 0.55,
      ),
    );
    const firingTarget = threatDistance < 185 ? threat : target;
    const firingPoint = this.targetPointFor(regiment, firingTarget);
    const firingDistance = this.regimentDistance(regiment, firingTarget);
    const escape = this.escapePoint(
      regiment,
      threatPoint,
      330,
      nearbyThreats.length > 1 ? nearbyThreats : [threat],
    );
    const canDisengage =
      isPointWalkable(this.map, escape, definition.collisionRadius) &&
      segmentIsWalkable(
        this.map,
        regiment,
        escape,
        definition.collisionRadius,
      );
    regiment.brace = false;

    if (threatDistance < 92 && !canDisengage) {
      regiment.mode = "弓兵近战";
      regiment.desiredFacing = angleTo(regiment, firingPoint);
      const meleeDistance =
        definition.reach + UNITS[firingTarget.type].collisionRadius;
      if (distance(regiment, firingPoint) > meleeDistance) {
        this.moveRegiment(regiment, firingPoint, dt, 1.08);
      } else {
        regiment.speedNow = 0;
      }
      return;
    }

    let destination = escape;
    let accuracyModifier = -8;
    if (threatDistance >= 150 && !crossPressured) {
      const orbitCenter = { x: firingTarget.x, y: firingTarget.y };
      const orbitDistance = distance(regiment, orbitCenter);
      const radialAngle = angleTo(orbitCenter, regiment);
      const makeOrbitPoint = (direction: -1 | 1) => {
        const tangentAngle = radialAngle + direction * Math.PI / 2;
        const radialCorrection = clamp(270 - orbitDistance, -125, 125);
        return {
          x: clamp(
            regiment.x +
              Math.cos(tangentAngle) * 220 +
              Math.cos(radialAngle) * radialCorrection,
            definition.collisionRadius + 4,
            WORLD_WIDTH - definition.collisionRadius - 4,
          ),
          y: clamp(
            regiment.y +
              Math.sin(tangentAngle) * 220 +
              Math.sin(radialAngle) * radialCorrection,
            definition.collisionRadius + 4,
            WORLD_HEIGHT - definition.collisionRadius - 4,
          ),
        };
      };
      const oppositeDirection: -1 | 1 =
        regiment.orbitDirection === 1 ? -1 : 1;
      const orbitOptions = [regiment.orbitDirection, oppositeDirection]
        .map((direction) => ({
          direction,
          point: makeOrbitPoint(direction),
        }))
        .filter(
          (option) =>
            isPointWalkable(
              this.map,
              option.point,
              definition.collisionRadius,
            ) &&
            segmentIsWalkable(
              this.map,
              regiment,
              option.point,
              definition.collisionRadius,
            ),
        );
      const shieldedTarget = UNITS[firingTarget.type].shield > 0;
      const chosen = orbitOptions[0];
      if (chosen) {
        if (chosen.direction !== regiment.orbitDirection) {
          regiment.orbitDirection = chosen.direction;
          regiment.path = [];
        }
        destination = chosen.point;
      }
      regiment.mode = shieldedTarget ? "绕后射击" : "环射";
      accuracyModifier = -HORSE_ARCHER_MOVING_ACCURACY_PENALTY;
    } else {
      regiment.mode = "边退边射";
    }

    const previous = { x: regiment.x, y: regiment.y };
    this.moveRegiment(regiment, destination, dt, 1.18);
    const moved = distance(previous, regiment);
    const shotAccuracyModifier = moved > 0.12 ? accuracyModifier : 0;
    if (moved < 0.12) {
      regiment.orbitBlockedTime += dt;
      if (regiment.orbitBlockedTime > 0.38) {
        regiment.orbitDirection = regiment.orbitDirection === 1 ? -1 : 1;
        regiment.orbitBlockedTime = 0;
        regiment.path = [];
      }
    } else {
      regiment.orbitBlockedTime = Math.max(0, regiment.orbitBlockedTime - dt * 2);
    }
    regiment.desiredFacing = angleTo(regiment, firingPoint);
    regiment.facing +=
      normalizeAngle(regiment.desiredFacing - regiment.facing) *
      Math.min(1, dt * 8);
    regiment.shotTimer -= dt;
    if (
      firingDistance <= effectiveRange &&
      this.hasLineOfSight(regiment, firingTarget) &&
      regiment.shotTimer <= 0
    ) {
      const fired = this.fireVolley(
        regiment,
        firingTarget,
        shotAccuracyModifier,
        1,
        8,
        true,
      );
      if (fired > 0) {
        regiment.shotTimer = definition.reload ?? 1.9;
      }
    }
  }

  private updateCavalry(
    regiment: Regiment,
    target: Regiment,
    targetDistance: number,
    dt: number,
  ) {
    const cavalryDefinition = UNITS[regiment.type];
    const targetPoint = this.targetPointFor(regiment, target);
    const contactDistance = this.regimentDistance(regiment, target);
    const depletedHorseArcher =
      regiment.type === "horseArcher" && regiment.ammo <= 0;
    const disengageThreat = depletedHorseArcher
      ? this.closestThreat(regiment) ?? target
      : target;
    const disengagePoint = this.targetPointFor(regiment, disengageThreat);
    const disengageDistance = this.regimentDistance(
      regiment,
      disengageThreat,
    );
    const disengageClearance = depletedHorseArcher ? 420 : 340;
    const disengageStartDistance = 340;
    const regroupDangerDistance = depletedHorseArcher ? 250 : 340;
    const disengageAmount = depletedHorseArcher ? 520 : 430;
    this.resolveCavalryChargeIfReady(regiment);
    if (
      regiment.chargeResolved &&
      regiment.breakthroughUntil > this.elapsed &&
      regiment.breakthroughX !== undefined &&
      regiment.breakthroughY !== undefined
    ) {
      const breakthroughPoint = {
        x: regiment.breakthroughX,
        y: regiment.breakthroughY,
      };
      regiment.mode = "凿穿";
      this.moveRegiment(regiment, breakthroughPoint, dt, 1.18);
      if (distance(regiment, breakthroughPoint) < 48) {
        regiment.breakthroughUntil = 0;
        regiment.retreatTimer = Math.max(regiment.retreatTimer, 1.2);
      }
      return;
    }
    if (regiment.chargeResolved) {
      regiment.breakthroughUntil = 0;
      if (
        disengageDistance < disengageClearance ||
        regiment.retreatTimer > 0
      ) {
        regiment.retreatTimer = Math.max(0, regiment.retreatTimer - dt);
        regiment.mode = "拉开距离";
        this.moveRegiment(
          regiment,
          this.escapePoint(regiment, disengagePoint, disengageAmount),
          dt,
          1.28,
        );
        return;
      }
      regiment.chargeResolved = false;
      regiment.chargeParticipantIds = [];
      regiment.breakthroughX = undefined;
      regiment.breakthroughY = undefined;
      regiment.retreatTimer = 0;
      regiment.chargeDistance = 0;
      for (const soldier of this.livingSoldiers(regiment)) {
        soldier.movingTime = 0;
        soldier.impactReadyUntil = 0;
        soldier.impactSpeed = 0;
        soldier.chargeHitIds = [];
      }
    }
    const livingCavalry = this.livingSoldiers(regiment);
    const averageStamina = livingCavalry.length
      ? livingCavalry.reduce(
          (sum, soldier) => sum + staminaRatio(soldier),
          0,
        ) / livingCavalry.length
      : 1;
    const chargePreparationStamina =
      regiment.type === "horseArcher" ? 0.7 : 0.62;
    if (
      !regiment.chargeResolved &&
      regiment.chargeParticipantIds.length === 0 &&
      regiment.chargeDistance < 1 &&
      averageStamina < chargePreparationStamina
    ) {
      const continueDisengaging =
        regiment.mode === "拉开距离" &&
        disengageDistance < disengageClearance;
      const unsafeToRegroup =
        disengageDistance <
        (regiment.mode === "重整"
          ? regroupDangerDistance
          : disengageStartDistance);
      if (
        unsafeToRegroup ||
        continueDisengaging
      ) {
        regiment.mode = "拉开距离";
        this.moveRegiment(
          regiment,
          this.escapePoint(regiment, disengagePoint, disengageAmount),
          dt,
          1.28,
        );
      } else {
        regiment.mode = "重整";
        regiment.speedNow = 0;
      }
      return;
    }
    if (regiment.chargeParticipantIds.length > 0 && contactDistance < 210) {
      const throughAngle = angleTo(regiment, targetPoint);
      const throughPoint = {
        x: clamp(
          targetPoint.x + Math.cos(throughAngle) * 155,
          cavalryDefinition.collisionRadius + 4,
          WORLD_WIDTH - cavalryDefinition.collisionRadius - 4,
        ),
        y: clamp(
          targetPoint.y + Math.sin(throughAngle) * 155,
          cavalryDefinition.collisionRadius + 4,
          WORLD_HEIGHT - cavalryDefinition.collisionRadius - 4,
        ),
      };
      regiment.mode = "接战";
      this.moveRegiment(
        regiment,
        isPointWalkable(this.map, throughPoint, cavalryDefinition.collisionRadius)
          ? throughPoint
          : targetPoint,
        dt,
        1.12,
      );
      return;
    }
    if (regiment.retreatTimer > 0) {
      regiment.retreatTimer = Math.max(0, regiment.retreatTimer - dt);
      regiment.mode = "拉开距离";
      this.moveRegiment(
        regiment,
        this.escapePoint(regiment, disengagePoint, disengageAmount),
        dt,
        1.28,
      );
      return;
    }
    regiment.retreatTimer = 0;
    regiment.mode = contactDistance < 50 ? "接战" : "推进";
    if (targetDistance >= 40 || contactDistance < 50) {
      this.moveRegiment(regiment, targetPoint, dt, 1.08);
    }
    else regiment.speedNow = 0;
  }

  private terrainSpeed(point: Point, type: UnitKey, destination?: Point) {
    let modifier = 1;
    const onFord = pointInTerrain(this.map, "ford", point);
    if (onFord) modifier *= 0.55;
    if (isCavalryType(type) && onFord) {
      modifier *= 0.78;
    }
    const inMarsh = pointInTerrain(this.map, "marsh", point);
    if (inMarsh) modifier *= 0.62;
    if (isCavalryType(type) && inMarsh) {
      modifier *= 0.72;
    }
    if (destination) {
      modifier *= slopeSpeedMultiplier(this.map, point, destination);
    }
    return modifier;
  }

  private waypointFor(regiment: Regiment, destination: Point) {
    const radius = UNITS[regiment.type].collisionRadius;
    if (segmentIsWalkable(this.map, regiment, destination, radius)) {
      regiment.path = [];
      return destination;
    }
    const targetMoved =
      Math.hypot(
        destination.x - regiment.pathTargetX,
        destination.y - regiment.pathTargetY,
      ) > 140;
    if (
      !regiment.path.length ||
      targetMoved
    ) {
      regiment.path = findPath(this.map, regiment, destination, radius);
      regiment.pathTargetX = destination.x;
      regiment.pathTargetY = destination.y;
    }
    while (
      regiment.path.length > 1 &&
      distance(regiment, regiment.path[0]) < 30
    ) {
      regiment.path.shift();
    }
    return regiment.path[0] ?? destination;
  }

  private moveRegiment(
    regiment: Regiment,
    destination: Point,
    dt: number,
    speedMultiplier = 1,
  ) {
    const stats = regimentStats(regiment);
    const waypoint = this.waypointFor(regiment, destination);
    const previous = { x: regiment.x, y: regiment.y };
    const direction = angleTo(regiment, waypoint);
    const terrainProbe = {
      x: regiment.x + Math.cos(direction) * 24,
      y: regiment.y + Math.sin(direction) * 24,
    };
    const terrain = this.terrainSpeed(
      regiment,
      regiment.type,
      terrainProbe,
    );
    const living = this.livingSoldiers(regiment);
    const averageStamina = living.length
      ? living.reduce((sum, soldier) => sum + staminaRatio(soldier), 0) /
        living.length
      : 1;
    const fatigue = 0.62 + averageStamina * 0.38;
    const speed =
      stats.speed *
      speedMultiplier *
      formationSpeedMultiplier(regiment.formation) *
      terrain *
      fatigue *
      this.heroMovementMultiplier(regiment);
    const move = Math.min(distance(regiment, waypoint), speed * dt);
    const next = {
      x: regiment.x + Math.cos(direction) * move,
      y: regiment.y + Math.sin(direction) * move,
    };
    if (isPointWalkable(this.map, next, UNITS[regiment.type].collisionRadius)) {
      regiment.x = next.x;
      regiment.y = next.y;
      regiment.speedNow = speed;
      if (isCavalryType(regiment.type) && regiment.mode === "推进") {
        regiment.chargeDistance += move;
      }
    } else {
      const radius = UNITS[regiment.type].collisionRadius;
      const xOnly = { x: next.x, y: regiment.y };
      const yOnly = { x: regiment.x, y: next.y };
      if (isPointWalkable(this.map, xOnly, radius)) {
        regiment.x = xOnly.x;
        regiment.speedNow = speed * 0.7;
      } else if (isPointWalkable(this.map, yOnly, radius)) {
        regiment.y = yOnly.y;
        regiment.speedNow = speed * 0.7;
      } else {
        regiment.speedNow = 0;
      }
    }
    const moved = distance(previous, regiment);
    const previousGoalDistance = distance(previous, destination);
    const remainingDistance = distance(regiment, destination);
    if (
      remainingDistance > 45 &&
      (moved < 0.08 || remainingDistance >= previousGoalDistance - 0.02)
    ) {
      regiment.stuckTime += dt;
    } else {
      regiment.stuckTime = Math.max(0, regiment.stuckTime - dt * 2);
    }
    if (regiment.stuckTime > 0.55) {
      regiment.path = [];
      regiment.stuckTime = 0;
    }
    regiment.facing +=
      normalizeAngle(direction - regiment.facing) * Math.min(1, dt * 3.3);
  }

  private localWaypointFor(
    soldier: Soldier,
    destination: Point,
    radius: number,
  ) {
    if (segmentIsWalkable(this.map, soldier, destination, radius)) {
      soldier.path = [];
      return destination;
    }
    const targetMoved =
      Math.hypot(
        destination.x - soldier.pathTargetX,
        destination.y - soldier.pathTargetY,
      ) > 48;
    if (
      (!soldier.path.length &&
        soldier.stuckTime > 0.24 &&
        this.elapsed >= soldier.pathRetryAt) ||
      (soldier.path.length && targetMoved)
    ) {
      soldier.path = findPath(this.map, soldier, destination, radius);
      soldier.pathTargetX = destination.x;
      soldier.pathTargetY = destination.y;
      soldier.pathRetryAt = this.elapsed + 0.65;
    }
    while (
      soldier.path.length > 1 &&
      distance(soldier, soldier.path[0]) < radius + 14
    ) {
      soldier.path.shift();
    }
    if (
      soldier.path[0] &&
      segmentIsWalkable(this.map, soldier, soldier.path[0], radius)
    ) {
      return soldier.path[0];
    }
    soldier.path = [];

    const obstacle = this.map.obstacles.find((candidate) =>
      segmentIntersectsObstacle(soldier, destination, candidate, radius),
    );
    if (!obstacle) return destination;
    const margin =
      radius + 10 + (soldier.id % 3) * radius * 0.55;
    const left = obstacle.x - margin;
    const right = obstacle.x + obstacle.width + margin;
    const top = obstacle.y - margin;
    const bottom = obstacle.y + obstacle.height + margin;
    const candidates = [
      { x: left, y: top },
      { x: right, y: top },
      { x: left, y: bottom },
      { x: right, y: bottom },
      { x: left, y: obstacle.y + obstacle.height / 2 },
      { x: right, y: obstacle.y + obstacle.height / 2 },
      { x: obstacle.x + obstacle.width / 2, y: top },
      { x: obstacle.x + obstacle.width / 2, y: bottom },
    ]
      .filter(
        (candidate) =>
          isPointWalkable(this.map, candidate, radius) &&
          segmentIsWalkable(this.map, soldier, candidate, radius),
      )
      .sort(
        (first, second) =>
          distance(soldier, first) +
          distance(first, destination) -
          distance(soldier, second) -
          distance(second, destination),
      );
    return candidates[0] ?? destination;
  }

  private walkableGuardPoint(
    soldier: Soldier,
    commander: Soldier,
    preferred: Point,
    radius: number,
  ) {
    if (isPointWalkable(this.map, preferred, radius)) return preferred;
    const preferredAngle = angleTo(commander, preferred);
    const preferredDistance = clamp(distance(commander, preferred), 48, 118);
    const angles = [0, 0.38, -0.38, 0.76, -0.76, 1.18, -1.18, Math.PI];
    const candidates = [preferredDistance, 72, 96, 118]
      .flatMap((guardDistance) =>
        angles.map((offset) => ({
          x: clamp(
            commander.x + Math.cos(preferredAngle + offset) * guardDistance,
            radius,
            WORLD_WIDTH - radius,
          ),
          y: clamp(
            commander.y + Math.sin(preferredAngle + offset) * guardDistance,
            radius,
            WORLD_HEIGHT - radius,
          ),
        })),
      )
      .filter((candidate) => isPointWalkable(this.map, candidate, radius))
      .sort((first, second) => {
        const firstReachable = segmentIsWalkable(
          this.map,
          soldier,
          first,
          radius,
        );
        const secondReachable = segmentIsWalkable(
          this.map,
          soldier,
          second,
          radius,
        );
        return (
          distance(first, preferred) +
          distance(soldier, first) * 0.12 +
          (firstReachable ? 0 : 180) -
          distance(second, preferred) -
          distance(soldier, second) * 0.12 -
          (secondReachable ? 0 : 180)
        );
      });
    return candidates[0] ?? { x: commander.x, y: commander.y };
  }

  private nudgeStuckSoldier(
    soldier: Soldier,
    destination: Point,
    radius: number,
  ) {
    const forward = angleTo(soldier, destination);
    const side = soldier.avoidDirection;
    const angles = [
      forward + side * Math.PI / 2,
      forward - side * Math.PI / 2,
      forward + side * Math.PI * 0.72,
      forward - side * Math.PI * 0.72,
      forward + Math.PI,
    ];
    const candidates = angles
      .flatMap((angle) =>
        [radius * 2.4, radius * 3.4].map((amount) => ({
          x: soldier.x + Math.cos(angle) * amount,
          y: soldier.y + Math.sin(angle) * amount,
        })),
      )
      .filter(
        (candidate) =>
          isPointWalkable(this.map, candidate, radius) &&
          segmentIsWalkable(this.map, soldier, candidate, radius),
      )
      .map((candidate) => {
        const crowding = this.soldiers.reduce((count, other) => {
          if (!other.alive || other.id === soldier.id) return count;
          return count + (distance(candidate, other) < radius * 2.5 ? 1 : 0);
        }, 0);
        return {
          point: candidate,
          score: distance(candidate, destination) + crowding * 34,
        };
      })
      .sort((first, second) => first.score - second.score);
    const escape = candidates[0]?.point;
    if (!escape) return false;
    soldier.x = escape.x;
    soldier.y = escape.y;
    soldier.path = [];
    soldier.pathTargetX = destination.x;
    soldier.pathTargetY = destination.y;
    soldier.pathRetryAt = this.elapsed + 0.35;
    soldier.stuckTime = -0.2;
    soldier.avoidDirection *= -1;
    return true;
  }

  private assignSoldierTargets(
    attackers: Soldier[],
    targets: Soldier[],
  ) {
    const assignments = new Map<number, Soldier>();
    const targetLoads = new Map<number, number>();
    for (const attacker of attackers) {
      let selected: Soldier | undefined;
      let selectedScore = Number.POSITIVE_INFINITY;
      for (const target of targets) {
        const load = targetLoads.get(target.id) ?? 0;
        const retainedBonus =
          attacker.targetSoldierId === target.id ? 28 : 0;
        const score = distance(attacker, target) + load * 62 - retainedBonus;
        if (score >= selectedScore) continue;
        selected = target;
        selectedScore = score;
      }
      if (!selected) continue;
      assignments.set(attacker.id, selected);
      attacker.targetSoldierId = selected.id;
      targetLoads.set(selected.id, (targetLoads.get(selected.id) ?? 0) + 1);
    }
    return assignments;
  }

  private updateSoldiers(
    regiment: Regiment,
    targetRegiment: Regiment | undefined,
    dt: number,
    allowCombat = true,
  ) {
    const definition = UNITS[regiment.type];
    const stats = regimentStats(regiment);
    const targetSoldiers = targetRegiment
      ? targetRegiment.mode === "溃逃" || targetRegiment.mode === "败退"
        ? this.survivingSoldiers(targetRegiment)
        : this.livingSoldiers(targetRegiment)
      : [];
    const living = this.livingSoldiers(regiment);
    const commander = living.find((soldier) => soldier.isCommander);
    const withdrawing =
      regiment.mode === "拉开距离" || regiment.mode === "边退边射";
    const targetAssignments = this.assignSoldierTargets(
      living,
      targetSoldiers,
    );
    const cohesionCenter = living.reduce(
      (center, soldier) => ({
        x: center.x + soldier.x / Math.max(1, living.length),
        y: center.y + soldier.y / Math.max(1, living.length),
      }),
      { x: 0, y: 0 },
    );
    for (let index = 0; index < living.length; index += 1) {
      const soldier = living[index];
      soldier.attackTimer = Math.max(0, soldier.attackTimer - dt);
      if (soldier.knockedUntil > this.elapsed) {
        soldier.movingTime = 0;
        soldier.impactReadyUntil = 0;
        soldier.chargeHitIds = [];
        continue;
      }
      const slot = formationSlotPosition(regiment, index);
      const slotDistance = distance(soldier, slot);
      const centerDistance = distance(soldier, cohesionCenter);
      const hardDetached = living.length > 3 && centerDistance > 230;
      const nearest =
        targetAssignments.get(soldier.id) ??
        this.nearestSoldier(soldier, targetSoldiers);
      const nearestDistance = nearest ? distance(soldier, nearest) : Infinity;
      const archerMelee =
        isArcherType(regiment.type) &&
        (regiment.mode === "弓兵近战" || soldier.ammo <= 0);
      const soldierWithdrawing =
        withdrawing && !(archerMelee && regiment.type !== "horseArcher");
      const meleeRange =
        definition.reach +
        (nearest && targetRegiment
          ? UNITS[targetRegiment.type].collisionRadius
          : 0);
      if (
        allowCombat &&
        targetRegiment &&
        nearest &&
        !hardDetached &&
        nearestDistance <= meleeRange &&
        regiment.mode !== "重整" &&
        !soldierWithdrawing &&
        (!isArcherType(regiment.type) ||
          archerMelee ||
          nearestDistance < 42)
      ) {
        soldier.facing = angleTo(soldier, nearest);
        if (soldier.attackTimer <= 0) {
          this.meleeAttack(regiment, soldier, targetRegiment, nearest);
          soldier.attackTimer =
            stats.attackInterval *
            this.heroAttackIntervalMultiplier(regiment) *
            this.random.between(0.82, 1.15);
          soldier.stamina = Math.max(
            0,
            soldier.stamina - 4.5 * STAMINA_DRAIN_MULTIPLIER,
          );
          soldier.lastAttackAt = this.elapsed;
        }
        soldier.path = [];
        soldier.stuckTime = Math.max(0, soldier.stuckTime - dt * 3);
        soldier.velocityX = 0;
        soldier.velocityY = 0;
        continue;
      }
      const nearbyAllies = living.reduce(
        (count, ally) =>
          ally.id !== soldier.id && distance(soldier, ally) < 118
            ? count + 1
            : count,
        0,
      );
      const nearbyEnemies = targetSoldiers.reduce(
        (count, enemy) =>
          distance(soldier, enemy) < 132 ? count + 1 : count,
        0,
      );
      const detached = living.length > 3 && centerDistance > 215;
      const isolated =
        nearbyAllies < Math.min(2, living.length - 1) || detached;
      const canFinish =
        Boolean(nearest) &&
        nearestDistance < 145 &&
        (nearest!.hp / nearest!.maxHp < 0.3 ||
          nearest!.hp <= stats.damage * 1.45);
      const outnumberedBy = Math.max(0, nearbyEnemies - nearbyAllies - 1);
      const combatUtility =
        (regiment.mode === "接战" ||
        regiment.mode === "凿穿" ||
        regiment.mode === "弓兵近战" ||
        regiment.mode === "追击"
          ? 82
          : 25) +
        (canFinish ? 105 : 0) -
        nearestDistance * 0.22 -
        outnumberedBy * 52;
      const regroupUtility =
        slotDistance * 0.28 +
        (isolated ? 58 : 0) +
        outnumberedBy * 46;
      const cavalryCommitted =
        allowCombat &&
        isCavalryType(regiment.type) &&
        !regiment.chargeResolved &&
        (regiment.mode === "推进" || regiment.mode === "接战") &&
        (slotDistance < 190 || canFinish);
      const closingForCombat =
        allowCombat &&
        !soldierWithdrawing &&
        !hardDetached &&
        nearest &&
        nearestDistance < (isCavalryType(regiment.type) ? 260 : 220) &&
        (regiment.mode === "接战" ||
          regiment.mode === "凿穿" ||
          regiment.mode === "弓兵近战" ||
          regiment.mode === "追击" ||
          cavalryCommitted) &&
        (canFinish ||
          cavalryCommitted ||
          (!detached && combatUtility >= regroupUtility));
      const closestAlly = living.reduce<Soldier | undefined>(
        (closest, ally) =>
          ally.id === soldier.id ||
          (closest &&
            distance(soldier, closest) <= distance(soldier, ally))
            ? closest
            : ally,
        undefined,
      );
      const preferredHeroGuardPoint =
        commander && !soldier.isCommander
          ? {
              x: commander.x + (slot.x - regiment.x) * 0.72,
              y: commander.y + (slot.y - regiment.y) * 0.72,
            }
          : undefined;
      const heroGuardPoint =
        commander && preferredHeroGuardPoint
          ? this.walkableGuardPoint(
              soldier,
              commander,
              preferredHeroGuardPoint,
              definition.collisionRadius,
            )
          : undefined;
      const commanderDistance = commander
        ? distance(soldier, commander)
        : 0;
      const guardMustFollow =
        Boolean(heroGuardPoint) &&
        (commanderDistance > 145 ||
          (commanderDistance > 105 &&
            Boolean(nearest && distance(nearest, commander!) > 210)));
      const regroupPoint = heroGuardPoint
        ? heroGuardPoint
        : detached
          ? {
              x: cohesionCenter.x * 0.68 + slot.x * 0.32,
              y: cohesionCenter.y * 0.68 + slot.y * 0.32,
            }
        : isolated &&
            closestAlly &&
            distance(soldier, closestAlly) > 95
          ? {
              x: closestAlly.x * 0.58 + slot.x * 0.42,
              y: closestAlly.y * 0.58 + slot.y * 0.42,
            }
          : slot;
      const desired =
        closingForCombat && !guardMustFollow ? nearest : regroupPoint;
      const cohesionDistance = Math.max(
        slotDistance,
        distance(soldier, regroupPoint),
      );
      const catchUpMultiplier = closingForCombat
        ? 1.48
        : hardDetached
          ? 4.2
        : cohesionDistance > 260
          ? 3
          : cohesionDistance > 170
            ? 2.3
            : cohesionDistance > 105
              ? 1.65
            : cohesionDistance > 65
              ? 1.25
              : 1;
      const waypoint = this.localWaypointFor(
        soldier,
        desired,
        definition.collisionRadius,
      );
      const direction = angleTo(soldier, waypoint);
      const terrainProbe = {
        x: soldier.x + Math.cos(direction) * 24,
        y: soldier.y + Math.sin(direction) * 24,
      };
      const move = Math.min(
        distance(soldier, waypoint),
        stats.speed *
          fatigueSpeedMultiplier(soldier) *
          this.heroMovementMultiplier(regiment) *
          this.terrainSpeed(soldier, regiment.type, terrainProbe) *
          catchUpMultiplier *
          dt,
      );
      const next = {
        x: soldier.x + Math.cos(direction) * move,
        y: soldier.y + Math.sin(direction) * move,
      };
      const previous = { x: soldier.x, y: soldier.y };
      if (isPointWalkable(this.map, next, definition.collisionRadius)) {
        soldier.x = next.x;
        soldier.y = next.y;
      } else {
        const xOnly = { x: next.x, y: soldier.y };
        const yOnly = { x: soldier.x, y: next.y };
        if (isPointWalkable(this.map, xOnly, definition.collisionRadius)) soldier.x = xOnly.x;
        else if (isPointWalkable(this.map, yOnly, definition.collisionRadius)) soldier.y = yOnly.y;
      }
      const previousGoalDistance = distance(previous, desired);
      const remainingDistance = distance(soldier, desired);
      const moved = distance(previous, soldier);
      if (
        remainingDistance > definition.collisionRadius * 1.8 &&
        (moved < 0.08 ||
          remainingDistance >= previousGoalDistance - 0.02)
      ) {
        soldier.stuckTime += dt;
      } else {
        soldier.stuckTime = Math.max(0, soldier.stuckTime - dt * 2.5);
      }
      const nudged =
        soldier.stuckTime > 0.55 &&
        this.nudgeStuckSoldier(
          soldier,
          desired,
          definition.collisionRadius,
        );
      const actualSpeed = nudged
        ? 0
        : distance(previous, soldier) / Math.max(dt, 0.001);
      soldier.velocityX = nudged
        ? 0
        : (soldier.x - previous.x) / Math.max(dt, 0.001);
      soldier.velocityY = nudged
        ? 0
        : (soldier.y - previous.y) / Math.max(dt, 0.001);
      if (
        (!isArcherType(regiment.type) || isCavalryType(regiment.type)) &&
        hasChargeStamina(soldier) &&
        (regiment.mode === "推进" ||
          regiment.mode === "移动" ||
          (isCavalryType(regiment.type) &&
            !regiment.chargeResolved &&
            (regiment.mode === "接战" ||
              regiment.mode === "凿穿" ||
              (regiment.ammo > 0 && isHorseArcherOrbitMode(regiment))))) &&
        actualSpeed > 8
      ) {
        if (
          (isWarElephantType(regiment.type) ||
            (regiment.type === "horseArcher" && regiment.ammo > 0)) &&
          soldier.movingTime <= 0 &&
          soldier.impactReadyUntil <= this.elapsed
        ) {
          soldier.chargeHitIds = [];
        }
        soldier.movingTime += dt;
        soldier.impactSpeed = Math.max(soldier.impactSpeed, actualSpeed);
        if (soldier.movingTime >= 3) {
          soldier.impactReadyUntil = this.elapsed + 1.25;
        }
      } else if (soldier.impactReadyUntil <= this.elapsed) {
        soldier.movingTime = 0;
        soldier.impactSpeed = 0;
        soldier.chargeHitIds = [];
      }
      soldier.facing = regiment.facing;
    }
  }

  private nearestSoldier(soldier: Soldier, targets: Soldier[]) {
    let nearest: Soldier | undefined;
    let nearestDistance = Number.POSITIVE_INFINITY;
    for (const target of targets) {
      const current = (soldier.x - target.x) ** 2 + (soldier.y - target.y) ** 2;
      if (current < nearestDistance) {
        nearest = target;
        nearestDistance = current;
      }
    }
    return nearest;
  }

  private meleeAttack(
    attackerRegiment: Regiment,
    attacker: Soldier,
    defenderRegiment: Regiment,
    defender: Soldier,
  ) {
    attacker.attackPulse = 1;
    attacker.attackAttempts += 1;
    const attackDefinition = UNITS[attackerRegiment.type];
    const defendDefinition = UNITS[defenderRegiment.type];
    const attackStats = regimentStats(attackerRegiment);
    const hasImpact =
      (!isArcherType(attackerRegiment.type) ||
        isCavalryType(attackerRegiment.type)) &&
      hasChargeStamina(attacker) &&
      attacker.movingTime >= 3 &&
      attacker.impactReadyUntil >= this.elapsed &&
      attacker.chargeHitIds.length === 0;
    if (hasImpact) {
      this.triggerChargeImpact(
        attackerRegiment,
        attacker,
        defenderRegiment,
        defender,
      );
      if (!defender.alive) return;
    }
    const incomingAngle = angleTo(defender, attacker);
    const frontDifference = Math.abs(normalizeAngle(incomingAngle - defender.facing));
    const frontal = frontDifference < Math.PI / 3;
    const flank = frontDifference > (Math.PI * 2) / 3;
    const swordSkillActive =
      attackerRegiment.type === "heroInfantry" &&
      this.heroSkillActive(attackerRegiment);
    const armorPierceSkillActive =
      (attackerRegiment.type === "heroInfantry" ||
        attackerRegiment.type === "heroArcher") &&
      this.heroSkillActive(attackerRegiment);
    const hit = swordSkillActive
      ? 100
      : calculatedHitChance(
          attackDefinition.accuracy *
            attackerRegiment.statMultiplier *
            fatigueCombatMultiplier(attacker) +
            (attacker.isCommander ? 12 : 0),
          defendDefinition.evasion * defenderRegiment.statMultiplier,
          (flank ? 12 : 0) +
            this.warDrumAccuracyBonus(attackerRegiment, attacker),
        );
    if (this.random.next() * 100 > hit) return;

    let damage =
      damageAfterArmor(
        (attackStats.damage +
          this.warDrumDamageBonus(attackerRegiment, attacker)) *
          fatigueCombatMultiplier(attacker) *
          (attacker.isCommander
            ? attackDefinition.commanderDamageMultiplier ?? 1
            : 1),
        defendDefinition.armor * defenderRegiment.statMultiplier,
        attackDefinition.armorPierce *
          attackerRegiment.statMultiplier *
          (armorPierceSkillActive ? 1.5 : 1) +
          this.warDrumArmorPierceBonus(attackerRegiment, attacker),
      ) *
      matchupMultiplier(
        attackerRegiment.type,
        defenderRegiment.type,
        attackerRegiment.brace,
    );
    damage *= shieldDamageMultiplier(
      defendDefinition.shield,
      frontal,
      "melee",
    );
    if (flank && baseUnitType(attackerRegiment.type) === "greatsword") damage *= 1.25;
    damage *= this.elevationDamageMultiplier(
      attackerRegiment,
      defenderRegiment,
    );
    this.applyDamage(defenderRegiment, defender, damage, attackerRegiment, attacker);
    if (isWarElephantType(attackerRegiment.type)) {
      const sweepTargets = this.regiments
        .filter((regiment) => regiment.team !== attackerRegiment.team)
        .flatMap((regiment) =>
          this.survivingSoldiers(regiment).map((soldier) => ({
            regiment,
            soldier,
          })),
        )
        .filter(
          (candidate) =>
            candidate.soldier.id !== defender.id &&
            distance(defender, candidate.soldier) <= 64,
        )
        .sort(
          (first, second) =>
            distance(defender, first.soldier) -
            distance(defender, second.soldier),
        )
        .slice(0, 2);
      for (const candidate of sweepTargets) {
        this.applyDamage(
          candidate.regiment,
          candidate.soldier,
          damage * 0.3,
          attackerRegiment,
          attacker,
          angleTo(attacker, candidate.soldier),
          "melee",
        );
      }
    }
  }

  private triggerChargeImpact(
    attackerRegiment: Regiment,
    attacker: Soldier,
    defenderRegiment: Regiment,
    defender: Soldier,
  ) {
    const monsterCharge = isWarElephantType(attackerRegiment.type);
    const coordinatedCavalryCharge =
      usesCoordinatedCavalryCharge(attackerRegiment);
    if (
      attacker.chargeHitIds.includes(defender.id) ||
      (!monsterCharge && attacker.chargeHitIds.length > 0) ||
      (monsterCharge && attacker.chargeHitIds.length >= 4)
    ) {
      return false;
    }
    const attackDefinition = UNITS[attackerRegiment.type];
    const firstImpact = attacker.chargeHitIds.length === 0;
    attacker.chargeHitIds.push(defender.id);
    const impactSpeed = calculatedRelativeSpeed(
      { x: attacker.velocityX, y: attacker.velocityY },
      { x: defender.velocityX, y: defender.velocityY },
    );
    const force = calculatedImpactForce(
      attackDefinition.mass * (attacker.isCommander ? 1.2 : 1),
      impactSpeed,
    ) * formationChargeForceMultiplier(
      attackerRegiment.type,
      attackerRegiment.formation,
    );
    if (firstImpact) {
      attacker.stamina = Math.max(
        0,
        attacker.stamina -
          (isShockCavalryType(attackerRegiment.type) ? 25 : 18) *
            STAMINA_DRAIN_MULTIPLIER,
      );
    }
    if (
      !coordinatedCavalryCharge &&
      !monsterCharge
    ) {
      attacker.movingTime = 0;
      attacker.impactReadyUntil = 0;
      attacker.impactSpeed = 0;
    }
    this.applyChargeImpact(
      attackerRegiment,
      attacker,
      defenderRegiment,
      defender,
      force,
      impactSpeed,
    );
    if (monsterCharge && attacker.chargeHitIds.length >= 4) {
      attacker.movingTime = 0;
      attacker.impactReadyUntil = 0;
      attacker.impactSpeed = 0;
    }
    return true;
  }

  private applyChargeImpact(
    attackerRegiment: Regiment,
    attacker: Soldier,
    defenderRegiment: Regiment,
    defender: Soldier,
    rawForce: number,
    impactSpeed: number,
  ) {
    const attackDefinition = UNITS[attackerRegiment.type];
    const defendDefinition = UNITS[defenderRegiment.type];
    const impactAngle = angleTo(attacker, defender);
    const defenderFrontDifference = Math.abs(
      normalizeAngle(angleTo(defender, attacker) - defender.facing),
    );
    const bracedAgainstCavalry =
      baseUnitType(defenderRegiment.type) === "spearShield" &&
      defenderRegiment.brace &&
      isLargeType(attackerRegiment.type) &&
      defenderFrontDifference < Math.PI / 3;
    const force = rawForce * (bracedAgainstCavalry ? 0.35 : 1);
    attackerRegiment.chargeImpacts += 1;
    let impactDamage =
      calculatedChargeDamage(attackerRegiment.type, impactSpeed) *
      attackerRegiment.statMultiplier *
      (bracedAgainstCavalry ? 0.35 : 1);
    impactDamage = damageAfterArmor(
      impactDamage,
      defendDefinition.armor * defenderRegiment.statMultiplier,
      attackDefinition.armorPierce * 0.5,
    );
    impactDamage *= this.elevationDamageMultiplier(
      attackerRegiment,
      defenderRegiment,
    );
    this.applyDamage(
      defenderRegiment,
      defender,
      impactDamage,
      attackerRegiment,
      attacker,
      impactAngle,
      "charge",
    );

    if (bracedAgainstCavalry) {
      this.applyDamage(
        attackerRegiment,
        attacker,
        24 * defenderRegiment.statMultiplier,
        defenderRegiment,
        defender,
        impactAngle + Math.PI,
        "brace",
      );
    }

    const supportRadius = defendDefinition.collisionRadius * 2 + 10;
    const nearbySupport = this.survivingSoldiers(defenderRegiment).filter(
      (ally) =>
        ally.id !== defender.id &&
        ally.knockedUntil <= this.elapsed &&
        distance(ally, defender) <= supportRadius,
    ).length;
    const stability =
      calculatedStability(
        defenderRegiment.type,
        staminaRatio(defender),
        bracedAgainstCavalry,
        nearbySupport,
        defenderRegiment.formation,
      ) * defenderRegiment.statMultiplier;
    const knockdown = defender.alive && force >= stability;
    if (knockdown) {
      attackerRegiment.knockdowns += 1;
      const ratio = force / Math.max(1, stability);
      const duration = clamp(1.05 + (ratio - 1) * 0.75, 1.05, 2.8);
      const knockbackSpeed = clamp((force - stability) * 2.4, 45, 180);
      defender.knockedUntil = this.elapsed + duration;
      defender.knockdownStarted = this.elapsed;
      defender.knockbackX = Math.cos(impactAngle) * knockbackSpeed;
      defender.knockbackY = Math.sin(impactAngle) * knockbackSpeed;
      defender.movingTime = 0;
      defender.impactReadyUntil = 0;
      defender.impactSpeed = 0;
      defender.chargeHitIds = [];
    }
    if (usesCoordinatedCavalryCharge(attackerRegiment)) {
      this.registerCavalryChargeImpact(
        attackerRegiment,
        attacker,
        defender,
        force,
        stability,
        knockdown,
        bracedAgainstCavalry,
        impactAngle,
      );
    }
    if (this.elapsed - defenderRegiment.lastChargeShockAt > 0.65) {
      const shock =
        force * 0.018 +
        (isWarElephantType(attackerRegiment.type)
          ? 9.5
          : isShockCavalryType(attackerRegiment.type)
            ? 4
            : 1.5) +
        (knockdown ? 2 : 0);
      defenderRegiment.morale = Math.max(
        0,
        defenderRegiment.morale - shock,
      );
      defenderRegiment.lastChargeShockAt = this.elapsed;
    }
    this.impacts.push({
      id: impactSequence++,
      x: defender.x,
      y: defender.y,
      angle: impactAngle,
      force,
      stability,
      ttl: knockdown ? 0.62 : 0.42,
      maxTtl: knockdown ? 0.62 : 0.42,
      knockdown,
    });
  }

  private registerCavalryChargeImpact(
    regiment: Regiment,
    attacker: Soldier,
    defender: Soldier,
    force: number,
    stability: number,
    knockdown: boolean,
    braced: boolean,
    impactAngle: number,
  ) {
    if (!regiment.chargeParticipantIds.includes(attacker.id)) {
      regiment.chargeParticipantIds.push(attacker.id);
    }
    if (
      !braced &&
      force >= stability &&
      (knockdown || !defender.alive)
    ) {
      const radius = UNITS[regiment.type].collisionRadius;
      const breakthrough = [0, 0.28, -0.28]
        .map((offset) => ({
          x: clamp(
            defender.x + Math.cos(impactAngle + offset) * 210,
            radius + 4,
            WORLD_WIDTH - radius - 4,
          ),
          y: clamp(
            defender.y + Math.sin(impactAngle + offset) * 210,
            radius + 4,
            WORLD_HEIGHT - radius - 4,
          ),
        }))
        .find((point) => isPointWalkable(this.map, point, radius));
      if (breakthrough) {
        regiment.breakthroughX = breakthrough.x;
        regiment.breakthroughY = breakthrough.y;
      }
    }
    this.resolveCavalryChargeIfReady(regiment);
  }

  private resolveCavalryChargeIfReady(regiment: Regiment) {
    const living = this.livingSoldiers(regiment).length;
    const required = Math.max(1, Math.ceil(living * 0.75));
    if (regiment.chargeResolved || regiment.chargeParticipantIds.length < required) {
      return;
    }
    regiment.chargeResolved = true;
    regiment.chargeCycles += 1;
    regiment.lastChargeImpact = this.elapsed;
    regiment.chargeDistance = 0;
    if (
      regiment.breakthroughX !== undefined &&
      regiment.breakthroughY !== undefined
    ) {
      regiment.breakthroughUntil = this.elapsed + 2.4;
      regiment.retreatTimer = 0;
    } else {
      regiment.breakthroughUntil = 0;
      regiment.retreatTimer = Math.max(regiment.retreatTimer, 1.35);
    }
  }

  private applyDamage(
    regiment: Regiment,
    soldier: Soldier,
    damage: number,
    sourceRegiment?: Regiment,
    sourceSoldier?: Soldier,
    impactAngle?: number,
    kind: DamageKind = "melee",
    bypassGuardTransfer = false,
  ) {
    if (!soldier.alive) return;
    if (
      soldier.isCommander &&
      isHeroType(regiment.type) &&
      !bypassGuardTransfer
    ) {
      const guard = regiment.soldiers
        .filter(
          (candidate) =>
            candidate.alive &&
            !candidate.routed &&
            !candidate.isCommander,
        )
        .sort(
          (first, second) =>
            distance(soldier, first) - distance(soldier, second),
        )[0];
      if (guard) {
        this.applyDamage(
          regiment,
          guard,
          damage * 0.7,
          sourceRegiment,
          sourceSoldier,
          impactAngle,
          kind,
          true,
        );
        damage *= 0.3;
      }
    }
    const wasRouted = soldier.routed;
    if (sourceRegiment) {
      damage *= this.elevationDefenseMultiplier(sourceRegiment, regiment);
    }
    const actualDamage = Math.max(0, Math.min(soldier.hp, damage));
    if (actualDamage <= 0) return;
    if (sourceRegiment) {
      sourceRegiment.damageDealt += actualDamage;
    }
    soldier.hitPulse = 1;
    soldier.hitAngle =
      impactAngle ??
      (sourceSoldier ? angleTo(sourceSoldier, soldier) : soldier.facing);
    soldier.hp -= actualDamage;
    regiment.lastDamageAt = this.elapsed;
    const closeCombatCohesion =
      kind === "melee" &&
      !isArcherType(regiment.type) &&
      (regiment.mode === "接战" || regiment.mode === "枪阵");
    const moraleDamage =
      actualDamage *
      0.012 *
      (closeCombatCohesion ? 0.45 : 1) *
      this.warDrumMoraleLossMultiplier(regiment, soldier);
    if (!isHeroType(regiment.type)) {
      regiment.morale = Math.max(0, regiment.morale - moraleDamage);
    }
    if (wasRouted && sourceRegiment && sourceRegiment.morale > 0) {
      sourceRegiment.morale = Math.min(
        sourceRegiment.maxMorale,
        sourceRegiment.morale + 0.45,
      );
    }
    const killed = soldier.hp <= 0;
    this.damageEffects.push({
      id: damageSequence++,
      x: soldier.x,
      y: soldier.y,
      damage: actualDamage,
      kind,
      ttl: kind === "charge" ? 1.18 : 0.92,
      maxTtl: kind === "charge" ? 1.18 : 0.92,
      killed,
    });
    if (!killed) return;
    soldier.alive = false;
    soldier.routed = false;
    soldier.deathTime = this.elapsed;
    soldier.knockedUntil = 0;
    soldier.movingTime = 0;
    soldier.impactReadyUntil = 0;
    soldier.impactSpeed = 0;
    soldier.chargeHitIds = [];
    soldier.knockbackX = 0;
    soldier.knockbackY = 0;
    soldier.velocityX = 0;
    soldier.velocityY = 0;
    soldier.path = [];
    soldier.stuckTime = 0;
    regiment.casualties += 1;
    this.tryActivateCasualtyFrenzy(regiment);
    const deathShock =
      3.2 +
      (regiment.maxMorale / Math.max(1, regiment.soldiers.length)) * 0.55;
    if (!isHeroType(regiment.type)) {
      regiment.morale = Math.max(
        0,
        regiment.morale -
          deathShock *
            (closeCombatCohesion ? 0.8 : 1) *
            this.warDrumMoraleLossMultiplier(regiment, soldier),
      );
    }
    if (sourceRegiment) {
      sourceRegiment.kills += 1;
      if (sourceRegiment.morale > 0) {
        sourceRegiment.morale = Math.min(
          sourceRegiment.maxMorale,
          sourceRegiment.morale + 0.9,
        );
      }
    }
    if (sourceSoldier) sourceSoldier.kills += 1;
  }

  private fireVolley(
    regiment: Regiment,
    target: Regiment,
    accuracyModifier = 0,
    damageMultiplier = 1,
    maxArrows = 8,
    allShooters = false,
  ) {
    const shooters = this.livingSoldiers(regiment).filter(
      (soldier) => soldier.ammo > 0,
    );
    const visibleTargets = this.visibleTargetSoldiers(regiment, target);
    const targetDistances = visibleTargets.map((soldier) => ({
      soldier,
      distance: shooters.reduce(
        (nearest, shooter) => Math.min(nearest, distance(shooter, soldier)),
        Number.POSITIVE_INFINITY,
      ),
    }));
    const nearestTargetDistance = targetDistances.reduce(
      (nearest, candidate) => Math.min(nearest, candidate.distance),
      Number.POSITIVE_INFINITY,
    );
    const targets = targetDistances
      .filter(
        (candidate) => candidate.distance <= nearestTargetDistance + 82,
      )
      .map((candidate) => candidate.soldier);
    if (!shooters.length || !targets.length) return 0;
    const arrows = allShooters
      ? shooters.length
      : Math.min(maxArrows, Math.max(3, Math.ceil(shooters.length / 3)));
    const definition = UNITS[regiment.type];
    const elevationModifier = this.elevationModifier(regiment, target);
    const availableShooters = [...shooters];
    let fired = 0;
    for (
      let index = 0;
      index < arrows && availableShooters.length;
      index += 1
    ) {
      const shooterIndex = Math.floor(
        this.random.next() * availableShooters.length,
      );
      const [shooter] = availableShooters.splice(shooterIndex, 1);
      const nearestTargets = [...targets]
        .sort(
          (first, second) =>
            distance(shooter, first) - distance(shooter, second),
        )
        .slice(0, Math.min(3, targets.length));
      const targetSoldier =
        nearestTargets[Math.floor(this.random.next() * nearestTargets.length)];
      shooter.attackPulse = 1;
      shooter.attackAttempts += 1;
      shooter.shotsFired += 1;
      shooter.ammo -= 1;
      shooter.stamina = Math.max(
        0,
        shooter.stamina - 1.8 * STAMINA_DRAIN_MULTIPLIER,
      );
      shooter.lastAttackAt = this.elapsed;
      regiment.ammo = Math.max(0, regiment.ammo - 1);
      fired += 1;
      const direction = angleTo(shooter, targetSoldier);
      const speed = definition.projectileSpeed ?? 285;
      const flightTime = distance(shooter, targetSoldier) / speed;
      const rangedMatchupMultiplier =
        regiment.type === "skirmisher" && isLargeType(target.type)
          ? SKIRMISHER_LARGE_DAMAGE_MULTIPLIER
          : 1;
      this.projectiles.push({
        id: projectileSequence++,
        team: regiment.team,
        sourceRegimentId: regiment.id,
        targetSoldierId: targetSoldier.id,
        x: shooter.x,
        y: shooter.y,
        vx: Math.cos(direction) * speed,
        vy: Math.sin(direction) * speed,
        ttl: flightTime,
        damage:
          (upgradedStat(
              regiment.item,
              "damage",
              definition.rangedDamage ?? 23,
            ) *
              regiment.statMultiplier +
            this.warDrumDamageBonus(regiment, shooter)) *
          fatigueCombatMultiplier(shooter) *
          (shooter.isCommander
            ? definition.commanderDamageMultiplier ?? 1
            : 1) *
          damageMultiplier *
          rangedMatchupMultiplier *
          this.elevationDamageMultiplier(regiment, target),
        armorPierce:
          definition.armorPierce *
          regiment.statMultiplier *
          (regiment.type === "heroArcher" &&
          this.heroSkillActive(regiment)
            ? 1.5
            : 1) +
          this.warDrumArmorPierceBonus(regiment, shooter),
        impactForce:
          regiment.type === "skirmisher"
            ? SKIRMISHER_JAVELIN_IMPACT_FORCE
            : 0,
        hit:
          this.random.next() * 100 <=
          calculatedHitChance(
            definition.accuracy *
              regiment.statMultiplier *
              fatigueCombatMultiplier(shooter) +
              (shooter.isCommander ? 12 : 0),
            UNITS[target.type].evasion * target.statMultiplier,
              elevationModifier +
              accuracyModifier +
              this.warDrumAccuracyBonus(regiment, shooter) +
              formationIncomingRangedAccuracyModifier(target.formation),
          ),
        kind: regiment.type === "skirmisher" ? "javelin" : "arrow",
      });
    }
    return fired;
  }

  private updateProjectiles(dt: number) {
    for (let index = this.projectiles.length - 1; index >= 0; index -= 1) {
      const projectile = this.projectiles[index];
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      projectile.ttl -= dt;
      if (projectile.ttl > 0) continue;
      const target = this.soldiers.find(
        (soldier) => soldier.id === projectile.targetSoldierId,
      );
      if (target && target.alive && projectile.hit) {
        const regiment = this.regiments.find(
          (candidate) => candidate.id === target.regimentId,
        );
        const source = this.regiments.find(
          (candidate) => candidate.id === projectile.sourceRegimentId,
        );
        if (regiment) {
          const definition = UNITS[regiment.type];
          const incoming = Math.atan2(projectile.vy, projectile.vx);
          const interruptsCavalryCharge =
            projectile.kind === "javelin" &&
            isCavalryType(regiment.type) &&
            !regiment.chargeResolved &&
            (regiment.mode === "推进" ||
              regiment.mode === "接战" ||
              regiment.mode === "凿穿" ||
              regiment.mode === "移动") &&
            this.livingSoldiers(regiment).some(
              (rider) =>
                rider.movingTime >= 3 &&
                rider.impactReadyUntil >= this.elapsed,
            );
          const frontal =
            Math.abs(normalizeAngle(incoming + Math.PI - target.facing)) <
            Math.PI / 3;
          let damage = damageAfterArmor(
            projectile.damage,
            definition.armor * regiment.statMultiplier,
            projectile.armorPierce,
          );
          damage *= shieldDamageMultiplier(
            definition.shield,
            frontal,
            "ranged",
          );
          this.applyDamage(
            regiment,
            target,
            damage,
            source,
            undefined,
            incoming,
            "ranged",
          );
          if (interruptsCavalryCharge) {
            regiment.chargeResolved = true;
            regiment.chargeDistance = 0;
            regiment.chargeParticipantIds = [];
            regiment.breakthroughUntil = 0;
            regiment.breakthroughX = undefined;
            regiment.breakthroughY = undefined;
            regiment.retreatTimer = Math.max(regiment.retreatTimer, 1.4);
            regiment.mode = "拉开距离";
            regiment.speedNow = 0;
            regiment.moveOrder = undefined;
            regiment.moveOrderArrived = false;
            regiment.path = [];
            for (const rider of this.livingSoldiers(regiment)) {
              rider.movingTime = 0;
              rider.impactReadyUntil = 0;
              rider.impactSpeed = 0;
              rider.chargeHitIds = [];
              rider.velocityX = 0;
              rider.velocityY = 0;
            }
          }
          if (projectile.kind === "javelin" && target.alive) {
            const supportRadius = definition.collisionRadius * 2 + 10;
            const nearbySupport = this.survivingSoldiers(regiment).filter(
              (ally) =>
                ally.id !== target.id &&
                ally.knockedUntil <= this.elapsed &&
                distance(ally, target) <= supportRadius,
            ).length;
            const stability =
              calculatedStability(
                regiment.type,
                staminaRatio(target),
                regiment.type === "spearShield" && regiment.brace,
                nearbySupport,
                regiment.formation,
              ) * regiment.statMultiplier;
            const knockdown = projectile.impactForce >= stability;
            if (knockdown) {
              if (source) source.knockdowns += 1;
              const ratio = projectile.impactForce / Math.max(1, stability);
              target.knockedUntil =
                this.elapsed + clamp(0.8 + (ratio - 1) * 0.55, 0.8, 1.65);
              target.knockdownStarted = this.elapsed;
              const knockbackSpeed = clamp(
                (projectile.impactForce - stability) * 1.35,
                32,
                105,
              );
              target.knockbackX = Math.cos(incoming) * knockbackSpeed;
              target.knockbackY = Math.sin(incoming) * knockbackSpeed;
              target.movingTime = 0;
              target.impactReadyUntil = 0;
              target.impactSpeed = 0;
              target.chargeHitIds = [];
            }
            this.impacts.push({
              id: impactSequence++,
              x: target.x,
              y: target.y,
              angle: incoming,
              force: projectile.impactForce,
              stability,
              ttl: knockdown ? 0.52 : 0.34,
              maxTtl: knockdown ? 0.52 : 0.34,
              knockdown,
            });
          }
        }
      }
      this.projectiles.splice(index, 1);
    }
  }

  private updateMorale(dt: number) {
    for (const regiment of this.regiments) {
      const living = this.survivingSoldiers(regiment).length;
      const total = regiment.soldiers.length;
      if (!living || regiment.morale <= 0) continue;
      if (isHeroType(regiment.type)) {
        regiment.morale = regiment.maxMorale;
        regiment.casualtyRoutTriggered = false;
        regiment.shattered = false;
        continue;
      }
      const casualtyRatio = 1 - living / total;
      const survivalRatio = living / total;
      if (survivalRatio <= 0.1) {
        regiment.shattered = true;
        regiment.morale = 0;
        continue;
      }
      if (casualtyRatio >= 0.75 && !regiment.casualtyRoutTriggered) {
        regiment.casualtyRoutTriggered = true;
        regiment.morale = 0;
        continue;
      }
      const enemies = this.activeRegiments(regiment.team === "player" ? "enemy" : "player");
      const nearbyEnemies = enemies.filter((enemy) => distance(regiment, enemy) < 125);
      const engagingEnemies = nearbyEnemies.filter(
        (enemy) =>
          enemy.targetId === regiment.id &&
          (enemy.mode === "接战" || enemy.mode === "追击"),
      );
      const enemyAngles = engagingEnemies.map((enemy) => angleTo(regiment, enemy));
      const moraleLossMultiplier =
        this.warDrumMoraleLossMultiplier(regiment);
      const flanked = enemyAngles.some(
        (direction) =>
          Math.abs(normalizeAngle(direction - regiment.facing)) >
          Math.PI * 0.58,
      );
      const encircled = enemyAngles.some((first, firstIndex) =>
        enemyAngles.some(
          (second, secondIndex) =>
            secondIndex > firstIndex &&
            Math.abs(normalizeAngle(first - second)) > Math.PI * 0.58,
        ),
      );
      if (encircled) regiment.morale -= dt * 2.4 * moraleLossMultiplier;
      else if (flanked) regiment.morale -= dt * 1.1 * moraleLossMultiplier;
      if (casualtyRatio > 0.6) {
        regiment.morale -=
          dt * casualtyRatio * 0.8 * moraleLossMultiplier;
      }

      const resting =
        !nearbyEnemies.length &&
        regiment.speedNow < 8 &&
        this.elapsed - regiment.lastDamageAt > 4;
      if (resting) {
        regiment.morale = Math.min(
          regiment.maxMorale,
          regiment.morale + dt * 2,
        );
      }
      if (regiment.rallyProtectionUntil > this.elapsed) {
        regiment.morale = Math.max(regiment.morale, regiment.maxMorale * 0.22);
      }
      regiment.morale = Math.max(
        regiment.morale,
        this.preRoutMoraleFloor(regiment, living),
      );
      regiment.morale = Math.max(0, regiment.morale);
    }
  }

  private resolveChargeContacts() {
    const regimentById = new Map(
      this.regiments.map((regiment) => [regiment.id, regiment]),
    );
    const charging = this.soldiers.filter((soldier) => {
      const regiment = regimentById.get(soldier.regimentId);
      return Boolean(
        regiment &&
          (isCavalryType(regiment.type) ||
            isWarElephantType(regiment.type)) &&
          !(
            regiment.type === "horseArcher" &&
            regiment.ammo <= 0 &&
            isHorseArcherOrbitMode(regiment)
          ) &&
          !regiment.chargeResolved &&
          soldier.alive &&
          !soldier.routed &&
          soldier.knockedUntil <= this.elapsed &&
          hasChargeStamina(soldier) &&
          soldier.movingTime >= 3 &&
          soldier.impactReadyUntil >= this.elapsed &&
          soldier.chargeHitIds.length <
            (isWarElephantType(regiment.type) ? 4 : 1),
      );
    });
    const possibleTargets = this.soldiers.filter(
      (soldier) => soldier.alive && !soldier.routed,
    );
    const contacts: Array<{
      attackerRegiment: Regiment;
      attacker: Soldier;
      defenderRegiment: Regiment;
      defender: Soldier;
    }> = [];

    for (const attacker of charging) {
      const attackerRegiment = regimentById.get(attacker.regimentId)!;
      const attackerRadius = UNITS[attackerRegiment.type].collisionRadius;
      for (const defender of possibleTargets) {
        if (
          defender.team === attacker.team
        ) {
          continue;
        }
        const defenderRegiment = regimentById.get(defender.regimentId);
        if (!defenderRegiment) continue;
        const contactRadius =
          (attackerRadius + UNITS[defenderRegiment.type].collisionRadius) *
          1.05;
        const contactDistance = sweptRelativeDistance(
          { x: attacker.previousX, y: attacker.previousY },
          attacker,
          { x: defender.previousX, y: defender.previousY },
          defender,
        );
        if (contactDistance > contactRadius) continue;
        contacts.push({
          attackerRegiment,
          attacker,
          defenderRegiment,
          defender,
        });
      }
    }

    for (const contact of contacts) {
      if (!contact.defender.alive) continue;
      contact.attacker.attackPulse = 1;
      contact.attacker.attackAttempts += 1;
      contact.attacker.lastAttackAt = this.elapsed;
      this.triggerChargeImpact(
        contact.attackerRegiment,
        contact.attacker,
        contact.defenderRegiment,
        contact.defender,
      );
    }
  }

  private resolveSoldierCollisions() {
    const living = this.soldiers.filter(
      (soldier) =>
        soldier.alive &&
        !soldier.routed &&
        soldier.knockedUntil <= this.elapsed,
    );
    const cellSize = 40;
    const buckets = new Map<string, Soldier[]>();
    for (const soldier of living) {
      const key = `${Math.floor(soldier.x / cellSize)},${Math.floor(soldier.y / cellSize)}`;
      const bucket = buckets.get(key);
      if (bucket) bucket.push(soldier);
      else buckets.set(key, [soldier]);
    }
    for (const soldier of living) {
      const cx = Math.floor(soldier.x / cellSize);
      const cy = Math.floor(soldier.y / cellSize);
      const regiment = this.regiments.find((candidate) => candidate.id === soldier.regimentId)!;
      const radius = UNITS[regiment.type].collisionRadius;
      for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
        for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
          const nearby = buckets.get(`${cx + offsetX},${cy + offsetY}`) ?? [];
          for (const other of nearby) {
            if (other.id <= soldier.id) continue;
            const otherRegiment = this.regiments.find(
              (candidate) => candidate.id === other.regimentId,
            )!;
            const otherRadius = UNITS[otherRegiment.type].collisionRadius;
            let dx = other.x - soldier.x;
            let dy = other.y - soldier.y;
            let currentDistance = Math.hypot(dx, dy);
            if (currentDistance < 0.01) {
              const splitAngle =
                ((soldier.id * 37 + other.id * 17) % 360) * (Math.PI / 180);
              dx = Math.cos(splitAngle);
              dy = Math.sin(splitAngle);
              currentDistance = 1;
            }
            const sameRegiment = soldier.regimentId === other.regimentId;
            const sameTeam = soldier.team === other.team;
            const required =
              (radius + otherRadius) *
              (sameRegiment ? 0.76 : sameTeam ? 0.86 : 1);
            if (currentDistance >= required) continue;
            const overlap = (required - currentDistance) * 0.5;
            const nx = dx / currentDistance;
            const ny = dy / currentDistance;
            const soldierNext = {
              x: soldier.x - nx * overlap,
              y: soldier.y - ny * overlap,
            };
            const otherNext = {
              x: other.x + nx * overlap,
              y: other.y + ny * overlap,
            };
            if (isPointWalkable(this.map, soldierNext, radius)) {
              soldier.x = soldierNext.x;
              soldier.y = soldierNext.y;
            }
            if (isPointWalkable(this.map, otherNext, otherRadius)) {
              other.x = otherNext.x;
              other.y = otherNext.y;
            }
          }
        }
      }
    }
  }

  private recenterFormation(regiment: Regiment, dt: number) {
    const living = this.survivingSoldiers(regiment);
    if (living.length < 2 || regiment.withdrawn) return;
    const actualCenter = living.reduce(
      (sum, soldier) => ({
        x: sum.x + soldier.x / living.length,
        y: sum.y + soldier.y / living.length,
      }),
      { x: 0, y: 0 },
    );
    const expectedCenter = living.reduce(
      (sum, _, index) => {
        const slot = formationSlotPosition(regiment, index);
        return {
          x: sum.x + slot.x / living.length,
          y: sum.y + slot.y / living.length,
        };
      },
      { x: 0, y: 0 },
    );
    const offsetX = actualCenter.x - expectedCenter.x;
    const offsetY = actualCenter.y - expectedCenter.y;
    const offset = Math.hypot(offsetX, offsetY);
    const tolerance = isCavalryType(regiment.type) ? 165 : 125;
    if (offset <= tolerance) return;
    const correction = Math.min(
      offset - tolerance,
      regimentStats(regiment).speed * dt * 1.35,
    );
    const candidate = {
      x: regiment.x + (offsetX / offset) * correction,
      y: regiment.y + (offsetY / offset) * correction,
    };
    const radius = UNITS[regiment.type].collisionRadius;
    if (isPointWalkable(this.map, candidate, radius)) {
      regiment.x = candidate.x;
      regiment.y = candidate.y;
      regiment.path = [];
      return;
    }
    const xOnly = { x: candidate.x, y: regiment.y };
    const yOnly = { x: regiment.x, y: candidate.y };
    if (isPointWalkable(this.map, xOnly, radius)) {
      regiment.x = xOnly.x;
      regiment.path = [];
    } else if (isPointWalkable(this.map, yOnly, radius)) {
      regiment.y = yOnly.y;
      regiment.path = [];
    }
  }

  private isOnHill(regiment: Regiment) {
    return Boolean(this.map.hill && pointInEllipse(regiment, this.map.hill));
  }

  private highGroundAdvantage(attacker: Regiment, defender: Regiment) {
    return calculatedHighGroundAdvantage(this.map, attacker, defender);
  }

  private elevationDamageMultiplier(attacker: Regiment, defender: Regiment) {
    return 1 + this.highGroundAdvantage(attacker, defender) * 0.12;
  }

  private elevationDefenseMultiplier(attacker: Regiment, defender: Regiment) {
    return 1 - this.highGroundAdvantage(defender, attacker) * 0.12;
  }

  private elevationModifier(attacker: Regiment, defender: Regiment) {
    return Math.round(this.highGroundAdvantage(attacker, defender) * 15);
  }

  effectiveRange(regiment: Regiment) {
    const base = UNITS[regiment.type].range ?? 0;
    if (!isArcherType(regiment.type) || !this.map.hill) return base;
    return this.isOnHill(regiment) ? base * 1.3 : base;
  }

  terrainStatus(regiment: Regiment) {
    if (pointInTerrain(this.map, "bridge", regiment)) {
      return {
        name: "桥面",
        detail: "正常移速 · 狭窄通道会压缩阵型",
        tone: "neutral" as const,
      };
    }
    if (pointInTerrain(this.map, "ford", regiment)) {
      return {
        name: "浅滩减速",
        detail:
          isCavalryType(regiment.type)
            ? "骑兵当前移速约 -57%"
            : "当前移速 -45%",
        tone: "penalty" as const,
      };
    }
    if (pointInTerrain(this.map, "marsh", regiment)) {
      return {
        name: "浅沼减速",
        detail:
          isCavalryType(regiment.type)
            ? "骑兵当前移速约 -55%"
            : "当前移速 -38%",
        tone: "penalty" as const,
      };
    }
    if (this.isOnHill(regiment)) {
      const probe = {
        x: regiment.x + Math.cos(regiment.facing) * 24,
        y: regiment.y + Math.sin(regiment.facing) * 24,
      };
      const slope = slopeSpeedMultiplier(this.map, regiment, probe);
      const slopePercent = Math.round(Math.abs(slope - 1) * 100);
      const slopeDetail =
        slope < 0.98
          ? `上坡移速 -${slopePercent}%`
          : slope > 1.02
            ? `下坡移速 +${slopePercent}%`
            : "沿等高线移动";
      return {
        name: slope < 0.98 ? "正在上坡" : slope > 1.02 ? "正在下坡" : "高地",
        detail:
          isArcherType(regiment.type)
            ? `${slopeDetail} · 射程 +30% · 仅对低地目标获得攻防加成`
            : `${slopeDetail} · 仅对低地目标获得攻防加成`,
        tone: slope < 0.98 ? "penalty" as const : "advantage" as const,
      };
    }
    return {
      name: "平地",
      detail: "无地形修正",
      tone: "neutral" as const,
    };
  }

  private hasLineOfSight(attacker: Regiment, target: Regiment) {
    const pair = this.closestSoldierPair(attacker, target);
    const sources = [
      pair.sourceSoldier,
      ...this.livingSoldiers(attacker).filter((_, index) => index % 6 === 0),
    ].filter((soldier): soldier is Soldier => Boolean(soldier));
    const targets = [...this.targetableSoldiers(target)]
      .sort(
        (first, second) =>
          distance(attacker, first) - distance(attacker, second),
      );
    return targets.some((candidate) =>
      sources.some(
        (source) =>
          !this.map.obstacles.some(
            (obstacle) =>
              obstacle.blocksProjectiles &&
              segmentIntersectsObstacle(source, candidate, obstacle),
          ),
      ),
    );
  }

  private visibleTargetSoldiers(attacker: Regiment, target: Regiment) {
    const sources = this.livingSoldiers(attacker);
    const targets = this.targetableSoldiers(target);
    if (!sources.length || !targets.length) return [];
    const stride = Math.max(1, Math.floor(sources.length / 4));
    const sampledSources = sources.filter(
      (_, index) => index % stride === 0,
    );
    return targets.filter((candidate) =>
      sampledSources.some(
        (source) =>
          !this.map.obstacles.some(
            (obstacle) =>
              obstacle.blocksProjectiles &&
              segmentIntersectsObstacle(source, candidate, obstacle),
          ),
      ),
    );
  }

  private checkEnd() {
    const playerSurvivors = this.regiments.some(
      (regiment) =>
        regiment.team === "player" && this.survivingSoldiers(regiment).length,
    );
    const enemySurvivors = this.regiments.some(
      (regiment) =>
        regiment.team === "enemy" && this.survivingSoldiers(regiment).length,
    );
    if (playerSurvivors && enemySurvivors && this.elapsed < 360) return;
    this.ended = true;
    this.phase = "ended";
    const playerRemaining = this.remainingValue("player");
    const enemyRemaining = this.remainingValue("enemy");
    const winner: Team | "draw" =
      playerSurvivors && !enemySurvivors
        ? "player"
        : enemySurvivors && !playerSurvivors
          ? "enemy"
          : playerRemaining === enemyRemaining
            ? "draw"
            : playerRemaining > enemyRemaining
              ? "player"
              : "enemy";
    this.options.onEnd?.({
      winner,
      playerRemaining,
      enemyRemaining,
      duration: this.elapsed,
      playerKills: this.regiments
        .filter((regiment) => regiment.team === "player")
        .reduce((sum, regiment) => sum + regiment.kills, 0),
      enemyKills: this.regiments
        .filter((regiment) => regiment.team === "enemy")
        .reduce((sum, regiment) => sum + regiment.kills, 0),
      regiments: this.regiments.map((regiment) => {
        const survivors = regiment.soldiers.filter(
          (soldier) => soldier.alive,
        ).length;
        return {
          id: regiment.id,
          team: regiment.team,
          type: regiment.type,
          initialSoldiers: regiment.soldiers.length,
          survivors,
          casualties: regiment.soldiers.length - survivors,
          damageDealt: Math.round(regiment.damageDealt),
          kills: regiment.kills,
          knockdowns: regiment.knockdowns,
          chargeImpacts: regiment.chargeImpacts,
          chargeCycles: regiment.chargeCycles,
          attackAttempts: regiment.soldiers.reduce(
            (sum, soldier) => sum + soldier.attackAttempts,
            0,
          ),
          shotsFired: regiment.soldiers.reduce(
            (sum, soldier) => sum + soldier.shotsFired,
            0,
          ),
        };
      }),
    });
  }

  private remainingValue(team: Team) {
    return Math.round(
      this.regiments
        .filter((regiment) => regiment.team === team)
        .reduce((sum, regiment) => {
          const alive = this.survivingSoldiers(regiment).length;
          return sum + UNITS[regiment.type].cost * (alive / regiment.soldiers.length);
        }, 0),
    );
  }

  getBattleOverview(): BattleOverview {
    const initialValue = (team: Team) =>
      this.regiments
        .filter((regiment) => regiment.team === team)
        .reduce((sum, regiment) => sum + UNITS[regiment.type].cost, 0);
    const currentValue = (team: Team) =>
      Math.round(
        this.regiments
          .filter(
            (regiment) =>
              regiment.team === team && !regiment.withdrawn,
          )
          .reduce((sum, regiment) => {
            const definition = UNITS[regiment.type];
            const soldierValue = definition.cost / regiment.soldiers.length;
            return (
              sum +
              regiment.soldiers.reduce(
                (soldierSum, soldier) =>
                  soldierSum +
                  (soldier.alive
                    ? soldierValue *
                      clamp(soldier.hp / Math.max(1, soldier.maxHp), 0, 1)
                    : 0),
                0,
              )
            );
          }, 0),
      );
    return {
      player: currentValue("player"),
      enemy: currentValue("enemy"),
      playerInitial: initialValue("player"),
      enemyInitial: initialValue("enemy"),
    };
  }

  getSelection(): SelectionView | undefined {
    const regiment = this.regiments.find((candidate) => candidate.id === this.selectedId);
    if (!regiment) return undefined;
    const definition = UNITS[regiment.type];
    const living = this.survivingSoldiers(regiment);
    const target = this.regiments.find((candidate) => candidate.id === regiment.targetId);
    const terrain = this.terrainStatus(regiment);
    const facingProbe = {
      x: regiment.x + Math.cos(regiment.facing) * 24,
      y: regiment.y + Math.sin(regiment.facing) * 24,
    };
    const chargeSpeed =
      regimentStats(regiment).speed *
      this.terrainSpeed(regiment, regiment.type, facingProbe) *
      this.heroMovementMultiplier(regiment);
    const averageVelocity = (soldiers: Soldier[]) =>
      soldiers.length
        ? soldiers.reduce(
            (velocity, soldier) => ({
              x: velocity.x + soldier.velocityX / soldiers.length,
              y: velocity.y + soldier.velocityY / soldiers.length,
            }),
            { x: 0, y: 0 },
          )
        : { x: 0, y: 0 };
    const regimentVelocity = averageVelocity(living);
    const targetVelocity = target
      ? averageVelocity(this.survivingSoldiers(target))
      : { x: 0, y: 0 };
    const relativeSpeed = target
      ? calculatedRelativeSpeed(regimentVelocity, targetVelocity)
      : chargeSpeed;
    const averageStamina = living.length
      ? living.reduce((sum, soldier) => sum + staminaRatio(soldier), 0) /
        living.length
      : 0;
    const fatigueName =
      averageStamina >= 0.8
        ? "精力充沛"
        : averageStamina >= 0.6
          ? "尚有余力"
          : averageStamina >= 0.4
            ? "疲惫"
            : averageStamina >= 0.2
              ? "非常疲惫"
              : "精疲力尽";
    const combatFatigue = 0.72 + averageStamina * 0.28;
    const supportCoverage = this.warDrumSupportCoverage(regiment);
    const supportAccuracyBonus = WAR_DRUM_ACCURACY_BONUS * supportCoverage;
    const skillActive = this.heroSkillActive(regiment);
    const swordSkillActive =
      regiment.type === "heroInfantry" && skillActive;
    const armorPierceSkillActive =
      (regiment.type === "heroInfantry" ||
        regiment.type === "heroArcher") &&
      skillActive;
    const effectiveMeleeDamage =
      (upgradedStat(regiment.item, "damage", definition.meleeDamage) *
        regiment.statMultiplier +
        WAR_DRUM_DAMAGE_BONUS * supportCoverage) *
      combatFatigue;
    const effectiveRangedDamage =
      (definition.rangedDamage
        ? upgradedStat(regiment.item, "damage", definition.rangedDamage) *
            regiment.statMultiplier +
          WAR_DRUM_DAMAGE_BONUS * supportCoverage
        : 0) *
      combatFatigue;
    const effectiveArmorPierce =
      definition.armorPierce *
      regiment.statMultiplier *
        (armorPierceSkillActive ? 1.5 : 1) +
      WAR_DRUM_ARMOR_PIERCE_BONUS * supportCoverage;
    const displayedRelativeSpeed = target
      ? relativeSpeed
      : relativeSpeed * (0.62 + averageStamina * 0.38);
    const formationRows = Math.ceil(
      living.length / Math.max(1, regiment.columns),
    );
    const displayedSupport = Math.min(4, Math.max(0, formationRows - 1));
    return {
      regiment,
      definition,
      alive: living.length,
      max: regiment.soldiers.length,
      averageHp: living.length
        ? living.reduce((sum, soldier) => sum + soldier.hp / soldier.maxHp, 0) /
          living.length
        : 0,
      averageStamina,
      fatigueName,
      effectiveRange: this.effectiveRange(regiment),
      hitChance: swordSkillActive
        ? 100
        : target
          ? Math.round(
              calculatedHitChance(
                definition.accuracy *
                  regiment.statMultiplier *
                  combatFatigue,
                UNITS[target.type].evasion * target.statMultiplier,
                this.elevationModifier(regiment, target) +
                  (isArcherType(regiment.type)
                    ? formationIncomingRangedAccuracyModifier(
                        target.formation,
                      )
                    : 0) -
                  (regiment.type === "horseArcher" && regiment.speedNow > 1
                    ? HORSE_ARCHER_MOVING_ACCURACY_PENALTY
                    : 0) +
                  supportAccuracyBonus,
              ),
            )
          : Math.round(
              definition.accuracy *
                regiment.statMultiplier *
                combatFatigue +
                supportAccuracyBonus,
            ),
      supportAccuracyBonus,
      supportCoverage,
      targetName: target ? UNITS[target.type].name : "尚未锁定",
      orderedTarget:
        Boolean(regiment.orderedTargetId) &&
        regiment.orderedTargetId === regiment.targetId,
      commanderAlive: living.some((soldier) => soldier.isCommander),
      guardCount: living.filter((soldier) => !soldier.isCommander).length,
      terrainName: terrain.name,
      terrainDetail: terrain.detail,
      terrainTone: terrain.tone,
      impactReady: living.filter(
        (soldier) =>
          hasChargeStamina(soldier) &&
          soldier.impactReadyUntil > this.elapsed,
      ).length,
      impactRelativeSpeed: displayedRelativeSpeed,
      impactForce: calculatedImpactForce(
        definition.mass,
        displayedRelativeSpeed,
      ) * formationChargeForceMultiplier(
        regiment.type,
        regiment.formation,
      ),
      impactDamage: calculatedChargeDamage(
        regiment.type,
        displayedRelativeSpeed,
      ),
      effectiveStability:
        calculatedStability(
          regiment.type,
          averageStamina,
          regiment.brace,
          displayedSupport,
          regiment.formation,
        ) * regiment.statMultiplier,
      rallyProtectionRemaining: Math.max(
        0,
        regiment.rallyProtectionUntil - this.elapsed,
      ),
      effectiveMeleeDamage,
      effectiveRangedDamage,
      effectiveArmorPierce,
      skillActiveRemaining: Math.max(
        0,
        regiment.skillActiveUntil - this.elapsed,
      ),
      skillCooldownRemaining: Math.max(
        0,
        regiment.skillReadyAt - this.elapsed,
      ),
    };
  }

  issueAttackOrder(attackerId: string, targetId: string) {
    if (this.phase !== "battle") return false;
    const attacker = this.regiments.find(
      (regiment) => regiment.id === attackerId,
    );
    const target = this.regiments.find(
      (regiment) => regiment.id === targetId,
    );
    if (
      !attacker ||
      !target ||
      attacker.team !== "player" ||
      target.team === attacker.team ||
      !this.survivingSoldiers(target).length
    ) {
      return false;
    }
    attacker.moveOrder = undefined;
    attacker.moveOrderArrived = false;
    attacker.orderedTargetId = target.id;
    attacker.targetId = target.id;
    attacker.path = [];
    return true;
  }

  private nearestWalkableOrderPoint(regiment: Regiment, point: Point) {
    const radius = UNITS[regiment.type].collisionRadius;
    const center = {
      x: clamp(point.x, radius + 4, WORLD_WIDTH - radius - 4),
      y: clamp(point.y, radius + 4, WORLD_HEIGHT - radius - 4),
    };
    if (isPointWalkable(this.map, center, radius)) return center;
    for (let ring = 24; ring <= 240; ring += 24) {
      const candidates = Array.from({ length: 24 }, (_, index) => {
        const angle = (index / 24) * Math.PI * 2;
        return {
          x: clamp(
            center.x + Math.cos(angle) * ring,
            radius + 4,
            WORLD_WIDTH - radius - 4,
          ),
          y: clamp(
            center.y + Math.sin(angle) * ring,
            radius + 4,
            WORLD_HEIGHT - radius - 4,
          ),
        };
      })
        .filter((candidate) => isPointWalkable(this.map, candidate, radius))
        .sort(
          (first, second) =>
            distance(first, point) - distance(second, point),
        );
      if (candidates[0]) return candidates[0];
    }
    return undefined;
  }

  issueMoveOrder(regimentId: string, point: Point) {
    if (this.phase !== "battle") return false;
    const regiment = this.regiments.find(
      (candidate) => candidate.id === regimentId,
    );
    if (
      !regiment ||
      regiment.team !== "player" ||
      regiment.withdrawn ||
      !this.survivingSoldiers(regiment).length ||
      regiment.mode === "溃逃" ||
      regiment.mode === "败退"
    ) {
      return false;
    }
    const destination = this.nearestWalkableOrderPoint(regiment, point);
    if (!destination) return false;
    regiment.moveOrder = destination;
    regiment.moveOrderArrived = false;
    regiment.orderedTargetId = undefined;
    regiment.targetId = undefined;
    regiment.chargeResolved = false;
    regiment.chargeParticipantIds = [];
    regiment.breakthroughUntil = 0;
    regiment.breakthroughX = undefined;
    regiment.breakthroughY = undefined;
    regiment.retreatTimer = 0;
    regiment.path = [];
    regiment.pathTargetX = destination.x;
    regiment.pathTargetY = destination.y;
    regiment.stuckTime = 0;
    for (const soldier of this.survivingSoldiers(regiment)) {
      soldier.path = [];
      soldier.stuckTime = 0;
      soldier.pathRetryAt = 0;
    }
    return true;
  }

  setFormation(regimentId: string, formation: FormationKey) {
    if (this.phase === "ended") return false;
    const regiment = this.regiments.find(
      (candidate) => candidate.id === regimentId,
    );
    if (
      !regiment ||
      (this.phase === "battle" && regiment.team !== "player") ||
      !formationAllowed(regiment.type, formation)
    ) {
      return false;
    }
    const previousFormation = regiment.formation;
    const previousColumns = regiment.columns;
    regiment.formation = formation;
    regiment.columns = formationColumns(
      regiment.type,
      regiment.soldiers.length,
      formation,
    );

    if (this.phase === "deployment") {
      const zone =
        regiment.team === "player"
          ? this.map.playerDeployment
          : this.map.enemyDeployment;
      const radius = UNITS[regiment.type].collisionRadius;
      const anchors = [
        { x: regiment.x, y: regiment.y },
        ...Array.from(
          { length: Math.floor(zone.width / 16) + 1 },
          (_, column) => zone.x + column * 16,
        ).flatMap((x) =>
          Array.from(
            { length: Math.floor(zone.height / 16) + 1 },
            (_, row) => ({ x, y: zone.y + row * 16 }),
          ),
        ),
      ].sort(
        (first, second) =>
          distance(first, regiment) - distance(second, regiment),
      );
      const placement = anchors.reduce<
        { anchor: Point; slots: Point[] } | undefined
      >((found, anchor) => {
        if (found) return found;
        const candidate = { ...regiment, ...anchor };
        const slots = regiment.soldiers.map((_, index) =>
          formationSlotPosition(candidate, index),
        );
        return slots.every(
          (slot) =>
            pointInRect(slot, zone) &&
            isPointWalkable(this.map, slot, radius),
        )
          ? { anchor, slots }
          : undefined;
      }, undefined);
      if (!placement) {
        regiment.formation = previousFormation;
        regiment.columns = previousColumns;
        return false;
      }
      regiment.x = placement.anchor.x;
      regiment.y = placement.anchor.y;
      regiment.soldiers.forEach((soldier, index) => {
        const slot = placement.slots[index];
        soldier.x = slot.x;
        soldier.y = slot.y;
        soldier.facing = regiment.facing;
      });
    }

    regiment.path = [];
    for (const soldier of this.survivingSoldiers(regiment)) {
      soldier.path = [];
      soldier.stuckTime = 0;
    }
    return true;
  }

  regimentAt(point: Point, team?: Team) {
    let found: Regiment | undefined;
    let best = Number.POSITIVE_INFINITY;
    for (const regiment of this.regiments) {
      if (regiment.withdrawn) continue;
      if (team && regiment.team !== team) continue;
      for (const soldier of regiment.soldiers) {
        if (!soldier.alive) continue;
        const current = distance(point, soldier);
        if (current < 28 && current < best) {
          found = regiment;
          best = current;
        }
      }
    }
    return found;
  }

  obstacleAt(point: Point) {
    for (let index = this.map.obstacles.length - 1; index >= 0; index -= 1) {
      const obstacle = this.map.obstacles[index];
      if (pointIntersectsObstacle(point, obstacle)) return obstacle;
    }
    return undefined;
  }

  moveObstacle(obstacle: MapObstacle, center: Point) {
    if (
      this.phase !== "deployment" ||
      !this.options.allowEnemyDeployment
    ) {
      return false;
    }
    const candidate: MapObstacle = {
      ...obstacle,
      x: clamp(
        center.x - obstacle.width / 2,
        0,
        WORLD_WIDTH - obstacle.width,
      ),
      y: clamp(
        center.y - obstacle.height / 2,
        0,
        WORLD_HEIGHT - obstacle.height,
      ),
    };
    if (
      this.map.obstacles.some(
        (other) =>
          other !== obstacle &&
          boundsOverlap(candidate, other),
      )
    ) {
      return false;
    }
    for (const regiment of this.regiments) {
      const radius = UNITS[regiment.type].collisionRadius;
      if (
        regiment.soldiers.some(
          (soldier) =>
            soldier.alive &&
            pointIntersectsObstacle(soldier, candidate, radius),
        )
      ) {
        return false;
      }
    }
    obstacle.x = candidate.x;
    obstacle.y = candidate.y;
    for (const regiment of this.regiments) {
      regiment.path = [];
    }
    return true;
  }

  formationBounds(regiment: Regiment) {
    const living = regiment.soldiers.filter((soldier) => soldier.alive);
    if (!living.length || regiment.withdrawn) {
      return { x: regiment.x - 16, y: regiment.y - 16, width: 32, height: 32 };
    }
    const xs = living.map((soldier) => soldier.x);
    const ys = living.map((soldier) => soldier.y);
    return {
      x: Math.min(...xs) - 16,
      y: Math.min(...ys) - 16,
      width: Math.max(...xs) - Math.min(...xs) + 32,
      height: Math.max(...ys) - Math.min(...ys) + 32,
    };
  }

  canDeploy(regiment: Regiment, point: Point) {
    const zone =
      regiment.team === "player"
        ? this.map.playerDeployment
        : this.map.enemyDeployment;
    if (!pointInRect(point, zone)) return false;
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    const radius = UNITS[regiment.type].collisionRadius;
    if (
      !regiment.soldiers.every((soldier) => {
        const next = { x: soldier.x + dx, y: soldier.y + dy };
        return pointInRect(next, zone) && isPointWalkable(this.map, next, radius);
      })
    ) {
      return false;
    }
    return true;
  }

  moveFormation(regiment: Regiment, point: Point) {
    if (!this.canDeploy(regiment, point)) return false;
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
    return true;
  }

  rotateFormation(regiment: Regiment, facing: number) {
    regiment.facing = facing;
    regiment.desiredFacing = facing;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
      soldier.facing = facing;
    });
  }
}
