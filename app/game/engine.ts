import {
  MAPS,
  UNITS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  type ArmyItem,
  type MapDefinition,
  type Team,
  type UnitDefinition,
  type UnitKey,
  type UpgradeKey,
} from "./data";

export type BattlePhase = "deployment" | "battle" | "ended";
export type RegimentMode =
  | "部署"
  | "推进"
  | "射击"
  | "接战"
  | "枪阵"
  | "拉开距离"
  | "溃逃";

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
  facing: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  routed: boolean;
  attackTimer: number;
  attackPulse: number;
  hitPulse: number;
  hitAngle: number;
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
  soldiers: Soldier[];
  morale: number;
  maxMorale: number;
  targetId?: string;
  mode: RegimentMode;
  brace: boolean;
  ammo: number;
  shotTimer: number;
  chargeDistance: number;
  retreatTimer: number;
  kills: number;
  casualties: number;
  speedNow: number;
  statMultiplier: number;
  routeLane: number;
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
  hit: boolean;
}

export interface SelectionView {
  regiment: Regiment;
  definition: UnitDefinition;
  alive: number;
  max: number;
  averageHp: number;
  effectiveRange: number;
  hitChance: number;
  targetName: string;
}

export interface BattleResult {
  winner: Team | "draw";
  playerRemaining: number;
  enemyRemaining: number;
  duration: number;
  playerKills: number;
  enemyKills: number;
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

function segmentIntersectsRect(start: Point, end: Point, rect: { x: number; y: number; width: number; height: number }) {
  const steps = Math.ceil(distance(start, end) / 22);
  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / Math.max(1, steps);
    if (
      pointInRect(
        {
          x: start.x + (end.x - start.x) * ratio,
          y: start.y + (end.y - start.y) * ratio,
        },
        rect,
      )
    ) {
      return true;
    }
  }
  return false;
}

export function damageAfterArmor(
  damage: number,
  armor: number,
  armorPierce: number,
) {
  const effectiveArmor = Math.max(0, armor - armorPierce);
  return damage * (1 - effectiveArmor / (effectiveArmor + 100));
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
  if (attacker === "spearShield" && defender === "cavalry") {
    return braced ? 2.2 : 1.9;
  }
  if (attacker === "greatsword" && defender === "swordShield") return 1.15;
  if (attacker === "cavalry" && defender === "archer") return 1.12;
  return 1;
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
    if (
      point.x > obstacle.x - radius &&
      point.x < obstacle.x + obstacle.width + radius &&
      point.y > obstacle.y - radius &&
      point.y < obstacle.y + obstacle.height + radius
    ) {
      return false;
    }
  }
  if (map.water && pointInRect(point, map.water)) {
    const crossing =
      (map.bridge && pointInRect(point, map.bridge)) ||
      (map.ford && pointInRect(point, map.ford));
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

let soldierSequence = 1;
let projectileSequence = 1;

function formationColumns(type: UnitKey, size: number) {
  if (type === "cavalry") return Math.min(5, size);
  return Math.min(8, size);
}

function slotPosition(
  regiment: Pick<Regiment, "x" | "y" | "facing" | "columns" | "type">,
  index: number,
) {
  const definition = UNITS[regiment.type];
  const spacing = definition.collisionRadius * 2 + (regiment.type === "cavalry" ? 4 : 2);
  const column = index % regiment.columns;
  const row = Math.floor(index / regiment.columns);
  const lateral = (column - (regiment.columns - 1) / 2) * spacing;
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
    regiment.type === "cavalry" ? [305, 1295] : [305, 790, 1295];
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
          slotPosition(anchor, index),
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
      soldiers: [],
      morale: maxMorale,
      maxMorale,
      mode: "部署",
      brace: false,
      ammo: definition.ammo ?? 0,
      shotTimer: 0.4 + index * 0.13,
      chargeDistance: 0,
      retreatTimer: 0,
      kills: 0,
      casualties: 0,
      speedNow: 0,
      statMultiplier,
      routeLane: 790,
    };
    const maxHp = upgradedStat(item, "health", definition.health) * statMultiplier;
    regiment.soldiers = Array.from(
      { length: definition.soldiers },
      (_, soldierIndex): Soldier => {
        const slot = slotPosition(regiment, soldierIndex);
        return {
          id: soldierSequence++,
          regimentId: regiment.id,
          team,
          x: slot.x,
          y: slot.y,
          facing,
          hp: maxHp,
          maxHp,
          alive: true,
          routed: false,
          attackTimer: (soldierIndex % 6) * 0.08,
          attackPulse: 0,
          hitPulse: 0,
          hitAngle: facing,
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
  readonly options: EngineOptions;
  phase: BattlePhase = "deployment";
  elapsed = 0;
  speed = 1;
  paused = false;
  inspect = false;
  selectedId?: string;
  hoverSoldierId?: number;
  private random: SeededRandom;
  private accumulator = 0;
  private ended = false;

  constructor(options: EngineOptions) {
    this.options = options;
    this.map = MAPS[options.mapKey];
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
    for (const soldier of this.soldiers) {
      soldier.attackPulse = Math.max(0, soldier.attackPulse - dt * 3.4);
      soldier.hitPulse = Math.max(0, soldier.hitPulse - dt * 2.6);
    }
    for (const regiment of this.regiments) {
      this.updateRegiment(regiment, dt);
    }
    this.resolveSoldierCollisions();
    this.updateProjectiles(dt);
    this.updateMorale(dt);
    this.checkEnd();
  }

  private activeRegiments(team: Team) {
    return this.regiments.filter(
      (regiment) =>
        regiment.team === team &&
        regiment.morale > 0 &&
        regiment.soldiers.some((soldier) => soldier.alive && !soldier.routed),
    );
  }

  private livingSoldiers(regiment: Regiment) {
    return regiment.soldiers.filter((soldier) => soldier.alive && !soldier.routed);
  }

  private updateRegiment(regiment: Regiment, dt: number) {
    const living = this.livingSoldiers(regiment);
    if (!living.length) return;

    if (regiment.morale <= 0) {
      regiment.mode = "溃逃";
      regiment.brace = false;
      const exit = { x: regiment.x, y: regiment.team === "player" ? WORLD_HEIGHT + 80 : -80 };
      this.moveRegiment(regiment, exit, dt, 1.15);
      for (const soldier of living) soldier.routed = true;
      return;
    }

    const target = this.pickTarget(regiment);
    if (!target) return;
    regiment.targetId = target.id;
    const targetLiving = this.livingSoldiers(target);
    if (!targetLiving.length) return;
    const targetPoint = { x: target.x, y: target.y };
    const targetDistance = distance(regiment, targetPoint);
    regiment.desiredFacing = angleTo(regiment, targetPoint);

    if (regiment.type === "archer") {
      this.updateArcher(regiment, target, targetDistance, dt);
    } else if (regiment.type === "cavalry") {
      this.updateCavalry(regiment, target, targetDistance, dt);
    } else {
      const definition = UNITS[regiment.type];
      const meleeDistance = definition.reach + 22;
      regiment.brace =
        regiment.type === "spearShield" &&
        target.type === "cavalry" &&
        targetDistance < 190 &&
        regiment.speedNow < 8;
      regiment.mode = regiment.brace
        ? "枪阵"
        : targetDistance <= meleeDistance + 18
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

  private pickTarget(regiment: Regiment) {
    const enemies = this.activeRegiments(regiment.team === "player" ? "enemy" : "player");
    if (!enemies.length) return undefined;
    const current = enemies.find((enemy) => enemy.id === regiment.targetId);
    if (
      current &&
      distance(regiment, current) < 520 &&
      (regiment.type !== "archer" || this.hasLineOfSight(regiment, current))
    ) {
      return current;
    }
    let best = enemies[0];
    let bestScore = Number.POSITIVE_INFINITY;
    for (const enemy of enemies) {
      let score = distance(regiment, enemy);
      if (regiment.type === "spearShield" && enemy.type === "cavalry") score -= 260;
      if (regiment.type === "cavalry" && enemy.type === "archer") score -= 320;
      if (regiment.type === "cavalry" && enemy.type === "spearShield" && enemy.brace) score += 420;
      if (regiment.type === "greatsword" && enemy.type === "swordShield") score -= 130;
      if (regiment.type === "archer") {
        const visible = this.hasLineOfSight(regiment, enemy);
        if (enemy.type === "greatsword") score -= 90;
        if (UNITS[enemy.type].shield === 0) score -= 45;
        if (visible && distance(regiment, enemy) <= this.effectiveRange(regiment)) {
          score -= 260;
        } else if (!visible) {
          score += 220;
        }
      }
      if (score < bestScore) {
        best = enemy;
        bestScore = score;
      }
    }
    return best;
  }

  private updateArcher(
    regiment: Regiment,
    target: Regiment,
    targetDistance: number,
    dt: number,
  ) {
    const definition = UNITS.archer;
    const effectiveRange = this.effectiveRange(regiment);
    regiment.brace = false;
    if (targetDistance < 105) {
      regiment.mode = "拉开距离";
      const away = angleTo(target, regiment);
      this.moveRegiment(
        regiment,
        {
          x: regiment.x + Math.cos(away) * 160,
          y: regiment.y + Math.sin(away) * 160,
        },
        dt,
        1.05,
      );
      return;
    }
    if (
      targetDistance <= effectiveRange &&
      this.hasLineOfSight(regiment, target)
    ) {
      regiment.mode = "射击";
      regiment.speedNow = 0;
      regiment.facing +=
        normalizeAngle(regiment.desiredFacing - regiment.facing) *
        Math.min(1, dt * 5);
      regiment.shotTimer -= dt;
      if (regiment.shotTimer <= 0 && regiment.ammo > 0) {
        this.fireVolley(regiment, target);
        regiment.ammo -= 1;
        regiment.shotTimer = definition.reload ?? 2.25;
      }
      return;
    }
    regiment.mode = regiment.ammo > 0 ? "推进" : "接战";
    this.moveRegiment(regiment, target, dt);
  }

  private updateCavalry(
    regiment: Regiment,
    target: Regiment,
    targetDistance: number,
    dt: number,
  ) {
    if (regiment.retreatTimer > 0) {
      regiment.retreatTimer -= dt;
      regiment.mode = "拉开距离";
      const away = angleTo(target, regiment);
      this.moveRegiment(
        regiment,
        {
          x: regiment.x + Math.cos(away) * 190,
          y: regiment.y + Math.sin(away) * 190,
        },
        dt,
        1.08,
      );
      return;
    }
    if (targetDistance < 46 && regiment.chargeDistance < 30) {
      regiment.retreatTimer = 1.8;
      return;
    }
    regiment.mode = targetDistance < 50 ? "接战" : "推进";
    if (targetDistance >= 40) this.moveRegiment(regiment, target, dt, 1.08);
    else regiment.speedNow = 0;
  }

  private terrainSpeed(point: Point, type: UnitKey) {
    let modifier = 1;
    if (this.map.hill && pointInEllipse(point, this.map.hill)) modifier *= 0.86;
    if (this.map.ford && pointInRect(point, this.map.ford)) modifier *= 0.55;
    if (type === "cavalry" && this.map.ford && pointInRect(point, this.map.ford)) {
      modifier *= 0.78;
    }
    return modifier;
  }

  private waypointFor(regiment: Regiment, destination: Point) {
    if (this.map.key === "village") {
      const lane = regiment.routeLane;
      const movingNorth = destination.y < regiment.y - 20;
      const movingSouth = destination.y > regiment.y + 20;
      if (movingNorth && regiment.y > 205) {
        if (regiment.y > 705 && Math.abs(regiment.x - lane) > 14) {
          return { x: lane, y: Math.max(730, regiment.y) };
        }
        return { x: lane, y: 180 };
      }
      if (movingSouth && regiment.y < 705) {
        if (regiment.y < 205 && Math.abs(regiment.x - lane) > 14) {
          return { x: lane, y: Math.min(180, regiment.y) };
        }
        return { x: lane, y: 730 };
      }
    }

    if (
      this.map.water &&
      (regiment.y < this.map.water.y) !==
        (destination.y < this.map.water.y + this.map.water.height)
    ) {
      const useFord =
        regiment.type === "cavalry" &&
        this.map.ford &&
        Math.abs(regiment.x - (this.map.ford.x + this.map.ford.width / 2)) <
          Math.abs(regiment.x - (this.map.bridge!.x + this.map.bridge!.width / 2)) + 260;
      const crossing = useFord ? this.map.ford : this.map.bridge;
      if (crossing) {
        const crossingCenter = crossing.x + crossing.width / 2;
        const nearBank =
          regiment.y < this.map.water.y
            ? this.map.water.y - 34
            : this.map.water.y + this.map.water.height + 34;
        if (Math.abs(regiment.x - crossingCenter) > crossing.width * 0.3) {
          return { x: crossingCenter, y: nearBank };
        }
        return {
          x: crossingCenter,
          y:
            regiment.y < this.map.water.y
              ? this.map.water.y + this.map.water.height + 45
              : this.map.water.y - 45,
        };
      }
    }

    for (const obstacle of this.map.obstacles) {
      if (segmentIntersectsRect(regiment, destination, obstacle)) {
        const options = [
          { x: obstacle.x - 34, y: obstacle.y - 34 },
          { x: obstacle.x + obstacle.width + 34, y: obstacle.y - 34 },
          { x: obstacle.x - 34, y: obstacle.y + obstacle.height + 34 },
          {
            x: obstacle.x + obstacle.width + 34,
            y: obstacle.y + obstacle.height + 34,
          },
        ].filter((point) => isPointWalkable(this.map, point, 18));
        options.sort(
          (a, b) =>
            distance(regiment, a) +
            distance(a, destination) -
            distance(regiment, b) -
            distance(b, destination),
        );
        if (options[0]) return options[0];
      }
    }
    return destination;
  }

  private moveRegiment(
    regiment: Regiment,
    destination: Point,
    dt: number,
    speedMultiplier = 1,
  ) {
    const stats = regimentStats(regiment);
    const waypoint = this.waypointFor(regiment, destination);
    const direction = angleTo(regiment, waypoint);
    const terrain = this.terrainSpeed(regiment, regiment.type);
    const speed = stats.speed * speedMultiplier * terrain;
    const move = Math.min(distance(regiment, waypoint), speed * dt);
    const next = {
      x: regiment.x + Math.cos(direction) * move,
      y: regiment.y + Math.sin(direction) * move,
    };
    if (isPointWalkable(this.map, next, UNITS[regiment.type].collisionRadius)) {
      regiment.x = next.x;
      regiment.y = next.y;
      regiment.speedNow = speed;
      if (regiment.type === "cavalry") regiment.chargeDistance += move;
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
    regiment.facing +=
      normalizeAngle(direction - regiment.facing) * Math.min(1, dt * 3.3);
  }

  private updateSoldiers(regiment: Regiment, targetRegiment: Regiment, dt: number) {
    const definition = UNITS[regiment.type];
    const stats = regimentStats(regiment);
    const targetSoldiers = this.livingSoldiers(targetRegiment);
    const living = this.livingSoldiers(regiment);
    for (let index = 0; index < living.length; index += 1) {
      const soldier = living[index];
      soldier.attackTimer = Math.max(0, soldier.attackTimer - dt);
      const nearest = this.nearestSoldier(soldier, targetSoldiers);
      const nearestDistance = nearest ? distance(soldier, nearest) : Infinity;
      const meleeRange =
        definition.reach +
        (nearest ? UNITS[targetRegiment.type].collisionRadius : 0);
      if (
        nearest &&
        nearestDistance <= meleeRange &&
        (regiment.type !== "archer" || regiment.ammo <= 0 || nearestDistance < 42)
      ) {
        soldier.facing = angleTo(soldier, nearest);
        if (soldier.attackTimer <= 0) {
          this.meleeAttack(regiment, soldier, targetRegiment, nearest);
          soldier.attackTimer = stats.attackInterval * this.random.between(0.82, 1.15);
        }
        continue;
      }
      const slot = slotPosition(regiment, index);
      const desired =
        nearest && nearestDistance < 72 && regiment.mode === "接战" ? nearest : slot;
      const direction = angleTo(soldier, desired);
      const move = Math.min(
        distance(soldier, desired),
        stats.speed * this.terrainSpeed(soldier, regiment.type) * dt,
      );
      const next = {
        x: soldier.x + Math.cos(direction) * move,
        y: soldier.y + Math.sin(direction) * move,
      };
      if (isPointWalkable(this.map, next, definition.collisionRadius)) {
        soldier.x = next.x;
        soldier.y = next.y;
      } else {
        const xOnly = { x: next.x, y: soldier.y };
        const yOnly = { x: soldier.x, y: next.y };
        if (isPointWalkable(this.map, xOnly, definition.collisionRadius)) soldier.x = xOnly.x;
        else if (isPointWalkable(this.map, yOnly, definition.collisionRadius)) soldier.y = yOnly.y;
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
    const attackDefinition = UNITS[attackerRegiment.type];
    const defendDefinition = UNITS[defenderRegiment.type];
    const attackStats = regimentStats(attackerRegiment);
    const incomingAngle = angleTo(defender, attacker);
    const frontDifference = Math.abs(normalizeAngle(incomingAngle - defender.facing));
    const frontal = frontDifference < Math.PI / 3;
    const flank = frontDifference > (Math.PI * 2) / 3;
    const hit = calculatedHitChance(
      attackDefinition.accuracy * attackerRegiment.statMultiplier,
      defendDefinition.evasion * defenderRegiment.statMultiplier,
      flank ? 12 : 0,
    );
    if (this.random.next() * 100 > hit) return;

    let damage =
      damageAfterArmor(
        attackStats.damage,
        defendDefinition.armor * defenderRegiment.statMultiplier,
        attackDefinition.armorPierce * attackerRegiment.statMultiplier,
      ) *
      matchupMultiplier(
        attackerRegiment.type,
        defenderRegiment.type,
        attackerRegiment.brace,
      );
    if (frontal && defendDefinition.shield > 0) damage *= 0.78;
    if (flank && attackerRegiment.type === "greatsword") damage *= 1.25;
    if (attackerRegiment.type === "cavalry" && attackerRegiment.chargeDistance >= 140) {
      damage += attackDefinition.chargeDamage;
      attackerRegiment.chargeDistance = 0;
    }
    if (
      defenderRegiment.type === "spearShield" &&
      defenderRegiment.brace &&
      attackerRegiment.type === "cavalry"
    ) {
      this.applyDamage(
        attackerRegiment,
        attacker,
        18 * defenderRegiment.statMultiplier,
        defenderRegiment,
        defender,
      );
    }
    this.applyDamage(defenderRegiment, defender, damage, attackerRegiment, attacker);
  }

  private applyDamage(
    regiment: Regiment,
    soldier: Soldier,
    damage: number,
    sourceRegiment?: Regiment,
    sourceSoldier?: Soldier,
    impactAngle?: number,
  ) {
    soldier.hitPulse = 1;
    soldier.hitAngle =
      impactAngle ??
      (sourceSoldier ? angleTo(sourceSoldier, soldier) : soldier.facing);
    soldier.hp -= damage;
    regiment.morale = Math.max(0, regiment.morale - damage * 0.018);
    if (soldier.hp > 0 || !soldier.alive) return;
    soldier.alive = false;
    soldier.deathTime = this.elapsed;
    regiment.casualties += 1;
    regiment.morale = Math.max(0, regiment.morale - 2.6);
    if (sourceRegiment) sourceRegiment.kills += 1;
    if (sourceSoldier) sourceSoldier.kills += 1;
  }

  private fireVolley(regiment: Regiment, target: Regiment) {
    const shooters = this.livingSoldiers(regiment);
    const targets = this.livingSoldiers(target);
    if (!shooters.length || !targets.length) return;
    const arrows = Math.min(8, Math.max(3, Math.ceil(shooters.length / 3)));
    const elevationModifier = this.elevationModifier(regiment, target);
    const hitChance = calculatedHitChance(
      UNITS.archer.accuracy * regiment.statMultiplier,
      UNITS[target.type].evasion * target.statMultiplier,
      elevationModifier,
    );
    for (let index = 0; index < arrows; index += 1) {
      const shooter = shooters[Math.floor(this.random.next() * shooters.length)];
      const targetSoldier = targets[Math.floor(this.random.next() * targets.length)];
      shooter.attackPulse = 1;
      const direction = angleTo(shooter, targetSoldier);
      const speed = UNITS.archer.projectileSpeed ?? 285;
      const flightTime = distance(shooter, targetSoldier) / speed;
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
          upgradedStat(
            regiment.item,
            "damage",
            UNITS.archer.rangedDamage ?? 23,
          ) * regiment.statMultiplier,
        hit: this.random.next() * 100 <= hitChance,
      });
    }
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
          const frontal =
            Math.abs(normalizeAngle(incoming + Math.PI - target.facing)) <
            Math.PI / 3;
          let damage = damageAfterArmor(
            projectile.damage,
            definition.armor * regiment.statMultiplier,
            4,
          );
          if (frontal && definition.shield > 0) {
            damage *= 1 - definition.shield / 100;
          }
          this.applyDamage(regiment, target, damage, source, undefined, incoming);
        }
      }
      this.projectiles.splice(index, 1);
    }
  }

  private updateMorale(dt: number) {
    for (const regiment of this.regiments) {
      const living = this.livingSoldiers(regiment).length;
      const total = regiment.soldiers.length;
      if (!living || regiment.morale <= 0) continue;
      const casualtyRatio = 1 - living / total;
      const enemies = this.activeRegiments(regiment.team === "player" ? "enemy" : "player");
      const nearbyEnemies = enemies.filter((enemy) => distance(regiment, enemy) < 110);
      const flanked = nearbyEnemies.some((enemy) => {
        const direction = angleTo(regiment, enemy);
        return Math.abs(normalizeAngle(direction - regiment.facing)) > Math.PI * 0.62;
      });
      if (flanked) regiment.morale -= dt * 2.8;
      if (casualtyRatio > 0.5) regiment.morale -= dt * casualtyRatio * 1.8;
      if (!nearbyEnemies.length && casualtyRatio < 0.35) {
        regiment.morale = Math.min(regiment.maxMorale, regiment.morale + dt * 0.6);
      }
    }
  }

  private resolveSoldierCollisions() {
    const living = this.soldiers.filter((soldier) => soldier.alive && !soldier.routed);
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
            const dx = other.x - soldier.x;
            const dy = other.y - soldier.y;
            const currentDistance = Math.hypot(dx, dy) || 0.01;
            const required = radius + otherRadius;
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

  private elevationModifier(attacker: Regiment, defender: Regiment) {
    if (!this.map.hill) return 0;
    const high = pointInEllipse(attacker, this.map.hill);
    const targetHigh = pointInEllipse(defender, this.map.hill);
    return high && !targetHigh ? 8 : 0;
  }

  effectiveRange(regiment: Regiment) {
    const base = UNITS[regiment.type].range ?? 0;
    if (regiment.type !== "archer" || !this.map.hill) return base;
    return pointInEllipse(regiment, this.map.hill) ? base * 1.2 : base;
  }

  private hasLineOfSight(attacker: Regiment, target: Regiment) {
    return !this.map.obstacles.some((obstacle) =>
      segmentIntersectsRect(attacker, target, obstacle),
    );
  }

  private checkEnd() {
    const players = this.activeRegiments("player");
    const enemies = this.activeRegiments("enemy");
    if (players.length && enemies.length && this.elapsed < 360) return;
    this.ended = true;
    this.phase = "ended";
    const playerRemaining = this.remainingValue("player");
    const enemyRemaining = this.remainingValue("enemy");
    const winner: Team | "draw" =
      players.length && !enemies.length
        ? "player"
        : enemies.length && !players.length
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
    });
  }

  private remainingValue(team: Team) {
    return Math.round(
      this.regiments
        .filter((regiment) => regiment.team === team)
        .reduce((sum, regiment) => {
          const alive = this.livingSoldiers(regiment).length;
          return sum + UNITS[regiment.type].cost * (alive / regiment.soldiers.length);
        }, 0),
    );
  }

  getSelection(): SelectionView | undefined {
    const regiment = this.regiments.find((candidate) => candidate.id === this.selectedId);
    if (!regiment) return undefined;
    const definition = UNITS[regiment.type];
    const living = this.livingSoldiers(regiment);
    const target = this.regiments.find((candidate) => candidate.id === regiment.targetId);
    return {
      regiment,
      definition,
      alive: living.length,
      max: regiment.soldiers.length,
      averageHp: living.length
        ? living.reduce((sum, soldier) => sum + soldier.hp / soldier.maxHp, 0) /
          living.length
        : 0,
      effectiveRange: this.effectiveRange(regiment),
      hitChance: target
          ? calculatedHitChance(
            definition.accuracy * regiment.statMultiplier,
            UNITS[target.type].evasion * target.statMultiplier,
            this.elevationModifier(regiment, target),
          )
        : Math.round(definition.accuracy * regiment.statMultiplier),
      targetName: target ? UNITS[target.type].name : "尚未锁定",
    };
  }

  regimentAt(point: Point, team?: Team) {
    let found: Regiment | undefined;
    let best = Number.POSITIVE_INFINITY;
    for (const regiment of this.regiments) {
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

  formationBounds(regiment: Regiment) {
    const living = regiment.soldiers.filter((soldier) => soldier.alive);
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
    const bounds = this.formationBounds(regiment);
    const shifted = { ...bounds, x: bounds.x + dx, y: bounds.y + dy };
    return !this.regiments.some(
      (other) => {
        if (other.id === regiment.id || other.team !== regiment.team) return false;
        const otherBounds = this.formationBounds(other);
        return !(
          shifted.x + shifted.width < otherBounds.x ||
          shifted.x > otherBounds.x + otherBounds.width ||
          shifted.y + shifted.height < otherBounds.y ||
          shifted.y > otherBounds.y + otherBounds.height
        );
      },
    );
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
      const slot = slotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
      soldier.facing = facing;
    });
  }
}
