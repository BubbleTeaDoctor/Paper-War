import test from "node:test";
import assert from "node:assert/strict";
import { MAPS, UNITS, armyItem, type UnitKey } from "../app/game/data";
import { BattleEngine, findPath, isPointWalkable } from "../app/game/engine";

const arena = MAPS.portraitArena;
function makeBattle(types: UnitKey[]) {
  return new BattleEngine({ mapKey: "portraitArena", seed: 73,
    allowEnemyDeployment: true,
    playerArmy: types.map(type => armyItem(type)),
    enemyArmy: types.map(type => armyItem(type)),
  });
}
function assertInside(engine: BattleEngine) {
  for (const regiment of engine.regiments) for (const soldier of regiment.soldiers) {
    assert.ok(isPointWalkable(arena, soldier, UNITS[regiment.type].collisionRadius),
      `${regiment.type}: ${soldier.x}, ${soldier.y}`);
  }
}
test("arena has real portrait boundaries and radius-aware paths", () => {
  assert.ok(arena.width! < arena.height!);
  for (const point of [{x:-1,y:390},{x:arena.width!+1,y:390},{x:240,y:-1},{x:240,y:arena.height!+1}]) {
    assert.equal(isPointWalkable(arena, point), false);
  }
  assert.equal(isPointWalkable(arena, {x:4,y:450}, 10), false);
  const path = findPath(arena, {x:50,y:50}, {x:arena.width!-50,y:arena.height!-50}, 12);
  assert.ok(path.length > 0);
  assert.ok(path.every(point => isPointWalkable(arena, point, 12)));
  assert.equal(isPointWalkable(arena, {x:142,y:390}, 12), false);
  const detour = findPath(arena, {x:142,y:340}, {x:142,y:440}, 16);
  assert.ok(detour.length > 1, "cavalry must route around the fence");
  assert.ok(detour.every(point => isPointWalkable(arena, point, 16)));
});
test("eight mixed regiments deploy inside each arena deployment zone", () => {
  const engine = makeBattle(["swordShield", "spearShield", "greatsword", "archer", "cavalry", "horseArcher", "warElephant", "lassoCavalry"]);
  assertInside(engine);
  for (const regiment of engine.regiments) {
    const zone = regiment.team === "player" ? arena.playerDeployment : arena.enemyDeployment;
    for (const soldier of regiment.soldiers) {
      assert.ok(soldier.x >= zone.x && soldier.x <= zone.x + zone.width);
      assert.ok(soldier.y >= zone.y && soldier.y <= zone.y + zone.height);
    }
  }
});
test("cavalry and ranged combat stay bounded, including edge displacement", () => {
  const engine = makeBattle(["cavalry", "horseArcher"]);
  engine.startBattle();
  const first = engine.soldiers[0];
  first.x = -30;
  first.y = 920;
  first.velocityX = -400;
  first.velocityY = 400;
  for (let frame = 0; frame < 600; frame++) {
    engine.update(1 / 30);
    assertInside(engine);
  }
  assert.ok(engine.elapsed > 0);
});
