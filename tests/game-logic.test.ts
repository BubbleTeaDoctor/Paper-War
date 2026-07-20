import test from "node:test";
import assert from "node:assert/strict";
import {
  MAPS,
  MAP_SCALE,
  UNITS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  armyItem,
  makeEnemyArmy,
  totalArmyValue,
} from "../app/game/data";
import {
  BattleEngine,
  STAMINA_DRAIN_MULTIPLIER,
  STAMINA_RECOVERY_MULTIPLIER,
  calculatedHighGroundAdvantage,
  calculatedChargeDamage,
  calculatedHitChance,
  calculatedImpactForce,
  calculatedRelativeSpeed,
  damageAfterArmor,
  findPath,
  isPointWalkable,
  matchupMultiplier,
  rotationHandlePosition,
  segmentIsWalkable,
  slopeSpeedMultiplier,
  sweptRelativeDistance,
  terrainElevation,
} from "../app/game/engine";

test("详细兵种表包含生命、护甲、命中与 AI", () => {
  for (const definition of Object.values(UNITS)) {
    assert.ok(definition.health > 0);
    assert.ok(definition.armor >= 0);
    assert.ok(definition.accuracy >= 25);
    assert.ok(definition.collisionRadius >= 9);
    assert.ok(definition.ai.length > 12);
  }
  assert.equal(UNITS.swordShield.soldiers, 24);
  assert.equal(UNITS.greatsword.soldiers, 18);
  assert.equal(UNITS.cavalry.soldiers, 10);
});

test("护甲、穿甲与命中率公式保持有限范围", () => {
  assert.ok(damageAfterArmor(30, 60, 0) < damageAfterArmor(30, 60, 30));
  assert.equal(calculatedHitChance(10, 90), 25);
  assert.equal(calculatedHitChance(120, 0), 95);
});

test("长枪正面枪阵对骑兵具有明确克制", () => {
  assert.equal(matchupMultiplier("spearShield", "cavalry", false), 1.9);
  assert.equal(matchupMultiplier("spearShield", "cavalry", true), 2.2);
  assert.equal(matchupMultiplier("swordShield", "cavalry", false), 1);
});

test("河流、桥梁、浅滩与村屋拥有实际碰撞体积", () => {
  assert.equal(
    isPointWalkable(MAPS.river, { x: 400 * MAP_SCALE, y: 430 * MAP_SCALE }, 10),
    false,
  );
  assert.equal(
    isPointWalkable(MAPS.river, { x: 800 * MAP_SCALE, y: 430 * MAP_SCALE }, 10),
    true,
  );
  assert.equal(
    isPointWalkable(MAPS.river, { x: 1350 * MAP_SCALE, y: 430 * MAP_SCALE }, 10),
    true,
  );
  assert.equal(
    isPointWalkable(MAPS.village, { x: 520 * MAP_SCALE, y: 300 * MAP_SCALE }, 10),
    false,
  );
  assert.equal(
    isPointWalkable(MAPS.village, { x: 800 * MAP_SCALE, y: 450 * MAP_SCALE }, 10),
    true,
  );
  const paperHouse = MAPS.village.obstacles[0];
  assert.equal(paperHouse.image, "/assets/obstacles/village-buildings-v2.png");
  assert.equal(paperHouse.width, 125 * MAP_SCALE);
  assert.equal(
    isPointWalkable(
      MAPS.village,
      {
        x: paperHouse.x + paperHouse.width / 2,
        y: paperHouse.y + paperHouse.height / 2,
      },
      0,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.village,
      { x: paperHouse.x - 1, y: paperHouse.y + paperHouse.height / 2 },
      0,
    ),
    true,
  );
  assert.deepEqual(
    new Set(MAPS.village.obstacles.map((obstacle) => obstacle.kind)),
    new Set(["building", "tree", "fence"]),
  );
  const paperTree = MAPS.village.obstacles.find(
    (obstacle) => obstacle.kind === "tree",
  )!;
  assert.equal(paperTree.collisionShape, "ellipse");
  assert.equal(
    isPointWalkable(
      MAPS.village,
      {
        x: paperTree.x + paperTree.width / 2,
        y: paperTree.y + paperTree.height / 2,
      },
      0,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.village,
      { x: paperTree.x + 1, y: paperTree.y + 1 },
      0,
    ),
    true,
  );
});

test("网格寻路会绕过组合障碍，而不是反复撞在栅栏上", () => {
  const fence = MAPS.village.obstacles.find(
    (obstacle) => obstacle.name === "矮编枝栏",
  )!;
  const start = {
    x: fence.x + fence.width / 2,
    y: fence.y - 70,
  };
  const destination = {
    x: fence.x + fence.width / 2,
    y: fence.y + fence.height + 70,
  };
  assert.equal(segmentIsWalkable(MAPS.village, start, destination, 16), false);
  const path = findPath(MAPS.village, start, destination, 16);
  assert.ok(path.length >= 2);
  let cursor = start;
  for (const waypoint of path) {
    assert.equal(
      segmentIsWalkable(MAPS.village, cursor, waypoint, 16),
      true,
    );
    cursor = waypoint;
  }
});

test("沙盒布阵可以移动障碍，且不会修改全局地图配置", () => {
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy: [armyItem("swordShield", "obstacle-player")],
    enemyArmy: [armyItem("swordShield", "obstacle-enemy")],
    seed: 43,
    allowEnemyDeployment: true,
  });
  const obstacle = engine.map.obstacles[0];
  const originalGlobalX = MAPS.village.obstacles[0].x;
  assert.equal(
    engine.moveObstacle(obstacle, {
      x: 150 * MAP_SCALE,
      y: 450 * MAP_SCALE,
    }),
    true,
  );
  assert.notEqual(obstacle.x, originalGlobalX);
  assert.equal(MAPS.village.obstacles[0].x, originalGlobalX);

  const campaignEngine = new BattleEngine({
    mapKey: "village",
    playerArmy: [armyItem("swordShield", "fixed-player")],
    enemyArmy: [armyItem("swordShield", "fixed-enemy")],
    seed: 44,
    allowEnemyDeployment: false,
  });
  assert.equal(
    campaignEngine.moveObstacle(campaignEngine.map.obstacles[0], {
      x: 150 * MAP_SCALE,
      y: 450 * MAP_SCALE,
    }),
    false,
  );
});

test("冲击力使用相对速度，同向追击会显著削弱骑兵冲击", () => {
  const swordForce = calculatedImpactForce(
    UNITS.swordShield.mass,
    UNITS.swordShield.speed,
  );
  const cavalryForce = calculatedImpactForce(
    UNITS.cavalry.mass,
    UNITS.cavalry.speed,
  );
  assert.equal(swordForce, UNITS.swordShield.mass * UNITS.swordShield.speed);
  assert.equal(cavalryForce, UNITS.cavalry.mass * UNITS.cavalry.speed);
  assert.ok(cavalryForce > swordForce * 4);
  const sameDirection = calculatedRelativeSpeed(
    { x: UNITS.cavalry.speed, y: 0 },
    { x: UNITS.swordShield.speed, y: 0 },
  );
  const headOn = calculatedRelativeSpeed(
    { x: UNITS.cavalry.speed, y: 0 },
    { x: -UNITS.swordShield.speed, y: 0 },
  );
  assert.ok(sameDirection < headOn * 0.4);
  assert.ok(
    calculatedChargeDamage("cavalry", sameDirection) <
      calculatedChargeDamage("cavalry", headOn) * 0.6,
  );
  assert.ok(
    calculatedChargeDamage("cavalry", UNITS.cavalry.speed) >
      calculatedChargeDamage("greatsword", UNITS.greatsword.speed) * 5,
  );
});

test("敌军购买不超过预算并包含前排", () => {
  const enemy = makeEnemyArmy(2300, "river", 991);
  assert.ok(totalArmyValue(enemy) <= 2300);
  assert.ok(
    enemy.some(
      (item) => item.type === "swordShield" || item.type === "spearShield",
    ),
  );
});

test("部署时允许军团重叠，开战后会自动分离", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "one"), armyItem("swordShield", "two")],
    enemyArmy: [armyItem("swordShield", "enemy")],
    seed: 12,
    allowEnemyDeployment: false,
  });
  const [first, second] = engine.regiments.filter(
    (regiment) => regiment.team === "player",
  );
  assert.equal(engine.canDeploy(second, { x: first.x, y: first.y }), true);
  assert.equal(engine.moveFormation(second, { x: first.x, y: first.y }), true);
  assert.equal(
    Math.hypot(
      first.soldiers[0].x - second.soldiers[0].x,
      first.soldiers[0].y - second.soldiers[0].y,
    ),
    0,
  );
  engine.startBattle();
  for (let index = 0; index < 30; index += 1) engine.update(1 / 30);
  assert.ok(
    Math.hypot(
      first.soldiers[0].x - second.soldiers[0].x,
      first.soldiers[0].y - second.soldiers[0].y,
    ) > 0,
  );
});

test("弓兵 AI 会进入射程并发射可见投射物", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("archer", "archers")],
    enemyArmy: [armyItem("greatsword", "targets")],
    seed: 42,
    allowEnemyDeployment: false,
  });
  engine.startBattle();
  for (let index = 0; index < 30 * 18; index += 1) engine.update(1 / 30);
  const archers = engine.regiments.find(
    (regiment) => regiment.type === "archer",
  );
  assert.ok(archers);
  assert.ok(archers.ammo < UNITS.archer.ammo! * UNITS.archer.soldiers);
});

test("小镇满编混合军团不会出生在房屋碰撞体内", () => {
  const types = [
    "swordShield",
    "spearShield",
    "greatsword",
    "archer",
    "cavalry",
  ] as const;
  const playerArmy = Array.from({ length: 16 }, (_, index) =>
    armyItem(types[index % types.length], `village-player-${index}`),
  );
  const enemyArmy = Array.from({ length: 16 }, (_, index) =>
    armyItem(types[(index + 2) % types.length], `village-enemy-${index}`),
  );
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy,
    enemyArmy,
    seed: 47,
    allowEnemyDeployment: true,
  });

  for (const regiment of engine.regiments) {
    const radius = UNITS[regiment.type].collisionRadius;
    assert.ok(
      regiment.soldiers.every((soldier) =>
        isPointWalkable(engine.map, soldier, radius),
      ),
      `${regiment.id} 不应卡在房屋内`,
    );
  }
});

test("小镇 AI 会分路推进，弓兵会换可见目标并射击", () => {
  const types = [
    "swordShield",
    "spearShield",
    "greatsword",
    "archer",
    "cavalry",
  ] as const;
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy: Array.from({ length: 10 }, (_, index) =>
      armyItem(types[index % types.length], `route-player-${index}`),
    ),
    enemyArmy: Array.from({ length: 10 }, (_, index) =>
      armyItem(types[(index + 2) % types.length], `route-enemy-${index}`),
    ),
    seed: 47,
    allowEnemyDeployment: true,
  });
  const starts = new Map(
    engine.regiments.map((regiment) => [
      regiment.id,
      { x: regiment.x, y: regiment.y },
    ]),
  );
  const maxMovement = new Map(
    engine.regiments.map((regiment) => [regiment.id, 0]),
  );
  let sawAttackPulse = false;
  let sawHitPulse = false;

  engine.startBattle();
  for (let index = 0; index < 30 * 24; index += 1) {
    engine.update(1 / 30);
    for (const regiment of engine.regiments) {
      const start = starts.get(regiment.id)!;
      maxMovement.set(
        regiment.id,
        Math.max(
          maxMovement.get(regiment.id) ?? 0,
          Math.hypot(regiment.x - start.x, regiment.y - start.y),
        ),
      );
    }
    sawAttackPulse ||= engine.soldiers.some((soldier) => soldier.attackPulse > 0);
    sawHitPulse ||= engine.soldiers.some((soldier) => soldier.hitPulse > 0);
  }

  const archers = engine.regiments.filter((regiment) => regiment.type === "archer");
  assert.ok([...maxMovement.values()].every((amount) => amount > 25));
  assert.ok(
    archers.every(
      (regiment) =>
        regiment.ammo < UNITS.archer.ammo! * UNITS.archer.soldiers,
    ),
  );
  assert.ok(sawAttackPulse);
  assert.ok(sawHitPulse);
});

test("朝向手柄保持固定距离并能改变整个军团朝向", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "rotate")],
    enemyArmy: [armyItem("swordShield", "rotate-target")],
    seed: 9,
    allowEnemyDeployment: false,
  });
  const regiment = engine.regiments[0];
  const handle = rotationHandlePosition(regiment);
  assert.ok(Math.abs(Math.hypot(handle.x - regiment.x, handle.y - regiment.y) - 75) < 0.001);
  engine.rotateFormation(regiment, 0);
  assert.equal(regiment.facing, 0);
  assert.ok(regiment.soldiers.every((soldier) => soldier.facing === 0));
});

test("战场尺寸扩大，并同步保持 16:9 比例", () => {
  assert.equal(WORLD_WIDTH, 2240);
  assert.equal(WORLD_HEIGHT, 1260);
  assert.equal(WORLD_WIDTH / WORLD_HEIGHT, 16 / 9);
});

test("坡地根据移动方向改变速度，并且双方同在高地时不计算高打低", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("archer", "hill-archer")],
    enemyArmy: [armyItem("greatsword", "low-target")],
    seed: 18,
    allowEnemyDeployment: false,
  });
  const archer = engine.regiments[0];
  const hill = MAPS.hill.hill!;
  const dx = hill.x - archer.x;
  const dy = hill.y - archer.y;
  archer.x = hill.x;
  archer.y = hill.y;
  archer.soldiers.forEach((soldier) => {
    soldier.x += dx;
    soldier.y += dy;
  });
  engine.selectedId = archer.id;
  const selection = engine.getSelection()!;
  assert.match(selection.terrainName, /高地|上坡|下坡/);
  assert.equal(selection.terrainTone, "advantage");
  assert.equal(engine.effectiveRange(archer), UNITS.archer.range! * 1.3);
  assert.match(selection.terrainDetail, /射程 \+30%/);

  const lowPoint = {
    x: hill.x,
    y: hill.y + hill.radiusY * 1.1,
  };
  const slopePoint = {
    x: hill.x,
    y: hill.y + hill.radiusY * 0.65,
  };
  const uphillTarget = { x: slopePoint.x, y: slopePoint.y - 24 };
  assert.ok(terrainElevation(MAPS.hill, hill) > terrainElevation(MAPS.hill, slopePoint));
  assert.ok(slopeSpeedMultiplier(MAPS.hill, slopePoint, uphillTarget) < 1);
  assert.ok(slopeSpeedMultiplier(MAPS.hill, uphillTarget, slopePoint) > 1);
  assert.ok(calculatedHighGroundAdvantage(MAPS.hill, hill, lowPoint) > 0);
  assert.equal(
    calculatedHighGroundAdvantage(
      MAPS.hill,
      hill,
      { x: hill.x, y: hill.y + hill.radiusY * 0.35 },
    ),
    0,
  );
});

test("弓兵面对近战威胁会边退边射", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("archer", "kite")],
    enemyArmy: [armyItem("greatsword", "chaser")],
    seed: 31,
    allowEnemyDeployment: false,
  });
  const [archer, chaser] = engine.regiments;
  const moveTo = (
    regiment: typeof archer,
    point: { x: number; y: number },
  ) => {
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x += dx;
      soldier.y += dy;
    });
  };
  moveTo(archer, { x: WORLD_WIDTH / 2, y: WORLD_HEIGHT * 0.66 });
  moveTo(chaser, { x: WORLD_WIDTH / 2, y: WORLD_HEIGHT * 0.54 });
  const startY = archer.y;
  let sawKiting = false;
  engine.startBattle();
  for (let index = 0; index < 30 * 4; index += 1) {
    engine.update(1 / 30);
    sawKiting ||= archer.mode === "边退边射";
  }
  assert.ok(sawKiting);
  assert.ok(archer.y > startY + 20);
  assert.ok(archer.ammo < UNITS.archer.ammo! * UNITS.archer.soldiers);
});

test("骑兵至少四分之三打出冲击后才脱离，并完成再次冲锋", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "cycle-cavalry")],
    enemyArmy: [
      armyItem("archer", "cycle-target-a"),
      armyItem("archer", "cycle-target-b"),
    ],
    seed: 3,
    allowEnemyDeployment: false,
    enemyStatMultiplier: 1.6,
  });
  const cavalry = engine.regiments[0];
  let retreatEntries = 0;
  let sawBreakthrough = false;
  let previousMode = cavalry.mode;
  engine.startBattle();
  for (let index = 0; index < 30 * 70; index += 1) {
    engine.update(1 / 30);
    sawBreakthrough ||= cavalry.mode === "凿穿";
    if (cavalry.mode === "拉开距离" && previousMode !== "拉开距离") {
      const living = cavalry.soldiers.filter(
        (soldier) => soldier.alive && !soldier.routed,
      ).length;
      assert.ok(
        cavalry.chargeParticipantIds.length >= Math.ceil(living * 0.75),
        `仅 ${cavalry.chargeParticipantIds.length}/${living} 名骑兵打出冲击就开始后撤`,
      );
      retreatEntries += 1;
    }
    previousMode = cavalry.mode;
  }
  const averageStamina =
    cavalry.soldiers
      .filter((soldier) => soldier.alive)
      .reduce((sum, soldier) => sum + soldier.stamina, 0) /
    Math.max(1, cavalry.soldiers.filter((soldier) => soldier.alive).length);
  assert.ok(
    cavalry.chargeCycles >= 2,
    `只完成 ${cavalry.chargeCycles} 次冲锋；模式=${cavalry.mode}，平均体力=${averageStamina.toFixed(1)}，本轮参与=${cavalry.chargeParticipantIds.length}`,
  );
  assert.ok(retreatEntries >= 2);
  assert.ok(sawBreakthrough);
});

test("高冲击会冲散并击倒低稳定单位，幸存者随后爬起", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "impact-cavalry")],
    enemyArmy: [armyItem("swordShield", "impact-target")],
    seed: 3,
    allowEnemyDeployment: false,
  });
  const knockedIds = new Set<number>();
  let maxForce = 0;
  let recovered = false;
  let lowestDefenderMorale = engine.regiments[1].morale;
  engine.startBattle();
  for (let index = 0; index < 30 * 30 && !recovered; index += 1) {
    engine.update(1 / 30);
    lowestDefenderMorale = Math.min(
      lowestDefenderMorale,
      engine.regiments[1].morale,
    );
    for (const impact of engine.impacts) {
      maxForce = Math.max(maxForce, impact.force);
    }
    for (const soldier of engine.soldiers) {
      if (soldier.knockedUntil > engine.elapsed) knockedIds.add(soldier.id);
      if (
        knockedIds.has(soldier.id) &&
        soldier.alive &&
        soldier.knockedUntil <= engine.elapsed
      ) {
        recovered = true;
      }
    }
  }
  assert.ok(maxForce >= UNITS.cavalry.mass * UNITS.cavalry.speed * 0.95);
  assert.ok(knockedIds.size > 0);
  assert.ok(recovered);
  assert.ok(
    lowestDefenderMorale <= engine.regiments[1].maxMorale - 10,
    "骑兵碾压应造成明显的额外士气打击",
  );
});

test("军团阵亡达到四分之三会溃逃，幸存者随后重整并重新参战", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "morale-player")],
    enemyArmy: [armyItem("swordShield", "morale-enemy")],
    seed: 13,
    allowEnemyDeployment: false,
  });
  const regiment = engine.regiments[0];
  const casualtyCount = Math.ceil(regiment.soldiers.length * 0.75);
  const casualties = regiment.soldiers.slice(0, casualtyCount);
  for (const soldier of casualties) {
    soldier.alive = false;
    soldier.hp = 0;
  }
  regiment.casualties = casualtyCount;
  for (const soldier of regiment.soldiers.filter((soldier) => soldier.alive)) {
    soldier.movingTime = 3;
    soldier.impactReadyUntil = 99;
    soldier.impactSpeed = UNITS.swordShield.speed;
  }

  engine.startBattle();
  engine.update(1 / 30);
  engine.update(1 / 30);

  assert.equal(regiment.mode, "溃逃");
  assert.equal(regiment.routCount, 1);
  assert.ok(regiment.speedNow < UNITS.swordShield.speed);
  assert.ok(regiment.speedNow > UNITS.swordShield.speed * 0.55);
  assert.ok(
    regiment.soldiers
      .filter((soldier) => soldier.alive)
      .every((soldier) => soldier.routed),
  );
  assert.ok(casualties.every((soldier) => !soldier.routed));

  let rallied = false;
  for (let index = 0; index < 30 * 12; index += 1) {
    engine.update(1 / 30);
    if (regiment.mode === "重整") {
      rallied = true;
      break;
    }
  }

  assert.ok(rallied);
  assert.ok(regiment.morale > 0);
  assert.ok(
    regiment.soldiers
      .filter((soldier) => soldier.alive)
      .every((soldier) => !soldier.routed),
  );
  assert.ok(
    regiment.soldiers
      .filter((soldier) => soldier.alive)
      .every(
        (soldier) =>
          soldier.movingTime === 0 &&
          soldier.impactReadyUntil === 0 &&
          soldier.impactSpeed === 0,
      ),
    "重整后必须从零重新累计三秒冲锋时间",
  );
  const routCount = regiment.routCount;
  regiment.morale = 0;
  engine.update(1 / 30);
  assert.equal(regiment.routCount, routCount);
  assert.ok(regiment.morale >= regiment.maxMorale * 0.22);
  assert.equal(engine.phase, "battle");
});

test("正面步兵接战不会刚一接触就溃败", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "steady-player")],
    enemyArmy: [armyItem("swordShield", "steady-enemy")],
    seed: 41,
    allowEnemyDeployment: false,
  });
  let firstRoutAt = Number.POSITIVE_INFINITY;
  engine.startBattle();
  for (let index = 0; index < 30 * 40; index += 1) {
    engine.update(1 / 30);
    if (engine.regiments.some((regiment) => regiment.routCount > 0)) {
      firstRoutAt = engine.elapsed;
      break;
    }
  }
  assert.ok(firstRoutAt > 20);
  const routed = engine.regiments.find((regiment) => regiment.routCount > 0)!;
  assert.ok(routed.casualties / routed.soldiers.length >= 0.65);
});

test("军团仅余百分之十时永久败退出战场，不再重整", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "shattered-player")],
    enemyArmy: [armyItem("swordShield", "shattered-enemy")],
    seed: 23,
    allowEnemyDeployment: false,
  });
  const regiment = engine.regiments[0];
  const survivors = Math.floor(regiment.soldiers.length * 0.1);
  for (const soldier of regiment.soldiers.slice(survivors)) {
    soldier.alive = false;
    soldier.hp = 0;
  }
  regiment.casualties = regiment.soldiers.length - survivors;
  engine.startBattle();
  engine.update(1 / 30);
  engine.update(1 / 30);
  assert.equal(regiment.shattered, true);
  assert.equal(regiment.mode, "败退");

  for (let index = 0; index < 30 * 15 && !regiment.withdrawn; index += 1) {
    engine.update(1 / 30);
  }
  assert.equal(regiment.withdrawn, true);
  assert.equal(regiment.morale, 0);
  assert.ok(
    regiment.soldiers
      .filter((soldier) => soldier.alive)
      .every((soldier) => soldier.routed),
  );
});

test("普通、远程与冲锋命中会生成不同的伤害显示事件", () => {
  const scenarios = [
    {
      kind: "melee",
      player: "swordShield",
      enemy: "swordShield",
      seconds: 24,
    },
    {
      kind: "ranged",
      player: "archer",
      enemy: "swordShield",
      seconds: 18,
    },
    {
      kind: "charge",
      player: "cavalry",
      enemy: "swordShield",
      seconds: 20,
    },
  ] as const;

  for (const scenario of scenarios) {
    const engine = new BattleEngine({
      mapKey: "hill",
      playerArmy: [armyItem(scenario.player, `damage-${scenario.kind}`)],
      enemyArmy: [armyItem(scenario.enemy, `target-${scenario.kind}`)],
      seed: 17,
      allowEnemyDeployment: false,
    });
    let matchingDamage = 0;
    engine.startBattle();
    for (let index = 0; index < 30 * scenario.seconds; index += 1) {
      engine.update(1 / 30);
      for (const effect of engine.damageEffects) {
        if (effect.kind === scenario.kind) {
          matchingDamage = Math.max(matchingDamage, effect.damage);
        }
      }
      if (matchingDamage > 0) break;
    }
    assert.ok(
      matchingDamage > 0,
      `${scenario.kind} 应产生带数值的独立伤害事件`,
    );
  }
});

test("被包夹会快速降低士气，击溃敌军与脱离战斗会恢复士气", () => {
  const encircledEngine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "encircled")],
    enemyArmy: [
      armyItem("swordShield", "encircler-left"),
      armyItem("swordShield", "encircler-right"),
    ],
    seed: 29,
    allowEnemyDeployment: true,
  });
  const encircled = encircledEngine.regiments[0];
  const [left, right] = encircledEngine.regiments.slice(1);
  const moveRegiment = (
    regiment: typeof encircled,
    point: { x: number; y: number },
  ) => {
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x += dx;
      soldier.y += dy;
    });
  };
  moveRegiment(encircled, { x: 1100, y: 630 });
  encircled.facing = -Math.PI / 2;
  moveRegiment(left, { x: 1035, y: 630 });
  moveRegiment(right, { x: 1165, y: 630 });
  encircled.morale = 60;
  encircled.lastDamageAt = 0;
  encircledEngine.startBattle();
  for (let index = 0; index < 30; index += 1) {
    encircledEngine.update(1 / 30);
  }
  assert.ok(
    encircled.morale < 58.5,
    `两侧包夹一秒应造成可见但非压倒性的士气下降，实际为 ${encircled.morale.toFixed(2)}`,
  );

  const recoveryEngine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "winner")],
    enemyArmy: [armyItem("swordShield", "routed-enemy")],
    seed: 31,
    allowEnemyDeployment: false,
  });
  const winner = recoveryEngine.regiments[0];
  const routedEnemy = recoveryEngine.regiments[1];
  winner.morale = 30;
  routedEnemy.casualtyRoutTriggered = true;
  routedEnemy.morale = 0;
  recoveryEngine.startBattle();
  recoveryEngine.update(1 / 30);
  assert.ok(winner.morale >= 38, "击溃整支敌军应恢复士气");

  winner.morale = 30;
  winner.lastDamageAt = recoveryEngine.elapsed - 10;
  winner.speedNow = 0;
  (
    recoveryEngine as unknown as {
      updateMorale: (dt: number) => void;
    }
  ).updateMorale(2);
  assert.ok(winner.morale >= 32.5, "脱离近敌并休息应持续恢复士气");
});

test("没有正面敌军时会追击溃逃单位，并从追击命中中恢复士气", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "pursuer")],
    enemyArmy: [armyItem("swordShield", "fleeing")],
    seed: 37,
    allowEnemyDeployment: false,
  });
  const pursuer = engine.regiments[0];
  const fleeing = engine.regiments[1];
  fleeing.casualtyRoutTriggered = true;
  fleeing.morale = 0;
  engine.startBattle();
  engine.update(1 / 30);

  const next = { x: fleeing.x, y: fleeing.y + 38 };
  const dx = next.x - pursuer.x;
  const dy = next.y - pursuer.y;
  pursuer.x = next.x;
  pursuer.y = next.y;
  for (const soldier of pursuer.soldiers) {
    soldier.x += dx;
    soldier.y += dy;
  }
  pursuer.morale = 25;
  pursuer.lastDamageAt = engine.elapsed;
  let sawPursuit = false;
  for (let index = 0; index < 30 * 3; index += 1) {
    engine.update(1 / 30);
    sawPursuit ||= pursuer.mode === "追击";
  }
  assert.ok(sawPursuit);
  assert.ok(pursuer.morale > 25, "追击命中应为追击方恢复士气");
});

test("三张地图的混合军团持续推进而不是停在出生点", () => {
  const types = [
    "swordShield",
    "spearShield",
    "greatsword",
    "archer",
    "cavalry",
  ] as const;
  for (const mapKey of ["hill", "river", "village"] as const) {
    const engine = new BattleEngine({
      mapKey,
      playerArmy: Array.from({ length: 8 }, (_, index) =>
        armyItem(types[index % types.length], `${mapKey}-move-player-${index}`),
      ),
      enemyArmy: Array.from({ length: 8 }, (_, index) =>
        armyItem(
          types[(index + 2) % types.length],
          `${mapKey}-move-enemy-${index}`,
        ),
      ),
      seed: 77,
      allowEnemyDeployment: true,
    });
    const starts = new Map(
      engine.regiments.map((regiment) => [
        regiment.id,
        { x: regiment.x, y: regiment.y },
      ]),
    );
    engine.startBattle();
    for (let index = 0; index < 30 * 20; index += 1) {
      engine.update(1 / 30);
    }
    assert.ok(
      engine.regiments.every((regiment) => {
        const start = starts.get(regiment.id)!;
        const moved = Math.hypot(regiment.x - start.x, regiment.y - start.y);
        return (
          moved > 25 ||
          (regiment.type === "archer" &&
            regiment.ammo < UNITS.archer.ammo! * UNITS.archer.soldiers)
        );
      }),
      `${mapKey} 不应有军团卡在出生点`,
    );
  }
});

test("弓兵优先攻击已经贴近阵线的单兵，而不是同军团远处主体", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("archer", "nearest-threat-archer")],
    enemyArmy: [
      armyItem("cavalry", "split-cavalry"),
      armyItem("greatsword", "nearby-greatsword"),
    ],
    seed: 91,
    allowEnemyDeployment: true,
  });
  const [archers, cavalry, greatswords] = engine.regiments;
  const moveRegiment = (
    regiment: typeof archers,
    point: { x: number; y: number },
  ) => {
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x += dx;
      soldier.y += dy;
    });
  };

  moveRegiment(archers, { x: 1100, y: 700 });
  moveRegiment(cavalry, { x: 1620, y: 700 });
  moveRegiment(greatswords, { x: 1320, y: 700 });
  const closeCavalry = cavalry.soldiers[0];
  closeCavalry.x = archers.x;
  closeCavalry.y = archers.y - 72;
  closeCavalry.hp = 10_000;
  closeCavalry.maxHp = 10_000;
  archers.shotTimer = 0;

  engine.startBattle();
  for (let index = 0; index < 30 && !engine.projectiles.length; index += 1) {
    engine.update(1 / 30);
  }

  assert.equal(archers.targetId, cavalry.id);
  assert.ok(engine.projectiles.length > 0);
  assert.ok(
    engine.projectiles.every(
      (projectile) => projectile.targetSoldierId === closeCavalry.id,
    ),
    "整轮箭矢应集中处理已经贴脸的最近骑兵",
  );
});

test("低伤亡军团不会只因短时士气归零立即溃败", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "morale-floor-player")],
    enemyArmy: [armyItem("swordShield", "morale-floor-enemy")],
    seed: 92,
    allowEnemyDeployment: false,
  });
  const regiment = engine.regiments[0];
  regiment.morale = 0;

  engine.startBattle();
  engine.update(1 / 30);
  engine.update(1 / 30);

  assert.equal(regiment.casualties, 0);
  assert.equal(regiment.routCount, 0);
  assert.ok(regiment.morale >= regiment.maxMorale * 0.3);
  assert.ok(regiment.soldiers.every((soldier) => !soldier.routed));
});

test("小镇拥挤战斗中军团保持凝聚，士兵能绕障且弓兵持续射击", () => {
  const types = [
    "swordShield",
    "spearShield",
    "greatsword",
    "archer",
    "cavalry",
  ] as const;
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy: Array.from({ length: 14 }, (_, index) =>
      armyItem(types[index % types.length], `cohesion-player-${index}`),
    ),
    enemyArmy: Array.from({ length: 14 }, (_, index) =>
      armyItem(types[(index + 2) % types.length], `cohesion-enemy-${index}`),
    ),
    seed: 47,
    allowEnemyDeployment: true,
  });
  const starts = new Map(
    engine.soldiers.map((soldier) => [
      soldier.id,
      { x: soldier.x, y: soldier.y },
    ]),
  );
  const maxMovement = new Map(
    engine.soldiers.map((soldier) => [soldier.id, 0]),
  );

  engine.startBattle();
  for (let index = 0; index < 30 * 32; index += 1) {
    engine.update(1 / 30);
    for (const soldier of engine.soldiers) {
      const start = starts.get(soldier.id)!;
      maxMovement.set(
        soldier.id,
        Math.max(
          maxMovement.get(soldier.id) ?? 0,
          Math.hypot(soldier.x - start.x, soldier.y - start.y),
        ),
      );
    }
  }

  let worstSpread = 0;
  let worstRegiment = "";
  let worstRegimentDetails = "";
  let stationarySurvivors = 0;
  let survivors = 0;
  for (const regiment of engine.regiments) {
    const living = regiment.soldiers.filter(
      (soldier) =>
        soldier.alive && soldier.knockedUntil <= engine.elapsed,
    );
    if (!living.length || regiment.withdrawn) continue;
    const center = living.reduce(
      (sum, soldier) => ({
        x: sum.x + soldier.x / living.length,
        y: sum.y + soldier.y / living.length,
      }),
      { x: 0, y: 0 },
    );
    for (const soldier of living) {
      survivors += 1;
      const spread = Math.hypot(soldier.x - center.x, soldier.y - center.y);
      if (spread > worstSpread) {
        worstSpread = spread;
        worstRegiment = `${regiment.id}/${regiment.type}/${regiment.mode}`;
        worstRegimentDetails = regiment.soldiers
          .filter(
            (candidate) =>
              candidate.alive && candidate.knockedUntil <= engine.elapsed,
          )
          .map(
            (candidate) =>
              `${Math.round(candidate.x)},${Math.round(candidate.y)} s=${candidate.stuckTime.toFixed(1)} p=${candidate.path.length}`,
          )
          .join(" | ");
      }
      if ((maxMovement.get(soldier.id) ?? 0) < 30) {
        stationarySurvivors += 1;
      }
    }
  }

  assert.ok(
    worstSpread < 230,
    `军团最远离队距离过大：${worstSpread.toFixed(1)}（${worstRegiment}；${worstRegimentDetails}）`,
  );
  assert.ok(
    stationarySurvivors <= Math.max(2, Math.floor(survivors * 0.03)),
    `仍有 ${stationarySurvivors}/${survivors} 名幸存者几乎没有移动`,
  );
  assert.ok(
    engine.regiments
      .filter((regiment) => regiment.type === "archer")
      .every(
        (regiment) =>
          regiment.ammo < UNITS.archer.ammo! * UNITS.archer.soldiers,
      ),
    "所有仍在战斗的弓兵都应完成至少一次射击",
  );
});

test("前排单兵先接触敌人时，同军团后排会立即跟进而不是围观", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "contact-player")],
    enemyArmy: [armyItem("swordShield", "contact-enemy")],
    seed: 141,
    allowEnemyDeployment: true,
  });
  const [player, enemy] = engine.regiments;
  const moveRegiment = (
    regiment: typeof player,
    point: { x: number; y: number },
  ) => {
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x += dx;
      soldier.y += dy;
    });
  };
  moveRegiment(player, { x: 1000, y: 760 });
  moveRegiment(enemy, { x: 1000, y: 500 });
  player.soldiers[0].x = enemy.soldiers[0].x;
  player.soldiers[0].y = enemy.soldiers[0].y + 24;
  const participants = new Set<number>();

  engine.startBattle();
  for (let index = 0; index < 30 * 5; index += 1) {
    engine.update(1 / 30);
    for (const soldier of player.soldiers) {
      if (soldier.attackPulse > 0) participants.add(soldier.id);
    }
  }

  assert.ok(
    participants.size >= Math.ceil(player.soldiers.length * 0.4),
    `只有 ${participants.size}/${player.soldiers.length} 名士兵实际加入接战`,
  );
});

test("每名弓兵各有40支箭，箭矢耗尽后会使用较弱近战武器", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("archer", "melee-archer")],
    enemyArmy: [armyItem("swordShield", "melee-target")],
    seed: 161,
    allowEnemyDeployment: true,
  });
  const [archers, target] = engine.regiments;
  assert.equal(archers.ammo, 40 * archers.soldiers.length);
  assert.ok(archers.soldiers.every((soldier) => soldier.ammo === 40));

  const dx = archers.x - target.x;
  const dy = archers.y - 72 - target.y;
  target.x += dx;
  target.y += dy;
  target.soldiers.forEach((soldier) => {
    soldier.x += dx;
    soldier.y += dy;
  });
  archers.soldiers.forEach((soldier) => {
    soldier.ammo = 0;
  });
  archers.ammo = 0;

  let sawMeleeMode = false;
  engine.startBattle();
  for (let index = 0; index < 30 * 8; index += 1) {
    engine.update(1 / 30);
    sawMeleeMode ||= archers.mode === "弓兵近战";
  }

  assert.ok(sawMeleeMode);
  assert.ok(
    archers.soldiers.some((soldier) => soldier.attackAttempts > 0),
    "箭矢耗尽的弓兵没有尝试近战攻击",
  );
});

test("镜像配置在多种子对战中不会出现接近两倍的单边击杀差", () => {
  const mirroredTypes = [
    "swordShield",
    "swordShield",
    "spearShield",
    "greatsword",
    "archer",
    "cavalry",
  ] as const;
  for (const seed of [151, 152, 153]) {
    const engine = new BattleEngine({
      mapKey: "village",
      playerArmy: mirroredTypes.map((type, index) =>
        armyItem(type, `mirror-player-${seed}-${index}`),
      ),
      enemyArmy: mirroredTypes.map((type, index) =>
        armyItem(type, `mirror-enemy-${seed}-${index}`),
      ),
      seed,
      allowEnemyDeployment: true,
    });
    engine.startBattle();
    for (let index = 0; index < 30 * 180 && engine.phase === "battle"; index += 1) {
      engine.update(1 / 30);
    }
    const playerKills = engine.regiments
      .filter((regiment) => regiment.team === "player")
      .reduce((sum, regiment) => sum + regiment.kills, 0);
    const enemyKills = engine.regiments
      .filter((regiment) => regiment.team === "enemy")
      .reduce((sum, regiment) => sum + regiment.kills, 0);
    const lower = Math.min(playerKills, enemyKills);
    const higher = Math.max(playerKills, enemyKills);
    assert.ok(
      higher === 0 || lower / higher >= 0.55,
      `种子 ${seed} 的镜像击杀失衡：${playerKills} 比 ${enemyKills}`,
    );
    for (const team of ["player", "enemy"] as const) {
      const soldiers = engine.regiments
        .filter((regiment) => regiment.team === team)
        .flatMap((regiment) => regiment.soldiers);
      const participants = soldiers.filter(
        (soldier) => soldier.attackAttempts > 0 || soldier.shotsFired > 0,
      ).length;
      assert.ok(
        participants >= Math.ceil(soldiers.length * 0.58),
        `种子 ${seed} 的 ${team} 只有 ${participants}/${soldiers.length} 名士兵尝试过攻击`,
      );
    }
  }
});

test("战斗中可以给己方军团锁定指定敌军目标", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "order-player")],
    enemyArmy: [
      armyItem("swordShield", "order-near"),
      armyItem("archer", "order-far"),
    ],
    seed: 171,
    allowEnemyDeployment: true,
  });
  const player = engine.regiments[0];
  const orderedTarget = engine.regiments[2];

  engine.startBattle();
  engine.selectedId = player.id;
  assert.ok(engine.issueAttackOrder(player.id, orderedTarget.id));
  engine.update(1 / 30);

  assert.equal(player.orderedTargetId, orderedTarget.id);
  assert.equal(player.targetId, orderedTarget.id);
  assert.equal(engine.getSelection()?.orderedTarget, true);
});

test("所有士兵拥有体力，移动和战斗会消耗，休息会恢复", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "stamina-cavalry")],
    enemyArmy: [armyItem("swordShield", "stamina-target")],
    seed: 172,
    allowEnemyDeployment: false,
  });
  const cavalry = engine.regiments[0];
  const infantry = engine.regiments[1];
  assert.ok(
    cavalry.soldiers.every(
      (soldier) =>
        soldier.maxStamina >= 180 &&
        soldier.stamina === soldier.maxStamina,
    ),
    "骑兵体力容量应显著高于普通士兵",
  );
  assert.ok(
    infantry.soldiers.every((soldier) => soldier.maxStamina === 100),
  );

  engine.startBattle();
  for (let index = 0; index < 30 * 5; index += 1) {
    engine.update(1 / 30);
  }
  const tiredAverage =
    cavalry.soldiers.reduce((sum, soldier) => sum + soldier.stamina, 0) /
    cavalry.soldiers.length;
  assert.ok(
    tiredAverage < cavalry.soldiers[0].maxStamina - 4,
    `持续移动后体力仍为 ${tiredAverage.toFixed(1)}`,
  );

  for (const soldier of cavalry.soldiers) {
    soldier.stamina = soldier.maxStamina * 0.35;
    soldier.movingTime = 3.2;
    soldier.impactReadyUntil = engine.elapsed + 2;
    soldier.velocityX = 0;
    soldier.velocityY = 0;
    soldier.lastAttackAt = engine.elapsed - 10;
  }
  for (let index = 0; index < 30 * 6; index += 1) {
    engine.paused = true;
    engine.update(1 / 30);
  }
  engine.paused = false;
  const updateStamina = (
    engine as unknown as {
      updateStamina: (regiment: typeof cavalry, dt: number) => void;
    }
  ).updateStamina.bind(engine);
  for (let index = 0; index < 30 * 6; index += 1) {
    updateStamina(cavalry, 1 / 30);
  }
  assert.ok(
    cavalry.soldiers.every(
      (soldier) => soldier.stamina > soldier.maxStamina * 0.35,
    ),
  );
  assert.ok(
    cavalry.soldiers.every((soldier) => soldier.impactReadyUntil === 0),
    "低体力士兵不应保持冲锋蓄势",
  );
});

test("所有体力消耗减半且所有休息恢复翻倍", () => {
  assert.equal(STAMINA_DRAIN_MULTIPLIER, 0.5);
  assert.equal(STAMINA_RECOVERY_MULTIPLIER, 2);
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "stamina-rate-cavalry")],
    enemyArmy: [armyItem("swordShield", "stamina-rate-infantry")],
    seed: 179,
    allowEnemyDeployment: false,
  });
  const [cavalry, infantry] = engine.regiments;
  const updateStamina = (
    engine as unknown as {
      updateStamina: (regiment: typeof cavalry, dt: number) => void;
    }
  ).updateStamina.bind(engine);

  for (const soldier of cavalry.soldiers) {
    soldier.stamina = soldier.maxStamina;
    soldier.velocityX = 10;
    soldier.velocityY = 0;
    soldier.lastAttackAt = -100;
  }
  updateStamina(cavalry, 1);
  assert.equal(cavalry.soldiers[0].stamina, 200 - 3.1 * 0.5);

  for (const soldier of infantry.soldiers) {
    soldier.stamina = 50;
    soldier.velocityX = 0;
    soldier.velocityY = 0;
    soldier.lastAttackAt = -100;
  }
  updateStamina(infantry, 1);
  assert.equal(infantry.soldiers[0].stamina, 50 + 5.1 * 2);
});

test("双方总军力会按实时生命值下降并保留初始对比", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("heroInfantry", "power-player")],
    enemyArmy: [armyItem("cavalry", "power-enemy")],
    seed: 178,
    allowEnemyDeployment: false,
  });
  const initial = engine.getBattleOverview();
  assert.equal(initial.playerInitial, UNITS.heroInfantry.cost);
  assert.equal(initial.enemyInitial, UNITS.cavalry.cost);
  assert.equal(initial.player, initial.playerInitial);
  assert.equal(initial.enemy, initial.enemyInitial);

  const wounded = engine.regiments[0].soldiers[1];
  wounded.hp *= 0.25;
  const afterDamage = engine.getBattleOverview();
  assert.ok(afterDamage.player < initial.player);
  assert.equal(afterDamage.enemy, initial.enemy);
});

test("三种英雄与指定数量亲卫属于同一军团且永不溃逃", () => {
  const heroTypes = [
    ["heroInfantry", 20],
    ["heroArcher", 16],
    ["heroCavalry", 10],
  ] as const;
  for (const [type, retinue] of heroTypes) {
    const engine = new BattleEngine({
      mapKey: "hill",
      playerArmy: [armyItem(type, `hero-${type}`)],
      enemyArmy: [armyItem("swordShield", `hero-target-${type}`)],
      seed: 173,
      allowEnemyDeployment: false,
    });
    const hero = engine.regiments[0];
    assert.equal(hero.soldiers.length, retinue + 1);
    assert.equal(
      hero.soldiers.filter((soldier) => soldier.isCommander).length,
      1,
    );
    hero.morale = 0;
    engine.startBattle();
    engine.update(1 / 30);
    assert.equal(hero.morale, hero.maxMorale);
    assert.ok(hero.soldiers.every((soldier) => !soldier.routed));
  }
});

test("主帅受伤会转移给同军团亲卫，主帅阵亡后亲卫狂暴", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("heroInfantry", "guard-transfer")],
    enemyArmy: [armyItem("swordShield", "guard-transfer-target")],
    seed: 174,
    allowEnemyDeployment: false,
  });
  const hero = engine.regiments[0];
  const commander = hero.soldiers.find((soldier) => soldier.isCommander)!;
  const guards = hero.soldiers.filter((soldier) => !soldier.isCommander);
  const commanderHp = commander.hp;
  const guardHp = guards.reduce((sum, soldier) => sum + soldier.hp, 0);
  const dealDamage = (
    engine as unknown as {
      applyDamage: (
        regiment: typeof hero,
        soldier: typeof commander,
        damage: number,
      ) => void;
    }
  ).applyDamage.bind(engine);

  dealDamage(hero, commander, 100);
  const guardLoss =
    guardHp - guards.reduce((sum, soldier) => sum + soldier.hp, 0);
  assert.ok(commanderHp - commander.hp <= 35);
  assert.ok(guardLoss >= 65);

  commander.hp = 10;
  dealDamage(hero, commander, 100);
  assert.equal(commander.alive, false);
  assert.equal(hero.heroFrenzy, true);
  assert.ok(guards.some((soldier) => soldier.alive));
});

test("追击军团会主动贴近并攻击正在溃逃的幸存者", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "active-pursuer")],
    enemyArmy: [armyItem("swordShield", "active-fleeing")],
    seed: 175,
    allowEnemyDeployment: true,
  });
  const [pursuer, fleeing] = engine.regiments;
  const moveRegiment = (
    regiment: typeof pursuer,
    point: { x: number; y: number },
  ) => {
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x += dx;
      soldier.y += dy;
    });
  };
  moveRegiment(fleeing, { x: 1100, y: 610 });
  moveRegiment(pursuer, { x: 1100, y: 820 });
  fleeing.casualtyRoutTriggered = true;
  fleeing.morale = 0;

  engine.startBattle();
  for (let index = 0; index < 30 * 12; index += 1) {
    engine.update(1 / 30);
  }

  assert.ok(
    pursuer.soldiers.some((soldier) => soldier.attackAttempts > 0),
    "追击者追上溃逃目标后没有尝试攻击",
  );
});

test("主帅与亲卫在村屋拐角会分别绕行并重新会合", () => {
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy: [armyItem("heroInfantry", "corner-hero")],
    enemyArmy: [armyItem("heroInfantry", "corner-target")],
    seed: 176,
    allowEnemyDeployment: true,
  });
  const [hero, target] = engine.regiments;
  const moveRegiment = (
    regiment: typeof hero,
    point: { x: number; y: number },
  ) => {
    const dx = point.x - regiment.x;
    const dy = point.y - regiment.y;
    regiment.x = point.x;
    regiment.y = point.y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x += dx;
      soldier.y += dy;
    });
  };
  moveRegiment(hero, { x: 650, y: 440 });
  moveRegiment(target, { x: 1000, y: 440 });
  const commander = hero.soldiers.find((soldier) => soldier.isCommander)!;
  commander.x = 650;
  commander.y = 440;
  hero.soldiers
    .filter((soldier) => !soldier.isCommander)
    .forEach((soldier, index) => {
      soldier.x = 548 + (index % 10) * 22;
      soldier.y = 552 + Math.floor(index / 10) * 24;
    });
  assert.ok(
    hero.soldiers.every((soldier) =>
      isPointWalkable(
        engine.map,
        soldier,
        UNITS[hero.type].collisionRadius,
      ),
    ),
    "测试布置本身不能把主帅或亲卫放进障碍物",
  );
  const starts = new Map(
    hero.soldiers.map((soldier) => [
      soldier.id,
      { x: soldier.x, y: soldier.y },
    ]),
  );
  const maxMovement = new Map(
    hero.soldiers.map((soldier) => [soldier.id, 0]),
  );

  engine.startBattle();
  for (let index = 0; index < 30 * 28; index += 1) {
    engine.update(1 / 30);
    for (const soldier of hero.soldiers) {
      const start = starts.get(soldier.id)!;
      maxMovement.set(
        soldier.id,
        Math.max(
          maxMovement.get(soldier.id) ?? 0,
          Math.hypot(soldier.x - start.x, soldier.y - start.y),
        ),
      );
    }
  }

  const survivors = hero.soldiers.filter((soldier) => soldier.alive);
  const stationary = survivors.filter(
    (soldier) => (maxMovement.get(soldier.id) ?? 0) < 45,
  );
  assert.ok(
    stationary.length <= 1,
    `仍有 ${stationary.length}/${survivors.length} 名主帅军团成员卡在原地：${stationary
      .map(
        (soldier) =>
          `${soldier.isCommander ? "主帅" : soldier.id}@${Math.round(soldier.x)},${Math.round(soldier.y)} move=${(maxMovement.get(soldier.id) ?? 0).toFixed(1)} stuck=${soldier.stuckTime.toFixed(1)} path=${soldier.path.length} attacks=${soldier.attackAttempts}`,
      )
      .join(" | ")}`,
  );
  const participants = hero.soldiers.filter(
    (soldier) => soldier.attackAttempts > 0,
  );
  assert.ok(
    participants.length >= Math.ceil(hero.soldiers.length * 0.55),
    `只有 ${participants.length}/${hero.soldiers.length} 名主帅军团成员实际接战`,
  );
  const survivingCommander = survivors.find((soldier) => soldier.isCommander);
  if (survivingCommander) {
    const farthestGuard = Math.max(
      ...survivors
        .filter((soldier) => !soldier.isCommander)
        .map((soldier) =>
          Math.hypot(
            soldier.x - survivingCommander.x,
            soldier.y - survivingCommander.y,
          ),
        ),
    );
    assert.ok(
      farthestGuard < 240,
      `亲卫没有重新靠拢主帅，最远距离 ${farthestGuard.toFixed(1)}`,
    );
  }
});

test("小镇满编主帅军团不会因部署失败留在障碍物内", () => {
  const types = [
    "heroInfantry",
    "heroArcher",
    "heroCavalry",
    "swordShield",
    "spearShield",
    "archer",
    "cavalry",
  ] as const;
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy: Array.from({ length: 16 }, (_, index) =>
      armyItem(types[index % types.length], `full-hero-player-${index}`),
    ),
    enemyArmy: Array.from({ length: 16 }, (_, index) =>
      armyItem(types[(index + 2) % types.length], `full-hero-enemy-${index}`),
    ),
    seed: 177,
    allowEnemyDeployment: true,
  });

  const blocked = engine.regiments.flatMap((regiment) =>
    regiment.soldiers.filter(
      (soldier) =>
        !isPointWalkable(
          engine.map,
          soldier,
          UNITS[regiment.type].collisionRadius,
        ),
    ),
  );
  assert.equal(blocked.length, 0, `${blocked.length} 名主帅军团成员出生在障碍物内`);

  const heroRegiments = engine.regiments.filter(
    (regiment) => UNITS[regiment.type].heroRetinue !== undefined,
  );
  const starts = new Map(
    heroRegiments.flatMap((regiment) =>
      regiment.soldiers.map((soldier) => [
        soldier.id,
        { x: soldier.x, y: soldier.y },
      ] as const),
    ),
  );
  const maxMovement = new Map(
    heroRegiments.flatMap((regiment) =>
      regiment.soldiers.map((soldier) => [soldier.id, 0] as const),
    ),
  );
  engine.startBattle();
  for (let index = 0; index < 30 * 28; index += 1) {
    engine.update(1 / 30);
    for (const regiment of heroRegiments) {
      for (const soldier of regiment.soldiers) {
        const start = starts.get(soldier.id)!;
        maxMovement.set(
          soldier.id,
          Math.max(
            maxMovement.get(soldier.id) ?? 0,
            Math.hypot(soldier.x - start.x, soldier.y - start.y),
          ),
        );
      }
    }
  }
  for (const regiment of heroRegiments) {
    if (regiment.withdrawn) continue;
    const survivors = regiment.soldiers.filter((soldier) => soldier.alive);
    if (!survivors.length) continue;
    const stationary = survivors.filter(
      (soldier) => (maxMovement.get(soldier.id) ?? 0) < 35,
    );
    assert.ok(
      stationary.length <= 1,
      `${regiment.id} 有 ${stationary.length}/${survivors.length} 名成员全程卡住`,
    );
  }
});

test("新增三张地图拥有独立底图、地形路线与精确碰撞", () => {
  assert.equal(Object.keys(MAPS).length, 6);
  assert.equal(MAPS.pinePass.image, "/assets/maps/pine-pass.png");
  assert.equal(MAPS.doubleBridge.image, "/assets/maps/double-bridge.png");
  assert.equal(MAPS.ruinField.image, "/assets/maps/ruin-field.png");
  assert.ok(MAPS.pinePass.hill);
  assert.ok(MAPS.pinePass.obstacles.length >= 6);
  assert.ok(MAPS.ruinField.obstacles.length >= 8);
  assert.equal(MAPS.doubleBridge.bridges?.length, 2);
  assert.equal(
    isPointWalkable(
      MAPS.doubleBridge,
      { x: 300 * MAP_SCALE, y: 430 * MAP_SCALE },
      10,
    ),
    false,
  );
  for (const crossingX of [500, 800, 1140]) {
    assert.equal(
      isPointWalkable(
        MAPS.doubleBridge,
        { x: crossingX * MAP_SCALE, y: 430 * MAP_SCALE },
        10,
      ),
      true,
    );
  }
});

test("箭矢携带弓兵自身远程伤害与穿甲，不再使用固定穿甲", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("heroArcher", "ranged-formula-hero")],
    enemyArmy: [armyItem("swordShield", "ranged-formula-target")],
    seed: 181,
    allowEnemyDeployment: false,
  });
  const [archers, target] = engine.regiments;
  const place = (regiment: typeof archers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
      soldier.previousX = soldier.x;
      soldier.previousY = soldier.y;
    }
  };
  place(archers, 800 * MAP_SCALE, 600 * MAP_SCALE);
  place(target, 800 * MAP_SCALE, 420 * MAP_SCALE);
  engine.startBattle();
  for (let index = 0; index < 20 && !engine.projectiles.length; index += 1) {
    engine.update(1 / 30);
  }
  assert.ok(engine.projectiles.length > 0);
  assert.ok(
    engine.projectiles.every(
      (projectile) =>
        projectile.armorPierce ===
        UNITS.heroArcher.armorPierce * archers.statMultiplier,
    ),
  );
  assert.ok(
    engine.projectiles.every(
      (projectile) =>
        projectile.damage > UNITS.heroArcher.rangedDamage! * 0.7,
    ),
  );
});

test("三种英雄技能按接敌距离自动发动并改变真实战斗属性", () => {
  const makeEngine = (
    heroType: "heroInfantry" | "heroArcher" | "heroCavalry",
    gap: number,
  ) => {
    const engine = new BattleEngine({
      mapKey: "hill",
      playerArmy: [armyItem(heroType, `skill-${heroType}`)],
      enemyArmy: [armyItem("swordShield", `skill-target-${heroType}`)],
      seed: 182,
      allowEnemyDeployment: false,
    });
    const [hero, target] = engine.regiments;
    const relocate = (regiment: typeof hero, x: number, y: number) => {
      const dx = x - regiment.x;
      const dy = y - regiment.y;
      regiment.x = x;
      regiment.y = y;
      for (const soldier of regiment.soldiers) {
        soldier.x += dx;
        soldier.y += dy;
        soldier.previousX = soldier.x;
        soldier.previousY = soldier.y;
      }
    };
    relocate(hero, 800 * MAP_SCALE, 620 * MAP_SCALE);
    relocate(target, 800 * MAP_SCALE, 620 * MAP_SCALE - gap);
    engine.selectedId = hero.id;
    engine.startBattle();
    engine.update(1 / 30);
    return { engine, hero };
  };

  const infantry = makeEngine("heroInfantry", 45);
  const infantryView = infantry.engine.getSelection()!;
  assert.equal(infantry.hero.skillUses, 1);
  assert.equal(infantryView.hitChance, 100);
  assert.equal(
    infantryView.effectiveArmorPierce,
    UNITS.heroInfantry.armorPierce * 1.5,
  );

  const archer = makeEngine("heroArcher", 260);
  assert.equal(archer.hero.skillUses, 1);
  assert.ok(archer.engine.getSelection()!.skillActiveRemaining > 14.9);

  const cavalry = makeEngine("heroCavalry", 300);
  assert.equal(cavalry.hero.skillUses, 1);
  assert.ok(cavalry.hero.speedNow > UNITS.heroCavalry.speed * 1.5);
  assert.ok(cavalry.engine.getSelection()!.skillCooldownRemaining > 29.9);
});

test("骑兵对冲使用整段移动轨迹，双方交叉也会同时触发冲撞", () => {
  assert.equal(
    sweptRelativeDistance(
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 100, y: 0 },
      { x: 0, y: 0 },
    ),
    0,
  );
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "cross-player")],
    enemyArmy: [armyItem("cavalry", "cross-enemy")],
    seed: 183,
    allowEnemyDeployment: false,
  });
  const [player, enemy] = engine.regiments;
  const playerCavalry = player.soldiers[0];
  const enemyCavalry = enemy.soldiers[0];
  playerCavalry.previousX = 700;
  playerCavalry.previousY = 600;
  playerCavalry.x = 760;
  playerCavalry.y = 600;
  playerCavalry.velocityX = 100;
  playerCavalry.velocityY = 0;
  playerCavalry.movingTime = 3.2;
  playerCavalry.impactReadyUntil = 5;
  enemyCavalry.previousX = 760;
  enemyCavalry.previousY = 600;
  enemyCavalry.x = 700;
  enemyCavalry.y = 600;
  enemyCavalry.velocityX = -100;
  enemyCavalry.velocityY = 0;
  enemyCavalry.movingTime = 3.2;
  enemyCavalry.impactReadyUntil = 5;
  const resolveChargeContacts = (
    engine as unknown as { resolveChargeContacts: () => void }
  ).resolveChargeContacts.bind(engine);
  resolveChargeContacts();
  assert.ok(player.chargeParticipantIds.includes(playerCavalry.id));
  assert.ok(enemy.chargeParticipantIds.includes(enemyCavalry.id));
  assert.ok(engine.impacts.length >= 2);
});

test("三张新增地图的小型混合军团都能跨越地形并实际交战", () => {
  for (const mapKey of ["pinePass", "doubleBridge", "ruinField"] as const) {
    const engine = new BattleEngine({
      mapKey,
      playerArmy: [
        armyItem("swordShield", `${mapKey}-player-front`),
        armyItem("archer", `${mapKey}-player-archer`),
      ],
      enemyArmy: [
        armyItem("swordShield", `${mapKey}-enemy-front`),
        armyItem("archer", `${mapKey}-enemy-archer`),
      ],
      seed: 184,
      allowEnemyDeployment: false,
    });
    const starts = new Map(
      engine.regiments.map((regiment) => [
        regiment.id,
        { x: regiment.x, y: regiment.y },
      ]),
    );
    engine.startBattle();
    for (
      let index = 0;
      index < 30 * 55 && engine.phase === "battle";
      index += 1
    ) {
      engine.update(1 / 30);
    }
    for (const team of ["player", "enemy"] as const) {
      const teamRegiments = engine.regiments.filter(
        (regiment) => regiment.team === team,
      );
      assert.ok(
        teamRegiments.some(
          (regiment) =>
            Math.hypot(
              regiment.x - starts.get(regiment.id)!.x,
              regiment.y - starts.get(regiment.id)!.y,
            ) > 90,
        ),
        `${mapKey} 的 ${team} 没有离开部署区`,
      );
      assert.ok(
        teamRegiments
          .flatMap((regiment) => regiment.soldiers)
          .some(
            (soldier) =>
              soldier.attackAttempts > 0 || soldier.shotsFired > 0,
          ),
        `${mapKey} 的 ${team} 没有任何士兵实际攻击`,
      );
    }
  }
});
