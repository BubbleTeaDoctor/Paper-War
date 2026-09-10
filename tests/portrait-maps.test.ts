import test from "node:test";
import assert from "node:assert/strict";
import { MAPS, armyItem } from "../app/game/data";
import { BattleEngine, isPointWalkable } from "../app/game/engine";

for (const mapKey of ["portraitPlain", "portraitHill"] as const) {
  test(`${mapKey}: both armies deploy within the portrait composition`, () => {
    const army = ["swordShield", "swordShield", "spearShield", "greatsword", "archer", "cavalry", "archer", "cavalry"] as const;
    const engine = new BattleEngine({
      mapKey,
      playerArmy: army.map(type => armyItem(type)),
      enemyArmy: army.map(type => armyItem(type)),
      seed: 42,
      allowEnemyDeployment: true,
    });
    const frame = MAPS[mapKey].cameraFrame!;
    for (const regiment of engine.regiments) {
      const zone = regiment.team === "player" ? engine.map.playerDeployment : engine.map.enemyDeployment;
      for (const soldier of regiment.soldiers) {
        assert.ok(soldier.x >= zone.x && soldier.x <= zone.x + zone.width);
        assert.ok(soldier.y >= zone.y && soldier.y <= zone.y + zone.height);
        assert.ok(soldier.x >= frame.x && soldier.x <= frame.x + frame.width);
        assert.ok(isPointWalkable(engine.map, soldier, 0));
      }
    }
  });
}
