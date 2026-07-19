import test from "node:test";
import assert from "node:assert/strict";
import {
  MAPS,
  UNITS,
  armyItem,
  makeEnemyArmy,
  totalArmyValue,
} from "../app/game/data";
import {
  BattleEngine,
  calculatedHitChance,
  damageAfterArmor,
  isPointWalkable,
  matchupMultiplier,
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
  assert.equal(isPointWalkable(MAPS.river, { x: 400, y: 430 }, 10), false);
  assert.equal(isPointWalkable(MAPS.river, { x: 800, y: 430 }, 10), true);
  assert.equal(isPointWalkable(MAPS.river, { x: 1350, y: 430 }, 10), true);
  assert.equal(isPointWalkable(MAPS.village, { x: 520, y: 300 }, 10), false);
  assert.equal(isPointWalkable(MAPS.village, { x: 800, y: 450 }, 10), true);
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

test("部署时军团包围盒不能互相重叠", () => {
  const engine = new BattleEngine({
    mapKey: "hill",
    playerArmy: [armyItem("swordShield", "one"), armyItem("archer", "two")],
    enemyArmy: [armyItem("swordShield", "enemy")],
    seed: 12,
    allowEnemyDeployment: false,
  });
  const [first, second] = engine.regiments.filter(
    (regiment) => regiment.team === "player",
  );
  assert.equal(engine.canDeploy(second, { x: first.x, y: first.y }), false);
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
  assert.ok(archers.ammo < UNITS.archer.ammo!);
});
