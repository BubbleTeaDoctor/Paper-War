import { UNITS } from "./data";
import type {
  BattleResult,
  RegimentBattleResult,
} from "./engine";

export interface TacticalDiagnostic {
  title: string;
  tone: "positive" | "warning" | "danger";
  detail: string;
}

function formatNumber(value: number) {
  return Math.round(value).toLocaleString("zh-CN");
}

function mainLossSource(
  regiment: RegimentBattleResult,
  result: BattleResult,
) {
  const source = [...regiment.lossSources].sort(
    (first, second) => second.kills - first.kills,
  )[0];
  if (!source) return undefined;
  const sourceReport = result.regiments.find(
    (candidate) => candidate.id === source.regimentId,
  );
  return {
    ...source,
    name: UNITS[sourceReport?.type ?? source.type].name,
  };
}

export function buildRegimentSpotlight(
  regiment: RegimentBattleResult,
  result: BattleResult,
) {
  if (regiment.strategistEffect) {
    const effect = regiment.strategistEffect;
    return `全军指挥：军师不直接提高伤害、命中或防御；可直接归因的额外效果为集中射击压制 ${formatNumber(effect.focusFireMoralePressure)} 点士气、多军团合击压制 ${formatNumber(effect.meleeMoralePressure)} 点士气，合计 ${formatNumber(effect.moralePressure)} 点。持续统筹 ${effect.commandSeconds} 秒，向 ${effect.commandedRegiments} 支军团下达 ${effect.ordersIssued} 次军令，并放弃 ${effect.rejectedDecisions} 个风险高于收益的行动${effect.lastRejectedReason ? `（最近：${effect.lastRejectedReason}）` : ""}；完成 ${effect.flankCompletions}/${effect.flankOrders} 次有效侧后合击、${effect.rearHits} 次背后命中，迫使 ${effect.routedRegiments} 支敌军彻底溃败，并在 ${effect.pursuitOrders} 次追歼中消灭 ${effect.pursuitKills} 名溃兵。`;
  }
  if (regiment.warDrumEffect) {
    const effect = regiment.warDrumEffect;
    return `战鼓支援：命中 +6 促成 ${effect.accuracyHits} 次本会落空的真实命中，这些命中实际额外造成 ${formatNumber(effect.accuracyDamage)} 伤害、${effect.accuracyKills} 次击杀。平均覆盖 ${effect.averageCoveredSoldiers} 人、峰值覆盖 ${effect.peakCoveredSoldiers} 人，额外恢复 ${formatNumber(effect.staminaRestored)} 体力${effect.rallies ? `，并完成 ${effect.rallies} 次重整救援` : ""}。`;
  }
  const allies = result.regiments.filter(
    (candidate) => candidate.team === regiment.team,
  );
  const highestDamage = Math.max(
    0,
    ...allies.map((candidate) => candidate.damageDealt),
  );
  const highestKills = Math.max(0, ...allies.map((candidate) => candidate.kills));

  if (regiment.damageDealt === highestDamage && regiment.damageDealt > 0) {
    return `全军输出核心：造成 ${formatNumber(regiment.damageDealt)} 伤害，斩获 ${regiment.kills} 人。`;
  }
  if (regiment.kills === highestKills && regiment.kills > 0) {
    return `斩获最多：击杀 ${regiment.kills} 人，造成 ${formatNumber(regiment.damageDealt)} 伤害。`;
  }
  if (regiment.knockdowns >= 4) {
    return `破阵表现：完成 ${regiment.knockdowns} 次击倒、${regiment.chargeImpacts} 次冲锋接触。`;
  }
  if (regiment.chargeCycles > 0) {
    return `完成 ${regiment.chargeCycles} 轮完整冲锋，共命中 ${regiment.chargeImpacts} 次。`;
  }
  if (regiment.shotsFired >= regiment.initialSoldiers * 4) {
    return `持续火力：全场发射 ${regiment.shotsFired} 枚投射物，取得 ${regiment.kills} 次击杀。`;
  }
  const lossSource = mainLossSource(regiment, result);
  if (lossSource) {
    return `主要承压：${lossSource.kills} 人被${lossSource.name}击杀。`;
  }
  return `完成 ${regiment.attackAttempts} 次攻击尝试，造成 ${formatNumber(regiment.damageDealt)} 伤害。`;
}

export function buildTacticalDiagnostics(
  result: BattleResult,
): TacticalDiagnostic[] {
  const player = result.regiments.filter(
    (regiment) => regiment.team === "player",
  );
  const enemy = result.regiments.filter(
    (regiment) => regiment.team === "enemy",
  );
  const playerDamage = player.reduce(
    (sum, regiment) => sum + regiment.damageDealt,
    0,
  );
  const strategist = player.find(
    (regiment) => regiment.type === "strategist" && regiment.strategistEffect,
  );
  const warDrums = player.filter(
    (regiment) => regiment.type === "warDrum" && regiment.warDrumEffect,
  );
  const combatRegiments = player.filter(
    (regiment) => regiment.type !== "strategist",
  );
  const topDamage = [
    ...(combatRegiments.length ? combatRegiments : player),
  ].sort(
    (first, second) => second.damageDealt - first.damageDealt,
  )[0];
  const topThreat = [...enemy].sort(
    (first, second) =>
      second.kills * 4 +
      second.knockdowns * 2 +
      second.damageDealt / 100 -
      (first.kills * 4 + first.knockdowns * 2 + first.damageDealt / 100),
  )[0];
  const exposedRanged = player
    .filter((regiment) => Boolean(UNITS[regiment.type].range))
    .sort(
      (first, second) =>
        second.casualties / Math.max(1, second.initialSoldiers) -
        first.casualties / Math.max(1, first.initialSoldiers),
    )[0];
  const mostExposed = exposedRanged ?? [...player].sort(
    (first, second) =>
      second.casualties / Math.max(1, second.initialSoldiers) -
      first.casualties / Math.max(1, first.initialSoldiers),
  )[0];

  const diagnostics: TacticalDiagnostic[] = [];
  if (strategist?.strategistEffect) {
    const effect = strategist.strategistEffect;
    diagnostics.push({
      title: "军师指挥",
      tone: "positive",
      detail: `军师不直接提高伤害、命中或防御；集中射击额外压制 ${formatNumber(effect.focusFireMoralePressure)} 点士气，多军团合击额外压制 ${formatNumber(effect.meleeMoralePressure)} 点士气，合计 ${formatNumber(effect.moralePressure)} 点。下达 ${effect.ordersIssued} 次军令，完成 ${effect.flankCompletions}/${effect.flankOrders} 次有效侧后合击、${effect.rearHits} 次背后命中，迫使 ${effect.routedRegiments} 支敌军彻底溃败，追歼消灭 ${effect.pursuitKills} 名溃兵，并统筹 ${effect.commandedRegiments} 支军团。`,
    });
  } else if (topDamage) {
    const share = Math.round(
      (topDamage.damageDealt / Math.max(1, playerDamage)) * 100,
    );
    diagnostics.push({
      title: "我方亮点",
      tone: "positive",
      detail: `${UNITS[topDamage.type].name}造成 ${formatNumber(topDamage.damageDealt)} 伤害、斩获 ${topDamage.kills} 人，占我方总输出 ${share}%。`,
    });
  }
  if (warDrums.length) {
    const effects = warDrums.flatMap((regiment) =>
      regiment.warDrumEffect ? [regiment.warDrumEffect] : [],
    );
    const accuracyHits = effects.reduce(
      (sum, effect) => sum + effect.accuracyHits,
      0,
    );
    const accuracyDamage = effects.reduce(
      (sum, effect) => sum + effect.accuracyDamage,
      0,
    );
    const accuracyKills = effects.reduce(
      (sum, effect) => sum + effect.accuracyKills,
      0,
    );
    diagnostics.push({
      title: "战鼓增益",
      tone: "positive",
      detail: `命中 +6 共促成 ${accuracyHits} 次本会落空的真实命中，实际额外造成 ${formatNumber(accuracyDamage)} 伤害、${accuracyKills} 次击杀。`,
    });
  }
  if (topThreat) {
    diagnostics.push({
      title: "最大威胁",
      tone: "danger",
      detail: `敌方${UNITS[topThreat.type].name}击杀 ${topThreat.kills} 人并完成 ${topThreat.knockdowns} 次击倒，应优先牵制或避开其正面。`,
    });
  }
  if (mostExposed) {
    const source = mainLossSource(mostExposed, result);
    const rangedDetail = UNITS[mostExposed.type].range
      ? `仅发射 ${mostExposed.shotsFired} 枚投射物`
      : `完成 ${mostExposed.attackAttempts} 次攻击尝试`;
    diagnostics.push({
      title: "下次调整",
      tone: "warning",
      detail: `${UNITS[mostExposed.type].name}伤亡 ${mostExposed.casualties}/${mostExposed.initialSoldiers}，${rangedDetail}${source ? `，其中 ${source.kills} 人被${source.name}击杀` : ""}；建议调整站位与保护方向。`,
    });
  }

  const fallbacks: TacticalDiagnostic[] = [
    {
      title: "阵线观察",
      tone: "warning",
      detail: `我方共击杀 ${result.playerKills} 人，敌方共击杀 ${result.enemyKills} 人；重试时优先保护伤亡最高的军团。`,
    },
    {
      title: "战斗节奏",
      tone: "warning",
      detail: `本场用时 ${Math.round(result.duration)} 秒，可在接战前重新检查朝向、阵型与远程射界。`,
    },
    {
      title: "兵力交换",
      tone: "warning",
      detail: `战后剩余价值：我方 ${result.playerRemaining}，敌方 ${result.enemyRemaining}。`,
    },
  ];
  for (const fallback of fallbacks) {
    if (diagnostics.length >= 3) break;
    diagnostics.push(fallback);
  }
  return diagnostics.slice(0, 3);
}
