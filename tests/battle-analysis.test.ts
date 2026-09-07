import assert from "node:assert/strict";
import test from "node:test";
import {
  buildRegimentSpotlight,
  buildTacticalDiagnostics,
} from "../app/game/battleAnalysis";
import type { BattleResult } from "../app/game/engine";

const sampleResult: BattleResult = {
  winner: "enemy",
  playerRemaining: 0,
  enemyRemaining: 473,
  duration: 82,
  playerKills: 32,
  enemyKills: 60,
  events: [
    {
      id: 1,
      time: 18,
      team: "enemy",
      kind: "brace",
      headline: "盾枪步兵：枪阵反击 ×6",
      detail: "盾枪步兵反击冲锋中的双手剑步兵",
      sourceRegimentId: "enemy-spears",
      sourceType: "spearShield",
      targetRegimentId: "player-greatsword",
      targetType: "greatsword",
      count: 6,
      damage: 144,
      x: 700,
      y: 420,
    },
  ],
  regiments: [
    {
      id: "player-greatsword",
      team: "player",
      type: "greatsword",
      initialSoldiers: 18,
      survivors: 0,
      casualties: 18,
      damageDealt: 2357,
      kills: 28,
      knockdowns: 3,
      chargeImpacts: 4,
      chargeCycles: 0,
      attackAttempts: 177,
      shotsFired: 0,
      damageTargets: [
        {
          regimentId: "enemy-spears",
          team: "enemy",
          type: "spearShield",
          damage: 1800,
          kills: 22,
        },
      ],
      lossSources: [
        {
          regimentId: "enemy-spears",
          team: "enemy",
          type: "spearShield",
          kills: 18,
        },
      ],
    },
    {
      id: "player-archers",
      team: "player",
      type: "archer",
      initialSoldiers: 20,
      survivors: 0,
      casualties: 20,
      damageDealt: 901,
      kills: 4,
      knockdowns: 0,
      chargeImpacts: 0,
      chargeCycles: 0,
      attackAttempts: 146,
      shotsFired: 77,
      damageTargets: [],
      lossSources: [
        {
          regimentId: "enemy-greatsword",
          team: "enemy",
          type: "greatsword",
          kills: 20,
        },
      ],
    },
    {
      id: "enemy-spears",
      team: "enemy",
      type: "spearShield",
      initialSoldiers: 24,
      survivors: 11,
      casualties: 13,
      damageDealt: 2242,
      kills: 22,
      knockdowns: 23,
      chargeImpacts: 23,
      chargeCycles: 0,
      attackAttempts: 436,
      shotsFired: 0,
      damageTargets: [
        {
          regimentId: "player-greatsword",
          team: "player",
          type: "greatsword",
          damage: 1700,
          kills: 18,
        },
      ],
      lossSources: [
        {
          regimentId: "player-greatsword",
          team: "player",
          type: "greatsword",
          kills: 13,
        },
      ],
    },
    {
      id: "enemy-greatsword",
      team: "enemy",
      type: "greatsword",
      initialSoldiers: 18,
      survivors: 14,
      casualties: 4,
      damageDealt: 2650,
      kills: 34,
      knockdowns: 2,
      chargeImpacts: 7,
      chargeCycles: 0,
      attackAttempts: 168,
      shotsFired: 0,
      damageTargets: [
        {
          regimentId: "player-archers",
          team: "player",
          type: "archer",
          damage: 1500,
          kills: 20,
        },
      ],
      lossSources: [],
    },
  ],
};

test("战术诊断固定给出三条，并引用本场真实军团与数值", () => {
  const diagnostics = buildTacticalDiagnostics(sampleResult);

  assert.equal(diagnostics.length, 3);
  assert.match(diagnostics[0].detail, /双手剑步兵|2,357|28/);
  assert.ok(
    diagnostics.some((diagnostic) => /敌方双手剑步兵|34/.test(diagnostic.detail)),
  );
  assert.ok(
    diagnostics.some((diagnostic) => /弓兵|77|双手剑步兵/.test(diagnostic.detail)),
  );
});

test("单个军团的亮眼表现会优先指出输出、击杀或冲锋贡献", () => {
  const spotlight = buildRegimentSpotlight(
    sampleResult.regiments[0],
    sampleResult,
  );

  assert.match(spotlight, /输出核心|2,357|28/);
});

test("战鼓队使用覆盖、恢复与重整贡献生成专属表现总结", () => {
  const warDrum = {
    ...sampleResult.regiments[1],
    id: "player-drum",
    type: "warDrum" as const,
    warDrumEffect: {
      coveredSoldierSeconds: 820,
      averageCoveredSoldiers: 10,
      peakCoveredSoldiers: 24,
      supportedRegiments: 3,
      accuracyHits: 7,
      accuracyDamage: 186,
      accuracyKills: 2,
      staminaRestored: 156,
      moralePreserved: 8.4,
      rallies: 1,
    },
  };
  const result = {
    ...sampleResult,
    regiments: [...sampleResult.regiments, warDrum],
  };

  assert.match(
    buildRegimentSpotlight(warDrum, result),
    /战鼓支援|命中 \+6 促成 7 次|实际额外造成 186 伤害、2 次击杀|平均覆盖 10 人|156 体力|1 次重整救援/,
  );
  const diagnostics = buildTacticalDiagnostics(result);
  assert.ok(
    diagnostics.some(
      (diagnostic) =>
        diagnostic.title === "战鼓增益" &&
        /7 次本会落空|186 伤害|2 次击杀/.test(diagnostic.detail),
    ),
  );
});

test("军师使用军令、阵型调整与指挥时间生成专属表现总结", () => {
  const strategist = {
    ...sampleResult.regiments[1],
    id: "player-strategist",
    type: "strategist" as const,
    strategistEffect: {
      ordersIssued: 9,
      formationChanges: 4,
      commandedRegiments: 5,
      commandSeconds: 63.5,
      estimatedBenefit: 860,
      estimatedRisk: 310,
      rejectedDecisions: 4,
      lastRejectedReason: "骑兵放弃盾枪兵：净值-84",
      flankOrders: 3,
      flankCompletions: 2,
      rearHits: 11,
      focusFireHits: 18,
      focusFireMoralePressure: 6.4,
      meleeMoralePressure: 3.5,
      moralePressure: 9.9,
      routedRegiments: 2,
      pursuitOrders: 2,
      pursuitKills: 7,
    },
  };
  const result = {
    ...sampleResult,
    regiments: [...sampleResult.regiments, strategist],
  };

  assert.match(
    buildRegimentSpotlight(strategist, result),
    /全军指挥|不直接提高伤害、命中或防御|集中射击压制 6 点士气|多军团合击压制 4 点士气|合计 10 点|63.5 秒|5 支军团|9 次军令|2\/3 次有效侧后合击|11 次背后命中|2 支敌军彻底溃败|2 次追歼|7 名溃兵/,
  );
});

test("军师即使伤害最高，复盘也优先展示指挥效果而不是输出亮点", () => {
  const strategist = {
    ...sampleResult.regiments[1],
    id: "player-strategist-output",
    type: "strategist" as const,
    damageDealt: 3314,
    kills: 23,
    strategistEffect: {
      ordersIssued: 12,
      formationChanges: 5,
      commandedRegiments: 6,
      commandSeconds: 71,
      estimatedBenefit: 1120,
      estimatedRisk: 390,
      rejectedDecisions: 6,
      lastRejectedReason: "弓兵放弃侧移：净值-41",
      flankOrders: 4,
      flankCompletions: 3,
      rearHits: 16,
      focusFireHits: 22,
      focusFireMoralePressure: 7.1,
      meleeMoralePressure: 5,
      moralePressure: 12.1,
      routedRegiments: 3,
      pursuitOrders: 3,
      pursuitKills: 9,
    },
  };
  const result: BattleResult = {
    ...sampleResult,
    regiments: [...sampleResult.regiments, strategist],
  };

  const diagnostics = buildTacticalDiagnostics(result);
  assert.equal(diagnostics[0].title, "军师指挥");
  assert.match(
    diagnostics[0].detail,
    /不直接提高伤害、命中或防御|集中射击额外压制 7 点士气|多军团合击额外压制 5 点士气|合计 12 点|12 次军令|3\/4 次有效侧后合击|16 次背后命中|3 支敌军彻底溃败|追歼消灭 9 名溃兵|6 支军团/,
  );
  assert.doesNotMatch(diagnostics[0].detail, /3,314|23 人|总输出/);
});
