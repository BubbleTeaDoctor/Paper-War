import test from "node:test";
import assert from "node:assert/strict";
import { armyItem, UNITS } from "../app/game/data";
import {
  BattleEngine,
  formationSlotPosition,
  isPointWalkable,
  type Regiment,
} from "../app/game/engine";

for (const team of ["player", "enemy"] as const) {
  test(`${team} 骑兵不会为了水中的编队位置停在岸边`, () => {
    const engine = new BattleEngine({
      mapKey: "river",
      playerArmy: [armyItem("cavalry", "p")],
      enemyArmy: [armyItem("cavalry", "e")],
      seed: 184,
      allowEnemyDeployment: false,
    });
    const cavalry = engine.regiments.find((regiment) => regiment.team === team)!;
    Object.assign(cavalry, { x: 1000, y: 620 });
    cavalry.soldiers.forEach((soldier, index) => {
      const slot = formationSlotPosition(cavalry, index);
      Object.assign(soldier, { x: slot.x, y: team === "player" ? 900 : 300 });
    });
    assert.ok(cavalry.soldiers.some((_, index) =>
      !isPointWalkable(engine.map, formationSlotPosition(cavalry, index), UNITS.cavalry.collisionRadius),
    ));
    const simulation = engine as unknown as {
      updateSoldiers: (regiment: Regiment, target: undefined, dt: number, combat: boolean) => void;
    };
    for (let step = 0; step < 450; step += 1) {
      engine.elapsed += 1 / 30;
      simulation.updateSoldiers(cavalry, undefined, 1 / 30, false);
    }
    for (const soldier of cavalry.soldiers) {
      assert.ok(isPointWalkable(engine.map, soldier, UNITS.cavalry.collisionRadius));
      assert.ok(Math.abs(soldier.y - cavalry.y) < 100, `骑兵仍在岸边 y=${soldier.y}`);
    }
  });

  test(`${team} 骑兵能过桥接敌，即使桥边步兵的位置容不下骑兵`, () => {
    const engine = new BattleEngine({
      mapKey: "river",
      playerArmy: [armyItem(team === "player" ? "cavalry" : "swordShield", "p")],
      enemyArmy: [armyItem(team === "enemy" ? "cavalry" : "swordShield", "e")],
      seed: 183,
      allowEnemyDeployment: false,
    });
    const cavalry = engine.regiments.find((regiment) => regiment.team === team)!;
    const target = engine.regiments.find((regiment) => regiment.team !== team)!;
    Object.assign(cavalry, { x: 950, y: team === "player" ? 980 : 260 });
    cavalry.soldiers.forEach((soldier, index) =>
      Object.assign(soldier, formationSlotPosition(cavalry, index)),
    );
    // The bridge starts at x=980: an infantry radius of 10 fits here,
    // whereas cavalry needs 16. Keep the target still to isolate navigation.
    Object.assign(target, { x: 990, y: team === "player" ? 500 : 750 });
    target.soldiers.forEach((soldier, index) =>
      Object.assign(soldier, {
        x: target.x, y: target.y, alive: index === 0, hp: 100000, maxHp: 100000,
      }),
    );
    assert.ok(isPointWalkable(engine.map, target, UNITS.swordShield.collisionRadius));
    assert.equal(isPointWalkable(engine.map, target, UNITS.cavalry.collisionRadius), false);
    const simulation = engine as unknown as {
      updateRegiment: (regiment: Regiment, dt: number) => void;
      recenterFormation: (regiment: Regiment, dt: number) => void;
    };
    const crossed = new Set<number>();
    for (let step = 0; step < 600; step += 1) {
      engine.elapsed += 1 / 30;
      simulation.updateRegiment(cavalry, 1 / 30);
      simulation.recenterFormation(cavalry, 1 / 30);
      for (const soldier of cavalry.soldiers) {
        assert.ok(isPointWalkable(engine.map, soldier, UNITS.cavalry.collisionRadius));
        if (team === "player" ? soldier.y < 560 : soldier.y > 690) crossed.add(soldier.id);
      }
    }
    assert.ok(crossed.size >= 8, `只有 ${crossed.size}/10 名骑兵通过桥面`);
    assert.ok(target.soldiers[0].hp < target.soldiers[0].maxHp, "骑兵始终停在岸边，未能接敌");
  });
}
