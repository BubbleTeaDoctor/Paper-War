import test from "node:test";
import assert from "node:assert/strict";
import {
  BALLISTA_RELOAD_DURATION,
  HORSE_ARCHER_MOVING_ACCURACY_PENALTY,
  MAPS,
  MAP_SCALE,
  SKIRMISHER_JAVELIN_IMPACT_FORCE,
  SKIRMISHER_LARGE_DAMAGE_MULTIPLIER,
  UNITS,
  UPGRADE_LABELS,
  WAR_DRUM_ACCURACY_BONUS,
  WAR_DRUM_ARMOR_PIERCE_BONUS,
  WAR_DRUM_AURA_RADIUS,
  WAR_DRUM_DAMAGE_BONUS,
  WAR_DRUM_MORALE_LOSS_MULTIPLIER,
  WAR_DRUM_STAMINA_REGEN_PER_SECOND,
  WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  armyItem,
  makeEnemyArmy,
  totalArmyValue,
} from "../app/game/data";
import {
  BattleEngine,
  LASSO_CAVALRY_TOW_SPEED_MULTIPLIER,
  LASSO_CAST_RANGE,
  LASSO_COOLDOWN,
  LASSO_DURATION,
  STAMINA_DRAIN_MULTIPLIER,
  STAMINA_RECOVERY_MULTIPLIER,
  STRATEGIST_COMMAND_DELAY,
  WAR_DRUM_SAFE_DISTANCE,
  type BattleResult,
  type FormationKey,
  type Regiment,
  calculatedHighGroundAdvantage,
  calculatedChargeDamage,
  calculatedHitChance,
  calculatedImpactForce,
  calculatedRelativeSpeed,
  calculatedStability,
  damageAfterArmor,
  findPath,
  formationAllowed,
  formationChargeForceMultiplier,
  formationIncomingRangedAccuracyModifier,
  formationSlotPosition,
  formationSpeedMultiplier,
  formationStabilityMultiplier,
  isInShieldFrontArc,
  isPointWalkable,
  matchupMultiplier,
  rotationHandlePosition,
  segmentIsWalkable,
  shieldDamageMultiplier,
  slopeSpeedMultiplier,
  sweptRelativeDistance,
  terrainElevation,
} from "../app/game/engine";
import {
  consumeBattlefieldGesture,
  isCameraPointerButton,
  shouldDeselectRegimentOnTap,
} from "../app/game/battlefieldInput";
import {
  pointInTerrainShape,
  terrainFeatures,
} from "../app/game/terrain";

test("战场中键与滚轮输入不会继续触发网页默认行为", () => {
  let prevented = 0;
  let stopped = 0;
  consumeBattlefieldGesture({
    preventDefault: () => {
      prevented += 1;
    },
    stopPropagation: () => {
      stopped += 1;
    },
  });

  assert.equal(prevented, 1);
  assert.equal(stopped, 1);
  assert.equal(isCameraPointerButton(0), false);
  assert.equal(isCameraPointerButton(1), true);
  assert.equal(isCameraPointerButton(2), true);
});

test("触屏再次轻点已选军团会取消选择", () => {
  assert.equal(
    shouldDeselectRegimentOnTap("touch", "player-1", "player-1"),
    true,
  );
  assert.equal(
    shouldDeselectRegimentOnTap("touch", "player-1", "player-2"),
    false,
  );
  assert.equal(
    shouldDeselectRegimentOnTap("mouse", "player-1", "player-1"),
    false,
  );
});

test("详细兵种表包含生命、护甲、命中与 AI", () => {
  for (const definition of Object.values(UNITS)) {
    assert.ok(definition.health > 0);
    assert.ok(definition.armor >= 0);
    assert.ok(definition.accuracy >= 25);
    assert.ok(definition.stability > 0);
    assert.ok(definition.collisionRadius >= 9);
    assert.ok(definition.ai.length > 12);
    assert.ok(definition.traits.length > 0);
    assert.ok(
      definition.traits.every(
        (trait) => trait.name.length > 1 && trait.effect.length > 8,
      ),
    );
    if (definition.shield > 0) {
      const shieldSkill = definition.traits.find((trait) =>
        trait.name.includes("盾牌"),
      );
      assert.ok(shieldSkill);
      assert.match(shieldSkill.effect, new RegExp(`${definition.shield}%`));
      assert.match(shieldSkill.effect, /22%/);
    }
  }
  assert.equal(UNITS.swordShield.soldiers, 24);
  assert.equal(UNITS.swordShield.meleeDamage, 20);
  assert.equal(UNITS.greatsword.soldiers, 18);
  assert.equal(UNITS.cavalry.soldiers, 10);
  assert.equal(UNITS.horseArcher.soldiers, 12);
  assert.equal(UNITS.horseArcher.ammo, 40);
  assert.equal(UNITS.horseArcher.rangedDamage, 26);
  assert.ok(UNITS.horseArcher.rangedDamage! > UNITS.archer.rangedDamage!);
  assert.ok(
    UNITS.horseArcher.traits.some((trait) => trait.name === "背盾迂回"),
  );
  assert.ok(
    UNITS.horseArcher.traits.some((trait) => trait.name === "轻骑冲撞"),
  );
  assert.equal(HORSE_ARCHER_MOVING_ACCURACY_PENALTY, 6);
  assert.equal(UNITS.skirmisher.soldiers, 16);
  assert.equal(UNITS.skirmisher.cost, 440);
  assert.equal(UNITS.skirmisher.ammo, 5);
  assert.equal(UNITS.skirmisher.range, 240);
  assert.equal(UNITS.skirmisher.rangedDamage, 48);
  assert.equal(UNITS.skirmisher.projectileSpeed, 240);
  assert.ok(UNITS.skirmisher.speed > UNITS.archer.speed);
  assert.ok(UNITS.skirmisher.range! < UNITS.archer.range!);
  assert.equal(SKIRMISHER_LARGE_DAMAGE_MULTIPLIER, 1.35);
  assert.equal(SKIRMISHER_JAVELIN_IMPACT_FORCE, 110);
  assert.doesNotMatch(
    JSON.stringify(UNITS.skirmisher.traits),
    /小圆盾|无盾防护/,
  );
  assert.match(
    UNITS.skirmisher.traits.find((trait) => trait.name === "重型标枪")
      ?.effect ?? "",
    /5 支/,
  );
  assert.equal(UNITS.warDrum.soldiers, 10);
  assert.equal(UNITS.warDrum.cost, 520);
  assert.equal(UNITS.warDrum.speed, 52);
  assert.equal(UNITS.warDrum.passiveSkill?.key, "warDrumAura");
  assert.equal(UNITS.ballista.soldiers, 3);
  assert.equal(UNITS.ballista.speed, 0);
  assert.equal(UNITS.ballista.meleeDamage, 0);
  assert.equal(UNITS.ballista.range, 680);
  assert.equal(BALLISTA_RELOAD_DURATION, 16);
  assert.ok(UNITS.ballista.rangedDamage! > UNITS.archer.rangedDamage! * 6);
  assert.ok(UNITS.ballista.health < UNITS.archer.health);
  assert.equal(UNITS.lassoCavalry.soldiers, 8);
  assert.equal(UNITS.lassoCavalry.speed, 86);
  assert.equal(UNITS.lassoCavalry.chargeDamage, 10);
  assert.equal(UNITS.lassoCavalry.ammo, 6);
  assert.ok(UNITS.lassoCavalry.health < UNITS.cavalry.health);
  assert.ok(UNITS.lassoCavalry.cost > UNITS.cavalry.cost);
  assert.equal(LASSO_CAST_RANGE, 230);
  assert.equal(LASSO_DURATION, 10);
  assert.equal(LASSO_COOLDOWN, 5);
  assert.equal(LASSO_CAVALRY_TOW_SPEED_MULTIPLIER, 0.65);
  assert.equal(UNITS.strategist.soldiers, 21);
  assert.equal(UNITS.strategist.heroRetinue, 20);
  assert.equal(UNITS.strategist.commanderDamageMultiplier, 0);
  assert.equal(UNITS.strategist.heroSkill, undefined);
  assert.equal(UNITS.strategist.chargeDamage, 0);
  assert.equal(UNITS.strategist.health, UNITS.heroInfantry.health);
  assert.equal(UNITS.strategist.armor, UNITS.heroInfantry.armor);
  assert.equal(UNITS.strategist.shield, UNITS.heroInfantry.shield);
  assert.equal(UNITS.strategist.stability, UNITS.heroInfantry.stability);
  assert.ok(
    UNITS.strategist.meleeDamage <= UNITS.heroInfantry.meleeDamage * 0.3,
  );
  assert.ok(
    UNITS.strategist.armorPierce <= UNITS.heroInfantry.armorPierce * 0.15,
  );
  assert.ok(
    UNITS.strategist.attackInterval >=
      UNITS.heroInfantry.attackInterval * 1.5,
  );
  assert.ok(UNITS.strategist.speed < UNITS.warDrum.speed);
  assert.equal(UNITS.strategist.passiveSkill?.key, "grandStrategy");
  assert.equal(STRATEGIST_COMMAND_DELAY, 5);
  assert.equal(WAR_DRUM_AURA_RADIUS, 420);
  assert.equal(WAR_DRUM_ACCURACY_BONUS, 6);
  assert.equal(WAR_DRUM_DAMAGE_BONUS, 2);
  assert.equal(WAR_DRUM_ARMOR_PIERCE_BONUS, 2);
  assert.equal(WAR_DRUM_STAMINA_REGEN_PER_SECOND, 4);
  assert.equal(WAR_DRUM_MORALE_LOSS_MULTIPLIER, 0.82);
  assert.equal(WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER, 1.25);
  assert.equal(UNITS.warElephant.soldiers, 4);
  assert.ok(UNITS.warElephant.mass > UNITS.cavalry.mass * 3);
  assert.equal(UNITS.spearShield.passiveSkill?.key, "spearWall");
  assert.match(UNITS.spearShield.passiveSkill?.effect ?? "", /35%|2.6/);
  assert.equal(UNITS.greatsword.passiveSkill?.key, "lastStandFrenzy");
});

test("护甲、穿甲与命中率公式保持有限范围", () => {
  assert.ok(damageAfterArmor(30, 60, 0) < damageAfterArmor(30, 60, 30));
  assert.equal(calculatedHitChance(10, 90), 25);
  assert.equal(calculatedHitChance(120, 0), 95);
});

test("盾牌技能只在正面生效，并区分远程与近战减伤", () => {
  assert.ok(
    Math.abs(shieldDamageMultiplier(55, true, "ranged") - 0.45) <
      0.0001,
  );
  assert.equal(shieldDamageMultiplier(55, true, "melee"), 0.78);
  assert.equal(shieldDamageMultiplier(55, false, "ranged"), 1);
  assert.equal(shieldDamageMultiplier(0, true, "melee"), 1);
});

test("阵型会改变真实槽位、速度、稳定、远程命中与骑兵冲击", () => {
  assert.equal(formationAllowed("swordShield", "shieldWall"), true);
  assert.equal(formationAllowed("greatsword", "shieldWall"), false);
  assert.equal(formationSpeedMultiplier("shieldWall"), 0.75);
  assert.equal(formationSpeedMultiplier("column"), 1.1);
  assert.equal(formationStabilityMultiplier("shieldWall"), 1.3);
  assert.equal(formationStabilityMultiplier("square"), 1.35);
  assert.equal(formationStabilityMultiplier("loose"), 0.85);
  assert.equal(formationIncomingRangedAccuracyModifier("loose"), -15);
  assert.equal(formationIncomingRangedAccuracyModifier("column"), 8);
  assert.equal(formationChargeForceMultiplier("cavalry", "wedge"), 1.2);
  assert.equal(formationChargeForceMultiplier("horseArcher", "wedge"), 1.2);
  assert.equal(formationChargeForceMultiplier("swordShield", "wedge"), 1);

  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "formation-shape")],
    enemyArmy: [armyItem("swordShield", "formation-shape-enemy")],
    seed: 196,
    allowEnemyDeployment: false,
  });
  const regiment = engine.regiments[0];
  const lineSpacing = Math.hypot(
    formationSlotPosition(regiment, 1).x -
      formationSlotPosition(regiment, 0).x,
    formationSlotPosition(regiment, 1).y -
      formationSlotPosition(regiment, 0).y,
  );
  engine.startBattle();
  assert.equal(engine.setFormation(regiment.id, "loose"), true);
  const looseSpacing = Math.hypot(
    formationSlotPosition(regiment, 1).x -
      formationSlotPosition(regiment, 0).x,
    formationSlotPosition(regiment, 1).y -
      formationSlotPosition(regiment, 0).y,
  );
  assert.ok(looseSpacing > lineSpacing * 1.5);
});

test("阵型倍率实际进入军团移动、稳定与冲击力计算", () => {
  const simulateMovement = (formation: FormationKey) => {
    const engine = new BattleEngine({
      mapKey: "hill",
      playerArmy: [armyItem("swordShield", `movement-${formation}`)],
      enemyArmy: [armyItem("swordShield", `movement-enemy-${formation}`)],
      seed: 199,
      allowEnemyDeployment: false,
    });
    const regiment = engine.regiments[0];
    engine.startBattle();
    assert.equal(engine.setFormation(regiment.id, formation), true);
    engine.selectedId = regiment.id;
    const start = { x: regiment.x, y: regiment.y };
    assert.equal(
      engine.issueMoveOrder(regiment.id, { x: start.x + 420, y: start.y }),
      true,
    );
    for (let step = 0; step < 30; step += 1) engine.update(1 / 30);
    return {
      travelled: Math.hypot(regiment.x - start.x, regiment.y - start.y),
      stability: engine.getSelection()!.effectiveStability,
    };
  };

  const line = simulateMovement("line");
  const shieldWall = simulateMovement("shieldWall");
  const column = simulateMovement("column");
  assert.ok(column.travelled > line.travelled * 1.05);
  assert.ok(shieldWall.travelled < line.travelled * 0.85);
  assert.ok(shieldWall.stability > line.stability * 1.15);

  const cavalry = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "wedge-force")],
    enemyArmy: [armyItem("archer", "wedge-force-target")],
    seed: 200,
    allowEnemyDeployment: false,
  });
  const cavalryRegiment = cavalry.regiments[0];
  cavalry.startBattle();
  cavalry.selectedId = cavalryRegiment.id;
  const lineForce = cavalry.getSelection()!.impactForce;
  assert.equal(cavalry.setFormation(cavalryRegiment.id, "wedge"), true);
  const wedgeForce = cavalry.getSelection()!.impactForce;
  assert.ok(Math.abs(wedgeForce / lineForce - 1.2) < 0.0001);
});

test("长枪正面枪阵对骑兵具有明确克制", () => {
  assert.equal(matchupMultiplier("spearShield", "cavalry", false), 1.9);
  assert.equal(matchupMultiplier("spearShield", "cavalry", true), 2.2);
  assert.equal(matchupMultiplier("spearShield", "horseArcher", false), 1.9);
  assert.equal(matchupMultiplier("spearShield", "warElephant", true), 2.2);
  assert.equal(matchupMultiplier("swordShield", "cavalry", false), 1);
});

test("骑射手会移动环射，弹药耗尽后切换循环冲锋", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "horse-archer-orbit")],
    enemyArmy: [armyItem("swordShield", "horse-archer-target")],
    seed: 207,
    allowEnemyDeployment: false,
  });
  const [horseArchers, target] = engine.regiments;
  const relocate = (regiment: typeof horseArchers, x: number, y: number) => {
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
  relocate(horseArchers, 900, 850);
  relocate(target, 900, 530);
  target.moveOrder = { x: target.x, y: target.y };
  target.moveOrderArrived = true;
  engine.startBattle();
  const startX = horseArchers.x;
  let sawMovingShot = false;
  let sawOrbit = false;
  for (let step = 0; step < 30 * 5; step += 1) {
    engine.update(1 / 30);
    sawOrbit ||=
      horseArchers.mode === "环射" ||
      horseArchers.mode === "绕后射击";
    sawMovingShot ||=
      horseArchers.speedNow > 10 &&
      horseArchers.soldiers.some((soldier) => soldier.shotsFired > 0);
  }
  assert.equal(sawOrbit, true);
  assert.equal(sawMovingShot, true);
  assert.ok(Math.abs(horseArchers.x - startX) > 55);
  assert.ok(
    horseArchers.soldiers.every(
      (soldier) => soldier.shotsFired > 0 && soldier.ammo < 40,
    ),
    "所有存活骑射手都应参与移动齐射",
  );

  for (const soldier of horseArchers.soldiers) soldier.ammo = 0;
  horseArchers.ammo = 0;
  engine.update(1 / 30);
  assert.notEqual(horseArchers.mode, "弓兵近战");
  assert.ok(
    horseArchers.mode === "推进" ||
      horseArchers.mode === "接战" ||
      horseArchers.mode === "重整",
  );
});

test("骑射手对有盾目标会主动绕出正面盾牌区", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "horse-archer-flank")],
    enemyArmy: [armyItem("swordShield", "shielded-target")],
    seed: 211,
    allowEnemyDeployment: false,
  });
  const [horseArchers, target] = engine.regiments;
  const relocate = (regiment: typeof horseArchers, x: number, y: number) => {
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
  relocate(horseArchers, 1230, 600);
  relocate(target, 900, 600);
  target.facing = 0;
  for (const soldier of target.soldiers) soldier.facing = 0;
  target.moveOrder = { x: target.x, y: target.y };
  target.moveOrderArrived = true;
  assert.equal(isInShieldFrontArc(horseArchers, target), true);

  engine.startBattle();
  let sawFlankingMode = false;
  let escapedShieldFront = false;
  for (let step = 0; step < 30 * 18; step += 1) {
    engine.update(1 / 30);
    sawFlankingMode ||= horseArchers.mode === "绕后射击";
    escapedShieldFront ||= !isInShieldFrontArc(horseArchers, target);
  }
  assert.equal(sawFlankingMode, true);
  assert.equal(escapedShieldFront, true);
  assert.ok(horseArchers.soldiers.some((soldier) => soldier.shotsFired > 0));
});

test("骑射手被两个方向夹逼时会稳定横向脱离而不是原地摆头", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "horse-archer-cross-pressure")],
    enemyArmy: [
      armyItem("swordShield", "cross-pressure-left"),
      armyItem("swordShield", "cross-pressure-right"),
    ],
    seed: 214,
    allowEnemyDeployment: false,
  });
  const [horseArchers, leftThreat, rightThreat] = engine.regiments;
  const relocate = (regiment: typeof horseArchers, x: number, y: number) => {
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
  relocate(horseArchers, 900, 600);
  relocate(leftThreat, 620, 600);
  relocate(rightThreat, 1180, 600);
  for (const threat of [leftThreat, rightThreat]) {
    threat.moveOrder = { x: threat.x, y: threat.y };
    threat.moveOrderArrived = true;
  }

  engine.startBattle();
  const start = { x: horseArchers.x, y: horseArchers.y };
  let previousFacing: number | undefined;
  let largeFacingChanges = 0;
  let sawEarlyFlankingMode = false;
  for (let step = 0; step < 30 * 6; step += 1) {
    engine.update(1 / 30);
    if (previousFacing !== undefined) {
      const facingChange = Math.abs(
        Math.atan2(
          Math.sin(horseArchers.desiredFacing - previousFacing),
          Math.cos(horseArchers.desiredFacing - previousFacing),
        ),
      );
      if (facingChange > 1.5) largeFacingChanges += 1;
    }
    previousFacing = horseArchers.desiredFacing;
    if (step < 30 * 2) {
      sawEarlyFlankingMode ||= horseArchers.mode === "绕后射击";
    }
  }

  assert.ok(Math.hypot(horseArchers.x - start.x, horseArchers.y - start.y) > 90);
  assert.ok(largeFacingChanges <= 2);
  assert.equal(sawEarlyFlankingMode, false);
});

test("骑射手蓄势接触会造成冲撞，弹尽后计入集体冲锋", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "horse-archer-impact")],
    enemyArmy: [armyItem("swordShield", "horse-archer-impact-target")],
    seed: 212,
    allowEnemyDeployment: false,
  });
  const [horseArchers, target] = engine.regiments;
  const resolveChargeContacts = (
    engine as unknown as { resolveChargeContacts: () => void }
  ).resolveChargeContacts.bind(engine);
  const primeImpact = (attackerIndex: number, defenderIndex: number) => {
    const attacker = horseArchers.soldiers[attackerIndex];
    const defender = target.soldiers[defenderIndex];
    attacker.previousX = 600;
    attacker.previousY = 600 + attackerIndex * 60;
    attacker.x = 720;
    attacker.y = attacker.previousY;
    attacker.velocityX = 120;
    attacker.velocityY = 0;
    attacker.movingTime = 3.2;
    attacker.impactReadyUntil = 5;
    defender.previousX = 660;
    defender.previousY = attacker.previousY;
    defender.x = 660;
    defender.y = attacker.previousY;
    defender.velocityX = 0;
    defender.velocityY = 0;
    return { attacker, defender };
  };

  const rangedImpact = primeImpact(0, 0);
  resolveChargeContacts();
  assert.ok(target.chargeImpacts === 0);
  assert.ok(horseArchers.chargeImpacts >= 1);
  assert.ok(rangedImpact.defender.hp < rangedImpact.defender.maxHp);
  assert.equal(horseArchers.chargeParticipantIds.length, 0);

  for (const soldier of horseArchers.soldiers) soldier.ammo = 0;
  horseArchers.ammo = 0;
  const meleeImpact = primeImpact(1, 1);
  resolveChargeContacts();
  assert.ok(horseArchers.chargeParticipantIds.includes(meleeImpact.attacker.id));
});

test("弹药耗尽的骑射手会凿穿或脱离并完成集体冲锋", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "empty-horse-archer-cycle")],
    enemyArmy: [
      armyItem("archer", "empty-horse-archer-target-a"),
      armyItem("archer", "empty-horse-archer-target-b"),
    ],
    seed: 213,
    allowEnemyDeployment: false,
    enemyStatMultiplier: 1.5,
  });
  const horseArchers = engine.regiments[0];
  for (const soldier of horseArchers.soldiers) soldier.ammo = 0;
  horseArchers.ammo = 0;
  engine.startBattle();
  let sawCycleMovement = false;
  for (let step = 0; step < 30 * 55; step += 1) {
    engine.update(1 / 30);
    sawCycleMovement ||=
      horseArchers.mode === "凿穿" ||
      horseArchers.mode === "拉开距离";
  }
  assert.ok(horseArchers.chargeCycles >= 1);
  assert.equal(sawCycleMovement, true);
});

test("低体力弹尽骑射手会先脱离重整再重新冲锋", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "tired-empty-horse-archer")],
    enemyArmy: [armyItem("swordShield", "tired-empty-target")],
    seed: 216,
    allowEnemyDeployment: false,
    enemyStatMultiplier: 0.3,
  });
  const [horseArchers, target] = engine.regiments;
  const relocate = (regiment: typeof horseArchers, x: number, y: number) => {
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
  relocate(horseArchers, 900, 700);
  relocate(target, 900, 440);
  target.moveOrder = { x: target.x, y: target.y };
  target.moveOrderArrived = true;
  for (const soldier of horseArchers.soldiers) {
    soldier.ammo = 0;
    soldier.stamina = soldier.maxStamina * 0.4;
  }
  horseArchers.ammo = 0;

  engine.startBattle();
  let sawDisengage = false;
  let sawRegroup = false;
  let sawPreparedCharge = false;
  let sawPostChargeDisengage = false;
  let sawSecondRegroup = false;
  for (let step = 0; step < 30 * 50; step += 1) {
    engine.update(1 / 30);
    sawDisengage ||=
      horseArchers.chargeCycles === 0 && horseArchers.mode === "拉开距离";
    sawRegroup ||=
      horseArchers.chargeCycles === 0 && horseArchers.mode === "重整";
    sawPreparedCharge ||=
      sawRegroup &&
      horseArchers.chargeCycles === 0 &&
      horseArchers.mode === "推进";
    sawPostChargeDisengage ||=
      horseArchers.chargeCycles > 0 &&
      (horseArchers.mode === "凿穿" || horseArchers.mode === "拉开距离");
    sawSecondRegroup ||=
      horseArchers.chargeCycles > 0 && horseArchers.mode === "重整";
  }

  assert.equal(sawDisengage, true);
  assert.equal(sawRegroup, true);
  assert.equal(sawPreparedCharge, true);
  assert.equal(sawPostChargeDisengage, true);
  assert.equal(sawSecondRegroup, true);
  assert.ok(horseArchers.chargeCycles >= 2);
});

test("弹尽骑射手关闭骑射环游并在敌军轻微逼近时持续重整", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("horseArcher", "disabled-orbit-horse-archer")],
    enemyArmy: [armyItem("swordShield", "regroup-pressure-target")],
    seed: 217,
    allowEnemyDeployment: false,
    enemyStatMultiplier: 0.3,
  });
  const [horseArchers, target] = engine.regiments;
  const relocate = (regiment: typeof horseArchers, x: number, y: number) => {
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
  const averageStaminaRatio = () => {
    const living = horseArchers.soldiers.filter((soldier) => soldier.alive);
    return (
      living.reduce(
        (sum, soldier) => sum + soldier.stamina / soldier.maxStamina,
        0,
      ) / Math.max(1, living.length)
    );
  };
  relocate(horseArchers, 900, 700);
  relocate(target, 900, 440);
  target.moveOrder = { x: target.x, y: target.y };
  target.moveOrderArrived = true;
  for (const soldier of horseArchers.soldiers) {
    soldier.ammo = 0;
    soldier.stamina = soldier.maxStamina * 0.4;
  }
  horseArchers.ammo = 0;

  engine.startBattle();
  horseArchers.mode = "绕后射击";
  let sawOrbitAfterAmmoDepletion = false;
  for (let step = 0; step < 30 * 10 && horseArchers.mode !== "重整"; step += 1) {
    engine.update(1 / 30);
    sawOrbitAfterAmmoDepletion ||=
      horseArchers.mode === "环射" || horseArchers.mode === "绕后射击";
  }
  assert.equal(horseArchers.mode, "重整");

  relocate(target, horseArchers.x, horseArchers.y - 410);
  target.moveOrder = { x: target.x, y: target.y };
  target.moveOrderArrived = true;
  const staminaBeforePressure = averageStaminaRatio();
  let stayedInRegroup = true;
  for (let step = 0; step < 30 * 1.5; step += 1) {
    engine.update(1 / 30);
    stayedInRegroup &&= horseArchers.mode === "重整";
    sawOrbitAfterAmmoDepletion ||=
      horseArchers.mode === "环射" || horseArchers.mode === "绕后射击";
  }

  assert.equal(sawOrbitAfterAmmoDepletion, false);
  assert.equal(stayedInRegroup, true);
  assert.ok(averageStaminaRatio() > staminaBeforePressure + 0.08);
});

test("冲击骑兵与弹尽骑射手会充分脱离并在追兵逼近时持续恢复", () => {
  for (const [type, minimumClearance, pressureAdvance] of [
    ["cavalry", 450, 120],
    ["horseArcher", 450, 180],
  ] as const) {
    const engine = new BattleEngine({
      mapKey: "openPlain",
      playerArmy: [armyItem(type, `recovery-clearance-${type}`)],
      enemyArmy: [armyItem("swordShield", `recovery-pressure-${type}`)],
      seed: type === "cavalry" ? 218 : 219,
      allowEnemyDeployment: false,
      enemyStatMultiplier: 0.3,
    });
    const [mounted, target] = engine.regiments;
    const relocate = (regiment: typeof mounted, x: number, y: number) => {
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
    const internals = engine as unknown as {
      regimentDistance: (attacker: typeof mounted, defender: typeof target) => number;
    };
    const averageStaminaRatio = () => {
      const living = mounted.soldiers.filter((soldier) => soldier.alive);
      return (
        living.reduce(
          (sum, soldier) => sum + soldier.stamina / soldier.maxStamina,
          0,
        ) / Math.max(1, living.length)
      );
    };

    relocate(mounted, 1100, 700);
    relocate(target, 1100, 400);
    const targetAnchor = { x: target.x, y: target.y };
    for (const soldier of mounted.soldiers) {
      soldier.stamina = soldier.maxStamina * 0.35;
      if (type === "horseArcher") soldier.ammo = 0;
    }
    if (type === "horseArcher") mounted.ammo = 0;

    engine.startBattle();
    for (let step = 0; step < 30 * 15 && mounted.mode !== "重整"; step += 1) {
      relocate(target, targetAnchor.x, targetAnchor.y);
      target.moveOrder = { ...targetAnchor };
      target.moveOrderArrived = true;
      engine.update(1 / 30);
    }

    assert.equal(mounted.mode, "重整", `${type} 未能进入重整`);
    const clearance = internals.regimentDistance(mounted, target);
    assert.ok(
      clearance >= minimumClearance,
      `${type} 仅脱离 ${clearance.toFixed(1)}，距离不足`,
    );

    const pressureDirection = Math.atan2(
      mounted.y - target.y,
      mounted.x - target.x,
    );
    const pressurePoint = {
      x: target.x + Math.cos(pressureDirection) * pressureAdvance,
      y: target.y + Math.sin(pressureDirection) * pressureAdvance,
    };
    const staminaBeforePressure = averageStaminaRatio();
    let stayedInRegroup = true;
    for (let step = 0; step < 30 * 3; step += 1) {
      relocate(target, pressurePoint.x, pressurePoint.y);
      target.moveOrder = { ...pressurePoint };
      target.moveOrderArrived = true;
      engine.update(1 / 30);
      stayedInRegroup &&= mounted.mode === "重整";
    }

    assert.equal(stayedInRegroup, true, `${type} 被轻微逼近后反复启停`);
    assert.ok(
      averageStaminaRatio() > staminaBeforePressure + 0.12,
      `${type} 未能连续恢复体力`,
    );
  }
});

test("战象一次蓄势可连续撞击多人，并以横扫伤害波及邻近目标", () => {
  const chargeEngine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("warElephant", "elephant-charge")],
    enemyArmy: [armyItem("warElephant", "elephant-charge-target")],
    seed: 208,
    allowEnemyDeployment: false,
  });
  const [elephants, targets] = chargeEngine.regiments;
  const attacker = elephants.soldiers[0];
  attacker.previousX = 600;
  attacker.previousY = 600;
  attacker.x = 780;
  attacker.y = 600;
  attacker.velocityX = 60;
  attacker.velocityY = 0;
  attacker.movingTime = 3.2;
  attacker.impactReadyUntil = 5;
  targets.soldiers.forEach((soldier, index) => {
    soldier.x = index < 3 ? 650 + index * 60 : 1100;
    soldier.y = 600;
    soldier.previousX = soldier.x;
    soldier.previousY = soldier.y;
    soldier.velocityX = 0;
    soldier.velocityY = 0;
  });
  const moraleBefore = targets.morale;
  const resolveChargeContacts = (
    chargeEngine as unknown as { resolveChargeContacts: () => void }
  ).resolveChargeContacts.bind(chargeEngine);
  resolveChargeContacts();
  assert.ok(attacker.chargeHitIds.length >= 3);
  assert.ok(elephants.chargeImpacts >= 3);
  assert.ok(elephants.knockdowns >= 2);
  assert.ok(targets.morale < moraleBefore - 15);

  const meleeEngine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("warElephant", "elephant-sweep")],
    enemyArmy: [armyItem("swordShield", "elephant-sweep-target")],
    seed: 209,
    allowEnemyDeployment: false,
  });
  const [meleeElephants, meleeTargets] = meleeEngine.regiments;
  const meleeAttacker = meleeElephants.soldiers[0];
  const primary = meleeTargets.soldiers[0];
  primary.x = 800;
  primary.y = 600;
  meleeAttacker.x = 770;
  meleeAttacker.y = 600;
  for (let index = 1; index < meleeTargets.soldiers.length; index += 1) {
    meleeTargets.soldiers[index].x = index < 3 ? 805 + index * 18 : 1200;
    meleeTargets.soldiers[index].y = 610;
  }
  const secondary = meleeTargets.soldiers[1];
  const secondaryHp = secondary.hp;
  const meleeAttack = (
    meleeEngine as unknown as {
      meleeAttack: (
        attackerRegiment: typeof meleeElephants,
        attackerSoldier: typeof meleeAttacker,
        defenderRegiment: typeof meleeTargets,
        defenderSoldier: typeof primary,
      ) => void;
    }
  ).meleeAttack.bind(meleeEngine);
  for (let attempt = 0; attempt < 8 && secondary.hp === secondaryHp; attempt += 1) {
    meleeAttack(meleeElephants, meleeAttacker, meleeTargets, primary);
  }
  assert.ok(secondary.hp < secondaryHp);
});

test("战象移动接触会独立践踏，并保留一次近战波及三人的横扫", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("warElephant", "trample-elephant")],
    enemyArmy: [armyItem("swordShield", "trample-targets")],
    seed: 220,
    allowEnemyDeployment: false,
  });
  const [elephants, targets] = engine.regiments;
  const elephant = elephants.soldiers[0];
  const [primary, firstSweepTarget, secondSweepTarget] = targets.soldiers;
  elephant.previousX = 600;
  elephant.previousY = 600;
  elephant.x = 740;
  elephant.y = 600;
  elephant.velocityX = 140;
  elephant.velocityY = 0;
  elephant.movingTime = 0;
  elephant.impactReadyUntil = 0;
  primary.previousX = 670;
  primary.previousY = 600;
  primary.x = 670;
  primary.y = 600;
  primary.velocityX = 0;
  primary.velocityY = 0;
  const primaryHpBeforeTrample = primary.hp;
  const resolveElephantTrampleContacts = (
    engine as unknown as { resolveElephantTrampleContacts: () => void }
  ).resolveElephantTrampleContacts.bind(engine);

  resolveElephantTrampleContacts();
  assert.ok(primary.hp < primaryHpBeforeTrample);
  assert.equal(elephant.chargeHitIds.length, 0, "践踏不应要求冲锋蓄势");
  const primaryHpAfterTrample = primary.hp;
  resolveElephantTrampleContacts();
  assert.equal(primary.hp, primaryHpAfterTrample, "持续贴住时不应每帧重复践踏");

  elephant.x = 770;
  elephant.y = 600;
  primary.x = 800;
  primary.y = 600;
  firstSweepTarget.x = 810;
  firstSweepTarget.y = 610;
  secondSweepTarget.x = 815;
  secondSweepTarget.y = 590;
  const hpBeforeSweep = [
    primary.hp,
    firstSweepTarget.hp,
    secondSweepTarget.hp,
  ];
  const meleeAttack = (
    engine as unknown as {
      meleeAttack: (
        attackerRegiment: typeof elephants,
        attackerSoldier: typeof elephant,
        defenderRegiment: typeof targets,
        defenderSoldier: typeof primary,
      ) => void;
    }
  ).meleeAttack.bind(engine);
  for (
    let attempt = 0;
    attempt < 8 &&
    (firstSweepTarget.hp === hpBeforeSweep[1] ||
      secondSweepTarget.hp === hpBeforeSweep[2]);
    attempt += 1
  ) {
    meleeAttack(elephants, elephant, targets, primary);
  }

  assert.ok(primary.hp < hpBeforeSweep[0]);
  assert.ok(firstSweepTarget.hp < hpBeforeSweep[1]);
  assert.ok(secondSweepTarget.hp < hpBeforeSweep[2]);
});

test("强化战象拥有至少一点五倍生命和双倍战力，并稳定击败两队基础步兵", () => {
  assert.ok(UNITS.warElephant.health >= 580 * 1.5);
  assert.ok(UNITS.warElephant.meleeDamage >= 96 * 2);
  assert.ok(UNITS.warElephant.chargeDamage >= 130 * 2);

  for (let seed = 330; seed <= 349; seed += 1) {
    let result: BattleResult | undefined;
    const engine = new BattleEngine({
      mapKey: "openPlain",
      playerArmy: [armyItem("warElephant", `buffed-elephant-${seed}`)],
      enemyArmy: [
        armyItem("swordShield", `basic-infantry-a-${seed}`),
        armyItem("swordShield", `basic-infantry-b-${seed}`),
      ],
      seed,
      allowEnemyDeployment: false,
      onEnd: (battleResult) => {
        result = battleResult;
      },
    });
    engine.startBattle();
    for (
      let step = 0;
      step < 30 * 120 && engine.phase === "battle";
      step += 1
    ) {
      engine.update(1 / 30);
    }

    assert.ok(result, `种子 ${seed} 未在 120 秒内结束`);
    assert.equal(result.winner, "player", `种子 ${seed} 的战象未能取胜`);
    const elephantReport = result.regiments.find(
      (regiment) => regiment.team === "player",
    );
    assert.ok(elephantReport && elephantReport.survivors > 0);
  }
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

test("墨河古桥的可见组件与生效边界共用同一份几何", () => {
  assert.equal(MAPS.river.image, "/assets/terrain/river-neutral-v3.webp");
  const features = terrainFeatures(MAPS.river);
  assert.deepEqual(
    features.map((feature) => feature.kind),
    ["water", "ford", "bridge"],
  );
  assert.deepEqual(
    features.map((feature) => feature.image),
    [
      "/assets/terrain/river-water-v2.webp",
      "/assets/terrain/river-ford-v2.webp",
      "/assets/terrain/river-stone-bridge-v3.webp",
    ],
  );

  const water = features[0];
  assert.equal(
    pointInTerrainShape(
      { x: 75 * MAP_SCALE, y: 311 * MAP_SCALE },
      water.shape,
    ),
    true,
  );
  assert.equal(
    pointInTerrainShape(
      { x: 75 * MAP_SCALE, y: 310 * MAP_SCALE },
      water.shape,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 75 * MAP_SCALE, y: 310 * MAP_SCALE },
      2,
    ),
    false,
  );

  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 700 * MAP_SCALE - 1, y: 430 * MAP_SCALE },
      0,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 700 * MAP_SCALE, y: 430 * MAP_SCALE },
      0,
    ),
    true,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 700 * MAP_SCALE, y: 430 * MAP_SCALE },
      1,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 701 * MAP_SCALE, y: 430 * MAP_SCALE },
      1,
    ),
    true,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 800 * MAP_SCALE, y: 430 * MAP_SCALE },
      UNITS.warElephant.collisionRadius,
    ),
    true,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 1220 * MAP_SCALE - 1, y: 430 * MAP_SCALE },
      0,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 1220 * MAP_SCALE, y: 430 * MAP_SCALE },
      0,
    ),
    true,
  );
  assert.equal(
    isPointWalkable(
      MAPS.river,
      { x: 1400 * MAP_SCALE, y: 430 * MAP_SCALE },
      UNITS.warElephant.collisionRadius,
    ),
    true,
  );
});

test("风痕平原完全开放，芦泽浅沼显示与减速共用精确边界", () => {
  assert.equal(
    MAPS.openPlain.image,
    "/assets/terrain/open-plain-v3.png",
  );
  assert.equal(MAPS.openPlain.obstacles.length, 0);
  assert.equal(terrainFeatures(MAPS.openPlain).length, 0);
  assert.equal(MAPS.openPlain.hill, undefined);
  for (const point of [
    { x: 100, y: 100 },
    { x: 800, y: 450 },
    { x: 1500, y: 800 },
  ]) {
    assert.equal(
      isPointWalkable(
        MAPS.openPlain,
        { x: point.x * MAP_SCALE, y: point.y * MAP_SCALE },
        UNITS.warElephant.collisionRadius,
      ),
      true,
    );
  }

  const marshes = terrainFeatures(MAPS.reedMarsh);
  assert.equal(
    MAPS.reedMarsh.image,
    "/assets/terrain/reed-marsh-ground-v3.png",
  );
  assert.equal(MAPS.reedMarsh.obstacles.length, 0);
  assert.equal(marshes.length, 3);
  assert.ok(marshes.every((feature) => feature.kind === "marsh"));
  assert.ok(
    marshes.every(
      (feature) =>
        feature.image === "/assets/terrain/reed-marsh-wetland-v4.png",
    ),
  );
  assert.ok(marshes.every((feature) => feature.imageMode === "world"));
  assert.ok(marshes.every((feature) => feature.imageOpacity === 0.78));
  assert.ok(
    marshes.every(
      (feature) =>
        feature.shape.type === "polygon" && feature.shape.points.length >= 17,
    ),
  );
  const westMarsh = marshes[0];
  const marshPoint = { x: 300 * MAP_SCALE, y: 380 * MAP_SCALE };
  assert.equal(pointInTerrainShape(marshPoint, westMarsh.shape), true);
  assert.equal(
    pointInTerrainShape(
      { x: 300 * MAP_SCALE, y: 280 * MAP_SCALE },
      westMarsh.shape,
    ),
    false,
  );
  assert.equal(
    isPointWalkable(
      MAPS.reedMarsh,
      marshPoint,
      UNITS.warElephant.collisionRadius,
    ),
    true,
  );

  const engine = new BattleEngine({
    mapKey: "reedMarsh",
    playerArmy: [armyItem("swordShield", "marsh-speed-player")],
    enemyArmy: [armyItem("swordShield", "marsh-speed-enemy")],
    seed: 214,
    allowEnemyDeployment: false,
  });
  const terrainSpeed = (
    engine as unknown as {
      terrainSpeed: (
        point: { x: number; y: number },
        type: "swordShield" | "cavalry",
      ) => number;
    }
  ).terrainSpeed.bind(engine);
  assert.equal(terrainSpeed(marshPoint, "swordShield"), 0.62);
  assert.ok(Math.abs(terrainSpeed(marshPoint, "cavalry") - 0.4464) < 0.0001);
  assert.equal(
    terrainSpeed({ x: 800 * MAP_SCALE, y: 700 * MAP_SCALE }, "cavalry"),
    1,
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

test("稳定值明确受体力、架枪与阵型支撑影响", () => {
  const cavalryImpact = calculatedImpactForce(
    UNITS.cavalry.mass,
    UNITS.cavalry.speed,
  );
  const unsupportedSword = calculatedStability("swordShield", 1);
  const supportedSword = calculatedStability("swordShield", 1, false, 4);
  const tiredSword = calculatedStability("swordShield", 0);
  const bracedSpear = calculatedStability("spearShield", 1, true, 4);

  assert.ok(cavalryImpact >= supportedSword);
  assert.ok(supportedSword > unsupportedSword);
  assert.ok(tiredSword < unsupportedSword);
  assert.ok(bracedSpear > cavalryImpact);
});

test("敌军购买不超过预算并包含前排", () => {
  const enemy = makeEnemyArmy(2300, "river", 991);
  assert.ok(totalArmyValue(enemy) <= 2300);
  assert.ok(
    enemy.some(
      (item) => item.type === "swordShield" || item.type === "spearShield",
    ),
  );
  for (let seed = 1; seed <= 30; seed += 1) {
    const army = makeEnemyArmy(3500, "openPlain", seed);
    assert.ok(
      army.filter((item) => item.type === "warDrum").length <= 1,
      "电脑不应购买多支不可叠加的战鼓队",
    );
  }
});

test("标枪散兵使用独立投射物、有限弹药并对大型目标增伤", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("skirmisher", "javelin-player")],
    enemyArmy: [armyItem("warElephant", "javelin-target")],
    seed: 317,
    allowEnemyDeployment: false,
  });
  const [skirmishers, elephant] = engine.regiments;
  const relocate = (regiment: typeof skirmishers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(skirmishers, 800 * MAP_SCALE, 740);
  relocate(elephant, 800 * MAP_SCALE, 580);
  assert.equal(skirmishers.ammo, 16 * 5);

  engine.startBattle();
  for (let index = 0; index < 90 && !engine.projectiles.length; index += 1) {
    engine.update(1 / 30);
  }

  assert.equal(engine.projectiles.length, UNITS.skirmisher.soldiers);
  assert.ok(engine.projectiles.every((projectile) => projectile.kind === "javelin"));
  assert.ok(
    engine.projectiles.every(
      (projectile) =>
        projectile.impactForce === SKIRMISHER_JAVELIN_IMPACT_FORCE,
    ),
  );
  assert.ok(
    engine.projectiles.every(
      (projectile) =>
        projectile.damage > UNITS.skirmisher.rangedDamage! * 1.3 &&
        projectile.damage <=
          UNITS.skirmisher.rangedDamage! *
            SKIRMISHER_LARGE_DAMAGE_MULTIPLIER,
    ),
  );
  assert.equal(skirmishers.ammo, 16 * 4);
});

test("重型标枪命中会产生冲击并击倒低稳定目标", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("skirmisher", "javelin-impact-player")],
    enemyArmy: [armyItem("greatsword", "javelin-impact-target")],
    seed: 320,
    allowEnemyDeployment: false,
  });
  const [skirmishers, target] = engine.regiments;
  const relocate = (regiment: typeof skirmishers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(skirmishers, 800 * MAP_SCALE, 740);
  relocate(target, 800 * MAP_SCALE, 580);
  engine.startBattle();
  for (let index = 0; index < 90 && !engine.projectiles.length; index += 1) {
    engine.update(1 / 30);
  }

  const victim = target.soldiers[0];
  engine.projectiles.forEach((projectile, index) => {
    projectile.ttl = 0;
    projectile.hit = index === 0;
    projectile.targetSoldierId = victim.id;
  });
  const updateProjectiles = (
    engine as unknown as { updateProjectiles: (dt: number) => void }
  ).updateProjectiles.bind(engine);
  updateProjectiles(1 / 30);

  assert.ok(victim.alive);
  assert.ok(victim.knockedUntil > engine.elapsed);
  assert.equal(skirmishers.knockdowns, 1);
  assert.ok(engine.impacts.some((impact) => impact.knockdown));
});

test("标枪齐射会打断骑兵当前一轮冲锋", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("skirmisher", "javelin-charge-player")],
    enemyArmy: [armyItem("cavalry", "javelin-charge-target")],
    seed: 322,
    allowEnemyDeployment: false,
  });
  const [skirmishers, cavalry] = engine.regiments;
  const relocate = (regiment: typeof skirmishers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(skirmishers, 800 * MAP_SCALE, 760);
  relocate(cavalry, 800 * MAP_SCALE, 560);
  engine.startBattle();
  for (let index = 0; index < 90 && !engine.projectiles.length; index += 1) {
    engine.update(1 / 30);
  }

  cavalry.mode = "推进";
  cavalry.chargeResolved = false;
  cavalry.chargeDistance = 300;
  cavalry.retreatTimer = 0;
  for (const rider of cavalry.soldiers) {
    rider.movingTime = 3.2;
    rider.impactReadyUntil = engine.elapsed + 5;
    rider.impactSpeed = 80;
  }
  const victim = cavalry.soldiers[0];
  engine.projectiles.forEach((projectile, index) => {
    projectile.ttl = 0;
    projectile.hit = index === 0;
    projectile.targetSoldierId = victim.id;
  });
  const updateProjectiles = (
    engine as unknown as { updateProjectiles: (dt: number) => void }
  ).updateProjectiles.bind(engine);
  updateProjectiles(1 / 30);

  assert.equal(cavalry.chargeResolved, true);
  assert.equal(cavalry.mode, "拉开距离");
  assert.ok(cavalry.retreatTimer >= 1.4);
  assert.ok(
    cavalry.soldiers.every(
      (rider) =>
        rider.movingTime === 0 &&
        rider.impactReadyUntil === 0 &&
        rider.impactSpeed === 0,
    ),
  );
});

test("战鼓光环提高命中且不叠加，并实际影响士气、体力与一次重整", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("archer", "drum-ally"),
      armyItem("warDrum", "drum-one"),
      armyItem("warDrum", "drum-two"),
    ],
    enemyArmy: [armyItem("swordShield", "drum-target")],
    seed: 318,
    allowEnemyDeployment: false,
  });
  const [archers, firstDrum, secondDrum, target] = engine.regiments;
  const relocate = (regiment: typeof archers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(archers, 800, 600);
  relocate(firstDrum, 800, 700);
  relocate(secondDrum, 900, 700);
  relocate(target, 800, 300);
  archers.targetId = target.id;
  engine.selectedId = archers.id;

  const doubleDrumView = engine.getSelection()!;
  assert.equal(engine.hasWarDrumSupport(archers), true);
  assert.equal(doubleDrumView.supportAccuracyBonus, WAR_DRUM_ACCURACY_BONUS);
  assert.equal(doubleDrumView.hitChance, 54);

  secondDrum.x = 20;
  secondDrum.y = 20;
  assert.equal(engine.getSelection()!.hitChance, 54);
  firstDrum.x = 20;
  firstDrum.y = 20;
  assert.equal(engine.hasWarDrumSupport(archers), false);
  assert.equal(engine.getSelection()!.supportAccuracyBonus, 0);
  assert.equal(engine.getSelection()!.hitChance, 48);

  const internals = engine as unknown as {
    updateStamina: (regiment: typeof archers, dt: number) => void;
    applyDamage: (
      regiment: typeof archers,
      soldier: (typeof archers.soldiers)[number],
      damage: number,
    ) => void;
    tryWarDrumRally: (drum: typeof firstDrum) => void;
  };
  const staminaSoldier = archers.soldiers[0];
  engine.elapsed = 10;
  staminaSoldier.stamina = 0;
  staminaSoldier.velocityX = 0;
  staminaSoldier.velocityY = 0;
  staminaSoldier.lastAttackAt = -100;
  internals.updateStamina(archers, 1);
  const unsupportedRecovery = staminaSoldier.stamina;
  assert.ok(
    Math.abs(
      unsupportedRecovery - 5.1 * STAMINA_RECOVERY_MULTIPLIER,
    ) < 0.0001,
  );

  firstDrum.x = 800;
  firstDrum.y = 700;
  staminaSoldier.stamina = 0;
  internals.updateStamina(archers, 1);
  assert.ok(
    Math.abs(
      staminaSoldier.stamina -
        (unsupportedRecovery * WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER +
          WAR_DRUM_STAMINA_REGEN_PER_SECOND),
    ) < 0.0001,
  );

  archers.morale = 60;
  internals.applyDamage(archers, archers.soldiers[1], 20);
  const supportedMoraleLoss = 60 - archers.morale;
  firstDrum.x = 20;
  firstDrum.y = 20;
  archers.morale = 60;
  internals.applyDamage(archers, archers.soldiers[2], 20);
  const unsupportedMoraleLoss = 60 - archers.morale;
  assert.ok(
    Math.abs(
      supportedMoraleLoss -
        unsupportedMoraleLoss * WAR_DRUM_MORALE_LOSS_MULTIPLIER,
    ) < 0.0001,
  );

  firstDrum.x = 800;
  firstDrum.y = 700;
  firstDrum.skillUses = 0;
  archers.mode = "溃逃";
  archers.morale = 0;
  archers.routedAt = 5;
  for (const soldier of archers.soldiers) soldier.routed = true;
  internals.tryWarDrumRally(firstDrum);
  assert.equal(firstDrum.skillUses, 1);
  assert.equal(archers.mode, "重整");
  assert.equal(archers.morale, archers.maxMorale * 0.3);
  assert.ok(archers.soldiers.every((soldier) => !soldier.routed));
  assert.match(engine.notices.at(-1)?.text ?? "", /战鼓重整|恢复 30% 士气/);

  archers.mode = "溃逃";
  archers.morale = 0;
  for (const soldier of archers.soldiers) soldier.routed = true;
  internals.tryWarDrumRally(firstDrum);
  assert.equal(archers.morale, 0, "同一支战鼓每场只能重整一次");
});

test("友军在战鼓范围内溃逃时会自动重整并生成醒目提示", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "auto-drum-rally-ally"),
      armyItem("warDrum", "auto-drum-rally-source"),
    ],
    enemyArmy: [armyItem("swordShield", "auto-drum-rally-target")],
    seed: 325,
    allowEnemyDeployment: false,
  });
  const [allies, drum] = engine.regiments;
  const relocate = (regiment: typeof allies, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(allies, 800, 600);
  relocate(drum, 800, 700);
  for (const soldier of allies.soldiers.slice(
    Math.ceil(allies.soldiers.length * 0.25),
  )) {
    soldier.alive = false;
    soldier.hp = 0;
  }
  allies.casualtyRoutTriggered = true;
  allies.morale = 0;

  engine.startBattle();
  for (let step = 0; step < 3 && drum.skillUses === 0; step += 1) {
    engine.update(1 / 30);
  }

  assert.equal(drum.skillUses, 1);
  assert.equal(allies.mode, "重整");
  assert.ok(allies.morale >= allies.maxMorale * 0.3);
  assert.ok(allies.morale < allies.maxMorale * 0.31);
  assert.ok(allies.soldiers.filter((soldier) => soldier.alive).every(
    (soldier) => !soldier.routed,
  ));
  assert.match(engine.notices.at(-1)?.text ?? "", /战鼓重整/);
});

test("战鼓会在近敌逼迫时提前高速撤离并保持存活", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "drum-screen"),
      armyItem("warDrum", "drum-retreat"),
    ],
    enemyArmy: [armyItem("swordShield", "drum-pursuer")],
    seed: 321,
    allowEnemyDeployment: false,
  });
  const frontline = engine.regiments.find(
    (regiment) => regiment.item.id === "drum-screen",
  )!;
  const drum = engine.regiments.find(
    (regiment) => regiment.item.id === "drum-retreat",
  )!;
  const pursuer = engine.regiments.find(
    (regiment) => regiment.item.id === "drum-pursuer",
  )!;
  const relocate = (regiment: typeof drum, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(frontline, 800, 760);
  relocate(drum, 800, 640);
  relocate(pursuer, 800, 500);
  const start = { x: drum.x, y: drum.y };

  engine.startBattle();
  engine.update(1 / 30);
  assert.equal(drum.mode, "战鼓支援");
  assert.ok(drum.speedNow > UNITS.swordShield.speed);
  for (let index = 0; index < 300; index += 1) engine.update(1 / 30);

  assert.ok(drum.soldiers.some((soldier) => soldier.alive));
  assert.ok(Math.hypot(drum.x - start.x, drum.y - start.y) > 100);
});

test("战鼓会在安全候选位置中优先选择覆盖最多友军士兵的位置", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "coverage-left"),
      armyItem("swordShield", "coverage-right"),
      armyItem("warDrum", "coverage-drum"),
    ],
    enemyArmy: [armyItem("swordShield", "coverage-threat")],
    seed: 326,
    allowEnemyDeployment: false,
  });
  const [left, right, drum, threat] = engine.regiments;
  const relocate = (regiment: typeof drum, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(left, 660, 700);
  relocate(right, 940, 700);
  relocate(drum, 300, 1100);
  relocate(threat, 800, 500);

  const choice = (
    engine as unknown as {
      warDrumSupportPosition: (
        source: typeof drum,
        allies: typeof engine.regiments,
        enemies: typeof engine.regiments,
      ) => {
        point: { x: number; y: number };
        coveredSoldiers: number;
        safety: number;
      };
    }
  ).warDrumSupportPosition(drum, [left, right], [threat]);

  assert.ok(choice);
  assert.equal(
    choice.coveredSoldiers,
    left.soldiers.length + right.soldiers.length,
  );
  assert.ok(choice.safety >= WAR_DRUM_SAFE_DISTANCE);
  assert.ok(Math.hypot(choice.point.x - drum.x, choice.point.y - drum.y) > 100);
});

test("战鼓结算会单独记录覆盖、体力恢复、士气保护与重整贡献", () => {
  let result: BattleResult | undefined;
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "report-ally"),
      armyItem("warDrum", "report-drum"),
    ],
    enemyArmy: [armyItem("swordShield", "report-target")],
    seed: 327,
    allowEnemyDeployment: false,
    onEnd: (battleResult) => {
      result = battleResult;
    },
  });
  const [ally, drum, target] = engine.regiments;
  const relocate = (regiment: typeof drum, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(ally, 800, 700);
  relocate(drum, 800, 900);
  relocate(target, 800, 300);
  const internals = engine as unknown as {
    updateWarDrumCoverage: (dt: number) => void;
    updateStamina: (regiment: typeof ally, dt: number) => void;
    applyDamage: (
      regiment: typeof ally,
      soldier: (typeof ally.soldiers)[number],
      damage: number,
      sourceRegiment?: typeof ally,
      sourceSoldier?: (typeof ally.soldiers)[number],
      impactAngle?: number,
      kind?: "melee",
    ) => void;
    checkEnd: () => void;
  };

  engine.startBattle();
  engine.elapsed = 10;
  internals.updateWarDrumCoverage(2);
  ally.soldiers[0].stamina = 0;
  ally.soldiers[0].lastAttackAt = -100;
  internals.updateStamina(ally, 1);
  ally.morale = 60;
  internals.applyDamage(ally, ally.soldiers[1], 60);
  for (const soldier of target.soldiers) {
    internals.applyDamage(
      target,
      soldier,
      10_000,
      ally,
      ally.soldiers[0],
      0,
      "melee",
    );
  }
  internals.checkEnd();

  assert.ok(result);
  const report = result.regiments.find((regiment) => regiment.id === drum.id);
  assert.ok(report?.warDrumEffect);
  assert.ok(report.warDrumEffect.coveredSoldierSeconds >= ally.soldiers.length * 2);
  assert.equal(report.warDrumEffect.peakCoveredSoldiers, ally.soldiers.length);
  assert.equal(report.warDrumEffect.supportedRegiments, 1);
  assert.equal(report.warDrumEffect.accuracyHits, 0);
  assert.equal(report.warDrumEffect.accuracyDamage, 0);
  assert.equal(report.warDrumEffect.accuracyKills, 0);
  assert.ok(report.warDrumEffect.staminaRestored > 0);
  assert.ok(report.warDrumEffect.moralePreserved > 0);
  assert.equal(report.warDrumEffect.rallies, 0);
});

test("战鼓提高命中率促成的真实伤害会单独归因到战鼓", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "accuracy-ally"),
      armyItem("warDrum", "accuracy-drum"),
    ],
    enemyArmy: [armyItem("swordShield", "accuracy-target")],
    seed: 328,
    allowEnemyDeployment: false,
  });
  const [allies, drum, target] = engine.regiments;
  const relocate = (regiment: typeof allies, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(allies, 700, 600);
  relocate(drum, 700, 680);
  relocate(target, 740, 600);

  const attacker = allies.soldiers.find((soldier) => !soldier.isCommander)!;
  const defender = target.soldiers.find((soldier) => !soldier.isCommander)!;
  attacker.x = 700;
  attacker.y = 600;
  attacker.stamina = attacker.maxStamina;
  attacker.movingTime = 0;
  attacker.impactReadyUntil = 0;
  defender.x = 740;
  defender.y = 600;
  defender.facing = Math.PI;

  const baseHitChance = calculatedHitChance(
    UNITS.swordShield.accuracy * allies.statMultiplier,
    UNITS.swordShield.evasion * target.statMultiplier,
  );
  const hitRoll = baseHitChance + WAR_DRUM_ACCURACY_BONUS / 2;
  const hpBefore = defender.hp;
  const internals = engine as unknown as {
    random: { next: () => number };
    meleeAttack: (
      attackerRegiment: typeof allies,
      attackerSoldier: typeof attacker,
      defenderRegiment: typeof target,
      defenderSoldier: typeof defender,
    ) => void;
  };
  internals.random = { next: () => hitRoll / 100 };
  internals.meleeAttack(allies, attacker, target, defender);

  const attributedDamage = hpBefore - defender.hp;
  assert.ok(attributedDamage > 0);
  assert.equal(drum.warDrumAccuracyHits, 1);
  assert.ok(
    Math.abs(drum.warDrumAccuracyDamage - attributedDamage) < 0.0001,
  );
  assert.equal(drum.warDrumAccuracyKills, 0);
});

test("战鼓光环按士兵位置生效，并让接战中的士兵缓慢恢复体力", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "drum-split-ally"),
      armyItem("warDrum", "drum-split-source"),
    ],
    enemyArmy: [armyItem("swordShield", "drum-split-target")],
    seed: 322,
    allowEnemyDeployment: false,
  });
  const [allies, drum] = engine.regiments;
  const inside = allies.soldiers[0];
  const outside = allies.soldiers[1];
  drum.x = 800;
  drum.y = 600;
  inside.x = 800;
  inside.y = 600 - WAR_DRUM_AURA_RADIUS + 2;
  outside.x = 800;
  outside.y = 600 - WAR_DRUM_AURA_RADIUS - 2;

  assert.equal(engine.hasWarDrumSupport(allies, inside), true);
  assert.equal(engine.hasWarDrumSupport(allies, outside), false);
  const supportBonuses = engine as unknown as {
    warDrumDamageBonus: (
      regiment: typeof allies,
      soldier: typeof inside,
    ) => number;
    warDrumArmorPierceBonus: (
      regiment: typeof allies,
      soldier: typeof inside,
    ) => number;
  };
  assert.equal(
    supportBonuses.warDrumDamageBonus(allies, inside),
    WAR_DRUM_DAMAGE_BONUS,
  );
  assert.equal(supportBonuses.warDrumDamageBonus(allies, outside), 0);
  assert.equal(
    supportBonuses.warDrumArmorPierceBonus(allies, inside),
    WAR_DRUM_ARMOR_PIERCE_BONUS,
  );
  assert.equal(supportBonuses.warDrumArmorPierceBonus(allies, outside), 0);

  engine.elapsed = 10;
  inside.stamina = 0;
  outside.stamina = 0;
  inside.velocityX = 0;
  inside.velocityY = 0;
  outside.velocityX = 0;
  outside.velocityY = 0;
  inside.lastAttackAt = 10;
  outside.lastAttackAt = 10;
  (
    engine as unknown as {
      updateStamina: (regiment: typeof allies, dt: number) => void;
    }
  ).updateStamina(allies, 1);

  assert.ok(inside.stamina > 0, "光环内士兵接战时仍应缓慢恢复体力");
  assert.equal(outside.stamina, 0, "同军团但位于光环外的士兵不应恢复体力");
});

test("战鼓为范围内士兵的远程攻击增加两点伤害和破甲", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("archer", "drum-offense-ally"),
      armyItem("warDrum", "drum-offense-source"),
    ],
    enemyArmy: [armyItem("swordShield", "drum-offense-target")],
    seed: 324,
    allowEnemyDeployment: false,
  });
  const [archers, drum, target] = engine.regiments;
  const relocate = (regiment: typeof archers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(archers, 800, 600);
  relocate(drum, 800, 700);
  relocate(target, 800, 380);
  for (const soldier of archers.soldiers.slice(1)) soldier.alive = false;
  const shooter = archers.soldiers[0];
  shooter.stamina = shooter.maxStamina;
  shooter.ammo = 1;
  archers.ammo = 1;

  const fired = (
    engine as unknown as {
      fireVolley: (
        regiment: typeof archers,
        targetRegiment: typeof target,
        accuracyModifier: number,
        damageMultiplier: number,
        maxArrows: number,
        allShooters: boolean,
      ) => number;
    }
  ).fireVolley(archers, target, 0, 1, 1, true);

  assert.equal(fired, 1);
  const combatFatigue = 0.72 + (shooter.stamina / shooter.maxStamina) * 0.28;
  assert.ok(
    Math.abs(
      engine.projectiles[0].damage -
        (UNITS.archer.rangedDamage! + WAR_DRUM_DAMAGE_BONUS) *
          combatFatigue,
    ) < 0.0001,
  );
  assert.equal(
    engine.projectiles[0].armorPierce,
    UNITS.archer.armorPierce + WAR_DRUM_ARMOR_PIERCE_BONUS,
  );
  assert.equal(engine.projectiles[0].warDrumId, drum.id);
});

test("满编步行弓兵齐射时所有有箭射手都会参与，普通齐射不进入关键战报", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("archer", "full-volley")],
    enemyArmy: [armyItem("swordShield", "full-volley-target")],
    seed: 325,
    allowEnemyDeployment: false,
  });
  const [archers, target] = engine.regiments;
  const relocate = (regiment: typeof archers, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(archers, 800, 600);
  relocate(target, 800, 380);

  const fired = (
    engine as unknown as {
      fireVolley: (
        regiment: typeof archers,
        targetRegiment: typeof target,
      ) => number;
    }
  ).fireVolley(archers, target);

  assert.equal(fired, UNITS.archer.soldiers);
  assert.equal(engine.projectiles.length, UNITS.archer.soldiers);
  assert.ok(archers.soldiers.every((soldier) => soldier.shotsFired === 1));
  assert.equal(engine.battleEvents.length, 0);
});

test("战鼓成为最后一支友军时会停止撤退并近战反击", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("warDrum", "last-drum")],
    enemyArmy: [armyItem("swordShield", "last-drum-target")],
    seed: 323,
    allowEnemyDeployment: false,
  });
  const [drum, target] = engine.regiments;
  const relocate = (regiment: typeof drum, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(drum, 800, 640);
  relocate(target, 800, 605);

  engine.startBattle();
  for (let index = 0; index < 60; index += 1) engine.update(1 / 30);

  assert.equal(drum.mode, "接战");
  assert.ok(
    drum.soldiers.some((soldier) => soldier.attackAttempts > 0),
    "最后的战鼓兵应该实际发起近战攻击",
  );
});

test("两种新兵种会随混合军团推进并实际参与战斗", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("swordShield", "new-unit-front"),
      armyItem("skirmisher", "new-unit-skirmisher"),
      armyItem("warDrum", "new-unit-drum"),
    ],
    enemyArmy: [
      armyItem("swordShield", "new-unit-target-front"),
      armyItem("cavalry", "new-unit-target-cavalry"),
      armyItem("archer", "new-unit-target-archer"),
    ],
    seed: 319,
    allowEnemyDeployment: false,
  });
  const skirmishers = engine.regiments.find(
    (regiment) => regiment.type === "skirmisher",
  )!;
  const drum = engine.regiments.find(
    (regiment) => regiment.type === "warDrum",
  )!;
  const drumStart = { x: drum.x, y: drum.y };
  engine.startBattle();
  for (let index = 0; index < 1800; index += 1) engine.update(1 / 30);

  assert.ok(skirmishers.soldiers.some((soldier) => soldier.shotsFired > 0));
  assert.ok(skirmishers.damageDealt > 0);
  assert.ok(Math.hypot(drum.x - drumStart.x, drum.y - drumStart.y) > 20);
  assert.notEqual(drum.mode, "部署");
});

test("弩炮可在部署时调位，开战后固定射击且没有近战退路", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("ballista", "ballista")],
    enemyArmy: [armyItem("swordShield", "ballista-target")],
    seed: 911,
    allowEnemyDeployment: false,
  });
  const ballista = engine.regiments.find(
    (regiment) => regiment.type === "ballista",
  )!;
  const target = engine.regiments.find(
    (regiment) => regiment.team === "enemy",
  )!;
  const relocate = (regiment: typeof ballista, x: number, y: number) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };

  const deployment = MAPS.openPlain.playerDeployment;
  assert.equal(
    engine.moveFormation(ballista, {
      x: deployment.x + deployment.width / 2,
      y: deployment.y + deployment.height / 2,
    }),
    true,
  );
  relocate(target, ballista.x, ballista.y - 500);
  const deployedAt = { x: ballista.x, y: ballista.y };
  const targetHpBefore = target.soldiers.reduce((sum, soldier) => sum + soldier.hp, 0);

  engine.startBattle();
  assert.equal(engine.issueMoveOrder(ballista.id, { x: 920, y: 760 }), false);
  assert.equal(engine.setFormation(ballista.id, "loose"), false);
  for (let index = 0; index < 30 * 10; index += 1) engine.update(1 / 30);

  const targetHpAfter = target.soldiers.reduce((sum, soldier) => sum + soldier.hp, 0);
  assert.equal(ballista.x, deployedAt.x);
  assert.equal(ballista.y, deployedAt.y);
  assert.ok(ballista.soldiers.some((soldier) => soldier.shotsFired > 0));
  assert.ok(targetHpAfter < targetHpBefore, "重弩应该造成实际伤害");
  assert.equal(
    ballista.soldiers.reduce((sum, soldier) => sum + soldier.attackAttempts, 0),
    ballista.soldiers.reduce((sum, soldier) => sum + soldier.shotsFired, 0),
    "弩炮不应发起任何近战攻击",
  );
});

test("弩炮弹尽后原地整备，并让命中的重弩贯穿第二名敌兵", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("ballista", "reload-ballista")],
    enemyArmy: [
      armyItem("cavalry", "bolt-cavalry"),
      armyItem("swordShield", "bolt-second"),
    ],
    seed: 912,
    allowEnemyDeployment: false,
  });
  const ballista = engine.regiments.find(
    (regiment) => regiment.type === "ballista",
  )!;
  const cavalry = engine.regiments.find(
    (regiment) => regiment.type === "cavalry",
  )!;
  const second = engine.regiments.find(
    (regiment) =>
      regiment.team === "enemy" && regiment.type === "swordShield",
  )!;
  const relocate = (regiment: typeof ballista, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier) => {
      soldier.x = x;
      soldier.y = y;
    });
  };
  relocate(ballista, 800, 800);
  relocate(cavalry, 800, 470);
  relocate(second, 800, 360);
  cavalry.mode = "推进";
  cavalry.soldiers.forEach((soldier) => {
    soldier.movingTime = 3;
    soldier.impactReadyUntil = 20;
  });
  const secondHpBefore = second.soldiers.reduce(
    (sum, soldier) => sum + soldier.hp,
    0,
  );

  engine.startBattle();
  const internals = engine as unknown as {
    fireVolley: (source: typeof ballista, target: typeof cavalry) => number;
    updateBallista: (
      source: typeof ballista,
      target: typeof cavalry,
      dt: number,
    ) => void;
  };
  const fired = internals.fireVolley(ballista, cavalry);
  engine.projectiles.forEach((projectile) => {
    projectile.hit = true;
  });
  for (let step = 0; step < 45; step += 1) engine.update(1 / 30);

  assert.ok(fired > 0);
  assert.ok(
    second.soldiers.reduce((sum, soldier) => sum + soldier.hp, 0) <
      secondHpBefore,
    "重弩应贯穿首名命中者并伤害其身后的第二名敌兵",
  );
  assert.equal(cavalry.chargeResolved, true);
  assert.ok(cavalry.soldiers.some((soldier) => soldier.knockedUntil > 0));

  ballista.ammo = 0;
  ballista.soldiers.forEach((soldier) => {
    soldier.ammo = 0;
  });
  ballista.shotTimer = 0;
  internals.updateBallista(ballista, cavalry, 0.1);
  internals.updateBallista(ballista, cavalry, BALLISTA_RELOAD_DURATION - 1);
  assert.equal(ballista.mode, "重装弩矢");
  assert.equal(ballista.ammo, 0);
  internals.updateBallista(ballista, cavalry, 1.2);
  assert.equal(ballista.ammo, UNITS.ballista.ammo! * UNITS.ballista.soldiers);
  assert.ok(ballista.soldiers.every((soldier) => soldier.ammo === UNITS.ballista.ammo));
});

test("套索骑兵逐人套取最近的不同目标，隔离前不近战且隔离后各自处决", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-execution")],
    enemyArmy: [armyItem("swordShield", "lasso-victim")],
    seed: 913,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find(
    (regiment) => regiment.type === "lassoCavalry",
  )!;
  const enemy = engine.regiments.find(
    (regiment) => regiment.team === "enemy",
  )!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 710);
  relocate(enemy, 800, 590);
  const availableTargets = [...enemy.soldiers];
  const expectedTargets = new Map<number, number>();
  for (const rider of lasso.soldiers) {
    const nearest = availableTargets
      .map((soldier) => ({
        soldier,
        distance: Math.hypot(rider.x - soldier.x, rider.y - soldier.y),
      }))
      .filter((candidate) => candidate.distance <= LASSO_CAST_RANGE)
      .sort((first, second) => first.distance - second.distance)[0];
    if (!nearest) continue;
    expectedTargets.set(rider.id, nearest.soldier.id);
    availableTargets.splice(availableTargets.indexOf(nearest.soldier), 1);
  }

  engine.startBattle();
  engine.update(1 / 30);
  const activeRiders = lasso.soldiers.filter(
    (soldier) => soldier.lassoTargetSoldierId,
  );
  const targetIds = activeRiders.map((soldier) => soldier.lassoTargetSoldierId!);
  assert.equal(activeRiders.length, expectedTargets.size);
  assert.equal(new Set(targetIds).size, targetIds.length, "每个目标只能有一根套索");
  for (const rider of activeRiders) {
    assert.equal(
      rider.lassoTargetSoldierId,
      expectedTargets.get(rider.id),
      "每名骑兵都应选择当时尚未被控制的最近敌兵",
    );
    const target = engine.soldiers.find(
      (soldier) => soldier.id === rider.lassoTargetSoldierId,
    )!;
    assert.equal(target.lassoedBySoldierId, rider.id);
  }
  assert.equal(lasso.mode, "套索脱离");
  assert.equal(lasso.lassoCaptures, activeRiders.length);
  assert.ok(activeRiders.every((rider) => rider.ammo === 5));
  assert.equal(lasso.ammo, activeRiders.length * 5);
  assert.equal(lasso.lassoCooldownUntil, 0);
  const regimentYBefore = lasso.y;
  const riderYBefore = new Map(
    activeRiders.map((rider) => [rider.id, rider.y]),
  );

  for (let step = 0; step < 36; step += 1) engine.update(1 / 30);
  assert.ok(
    activeRiders.every((rider) => rider.y > riderYBefore.get(rider.id)! + 45),
    "命中的骑兵应该各自朝敌方阵型的反方向快速脱离",
  );
  assert.ok(
    Math.abs(lasso.y - regimentYBefore) < 20,
    "个体拖拽不能直接移动整个兵团锚点",
  );
  assert.equal(
    lasso.soldiers.reduce((sum, soldier) => sum + soldier.attackAttempts, 0),
    0,
    "目标尚未隔离时不得主动近战",
  );

  for (let step = 0; step < 120; step += 1) engine.update(1 / 30);
  assert.ok(
    lasso.soldiers.some((soldier) => soldier.attackAttempts > 0),
    "没有友军时，持绳骑兵应攻击自己已经拖离阵型的目标",
  );
  const capturesBeforeSecondRound = lasso.lassoCaptures;
  for (let step = 0; step < 330; step += 1) engine.update(1 / 30);
  assert.ok(
    lasso.lassoCaptures > capturesBeforeSecondRound,
    "目标死亡或套索流程到期后应继续寻找新的预留目标",
  );
});

test("只有一名骑兵命中时仅该骑兵撤离，其余七人不会跟着后退", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-independent")],
    enemyArmy: [armyItem("swordShield", "lasso-independent-victim")],
    seed: 919,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 710);
  relocate(enemy, 800, 590);
  lasso.soldiers.slice(1).forEach((rider) => {
    rider.ammo = 0;
  });
  const activeRider = lasso.soldiers[0];
  const idleRiders = lasso.soldiers.slice(1);
  const activeYBefore = activeRider.y;
  const idleYBefore = idleRiders.map((rider) => rider.y);
  const regimentYBefore = lasso.y;

  engine.startBattle();
  engine.update(1 / 30);
  assert.ok(activeRider.lassoTargetSoldierId);
  for (let step = 0; step < 36; step += 1) engine.update(1 / 30);

  assert.ok(activeRider.y > activeYBefore + 45);
  assert.ok(
    idleRiders.every(
      (rider, index) => Math.abs(rider.y - idleYBefore[index]) < 20,
    ),
  );
  assert.ok(Math.abs(lasso.y - regimentYBefore) < 20);
});

test("只有一个敌兵先进入射程时，其余骑兵会预留不同目标而非排队套同一人", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-reservations")],
    enemyArmy: [armyItem("swordShield", "lasso-reservations-victim")],
    seed: 920,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 830);
  relocate(enemy, 800, 590);
  const exposed = enemy.soldiers[0];
  exposed.x = lasso.soldiers[0].x;
  exposed.y = 620;

  engine.startBattle();
  engine.update(1 / 30);

  const active = lasso.soldiers.filter((rider) => rider.lassoTargetSoldierId);
  const pursuing = lasso.soldiers.filter((rider) => rider.lassoPursuitSoldierId);
  assert.equal(active.length, 1);
  assert.equal(active[0].lassoTargetSoldierId, exposed.id);
  const reservedIds = pursuing.map((rider) => rider.lassoPursuitSoldierId!);
  assert.equal(new Set(reservedIds).size, reservedIds.length);
  assert.ok(reservedIds.every((id) => id !== exposed.id));

  const exposedOwners = new Set<number>();
  for (let step = 0; step < 180; step += 1) {
    engine.update(1 / 30);
    if (exposed.lassoedBySoldierId !== undefined) {
      exposedOwners.add(exposed.lassoedBySoldierId);
    }
  }
  assert.equal(exposedOwners.size, 1, "同一批追猎中不能依次换人重复套外沿目标");
});

test("套索仍有储备时拒绝近战，全部耗尽后才允许接敌", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-ammo")],
    enemyArmy: [armyItem("swordShield", "lasso-ammo-victim")],
    seed: 918,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 625);
  relocate(enemy, 800, 590);
  lasso.soldiers.forEach((rider) => {
    rider.ammo = 0;
  });
  lasso.ammo = 0;

  engine.startBattle();
  for (let step = 0; step < 90; step += 1) engine.update(1 / 30);

  assert.equal(lasso.ammo, 0);
  assert.ok(
    lasso.soldiers.some((soldier) => soldier.attackAttempts > 0),
    "全团套索耗尽后才允许使用低数值近战",
  );
});

test("套索骑兵先反向脱离，再把目标押送给近战友军补刀", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("lassoCavalry", "lasso-delivery"),
      armyItem("swordShield", "lasso-support"),
    ],
    enemyArmy: [armyItem("greatsword", "lasso-delivery-victim")],
    seed: 914,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find(
    (regiment) => regiment.type === "lassoCavalry",
  )!;
  const support = engine.regiments.find(
    (regiment) => regiment.type === "swordShield",
  )!;
  const enemy = engine.regiments.find(
    (regiment) => regiment.team === "enemy",
  )!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 710);
  relocate(enemy, 800, 590);
  relocate(support, 800, 930);

  engine.startBattle();
  engine.update(1 / 30);
  const capturedIds = lasso.soldiers
    .map((soldier) => soldier.lassoTargetSoldierId)
    .filter((id): id is number => Boolean(id));
  const captured = engine.soldiers.find(
    (soldier) => soldier.id === lasso.lassoTargetSoldierId,
  )!;
  assert.ok(captured);
  const supportSoldier = support.soldiers.reduce((nearest, soldier) =>
    Math.hypot(soldier.x - captured.x, soldier.y - captured.y) <
    Math.hypot(nearest.x - captured.x, nearest.y - captured.y)
      ? soldier
      : nearest,
  );
  const distanceBefore = Math.hypot(
    captured.x - supportSoldier.x,
    captured.y - supportSoldier.y,
  );

  for (let step = 0; step < 150; step += 1) engine.update(1 / 30);

  const distanceAfter = Math.hypot(
    captured.x - supportSoldier.x,
    captured.y - supportSoldier.y,
  );
  assert.ok(
    !captured.alive || distanceAfter < distanceBefore - 35,
    "目标应该被对应骑兵快速拖入友军身边",
  );
  assert.equal(
    lasso.soldiers.reduce(
      (sum, soldier) => sum + soldier.attackAttempts,
      0,
    ),
    0,
    "押送模式下套索骑兵不应抢先处决",
  );
  assert.ok(
    support.soldiers.some((soldier) => soldier.attackAttempts > 0),
    "接应的近战友军应该补刀",
  );
  assert.ok(
    capturedIds.some((id) => {
      const soldier = engine.soldiers.find((candidate) => candidate.id === id)!;
      return !soldier.alive || soldier.hp < soldier.maxHp;
    }),
    "被押送的一批目标中应该有人受到友军攻击",
  );
});

test("套索骑兵能在旧射程之外先手套住敌兵", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-range")],
    enemyArmy: [armyItem("swordShield", "lasso-range-victim")],
    seed: 915,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 790);
  relocate(enemy, 800, 590);
  const nearestBefore = Math.min(
    ...lasso.soldiers.flatMap((rider) =>
      enemy.soldiers.map((soldier) => Math.hypot(rider.x - soldier.x, rider.y - soldier.y)),
    ),
  );
  assert.ok(
    nearestBefore > 145 && nearestBefore <= LASSO_CAST_RANGE,
    `测试摆位的最近距离应落在新旧射程之间，实际为 ${nearestBefore}`,
  );

  engine.startBattle();
  engine.update(1 / 30);

  assert.ok(lasso.lassoTargetSoldierId, "新射程内应该在进入旧射程前成功出手");
  assert.equal(lasso.mode, "套索脱离");
});

test("两个套索兵团也不会让任何两名骑兵叠加控制同一敌兵", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("lassoCavalry", "lasso-owner-a"),
      armyItem("lassoCavalry", "lasso-owner-b"),
    ],
    enemyArmy: [armyItem("swordShield", "lasso-shared-victim")],
    seed: 916,
    allowEnemyDeployment: false,
  });
  const lassos = engine.regiments.filter((regiment) => regiment.team === "player");
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lassos[0], 730, 760);
  relocate(lassos[1], 870, 760);
  relocate(enemy, 800, 590);

  engine.startBattle();
  engine.update(1 / 30);

  const activeRiders = lassos.flatMap((regiment) =>
    regiment.soldiers.filter((soldier) => soldier.lassoTargetSoldierId),
  );
  const targetIds = activeRiders.map((rider) => rider.lassoTargetSoldierId!);
  assert.ok(activeRiders.length > 1);
  assert.equal(new Set(targetIds).size, targetIds.length);
  for (const rider of activeRiders) {
    const target = engine.soldiers.find(
      (soldier) => soldier.id === rider.lassoTargetSoldierId,
    )!;
    assert.equal(target.lassoedBySoldierId, rider.id);
  }
});

test("只有一个目标时第二个套索兵团不会抢夺或刷新归属", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("lassoCavalry", "lasso-single-a"),
      armyItem("lassoCavalry", "lasso-single-b"),
    ],
    enemyArmy: [armyItem("swordShield", "lasso-single-victim")],
    seed: 917,
    allowEnemyDeployment: false,
  });
  const lassos = engine.regiments.filter((regiment) => regiment.team === "player");
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  enemy.soldiers.slice(1).forEach((soldier) => {
    soldier.alive = false;
    soldier.hp = 0;
  });
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lassos[0], 730, 760);
  relocate(lassos[1], 870, 760);
  relocate(enemy, 800, 590);

  engine.startBattle();
  engine.update(1 / 30);

  const owners = lassos.flatMap((regiment) =>
    regiment.soldiers.filter((soldier) => soldier.lassoTargetSoldierId),
  );
  assert.equal(owners.length, 1);
  assert.equal(enemy.soldiers[0].lassoedBySoldierId, owners[0].id);
  assert.equal(enemy.soldiers[0].lassoedByRegimentId, owners[0].regimentId);
  assert.equal(lassos.reduce((sum, regiment) => sum + regiment.lassoCaptures, 0), 1);
});

test("失效的套索预留会被清除并重新分配，不会让全员原地停滞", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-stale-pursuit")],
    enemyArmy: [
      armyItem("swordShield", "lasso-stale-primary"),
      armyItem("archer", "lasso-stale-secondary"),
    ],
    seed: 921,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
  const enemies = engine.regiments.filter((regiment) => regiment.team === "enemy");
  const relocate = (regiment: Regiment, x: number, y: number) => {
    regiment.x = x;
    regiment.y = y;
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  };
  relocate(lasso, 800, 860);
  relocate(enemies[0], 420, 590);
  relocate(enemies[1], 800, 590);
  lasso.soldiers.forEach((rider) => {
    rider.lassoPursuitSoldierId = 999_999;
  });
  const starts = new Map(lasso.soldiers.map((rider) => [rider.id, { x: rider.x, y: rider.y }]));

  engine.startBattle();
  engine.update(1 / 30);

  assert.ok(
    lasso.soldiers.every((rider) => rider.lassoPursuitSoldierId !== 999_999),
    "不存在的预留目标必须当帧清除",
  );
  assert.ok(
    lasso.soldiers.some(
      (rider) => rider.lassoPursuitSoldierId || rider.lassoTargetSoldierId,
    ),
    "骑手应改为追猎其他兵团中的最近有效敌兵",
  );
  for (let step = 0; step < 30; step += 1) engine.update(1 / 30);
  assert.ok(
    lasso.soldiers.some((rider) => {
      const start = starts.get(rider.id)!;
      return Math.hypot(rider.x - start.x, rider.y - start.y) > 20;
    }),
    "重新分配后至少一名骑手应继续行动",
  );
});

test("每名套索骑兵完成一次流程后独立冷却五秒", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("lassoCavalry", "lasso-cooldown")],
    enemyArmy: [armyItem("swordShield", "lasso-cooldown-victim")],
    seed: 922,
    allowEnemyDeployment: false,
  });
  const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
  const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
  lasso.x = 800;
  lasso.y = 710;
  enemy.x = 800;
  enemy.y = 590;
  for (const regiment of [lasso, enemy]) {
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  }
  lasso.soldiers.slice(1).forEach((rider) => {
    rider.ammo = 0;
  });
  const rider = lasso.soldiers[0];
  engine.startBattle();
  engine.update(1 / 30);
  assert.ok(rider.lassoTargetSoldierId);
  const captures = lasso.lassoCaptures;
  const internals = engine as unknown as {
    releaseLassoRider: (soldier: Regiment["soldiers"][number]) => void;
  };
  internals.releaseLassoRider(rider);
  assert.ok(rider.lassoCooldownUntil >= 5);

  for (let step = 0; step < 149; step += 1) engine.update(1 / 30);
  assert.equal(lasso.lassoCaptures, captures, "五秒内不能再次抛出套索");
  assert.equal(rider.lassoTargetSoldierId, undefined);

  const nearest = enemy.soldiers.find((soldier) => soldier.alive)!;
  nearest.x = rider.x;
  nearest.y = rider.y - 80;
  for (let step = 0; step < 4; step += 1) engine.update(1 / 30);
  assert.ok(lasso.lassoCaptures > captures, "冷却结束后应恢复套索追猎");
});

test("套中骑兵时持绳者和目标都比拖拽步兵更慢", () => {
  const measureTow = (targetType: "swordShield" | "cavalry") => {
    const engine = new BattleEngine({
      mapKey: "openPlain",
      playerArmy: [armyItem("lassoCavalry", `lasso-heavy-${targetType}`)],
      enemyArmy: [armyItem(targetType, `lasso-heavy-victim-${targetType}`)],
      seed: 923,
      allowEnemyDeployment: false,
    });
    const lasso = engine.regiments.find((regiment) => regiment.team === "player")!;
    const enemy = engine.regiments.find((regiment) => regiment.team === "enemy")!;
    lasso.x = 800;
    lasso.y = 710;
    enemy.x = 800;
    enemy.y = 590;
    for (const regiment of [lasso, enemy]) {
      regiment.soldiers.forEach((soldier, index) => {
        const slot = formationSlotPosition(regiment, index);
        soldier.x = slot.x;
        soldier.y = slot.y;
      });
    }
    lasso.soldiers.slice(1).forEach((rider) => {
      rider.ammo = 0;
    });
    engine.startBattle();
    engine.update(1 / 30);
    const rider = lasso.soldiers[0];
    const target = engine.soldiers.find(
      (soldier) => soldier.id === rider.lassoTargetSoldierId,
    )!;
    assert.ok(target);
    engine.update(1 / 30);
    return {
      rider: Math.hypot(rider.velocityX, rider.velocityY),
      target: Math.hypot(target.velocityX, target.velocityY),
    };
  };

  const infantryTow = measureTow("swordShield");
  const cavalryTow = measureTow("cavalry");
  assert.ok(cavalryTow.rider < infantryTow.rider * 0.8);
  assert.ok(cavalryTow.target < infantryTow.target * 0.8);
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

test("步行弓兵面对近战威胁只撤退不射击，停稳后才可放箭", () => {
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
  let sawRetreat = false;
  let firedWhileMoving = false;
  let maximumRetreatY = startY;
  engine.startBattle();
  for (let index = 0; index < 30 * 4; index += 1) {
    const shotsBefore = archer.soldiers.reduce(
      (sum, soldier) => sum + soldier.shotsFired,
      0,
    );
    engine.update(1 / 30);
    const shotsAfter = archer.soldiers.reduce(
      (sum, soldier) => sum + soldier.shotsFired,
      0,
    );
    const moving = archer.speedNow > 1;
    sawRetreat ||= archer.mode === "拉开距离";
    firedWhileMoving ||= shotsAfter > shotsBefore && moving;
    maximumRetreatY = Math.max(maximumRetreatY, archer.y);
  }
  assert.ok(sawRetreat);
  assert.ok(maximumRetreatY > startY + 20);
  assert.equal(firedWhileMoving, false);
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
  for (const target of engine.regiments.slice(1)) {
    target.ammo = 0;
    for (const soldier of target.soldiers) soldier.ammo = 0;
  }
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
  assert.ok(
    engine.regiments.reduce(
      (sum, regiment) => sum + regiment.knockdowns,
      0,
    ) > 0,
  );
  assert.ok(
    engine.regiments.reduce(
      (sum, regiment) => sum + regiment.chargeImpacts,
      0,
    ) > 0,
  );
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

test("同一轮伤害会按攻击军团合并，并在结算中保留击杀对象与阵亡来源", () => {
  let result: BattleResult | undefined;
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("greatsword", "detail-attackers")],
    enemyArmy: [armyItem("swordShield", "detail-defenders")],
    seed: 441,
    allowEnemyDeployment: false,
    onEnd: (battleResult) => {
      result = battleResult;
    },
  });
  const [attackers, defenders] = engine.regiments;
  const attacker = attackers.soldiers[0];
  const applyDamage = (
    engine as unknown as {
      applyDamage: (
        regiment: typeof defenders,
        soldier: (typeof defenders.soldiers)[number],
        damage: number,
        sourceRegiment: typeof attackers,
        sourceSoldier: typeof attacker,
        impactAngle: number,
        kind: "melee",
      ) => void;
    }
  ).applyDamage.bind(engine);

  engine.startBattle();
  applyDamage(
    defenders,
    defenders.soldiers[0],
    12,
    attackers,
    attacker,
    0,
    "melee",
  );
  applyDamage(
    defenders,
    defenders.soldiers[1],
    12,
    attackers,
    attacker,
    0,
    "melee",
  );

  assert.equal(engine.damageEffects.length, 1);
  assert.equal(engine.damageEffects[0].sourceTeam, "player");
  assert.equal(engine.damageEffects[0].sourceRegimentId, attackers.id);
  assert.equal(engine.damageEffects[0].targetRegimentId, defenders.id);
  assert.equal(engine.damageEffects[0].hits, 2);

  for (const defender of defenders.soldiers.filter((soldier) => soldier.alive)) {
    applyDamage(defenders, defender, 10_000, attackers, attacker, 0, "melee");
  }
  (
    engine as unknown as { checkEnd: () => void }
  ).checkEnd();

  assert.ok(result);
  const attackerReport = result.regiments.find(
    (regiment) => regiment.id === attackers.id,
  );
  const defenderReport = result.regiments.find(
    (regiment) => regiment.id === defenders.id,
  );
  assert.equal(attackerReport?.damageTargets[0].regimentId, defenders.id);
  assert.equal(attackerReport?.damageTargets[0].kills, defenders.soldiers.length);
  assert.equal(defenderReport?.lossSources[0].regimentId, attackers.id);
  assert.equal(defenderReport?.lossSources[0].kills, defenders.soldiers.length);
});

test("同一轮关键事件会合并成带来源与目标、但不重复写阵营的大字战报", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("cavalry", "event-cavalry")],
    enemyArmy: [armyItem("swordShield", "event-target")],
    seed: 442,
    allowEnemyDeployment: false,
  });
  const [cavalry, target] = engine.regiments;
  const recordBattleEvent = (
    engine as unknown as {
      recordBattleEvent: (input: {
        kind: "charge";
        team: "player";
        sourceRegiment: typeof cavalry;
        targetRegiment: typeof target;
        count: number;
        damage: number;
        x: number;
        y: number;
        prominent: boolean;
      }) => void;
    }
  ).recordBattleEvent.bind(engine);

  recordBattleEvent({
    kind: "charge",
    team: "player",
    sourceRegiment: cavalry,
    targetRegiment: target,
    count: 1,
    damage: 44,
    x: 600,
    y: 500,
    prominent: true,
  });
  recordBattleEvent({
    kind: "charge",
    team: "player",
    sourceRegiment: cavalry,
    targetRegiment: target,
    count: 1,
    damage: 51,
    x: 612,
    y: 505,
    prominent: true,
  });

  assert.equal(engine.battleEvents.length, 1);
  assert.equal(engine.battleEvents[0].count, 2);
  assert.equal(engine.battleEvents[0].damage, 95);
  assert.match(engine.battleEvents[0].headline, /骑兵.*冲锋击倒 ×2/);
  assert.doesNotMatch(engine.battleEvents[0].headline, /蓝方|红方/);
  assert.equal(engine.notices.at(-1)?.eventId, engine.battleEvents[0].id);
  assert.match(engine.notices.at(-1)?.text ?? "", /冲锋击倒 ×2/);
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
    const maximumMovement = new Map(
      engine.regiments.map((regiment) => [regiment.id, 0]),
    );
    engine.startBattle();
    for (let index = 0; index < 30 * 20; index += 1) {
      engine.update(1 / 30);
      for (const regiment of engine.regiments) {
        const start = starts.get(regiment.id)!;
        maximumMovement.set(
          regiment.id,
          Math.max(
            maximumMovement.get(regiment.id)!,
            Math.hypot(regiment.x - start.x, regiment.y - start.y),
          ),
        );
      }
    }
    assert.ok(
      engine.regiments.every((regiment) => {
        return (
          maximumMovement.get(regiment.id)! > 25 ||
          (regiment.type === "archer" &&
            regiment.ammo < UNITS.archer.ammo! * UNITS.archer.soldiers)
        );
      }),
      `${mapKey} 不应有军团卡在出生点`,
    );
  }
});

test("步行弓兵会锁定贴近阵线的单兵，但撤退时不会射击", () => {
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
  greatswords.skillReadyAt = Number.POSITIVE_INFINITY;
  archers.shotTimer = 0;

  engine.startBattle();
  engine.update(1 / 30);

  assert.equal(archers.targetId, cavalry.id);
  assert.equal(archers.mode, "拉开距离");
  assert.equal(engine.projectiles.length, 0);
  assert.equal(closeCavalry.hp, 10_000);
});

test("骑兵优先选择非反骑兵单位，但手动攻击命令仍可指定盾枪兵", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "cavalry-priority")],
    enemyArmy: [
      armyItem("spearShield", "anti-cavalry-near"),
      armyItem("greatsword", "safe-target-far"),
    ],
    seed: 187,
    allowEnemyDeployment: true,
  });
  const [cavalry, spears, greatswords] = engine.regiments;
  const relocate = (
    regiment: typeof cavalry,
    x: number,
    y: number,
  ) => {
    const dx = x - regiment.x;
    const dy = y - regiment.y;
    regiment.x = x;
    regiment.y = y;
    for (const soldier of regiment.soldiers) {
      soldier.x += dx;
      soldier.y += dy;
    }
  };
  relocate(cavalry, 800, 720);
  relocate(spears, 800, 600);
  relocate(greatswords, 800, 440);
  cavalry.targetId = spears.id;
  const pickTarget = (
    engine as unknown as {
      pickTarget: (regiment: typeof cavalry) => typeof cavalry | undefined;
    }
  ).pickTarget.bind(engine);

  assert.equal(pickTarget(cavalry)?.id, greatswords.id);
  cavalry.orderedTargetId = spears.id;
  assert.equal(pickTarget(cavalry)?.id, spears.id);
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
  let totalPlayerKills = 0;
  let totalEnemyKills = 0;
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
    totalPlayerKills += playerKills;
    totalEnemyKills += enemyKills;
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
  const lower = Math.min(totalPlayerKills, totalEnemyKills);
  const higher = Math.max(totalPlayerKills, totalEnemyKills);
  assert.ok(
    higher === 0 || lower / higher >= 0.55,
    `三场镜像总击杀失衡：${totalPlayerKills} 比 ${totalEnemyKills}`,
  );
});

test("无地形单军团镜像对战不会固定由红方获胜", () => {
  let playerWins = 0;
  let enemyWins = 0;
  let draws = 0;
  const results: string[] = [];
  for (let seed = 401; seed <= 420; seed += 1) {
    let result: BattleResult | undefined;
    const engine = new BattleEngine({
      mapKey: "openPlain",
      playerArmy: [armyItem("heroInfantry", `fair-player-${seed}`)],
      enemyArmy: [armyItem("heroInfantry", `fair-enemy-${seed}`)],
      seed,
      allowEnemyDeployment: true,
      onEnd: (battleResult) => {
        result = battleResult;
      },
    });
    engine.startBattle();
    for (
      let index = 0;
      index < 30 * 90 && engine.phase === "battle";
      index += 1
    ) {
      engine.update(1 / 30);
    }
    assert.ok(result, `种子 ${seed} 未在 90 秒内结束`);
    const playerReport = result.regiments.find(
      (regiment) => regiment.team === "player",
    )!;
    const enemyReport = result.regiments.find(
      (regiment) => regiment.team === "enemy",
    )!;
    results.push(
      `${seed}:${result.winner}(蓝${playerReport.survivors}/${playerReport.attackAttempts},红${enemyReport.survivors}/${enemyReport.attackAttempts})`,
    );
    if (result.winner === "player") playerWins += 1;
    else if (result.winner === "enemy") enemyWins += 1;
    else draws += 1;
  }

  assert.ok(
    playerWins >= 4 && enemyWins >= 4,
    `20 场镜像胜负偏置：蓝 ${playerWins}、红 ${enemyWins}、平 ${draws}；${results.join(", ")}`,
  );
});

test("战斗中可以命令己方军团移动到任意可行地点并持续坚守", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "move-order-player")],
    enemyArmy: [armyItem("swordShield", "move-order-enemy")],
    seed: 197,
    allowEnemyDeployment: false,
  });
  const player = engine.regiments[0];
  const destination = {
    x: player.x + 210,
    y: player.y - 80,
  };
  engine.startBattle();
  assert.equal(engine.issueMoveOrder(player.id, destination), true);
  assert.ok(player.moveOrder);
  assert.equal(player.orderedTargetId, undefined);

  for (let step = 0; step < 600 && !player.moveOrderArrived; step += 1) {
    engine.update(1 / 30);
  }

  assert.equal(player.moveOrderArrived, true);
  assert.ok(Math.hypot(player.x - destination.x, player.y - destination.y) < 25);
  assert.ok(player.moveOrder, "抵达后不应立刻恢复自动追敌并离开目的地");
  for (let step = 0; step < 300 && player.mode === "移动"; step += 1) {
    engine.update(1 / 30);
  }
  assert.ok(player.moveOrder);
  assert.ok(["坚守", "接战"].includes(player.mode));
});

test("点击障碍物内部时，移动命令会修正到最近可行地点", () => {
  const engine = new BattleEngine({
    mapKey: "village",
    playerArmy: [armyItem("swordShield", "move-around-obstacle")],
    enemyArmy: [armyItem("swordShield", "move-around-obstacle-enemy")],
    seed: 198,
    allowEnemyDeployment: false,
  });
  const player = engine.regiments[0];
  const obstacle = engine.map.obstacles[0];
  engine.startBattle();
  assert.equal(
    engine.issueMoveOrder(player.id, {
      x: obstacle.x + obstacle.width / 2,
      y: obstacle.y + obstacle.height / 2,
    }),
    true,
  );
  assert.ok(player.moveOrder);
  assert.equal(
    isPointWalkable(
      engine.map,
      player.moveOrder!,
      UNITS[player.type].collisionRadius,
    ),
    true,
  );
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
  assert.ok(
    engine.issueMoveOrder(player.id, { x: player.x + 120, y: player.y }),
  );
  assert.ok(player.moveOrder);
  assert.ok(engine.issueAttackOrder(player.id, orderedTarget.id));
  engine.update(1 / 30);

  assert.equal(player.orderedTargetId, orderedTarget.id);
  assert.equal(player.targetId, orderedTarget.id);
  const selection = engine.getSelection()!;
  assert.equal(selection.orderedTarget, true);
  assert.equal(player.moveOrder, undefined);
  assert.ok(Number.isInteger(selection.hitChance));
  assert.ok(selection.effectiveStability > 0);
});

test("战斗结束会生成逐兵团伤害、击杀、击倒与冲锋战报", () => {
  let result: BattleResult | undefined;
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("cavalry", "result-player")],
    enemyArmy: [armyItem("archer", "result-enemy")],
    seed: 185,
    allowEnemyDeployment: false,
    onEnd: (battleResult) => {
      result = battleResult;
    },
  });
  const [player, enemy] = engine.regiments;
  const attacker = player.soldiers[0];
  const victim = enemy.soldiers[0];
  victim.hp = 30;
  const applyDamage = (
    engine as unknown as {
      applyDamage: (
        regiment: typeof enemy,
        soldier: typeof victim,
        damage: number,
        sourceRegiment: typeof player,
        sourceSoldier: typeof attacker,
        impactAngle: number | undefined,
        kind: "charge",
      ) => void;
    }
  ).applyDamage.bind(engine);
  applyDamage(enemy, victim, 80, player, attacker, undefined, "charge");
  player.knockdowns = 3;
  player.chargeImpacts = 5;
  player.chargeCycles = 2;
  attacker.attackAttempts = 8;
  attacker.shotsFired = 2;
  for (const soldier of enemy.soldiers) {
    soldier.alive = false;
    soldier.hp = 0;
  }
  (
    engine as unknown as { checkEnd: () => void }
  ).checkEnd();

  assert.ok(result);
  const playerReport = result.regiments.find(
    (regiment) => regiment.id === player.id,
  )!;
  const enemyReport = result.regiments.find(
    (regiment) => regiment.id === enemy.id,
  )!;
  assert.equal(playerReport.damageDealt, 30);
  assert.equal(playerReport.kills, 1);
  assert.equal(playerReport.knockdowns, 3);
  assert.equal(playerReport.chargeImpacts, 5);
  assert.equal(playerReport.chargeCycles, 2);
  assert.equal(playerReport.attackAttempts, 8);
  assert.equal(playerReport.shotsFired, 2);
  assert.equal(enemyReport.survivors, 0);
  assert.equal(enemyReport.casualties, enemy.soldiers.length);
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

test("主帅受伤会转移给同军团亲卫，但主帅阵亡不再触发狂暴", () => {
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
  assert.equal(hero.heroFrenzy, false);
  assert.ok(guards.some((soldier) => soldier.alive));
});

test("三个英雄军团与双手剑兵团半数存活时背水狂暴并回满体力", () => {
  for (const type of [
    "heroInfantry",
    "heroArcher",
    "heroCavalry",
    "greatsword",
  ] as const) {
    const engine = new BattleEngine({
      mapKey: "hill",
      playerArmy: [armyItem(type, `frenzy-${type}`)],
      enemyArmy: [armyItem("swordShield", `frenzy-target-${type}`)],
      seed: 186,
      allowEnemyDeployment: false,
    });
    const regiment = engine.regiments[0];
    const survivorCount = Math.floor(regiment.soldiers.length / 2);
    for (const soldier of regiment.soldiers) {
      soldier.stamina = 0;
    }
    for (const soldier of regiment.soldiers.slice(survivorCount)) {
      soldier.alive = false;
      soldier.hp = 0;
    }
    (
      engine as unknown as {
        tryActivateCasualtyFrenzy: (target: typeof regiment) => void;
      }
    ).tryActivateCasualtyFrenzy(regiment);
    const attackIntervalMultiplier = (
      engine as unknown as {
        heroAttackIntervalMultiplier: (target: typeof regiment) => number;
      }
    ).heroAttackIntervalMultiplier(regiment);

    assert.equal(regiment.heroFrenzy, true);
    assert.ok(regiment.frenzyNoticeUntil > engine.elapsed);
    assert.ok(
      regiment.soldiers
        .filter((soldier) => soldier.alive)
        .every((soldier) => soldier.stamina === soldier.maxStamina),
    );
    assert.ok(Math.abs(attackIntervalMultiplier - 1 / 1.3) < 0.0001);
  }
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
  assert.equal(Object.keys(MAPS).length, 11);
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
        UNITS.heroArcher.armorPierce * archers.statMultiplier * 1.5,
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
  const archerView = archer.engine.getSelection()!;
  assert.equal(archer.hero.skillUses, 1);
  assert.ok(archerView.skillActiveRemaining > 14.9);
  assert.equal(
    archerView.effectiveArmorPierce,
    UNITS.heroArcher.armorPierce * 1.5,
  );

  const cavalry = makeEngine("heroCavalry", 300);
  assert.equal(cavalry.hero.skillUses, 1);
  assert.ok(cavalry.hero.speedNow > UNITS.heroCavalry.speed * 1.5);
  assert.ok(cavalry.engine.getSelection()!.skillCooldownRemaining > 29.9);
});

test("双手剑突击冲锋会提前获得四秒一点五倍移速，并有四十秒冷却", () => {
  assert.equal(UNITS.greatsword.speed, 46);
  assert.equal(UNITS.greatsword.chargeDamage, 19);
  assert.equal(UNITS.greatsword.heroSkill?.duration, 4);
  assert.equal(UNITS.greatsword.heroSkill?.cooldown, 40);
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("greatsword", "greatsword-assault")],
    enemyArmy: [armyItem("swordShield", "greatsword-assault-target")],
    seed: 221,
    allowEnemyDeployment: false,
  });
  const [greatswords, target] = engine.regiments;
  const internals = engine as unknown as {
    tryActivateHeroSkill: (
      regiment: typeof greatswords,
      targetRegiment: typeof target,
      contactDistance: number,
      targetDistance: number,
    ) => void;
    heroMovementMultiplier: (regiment: typeof greatswords) => number;
    moveRegiment: (
      regiment: typeof greatswords,
      destination: { x: number; y: number },
      dt: number,
    ) => void;
  };

  engine.elapsed = 5;
  internals.tryActivateHeroSkill(greatswords, target, 150, 160);
  assert.equal(greatswords.skillUses, 1);
  assert.ok(Math.abs(greatswords.skillActiveUntil - 9) < 0.0001);
  assert.ok(Math.abs(greatswords.skillReadyAt - 45) < 0.0001);
  assert.equal(internals.heroMovementMultiplier(greatswords), 1.5);
  greatswords.mode = "推进";
  internals.moveRegiment(
    greatswords,
    { x: greatswords.x, y: greatswords.y - 100 },
    1 / 30,
  );
  assert.ok(Math.abs(greatswords.speedNow - UNITS.greatsword.speed * 1.5) < 0.001);

  engine.elapsed = 44.9;
  internals.tryActivateHeroSkill(greatswords, target, 150, 160);
  assert.equal(greatswords.skillUses, 1, "冷却结束前不应再次发动");
  engine.elapsed = 45.1;
  internals.tryActivateHeroSkill(greatswords, target, 150, 160);
  assert.equal(greatswords.skillUses, 2);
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

test("军师只在安全战术窗口下达可执行军令，并记录集中射击成果", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "strategy-commander"),
      armyItem("swordShield", "strategy-front"),
      armyItem("archer", "strategy-archer-1"),
      armyItem("archer", "strategy-archer-2"),
      armyItem("cavalry", "strategy-cavalry"),
    ],
    enemyArmy: [
      armyItem("swordShield", "strategy-enemy-front"),
      armyItem("archer", "strategy-enemy-archer"),
    ],
    seed: 730,
    allowEnemyDeployment: false,
  });
  const playerArchers = engine.regiments.filter(
    (regiment) =>
      regiment.type === "archer" && regiment.team === "player",
  );
  const enemyArcher = engine.regiments.find(
    (regiment) =>
      regiment.type === "archer" && regiment.team === "enemy",
  )!;
  playerArchers.forEach((archer, index) => {
    archer.x = 640 + index * 160;
    archer.y = 720;
    archer.soldiers.forEach((soldier, soldierIndex) => {
      const slot = formationSlotPosition(archer, soldierIndex);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  });
  enemyArcher.x = 720;
  enemyArcher.y = 430;
  enemyArcher.soldiers.forEach((soldier, soldierIndex) => {
    const slot = formationSlotPosition(enemyArcher, soldierIndex);
    soldier.x = slot.x;
    soldier.y = slot.y;
  });
  engine.startBattle();
  engine.update(1 / 30);

  const strategist = engine.regiments.find(
    (regiment) => regiment.type === "strategist",
  )!;
  const front = engine.regiments.find(
    (regiment) => regiment.type === "swordShield" && regiment.team === "player",
  )!;
  const cavalry = engine.regiments.find(
    (regiment) => regiment.type === "cavalry" && regiment.team === "player",
  )!;

  for (const regiment of playerArchers) {
    assert.equal(regiment.orderSource, "strategist");
    assert.equal(regiment.orderedTargetId, enemyArcher.id);
    assert.ok(regiment.strategistCommandText);
    assert.equal(regiment.strategistCommandKind, "focusFire");
  }
  assert.equal(front.orderSource, undefined);
  assert.equal(cavalry.orderSource, undefined);
  assert.equal(front.formation, "line");
  assert.equal(cavalry.formation, "wedge");
  assert.ok(strategist.strategistOrdersIssued >= 2);
  assert.ok(strategist.strategistFormationChanges >= 2);
  const commandEvent = engine.battleEvents.find(
    (event) => event.kind === "strategyOrder",
  );
  assert.match(commandEvent?.headline ?? "", /军师令/);
  assert.match(commandEvent?.detail ?? "", /不提高伤害、命中或防御/);

  for (
    let step = 0;
    step < 30 * 8 &&
    !engine.battleEvents.some((event) => event.kind === "strategyExecution");
    step += 1
  ) {
    engine.update(1 / 30);
  }
  const executionEvent = engine.battleEvents.find(
    (event) => event.kind === "strategyExecution",
  );
  assert.match(executionEvent?.headline ?? "", /集中射击压制/);
  assert.ok(strategist.strategistFocusFireHits > 0);
  assert.ok(strategist.strategistFocusFireMoralePressure > 0);
  assert.ok(strategist.strategistMoralePressure > 0);
});

test("军师会把多军团合击造成的额外士气压制单独结算", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "pressure-strategist"),
      armyItem("swordShield", "pressure-left"),
      armyItem("swordShield", "pressure-right"),
    ],
    enemyArmy: [armyItem("swordShield", "pressure-target")],
    seed: 731,
    allowEnemyDeployment: false,
  });
  const strategist = engine.regiments.find(
    (regiment) => regiment.type === "strategist",
  )!;
  const attackers = engine.regiments.filter(
    (regiment) =>
      regiment.team === "player" && regiment.type === "swordShield",
  );
  const target = engine.regiments.find(
    (regiment) => regiment.team === "enemy",
  )!;
  attackers[0].x = 650;
  attackers[0].y = 500;
  attackers[1].x = 750;
  attackers[1].y = 500;
  target.x = 700;
  target.y = 500;
  for (const regiment of [...attackers, target]) {
    regiment.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(regiment, index);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  }
  for (const attacker of attackers) {
    attacker.orderSource = "strategist";
    attacker.orderedTargetId = target.id;
  }
  engine.elapsed = 10;

  (
    engine as unknown as {
      registerStrategistMeleePressure: (
        source: Regiment,
        defender: Regiment,
      ) => void;
    }
  ).registerStrategistMeleePressure(attackers[0], target);

  assert.equal(strategist.strategistFocusFireMoralePressure, 0);
  assert.equal(strategist.strategistMeleeMoralePressure, 14);
  assert.equal(strategist.strategistMoralePressure, 14);
});

test("军师默认部署在全军最后方，二十名亲卫列在军师身前", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "rear-player-strategist"),
      armyItem("swordShield", "rear-player-front"),
      armyItem("archer", "rear-player-archer"),
    ],
    enemyArmy: [
      armyItem("strategist", "rear-enemy-strategist"),
      armyItem("swordShield", "rear-enemy-front"),
      armyItem("archer", "rear-enemy-archer"),
    ],
    seed: 735,
    allowEnemyDeployment: false,
  });
  for (const team of ["player", "enemy"] as const) {
    const strategist = engine.regiments.find(
      (regiment) => regiment.team === team && regiment.type === "strategist",
    )!;
    const allies = engine.regiments.filter(
      (regiment) => regiment.team === team && regiment.type !== "strategist",
    );
    const frontline = allies.find(
      (regiment) => regiment.type === "swordShield",
    )!;
    const archer = allies.find((regiment) => regiment.type === "archer")!;
    const commander = strategist.soldiers.find(
      (soldier) => soldier.isCommander,
    )!;
    const guards = strategist.soldiers.filter(
      (soldier) => !soldier.isCommander,
    );
    assert.equal(guards.length, 20);
    assert.ok(
      team === "player"
        ? strategist.y > Math.max(...allies.map((ally) => ally.y))
        : strategist.y < Math.min(...allies.map((ally) => ally.y)),
    );
    assert.ok(
      team === "player"
        ? archer.y > frontline.y
        : archer.y < frontline.y,
      "军师应把远程部署在盾枪战线后方",
    );
    const averageGuardY =
      guards.reduce((sum, guard) => sum + guard.y, 0) / guards.length;
    assert.ok(
      team === "player"
        ? averageGuardY < commander.y
        : averageGuardY > commander.y,
      "亲卫应挡在军师与敌军之间",
    );
  }
});

test("军师只改变全军AI，不改变友军面板战斗数值", () => {
  const makeSelection = (withStrategist: boolean) => {
    const engine = new BattleEngine({
      mapKey: "openPlain",
      playerArmy: [
        ...(withStrategist
          ? [armyItem("strategist", "no-stat-strategist")]
          : []),
        armyItem("swordShield", "no-stat-front"),
      ],
      enemyArmy: [armyItem("swordShield", "no-stat-target")],
      seed: 736,
      allowEnemyDeployment: false,
    });
    const front = engine.regiments.find(
      (regiment) =>
        regiment.team === "player" && regiment.type === "swordShield",
    )!;
    engine.selectedId = front.id;
    return engine.getSelection()!;
  };
  const commanded = makeSelection(true);
  const defaultAi = makeSelection(false);
  assert.equal(commanded.hitChance, defaultAi.hitChance);
  assert.equal(commanded.effectiveMeleeDamage, defaultAi.effectiveMeleeDamage);
  assert.equal(commanded.effectiveArmorPierce, defaultAi.effectiveArmorPierce);
  assert.equal(commanded.effectiveStability, defaultAi.effectiveStability);
});

test("没有弓兵和骑兵时，军师仍会为步兵指定主攻目标", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "infantry-strategist"),
      armyItem("swordShield", "infantry-sword-1"),
      armyItem("swordShield", "infantry-sword-2"),
      armyItem("spearShield", "infantry-spear"),
      armyItem("greatsword", "infantry-greatsword"),
    ],
    enemyArmy: [
      armyItem("swordShield", "infantry-target-1"),
      armyItem("swordShield", "infantry-target-2"),
      armyItem("spearShield", "infantry-target-3"),
      armyItem("greatsword", "infantry-target-4"),
    ],
    seed: 744,
    allowEnemyDeployment: false,
  });
  engine.startBattle();
  let sawAdvanceOrder = false;
  for (let step = 0; step < 30 * 45 && engine.phase === "battle"; step += 1) {
    engine.update(1 / 30);
    sawAdvanceOrder ||= engine.regiments.some(
      (regiment) =>
        regiment.team === "player" &&
        regiment.orderSource === "strategist" &&
        regiment.strategistCommandKind === "advance",
    );
  }
  assert.ok(sawAdvanceOrder, "纯步兵军团没有收到任何主攻军令");
});

test("只有一队弓兵时，重点射击命中也会记录真实战果", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "single-archer-strategist"),
      armyItem("swordShield", "single-archer-front"),
      armyItem("archer", "single-archer"),
    ],
    enemyArmy: [
      armyItem("swordShield", "single-archer-target"),
      armyItem("greatsword", "single-archer-threat"),
    ],
    seed: 745,
    allowEnemyDeployment: false,
  });
  engine.startBattle();
  for (let step = 0; step < 30 * 45 && engine.phase === "battle"; step += 1) {
    engine.update(1 / 30);
  }
  const strategist = engine.regiments.find(
    (regiment) =>
      regiment.team === "player" && regiment.type === "strategist",
  )!;
  assert.ok(strategist.strategistFocusFireHits > 0);
  assert.ok(strategist.strategistMoralePressure > 0);
});

test("军师评估侧翼路线时会计算沿途火力、枪阵截击与放弃接战代价", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "risk-strategist"),
      armyItem("cavalry", "risk-cavalry"),
    ],
    enemyArmy: [
      armyItem("swordShield", "risk-target"),
      armyItem("archer", "risk-archer"),
      armyItem("spearShield", "risk-spear"),
    ],
    seed: 746,
    allowEnemyDeployment: false,
  });
  const cavalry = engine.regiments.find(
    (regiment) =>
      regiment.team === "player" && regiment.type === "cavalry",
  )!;
  const target = engine.regiments.find(
    (regiment) =>
      regiment.team === "enemy" && regiment.type === "swordShield",
  )!;
  const enemyArcher = engine.regiments.find(
    (regiment) =>
      regiment.team === "enemy" && regiment.type === "archer",
  )!;
  const enemySpear = engine.regiments.find(
    (regiment) =>
      regiment.team === "enemy" && regiment.type === "spearShield",
  )!;
  Object.assign(cavalry, { x: 500, y: 900 });
  Object.assign(target, { x: 500, y: 280, facing: Math.PI / 2 });
  Object.assign(enemyArcher, { x: 500, y: 510 });
  Object.assign(enemySpear, { x: 540, y: 430 });
  const allies = engine.regiments.filter(
    (regiment) => regiment.team === "player",
  );
  const enemies = engine.regiments.filter(
    (regiment) => regiment.team === "enemy",
  );
  const internals = engine as unknown as {
    evaluateStrategistDecision: (
      regiment: Regiment,
      targetRegiment: Regiment,
      command: "flank",
      alliedRegiments: Regiment[],
      enemyRegiments: Regiment[],
      waypoint: { x: number; y: number },
    ) => {
      routeRisk: number;
      opportunityCost: number;
      netValue: number;
    };
  };
  const exposedRoute = internals.evaluateStrategistDecision(
    cavalry,
    target,
    "flank",
    allies,
    enemies,
    { x: 520, y: 390 },
  );
  const saferRoute = internals.evaluateStrategistDecision(
    cavalry,
    target,
    "flank",
    allies,
    enemies,
    { x: 1_280, y: 820 },
  );
  assert.ok(exposedRoute.routeRisk > saferRoute.routeRisk);
  assert.ok(exposedRoute.netValue < saferRoute.netValue);

  cavalry.mode = "接战";
  cavalry.targetId = enemyArcher.id;
  const abandoningCombat = internals.evaluateStrategistDecision(
    cavalry,
    target,
    "flank",
    allies,
    enemies,
    { x: 1_280, y: 820 },
  );
  assert.ok(abandoningCombat.opportunityCost >= 220);
  assert.ok(abandoningCombat.netValue < saferRoute.netValue);
});

test("弓兵只有在侧移净收益高于沿途受击风险时才会绕侧射击", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "side-shot-strategist"),
      armyItem("archer", "side-shot-archer"),
    ],
    enemyArmy: [
      armyItem("swordShield", "side-shot-target"),
      armyItem("archer", "side-shot-threat-left"),
      armyItem("archer", "side-shot-threat-right"),
    ],
    seed: 747,
    allowEnemyDeployment: false,
  });
  const archer = engine.regiments.find(
    (regiment) =>
      regiment.team === "player" && regiment.type === "archer",
  )!;
  const target = engine.regiments.find(
    (regiment) =>
      regiment.team === "enemy" && regiment.type === "swordShield",
  )!;
  const threats = engine.regiments.filter(
    (regiment) =>
      regiment.team === "enemy" && regiment.type === "archer",
  );
  Object.assign(archer, { x: 500, y: 700 });
  Object.assign(target, { x: 500, y: 400, facing: Math.PI / 2 });
  Object.assign(threats[0], { x: 1_800, y: 100 });
  Object.assign(threats[1], { x: 1_800, y: 180 });
  const allies = engine.regiments.filter(
    (regiment) => regiment.team === "player",
  );
  const enemies = engine.regiments.filter(
    (regiment) => regiment.team === "enemy",
  );
  const internals = engine as unknown as {
    strategistFiringWaypoint: (
      regiment: Regiment,
      targetRegiment: Regiment,
      alliedRegiments: Regiment[],
      enemyRegiments: Regiment[],
    ) => { x: number; y: number } | undefined;
  };
  const safeSideShot = internals.strategistFiringWaypoint(
    archer,
    target,
    allies,
    enemies,
  );
  assert.ok(safeSideShot, "安全侧面存在时应选择绕侧射击");

  Object.assign(threats[0], { x: 760, y: 390 });
  Object.assign(threats[1], { x: 240, y: 390 });
  const exposedSideShot = internals.strategistFiringWaypoint(
    archer,
    target,
    allies,
    enemies,
  );
  assert.equal(exposedSideShot, undefined);
});

test("军师会按战场角色指挥步兵、远程、骑兵与大型单位阵容", () => {
  const compositions = [
    {
      name: "步兵",
      army: ["swordShield", "spearShield", "greatsword"] as const,
    },
    {
      name: "远程",
      army: ["archer", "archer", "skirmisher"] as const,
    },
    {
      name: "骑兵",
      army: ["cavalry", "cavalry", "horseArcher"] as const,
    },
    {
      name: "大型",
      army: ["warElephant", "swordShield", "skirmisher"] as const,
    },
  ];
  for (const composition of compositions) {
    const engine = new BattleEngine({
      mapKey: "openPlain",
      playerArmy: [
        armyItem("strategist", `${composition.name}-strategist`),
        ...composition.army.map((type, index) =>
          armyItem(type, `${composition.name}-${type}-${index}`),
        ),
      ],
      enemyArmy: [
        armyItem("swordShield", `${composition.name}-target-sword`),
        armyItem("spearShield", `${composition.name}-target-spear`),
        armyItem("archer", `${composition.name}-target-archer`),
      ],
      seed: 750 + composition.name.length,
      allowEnemyDeployment: false,
    });
    engine.startBattle();
    let sawTacticalOrder = false;
    for (
      let step = 0;
      step < 30 * 45 && engine.phase === "battle";
      step += 1
    ) {
      engine.update(1 / 30);
      sawTacticalOrder ||= engine.regiments.some(
        (regiment) =>
          regiment.team === "player" &&
          regiment.orderSource === "strategist" &&
          Boolean(regiment.strategistCommandKind),
      );
    }
    assert.ok(
      sawTacticalOrder,
      `${composition.name}阵容没有收到任何经过评估的战术军令`,
    );
  }
});

test("军师按一项升级定价，而不是把亲卫当成额外主力军团收费", () => {
  assert.equal(UNITS.strategist.cost, UPGRADE_LABELS.damage.cost);
  assert.ok(UNITS.strategist.meleeDamage < UNITS.swordShield.meleeDamage);
  assert.ok(UNITS.strategist.accuracy < UNITS.swordShield.accuracy);
  assert.equal(UNITS.strategist.commanderDamageMultiplier, 0);
});

test("截图阵容中只开启一方军师AI时，军令方稳定取胜且不会增加总伤亡", () => {
  const army = (prefix: string) => {
    return [
      armyItem("strategist", `${prefix}-strategist`),
      armyItem("swordShield", `${prefix}-sword-1`),
      armyItem("swordShield", `${prefix}-sword-2`),
      armyItem("swordShield", `${prefix}-sword-3`),
      armyItem("spearShield", `${prefix}-spear`),
      armyItem("greatsword", `${prefix}-greatsword`),
      armyItem("archer", `${prefix}-archer`),
      armyItem("cavalry", `${prefix}-cavalry`),
    ];
  };
  let commandedWins = 0;
  let commandedCasualties = 0;
  let controlCasualties = 0;
  const outcomes: string[] = [];
  let focusFireHits = 0;
  let moralePressure = 0;
  for (let seed = 1004; seed <= 1007; seed += 1) {
    for (const commandedTeam of ["player", "enemy"] as const) {
      let result: BattleResult | undefined;
      const engine = new BattleEngine({
        mapKey: "openPlain",
        playerArmy: army(`command-player-${seed}`),
        enemyArmy: army(`command-enemy-${seed}`),
        seed,
        allowEnemyDeployment: false,
        onEnd: (battleResult) => {
          result = battleResult;
        },
      });
      const internals = engine as unknown as {
        updateStrategistPlans: () => void;
      };
      const originalPlanner = internals.updateStrategistPlans.bind(engine);
      const controlCommander = engine.regiments
        .find(
          (regiment) =>
            regiment.team !== commandedTeam &&
            regiment.type === "strategist",
        )!
        .soldiers.find((soldier) => soldier.isCommander)!;
      internals.updateStrategistPlans = () => {
        const wasAlive = controlCommander.alive;
        controlCommander.alive = false;
        try {
          originalPlanner();
        } finally {
          controlCommander.alive = wasAlive;
        }
      };

      engine.startBattle();
      for (let step = 0; step < 60 * 180 && !result; step += 1) {
        engine.update(1 / 30);
      }
      assert.ok(result, `种子 ${seed} 未在时限内结束`);
      if (result!.winner === commandedTeam) commandedWins += 1;
      commandedCasualties += result!.regiments
        .filter((regiment) => regiment.team === commandedTeam)
        .reduce((sum, regiment) => sum + regiment.casualties, 0);
      controlCasualties += result!.regiments
        .filter((regiment) => regiment.team !== commandedTeam)
        .reduce((sum, regiment) => sum + regiment.casualties, 0);
      const strategistEffect = result!.regiments.find(
        (regiment) =>
          regiment.team === commandedTeam &&
          regiment.type === "strategist",
      )?.strategistEffect;
      const battleMoralePressure = strategistEffect?.moralePressure ?? 0;
      focusFireHits += strategistEffect?.focusFireHits ?? 0;
      moralePressure += battleMoralePressure;
      outcomes.push(
        `${seed}-${commandedTeam}:${result!.winner}` +
          `(压制${Math.round(battleMoralePressure)}` +
          `/包抄${strategistEffect?.flankCompletions ?? 0}` +
          `/${strategistEffect?.flankOrders ?? 0}` +
          `/背击${strategistEffect?.rearHits ?? 0}` +
          `/追歼${strategistEffect?.pursuitKills ?? 0})`,
      );
    }
  }
  assert.ok(
    commandedWins >= 6,
    `军令方仅赢下 ${commandedWins}/8：${outcomes.join("，")}`,
  );
  assert.ok(
    commandedCasualties <= controlCasualties,
    `军令方伤亡 ${commandedCasualties}，高于对照方 ${controlCasualties}`,
  );
  assert.ok(focusFireHits > 0);
  assert.ok(moralePressure > 0);
});

test("九队截图配置中军师替换一队盾剑兵后仍能稳定以弱胜强", () => {
  const controlArmy = (prefix: string) => [
    armyItem("swordShield", `${prefix}-sword-1`),
    armyItem("swordShield", `${prefix}-sword-2`),
    armyItem("spearShield", `${prefix}-spear-1`),
    armyItem("spearShield", `${prefix}-spear-2`),
    armyItem("greatsword", `${prefix}-greatsword-1`),
    armyItem("greatsword", `${prefix}-greatsword-2`),
    armyItem("archer", `${prefix}-archer-1`),
    armyItem("archer", `${prefix}-archer-2`),
    armyItem("skirmisher", `${prefix}-skirmisher`),
  ];
  const strategistArmy = (prefix: string) => [
    armyItem("swordShield", `${prefix}-sword`),
    armyItem("spearShield", `${prefix}-spear-1`),
    armyItem("spearShield", `${prefix}-spear-2`),
    armyItem("greatsword", `${prefix}-greatsword-1`),
    armyItem("greatsword", `${prefix}-greatsword-2`),
    armyItem("archer", `${prefix}-archer-1`),
    armyItem("archer", `${prefix}-archer-2`),
    armyItem("skirmisher", `${prefix}-skirmisher`),
    armyItem("strategist", `${prefix}-strategist`),
  ];
  let strategistWins = 0;
  let strategistKills = 0;
  let controlKills = 0;
  let strategistRemaining = 0;
  let controlRemaining = 0;
  let routedRegiments = 0;
  const outcomes: string[] = [];
  for (let seed = 1200; seed <= 1202; seed += 1) {
    for (const strategistTeam of ["player", "enemy"] as const) {
      let result: BattleResult | undefined;
      const engine = new BattleEngine({
        mapKey: "openPlain",
        playerArmy:
          strategistTeam === "player"
            ? strategistArmy(`actual-player-${seed}`)
            : controlArmy(`actual-player-${seed}`),
        enemyArmy:
          strategistTeam === "enemy"
            ? strategistArmy(`actual-enemy-${seed}`)
            : controlArmy(`actual-enemy-${seed}`),
        seed,
        allowEnemyDeployment: false,
        onEnd: (battleResult) => {
          result = battleResult;
        },
      });
      engine.startBattle();
      for (let step = 0; step < 60 * 360 && !result; step += 1) {
        engine.update(1 / 30);
      }
      assert.ok(result, `种子 ${seed} 未在时限内结束`);
      if (result!.winner === strategistTeam) strategistWins += 1;
      strategistKills +=
        strategistTeam === "player"
          ? result!.playerKills
          : result!.enemyKills;
      controlKills +=
        strategistTeam === "player"
          ? result!.enemyKills
          : result!.playerKills;
      strategistRemaining +=
        strategistTeam === "player"
          ? result!.playerRemaining
          : result!.enemyRemaining;
      controlRemaining +=
        strategistTeam === "player"
          ? result!.enemyRemaining
          : result!.playerRemaining;
      const effect = result!.regiments.find(
        (regiment) =>
          regiment.team === strategistTeam &&
          regiment.type === "strategist",
      )?.strategistEffect;
      routedRegiments += effect?.routedRegiments ?? 0;
      outcomes.push(
        `${seed}-${strategistTeam}:${result!.winner}` +
          `(${strategistTeam === "player" ? result!.playerKills : result!.enemyKills}` +
          `:${strategistTeam === "player" ? result!.enemyKills : result!.playerKills})`,
      );
    }
  }
  assert.equal(
    strategistWins,
    6,
    `军师方仅赢下 ${strategistWins}/6：${outcomes.join("，")}`,
  );
  assert.ok(
    strategistKills > controlKills,
    `军师方击杀 ${strategistKills}，对照方 ${controlKills}`,
  );
  assert.ok(
    strategistRemaining > controlRemaining,
    `军师方剩余战力 ${strategistRemaining}，对照方 ${controlRemaining}`,
  );
  assert.ok(routedRegiments > 0);
});

test("军师和亲卫会跟随军团中心移动，军师在开战十秒后仍受亲卫保护", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "moving-strategist"),
      armyItem("swordShield", "moving-front"),
      armyItem("archer", "moving-archer"),
    ],
    enemyArmy: [
      armyItem("cavalry", "moving-threat"),
      armyItem("swordShield", "moving-enemy-front"),
    ],
    seed: 737,
    allowEnemyDeployment: false,
  });
  const strategist = engine.regiments.find(
    (regiment) =>
      regiment.team === "player" && regiment.type === "strategist",
  )!;
  const commander = strategist.soldiers.find(
    (soldier) => soldier.isCommander,
  )!;
  const start = { x: commander.x, y: commander.y };
  engine.startBattle();
  for (let step = 0; step < 300 && engine.phase === "battle"; step += 1) {
    engine.update(1 / 30);
  }
  assert.equal(commander.alive, true);
  assert.ok(Math.hypot(commander.x - start.x, commander.y - start.y) > 10);
  const commanderCohesionDistance = Math.hypot(
    commander.x - strategist.x,
    commander.y - strategist.y,
  );
  assert.ok(
    commanderCohesionDistance < 80,
    `军师本人与军团中心相距 ${commanderCohesionDistance.toFixed(1)}` +
      `（军团 ${strategist.x.toFixed(1)},${strategist.y.toFixed(1)}` +
      `；军师 ${commander.x.toFixed(1)},${commander.y.toFixed(1)}` +
      `；击倒至 ${commander.knockedUntil.toFixed(1)}）`,
  );
  assert.ok(
    strategist.soldiers.filter(
      (soldier) => soldier.alive && !soldier.isCommander,
    ).length > 0,
  );
});

test("玩家移动命令完成后仍保留五秒控制权，再由军师接管", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "takeover-strategist"),
      armyItem("swordShield", "takeover-player"),
    ],
    enemyArmy: [armyItem("swordShield", "takeover-enemy")],
    seed: 731,
    allowEnemyDeployment: false,
  });
  engine.startBattle();
  engine.update(1 / 30);
  const player = engine.regiments.find(
    (regiment) =>
      regiment.type === "swordShield" && regiment.team === "player",
  )!;
  const destination = { x: player.x + 12, y: player.y };
  assert.ok(engine.issueMoveOrder(player.id, destination));
  assert.equal(player.orderSource, "player");

  for (let step = 0; step < 120 && !player.moveOrderArrived; step += 1) {
    engine.update(1 / 30);
  }
  assert.equal(player.moveOrderArrived, true);
  engine.update(1 / 30);
  const completedAt = player.playerOrderCompletedAt;
  assert.ok(completedAt >= 0);

  while (engine.elapsed < completedAt + STRATEGIST_COMMAND_DELAY - 0.1) {
    engine.update(1 / 30);
  }
  assert.equal(player.orderSource, "player");
  assert.ok(player.moveOrder);

  while (engine.elapsed < completedAt + STRATEGIST_COMMAND_DELAY + 0.1) {
    engine.update(1 / 30);
  }
  assert.equal(player.orderSource, undefined);
  assert.equal(player.moveOrder, undefined);
  assert.ok(player.targetId, "军师没有高价值任务时应交还默认 AI");
});

test("玩家指定攻击目标被消灭五秒后军师才会重新分配目标", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "attack-delay-strategist"),
      armyItem("swordShield", "attack-delay-player"),
    ],
    enemyArmy: [
      armyItem("swordShield", "attack-delay-first"),
      armyItem("archer", "attack-delay-next"),
    ],
    seed: 734,
    allowEnemyDeployment: false,
  });
  engine.startBattle();
  engine.update(1 / 30);
  const player = engine.regiments.find(
    (regiment) =>
      regiment.type === "swordShield" && regiment.team === "player",
  )!;
  const [firstTarget, nextTarget] = engine.regiments.filter(
    (regiment) => regiment.team === "enemy",
  );
  assert.ok(engine.issueAttackOrder(player.id, firstTarget.id));
  for (const soldier of firstTarget.soldiers) {
    soldier.alive = false;
    soldier.hp = 0;
  }
  engine.update(1 / 30);
  const completedAt = player.playerOrderCompletedAt;
  assert.ok(completedAt >= 0);

  while (engine.elapsed < completedAt + STRATEGIST_COMMAND_DELAY - 0.1) {
    engine.update(1 / 30);
  }
  assert.equal(player.orderSource, "player");
  assert.equal(player.orderedTargetId, firstTarget.id);
  assert.notEqual(player.targetId, nextTarget.id);

  while (engine.elapsed < completedAt + STRATEGIST_COMMAND_DELAY + 0.1) {
    engine.update(1 / 30);
  }
  assert.equal(player.orderSource, undefined);
  assert.equal(player.orderedTargetId, undefined);
  assert.equal(player.targetId, nextTarget.id);
});

test("军师阵亡后解除军师军令并恢复各军团默认 AI", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [
      armyItem("strategist", "lost-strategist"),
      armyItem("archer", "lost-command-archer-1"),
      armyItem("archer", "lost-command-archer-2"),
    ],
    enemyArmy: [armyItem("archer", "lost-command-enemy")],
    seed: 732,
    allowEnemyDeployment: false,
  });
  const archers = engine.regiments.filter(
    (regiment) =>
      regiment.team === "player" && regiment.type === "archer",
  );
  const enemy = engine.regiments.find(
    (regiment) => regiment.team === "enemy",
  )!;
  archers.forEach((archer, index) => {
    archer.x = 640 + index * 160;
    archer.y = 720;
    archer.soldiers.forEach((soldier, soldierIndex) => {
      const slot = formationSlotPosition(archer, soldierIndex);
      soldier.x = slot.x;
      soldier.y = slot.y;
    });
  });
  enemy.x = 720;
  enemy.y = 430;
  enemy.soldiers.forEach((soldier, soldierIndex) => {
    const slot = formationSlotPosition(enemy, soldierIndex);
    soldier.x = slot.x;
    soldier.y = slot.y;
  });
  engine.startBattle();
  engine.update(1 / 30);
  const strategist = engine.regiments.find(
    (regiment) => regiment.type === "strategist",
  )!;
  const front = archers[0];
  assert.equal(front.orderSource, "strategist");

  strategist.soldiers[0].alive = false;
  strategist.soldiers[0].hp = 0;
  engine.update(1 / 30);

  assert.equal(front.orderSource, undefined);
  assert.equal(front.orderedTargetId, undefined);
  assert.ok(front.targetId, "恢复默认 AI 后应自行选择目标");
  assert.ok(
    engine.battleEvents.some((event) => event.kind === "commandLost"),
  );
});

test("军师本人不会攻击或冲锋，但亲卫可以迎击近身敌军", () => {
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy: [armyItem("strategist", "harmless-strategist")],
    enemyArmy: [armyItem("archer", "harmless-target")],
    seed: 733,
    allowEnemyDeployment: false,
  });
  const [strategist, target] = engine.regiments;
  const attacker = strategist.soldiers[0];
  const defender = target.soldiers[0];
  const initialHp = defender.hp;
  const internals = engine as unknown as {
    meleeAttack: (
      attackerRegiment: typeof strategist,
      attacker: typeof attacker,
      defenderRegiment: typeof target,
      defender: typeof defender,
    ) => void;
    triggerChargeImpact: (
      attackerRegiment: typeof strategist,
      attacker: typeof attacker,
      defenderRegiment: typeof target,
      defender: typeof defender,
    ) => boolean;
  };

  internals.meleeAttack(strategist, attacker, target, defender);
  assert.equal(
    internals.triggerChargeImpact(strategist, attacker, target, defender),
    false,
  );
  assert.equal(defender.hp, initialHp);
  assert.equal(strategist.damageDealt, 0);

  const guard = strategist.soldiers.find(
    (soldier) => !soldier.isCommander,
  )!;
  for (let attempt = 0; attempt < 30 && defender.hp === initialHp; attempt += 1) {
    internals.meleeAttack(strategist, guard, target, defender);
  }
  assert.ok(defender.hp < initialHp);
  assert.ok(strategist.damageDealt > 0);
});
