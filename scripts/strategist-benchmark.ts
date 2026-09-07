import { armyItem } from "../app/game/data";
import { BattleEngine, type BattleResult } from "../app/game/engine";

const seedStart = Number(process.env.STRATEGIST_SEED_START ?? 1200);
const seedCount = Number(process.env.STRATEGIST_SEED_COUNT ?? 6);

function controlArmy(prefix: string) {
  return [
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
}

function strategistArmy(prefix: string) {
  return [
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
}

function runBattle(seed: number, strategistTeam: "player" | "enemy") {
  let result: BattleResult | undefined;
  const engine = new BattleEngine({
    mapKey: "openPlain",
    playerArmy:
      strategistTeam === "player"
        ? strategistArmy(`player-${seed}`)
        : controlArmy(`player-${seed}`),
    enemyArmy:
      strategistTeam === "enemy"
        ? strategistArmy(`enemy-${seed}`)
        : controlArmy(`enemy-${seed}`),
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
  if (!result) throw new Error(`种子 ${seed} 未在时限内结束`);
  const strategistKills =
    strategistTeam === "player" ? result.playerKills : result.enemyKills;
  const controlKills =
    strategistTeam === "player" ? result.enemyKills : result.playerKills;
  const strategistRemaining =
    strategistTeam === "player"
      ? result.playerRemaining
      : result.enemyRemaining;
  const controlRemaining =
    strategistTeam === "player"
      ? result.enemyRemaining
      : result.playerRemaining;
  const effect = result.regiments.find(
    (regiment) =>
      regiment.team === strategistTeam && regiment.type === "strategist",
  )?.strategistEffect;
  return {
    won: result.winner === strategistTeam,
    strategistKills,
    controlKills,
    strategistRemaining,
    controlRemaining,
    routedRegiments: effect?.routedRegiments ?? 0,
  };
}

const battles = [];
for (let seed = seedStart; seed < seedStart + seedCount; seed += 1) {
  for (const strategistTeam of ["player", "enemy"] as const) {
    battles.push(runBattle(seed, strategistTeam));
  }
}

const sum = (pick: (battle: (typeof battles)[number]) => number) =>
  battles.reduce((total, battle) => total + pick(battle), 0);
console.log(
  [
    `军师胜 ${battles.filter((battle) => battle.won).length}/${battles.length}`,
    `军师平均击杀 ${Math.round(sum((battle) => battle.strategistKills) / battles.length)}`,
    `对照平均击杀 ${Math.round(sum((battle) => battle.controlKills) / battles.length)}`,
    `军师平均余值 ${Math.round(sum((battle) => battle.strategistRemaining) / battles.length)}`,
    `对照平均余值 ${Math.round(sum((battle) => battle.controlRemaining) / battles.length)}`,
    `迫使溃败 ${sum((battle) => battle.routedRegiments)} 支`,
  ].join(" | "),
);
