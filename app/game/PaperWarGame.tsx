"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { assetPath } from "./assets";
import {
  CAMPAIGN_ENEMY_BUDGETS,
  EMPTY_COUNTS,
  MAPS,
  UNIT_ORDER,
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
  armyFromCounts,
  armyItem,
  makeEnemyArmy,
  totalArmyValue,
  type ArmyCounts,
  type ArmyItem,
  type MapKey,
  type UnitKey,
  type UpgradeKey,
} from "./data";
import {
  PaperBattleCanvas,
  type BattleCanvasHandle,
} from "./PaperBattleCanvas";
import {
  FORMATION_OPTIONS,
  formationAllowed,
  type BattleOverview,
  type BattleResult,
  type FormationKey,
  type RegimentBattleResult,
  type SelectionView,
} from "./engine";
import { terrainFeatures } from "./terrain";
import { drawTerrainComponents } from "./terrainCanvas";
import "./game.css";

type Screen = "menu" | "builder" | "sandbox" | "battlefield" | "result";
type Mode = "campaign" | "sandbox";

interface Scenario {
  key: string;
  mapKey: MapKey;
  playerArmy: ArmyItem[];
  enemyArmy: ArmyItem[];
  seed: number;
  enemyStatMultiplier: number;
}

function loadMapPreviewImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

function MapCardPreview({ mapKey }: { mapKey: MapKey }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const map = MAPS[mapKey];
    const sources = [
      ...new Set([
        map.image,
        ...terrainFeatures(map).flatMap((feature) =>
          feature.image ? [feature.image] : [],
        ),
      ]),
    ];
    let cancelled = false;
    void Promise.all(
      sources.map(async (source) => [source, await loadMapPreviewImage(source)] as const),
    )
      .then((entries) => {
        if (cancelled || !canvasRef.current) return;
        const context = canvasRef.current.getContext("2d");
        if (!context) return;
        const images = Object.fromEntries(entries);
        context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        context.save();
        context.scale(
          canvasRef.current.width / WORLD_WIDTH,
          canvasRef.current.height / WORLD_HEIGHT,
        );
        context.drawImage(images[map.image], 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
        drawTerrainComponents(context, map, images);
        context.restore();
      })
      .catch(() => {
        // Keep the card blank if an asset cannot be loaded.
      });
    return () => {
      cancelled = true;
    };
  }, [mapKey]);

  return <canvas ref={canvasRef} width={800} height={450} aria-hidden="true" />;
}

interface SavedCampaign {
  stage: number;
  coins: number;
  army: ArmyItem[];
  campaignSeed: number;
}

function BattlePowerComparison({
  overview,
}: {
  overview: BattleOverview;
}) {
  const total = overview.player + overview.enemy;
  const playerShare = total > 0 ? (overview.player / total) * 100 : 50;
  const enemyShare = 100 - playerShare;
  const playerRemaining = overview.playerInitial
    ? Math.round((overview.player / overview.playerInitial) * 100)
    : 0;
  const enemyRemaining = overview.enemyInitial
    ? Math.round((overview.enemy / overview.enemyInitial) * 100)
    : 0;
  return (
    <div
      className="battle-power"
      aria-label={`总军力：蓝方 ${overview.player}，红方 ${overview.enemy}`}
    >
      <div className="battle-power__labels">
        <strong className="battle-power__player">
          蓝方 {overview.player.toLocaleString("zh-CN")}
          <small>{playerRemaining}%</small>
        </strong>
        <span>总军力</span>
        <strong className="battle-power__enemy">
          <small>{enemyRemaining}%</small>
          红方 {overview.enemy.toLocaleString("zh-CN")}
        </strong>
      </div>
      <div className="battle-power__track">
        <i style={{ width: `${playerShare}%` }} />
        <b style={{ width: `${enemyShare}%` }} />
      </div>
    </div>
  );
}

const CAMPAIGN_MAPS: MapKey[] = [
  "hill",
  "river",
  "pinePass",
  "village",
  "doubleBridge",
  "ruinField",
  "hill",
  "village",
];

const INITIAL_PLAYER_COUNTS: ArmyCounts = {
  swordShield: 2,
  spearShield: 1,
  greatsword: 1,
  archer: 1,
  skirmisher: 0,
  warDrum: 0,
  horseArcher: 0,
  cavalry: 1,
  warElephant: 0,
  heroInfantry: 0,
  heroArcher: 0,
  heroCavalry: 0,
};

const INITIAL_ENEMY_COUNTS: ArmyCounts = {
  swordShield: 2,
  spearShield: 1,
  greatsword: 0,
  archer: 1,
  skirmisher: 0,
  warDrum: 0,
  horseArcher: 0,
  cavalry: 1,
  warElephant: 0,
  heroInfantry: 0,
  heroArcher: 0,
  heroCavalry: 0,
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function cloneCounts(counts: ArmyCounts): ArmyCounts {
  return { ...counts };
}

function armyValueFromCounts(counts: ArmyCounts) {
  return UNIT_ORDER.reduce(
    (sum, type) => sum + counts[type] * UNITS[type].cost,
    0,
  );
}

function SetupPowerComparison({
  player,
  enemy,
}: {
  player: number;
  enemy: number;
}) {
  const total = player + enemy;
  const playerShare = total > 0 ? (player / total) * 100 : 50;
  const enemyShare = 100 - playerShare;
  const difference = Math.abs(player - enemy);
  const summary =
    difference === 0
      ? total === 0
        ? "双方尚未配置军团"
        : "双方军力相同"
      : `${player > enemy ? "玩家" : "电脑"}领先 ${difference.toLocaleString("zh-CN")}`;

  return (
    <section
      className="setup-power"
      aria-label={`军力对比：玩家 ${player}，电脑 ${enemy}`}
    >
      <header>
        <div>
          <p className="eyebrow">实时统计 · 按兵种费用计算</p>
          <h2>军力对比</h2>
        </div>
        <span>{summary}</span>
      </header>
      <div className="setup-power__labels">
        <strong className="setup-power__player">
          玩家 <b>{player.toLocaleString("zh-CN")}</b>
        </strong>
        <strong className="setup-power__enemy">
          电脑 <b>{enemy.toLocaleString("zh-CN")}</b>
        </strong>
      </div>
      <div className="setup-power__track" aria-hidden="true">
        <i style={{ width: `${playerShare}%` }} />
        <b style={{ width: `${enemyShare}%` }} />
      </div>
    </section>
  );
}

function UnitConfigTooltip({ type, id }: { type: UnitKey; id: string }) {
  const unit = UNITS[type];
  const skills = [
    unit.heroSkill?.name,
    unit.passiveSkill?.name,
    ...unit.traits.map((trait) => trait.name),
  ].filter(Boolean);

  return (
    <aside className="unit-config-tooltip" id={id} role="tooltip">
      <header>
        <div>
          <b>{unit.name}</b>
          <small>{unit.subtitle}</small>
        </div>
        <strong>{unit.cost} 军力/队</strong>
      </header>
      <div className="unit-config-tooltip__stats">
        <span>兵力 <b>{unit.soldiers}</b></span>
        <span>生命 <b>{unit.health}</b></span>
        <span>护甲 <b>{unit.armor}</b></span>
        <span>近伤 <b>{unit.meleeDamage}</b></span>
        <span>穿甲 <b>{unit.armorPierce}</b></span>
        <span>速度 <b>{unit.speed}</b></span>
        {unit.rangedDamage ? <span>远伤 <b>{unit.rangedDamage}</b></span> : null}
        {unit.range ? <span>射程 <b>{unit.range}</b></span> : null}
      </div>
      <p>{unit.ai}</p>
      <small>技能：{skills.join(" · ")}</small>
    </aside>
  );
}

function StatPill({
  label,
  value,
  tone,
  help,
}: {
  label: string;
  value: string | number;
  tone?: "red" | "blue" | "gold";
  help?: string;
}) {
  return (
    <span
      className={`stat-pill ${tone ? `stat-pill--${tone}` : ""} ${
        help ? "stat-help" : ""
      }`}
      tabIndex={help ? 0 : undefined}
    >
      <small>{label}</small>
      <strong>{value}</strong>
      {help ? (
        <span className="stat-tooltip" role="tooltip">
          {help}
        </span>
      ) : null}
    </span>
  );
}

function SelectionStat({
  label,
  value,
  help,
}: {
  label: string;
  value: string | number;
  help: string;
}) {
  return (
    <span className="stat-help" tabIndex={0}>
      {label} <b>{value}</b>
      <span className="stat-tooltip" role="tooltip">
        {help}
      </span>
    </span>
  );
}

function UnitCard({
  type,
  action,
  disabled,
  actionLabel,
  compact = false,
}: {
  type: UnitKey;
  action?: () => void;
  disabled?: boolean;
  actionLabel?: string;
  compact?: boolean;
}) {
  const unit = UNITS[type];
  return (
    <article className={`unit-card ${compact ? "unit-card--compact" : ""}`}>
      <div className="unit-card__head">
        <img src={unit.image} alt="" />
        <div>
          <p className="eyebrow">{unit.subtitle}</p>
          <h3>{unit.name}</h3>
          <div className="unit-cost">
            <span>{unit.soldiers} 人</span>
            <b>{unit.cost}</b>
          </div>
        </div>
      </div>
      {!compact && (
        <>
          <div className="stat-grid">
            <StatPill
              label="生命"
              value={unit.health}
              help="每名普通士兵的基础生命。降到 0 时该士兵阵亡；主帅会再乘专属生命倍率。"
            />
            <StatPill
              label="护甲"
              value={unit.armor}
              help="有效护甲=max(0，护甲−敌方穿甲)；减伤后伤害=原始伤害×100÷(有效护甲+100)。"
            />
            <StatPill
              label="命中"
              value={`${unit.accuracy}%`}
              help="最终命中=clamp(命中×属性倍率×体力倍率−目标闪避+侧击/高地/战鼓修正，25%，95%)。每名士兵按自身是否位于战鼓范围内独立结算，且多支战鼓不可叠加。"
            />
            <StatPill
              label="近伤"
              value={unit.meleeDamage}
              help="近战原始伤害=近伤×强化×体力×兵种克制×高地；之后再结算护甲、穿甲和正面盾牌。"
            />
            <StatPill
              label="穿甲"
              value={unit.armorPierce}
              help="近战与箭矢都会先用此数值削减目标护甲：有效护甲=max(0，目标护甲−穿甲)。"
            />
            <StatPill
              label="速度"
              value={unit.speed}
              help="基础每秒移动距离；会受到体力、上坡、浅滩、追击与技能倍率影响。"
            />
            <StatPill
              label="士气"
              value={unit.morale}
              help="军团士气上限。主要随阵亡下降，骑兵冲击与包夹会额外打击；战胜敌军和休息会恢复。"
            />
            <StatPill
              label="碰撞"
              value={unit.collisionRadius}
              help="士兵纸牌的物理半径；用于地形寻路、单位分离和冲锋接触判定。"
            />
            <StatPill
              label="稳定"
              value={unit.stability}
              help="抵抗冲撞与击倒的基础值。实时稳定还会受体力、架枪和身边同阵士兵支撑影响。"
            />
            {unit.shield > 0 ? (
              <StatPill
                label="盾牌"
                value={`远${unit.shield}% · 近22%`}
                help={`攻击从正面 120° 内命中时生效：远程伤害降低 ${unit.shield}%，近战伤害降低 22%。侧面和背面攻击不享受盾牌减伤。`}
              />
            ) : null}
            {unit.range ? (
              <StatPill
                label="射程"
                value={unit.range}
                tone="blue"
                help="基础有效射程；站在本方独占的高地时提高 30%。超出射程不会发动远程攻击。"
              />
            ) : null}
            {unit.rangedDamage ? (
              <StatPill
                label="远伤"
                value={unit.rangedDamage}
                tone="blue"
                help="每枚命中投射物的基础伤害；会乘强化、体力、高地、兵种克制与主帅倍率，再结算目标护甲和正面盾牌。"
              />
            ) : null}
          </div>
          {unit.heroSkill ? (
            <div className="hero-skill-card">
              <b>{unit.heroSkill.name}</b>
              <span>
                {unit.heroSkill.effect} · 持续 {unit.heroSkill.duration} 秒 · CD{" "}
                {unit.heroSkill.cooldown} 秒
              </span>
              <small>{unit.heroSkill.trigger}</small>
            </div>
          ) : null}
          {unit.passiveSkill ? (
            <div className="hero-skill-card">
              <b>被动 · {unit.passiveSkill.name}</b>
              <span>{unit.passiveSkill.effect}</span>
              <small>{unit.passiveSkill.trigger}</small>
            </div>
          ) : null}
          <p className="ai-copy">
            <span>AI</span>
            {unit.ai}
          </p>
          <div className="unit-trait-skills">
            <p>固有技能</p>
            {unit.traits.map((trait) => (
              <article key={trait.name}>
                <b>被动 · {trait.name}</b>
                <span>{trait.effect}</span>
                {trait.trigger ? <small>{trait.trigger}</small> : null}
              </article>
            ))}
          </div>
        </>
      )}
      {action ? (
        <button className="paper-button paper-button--small" onClick={action} disabled={disabled}>
          {actionLabel ?? `购买 · ${unit.cost}`}
        </button>
      ) : null}
    </article>
  );
}

function FormationStrip({
  army,
  selectedId,
  onSelect,
  onRemove,
}: {
  army: ArmyItem[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onRemove?: (item: ArmyItem) => void;
}) {
  if (!army.length) {
    return <div className="empty-note">还没有军团。先从上面的兵种卡购买纸片兵牌。</div>;
  }
  return (
    <div className="formation-strip">
      {army.map((item, index) => {
        const unit = UNITS[item.type];
        const levels = Object.values(item.upgrades).reduce(
          (sum, value) => sum + (value ?? 0),
          0,
        );
        return (
          <button
            className={`formation-chip ${item.id === selectedId ? "is-selected" : ""}`}
            key={item.id}
            onClick={() => onSelect(item.id)}
          >
            <img src={unit.image} alt="" />
            <span>
              <b>
                {index + 1}. {unit.name}
              </b>
              <small>
                {unit.soldiers} 人 · 强化 {levels}/3
              </small>
            </span>
            {onRemove ? (
              <i
                role="button"
                tabIndex={0}
                aria-label={`移除${unit.name}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onRemove(item);
                }}
              >
                ×
              </i>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function SelectionPanel({
  selection,
  onFormationChange,
  onDeselect,
}: {
  selection?: SelectionView;
  onFormationChange: (formation: FormationKey) => void;
  onDeselect: () => void;
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  if (!selection) {
    return (
      <aside className="selection-panel selection-panel--empty">
        <span className="selection-panel__pin">检视</span>
        <h3>点击一名士兵</h3>
        <p>选择军团后，这里会实时显示生命、士气、命中、AI 状态与当前目标。</p>
      </aside>
    );
  }
  const { regiment, definition } = selection;
  const activeFormation = FORMATION_OPTIONS.find(
    (formation) => formation.key === regiment.formation,
  )!;
  const passiveActive =
    definition.passiveSkill?.key === "spearWall"
      ? regiment.brace
      : definition.passiveSkill?.key === "lastStandFrenzy"
        ? regiment.heroFrenzy
        : definition.passiveSkill?.key === "warDrumAura"
          ? regiment.morale > 0 && selection.alive > 0
        : false;
  return (
    <aside className="selection-panel">
      <div className="selection-panel__topline">
        <span className="selection-panel__pin">
          {regiment.team === "player" ? "我方" : "敌军"} · {regiment.mode}
        </span>
        <button
          type="button"
          className="selection-panel__close"
          onClick={onDeselect}
          aria-label="取消选择"
        >
          取消选择 ×
        </button>
      </div>
      <div className="selection-title">
        <img src={definition.image} alt="" />
        <div>
          <h3>{definition.name}</h3>
          <p>
            {selection.alive}/{selection.max} 人 · 击杀 {regiment.kills}
          </p>
        </div>
      </div>
      <div className="meter-row">
        <label>
          平均生命
          <span>{Math.round(selection.averageHp * 100)}%</span>
        </label>
        <div className="meter">
          <i style={{ width: `${selection.averageHp * 100}%` }} />
        </div>
      </div>
      <div className="meter-row meter-row--morale">
        <label>
          士气
          <span>
            {Math.max(0, Math.round(regiment.morale))}/{Math.round(regiment.maxMorale)}
          </span>
        </label>
        <div className="meter">
          <i
            style={{
              width: `${Math.max(0, (regiment.morale / regiment.maxMorale) * 100)}%`,
            }}
          />
        </div>
      </div>
      <div className="meter-row meter-row--stamina">
        <label>
          体力 · {selection.fatigueName}
          <span>{Math.round(selection.averageStamina * 100)}%</span>
        </label>
        <div className="meter">
          <i style={{ width: `${selection.averageStamina * 100}%` }} />
        </div>
      </div>
      <button
        type="button"
        className="selection-details-toggle"
        onClick={() => setDetailsOpen((open) => !open)}
        aria-expanded={detailsOpen}
      >
        {detailsOpen ? "收起属性" : "阵型、属性与指令"}
      </button>
      <div
        className={`selection-details ${detailsOpen ? "is-open" : ""}`}
      >
      {regiment.team === "player" ? (
        <section className="formation-controls">
          <header>
            <div>
              <small>军团阵型</small>
              <strong>{activeFormation.name}</strong>
            </div>
            <span>{activeFormation.summary}</span>
          </header>
          <div>
            {FORMATION_OPTIONS.map((formation) => {
              const allowed = formationAllowed(regiment.type, formation.key);
              return (
                <button
                  key={formation.key}
                  className={
                    regiment.formation === formation.key ? "is-active" : ""
                  }
                  disabled={!allowed}
                  onClick={() => onFormationChange(formation.key)}
                  title={allowed ? formation.effect : "该兵种没有盾牌，不能组成盾墙"}
                >
                  {formation.name}
                </button>
              );
            })}
          </div>
          <p>{activeFormation.effect}</p>
        </section>
      ) : null}
      <div className="selection-stats">
        <SelectionStat
          label="护甲"
          value={definition.armor}
          help="有效护甲=max(0，护甲×属性倍率−敌方穿甲)；实际伤害=原始伤害×100÷(有效护甲+100)。"
        />
        <SelectionStat
          label="当前命中"
          value={`${selection.hitChance}%`}
          help="当前命中已计入目标闪避、体力、敌我属性倍率、高地、战鼓和目标阵型。战鼓按范围内实际受益士兵比例显示平均修正；普通结果限制在 25%—95%。"
        />
        {selection.supportAccuracyBonus > 0 ? (
          <SelectionStat
            label="战鼓增益"
            value={`${Math.round(selection.supportCoverage * 100)}% 兵员受益`}
            help={`光环内每名士兵独立获得命中 +${WAR_DRUM_ACCURACY_BONUS}、攻击 +${WAR_DRUM_DAMAGE_BONUS}、破甲 +${WAR_DRUM_ARMOR_PIERCE_BONUS}，并在战斗中每秒恢复 ${WAR_DRUM_STAMINA_REGEN_PER_SECOND} 点体力。多支战鼓不会叠加。`}
          />
        ) : null}
        <SelectionStat
          label="当前近伤"
          value={Math.round(selection.effectiveMeleeDamage)}
          help="当前每次近战的原始伤害，已计入伤害强化、敌我属性倍率与平均体力；命中后还会结算克制、护甲、盾牌和高地。"
        />
        <SelectionStat
          label="当前穿甲"
          value={selection.effectiveArmorPierce.toFixed(1)}
          help="命中时直接从目标护甲中扣除。步兵英雄剑术与弓兵英雄极速射击期间，最终穿甲提高 50%；远程投射物使用发射时的实际穿甲。"
        />
        {definition.rangedDamage ? (
          <SelectionStat
            label="当前远伤"
            value={Math.round(selection.effectiveRangedDamage)}
            help="每枚命中投射物的当前原始伤害，已计入强化、属性倍率与体力；落地时再结算当前穿甲、目标护甲和正面盾牌。"
          />
        ) : null}
        <SelectionStat
          label="碰撞半径"
          value={definition.collisionRadius}
          help="纸牌实际参与地形、士兵分离与冲锋触碰判定的半径。冲锋使用整段移动轨迹检测，快速交叉也会触发。"
        />
        <SelectionStat
          label="当前速度"
          value={Math.round(regiment.speedNow)}
          help="当前军团中心速度，已经计入体力、坡度、浅滩、阵型、AI 移动倍率和英雄技能。盾墙与方阵更慢，纵列与楔形更快。"
        />
        <SelectionStat
          label="质量"
          value={definition.mass.toFixed(2)}
          help="冲击力=质量×双方相对速度。双方迎面冲锋时相对速度更高，同向追击时显著降低。"
        />
        <SelectionStat
          label="当前稳定"
          value={Math.round(selection.effectiveStability)}
          help="当前稳定=基础稳定×体力倍率×架枪倍率×队友支撑×当前阵型倍率。枪兵正面架枪提高至约 2.6 倍；盾墙、方阵更稳，松散阵和楔形更容易被冲散。"
        />
        {definition.shield > 0 ? (
          <SelectionStat
            label="盾牌减伤"
            value={`远${definition.shield}% · 近22%`}
            help={`仅在攻击从正面 120° 内命中时生效。远程伤害乘 ${(
              1 -
              definition.shield / 100
            ).toFixed(2)}，近战伤害乘 0.78；侧面和背面攻击不减伤。`}
          />
        ) : null}
        {definition.range ? (
          <SelectionStat
            label="有效射程"
            value={Math.round(selection.effectiveRange)}
            help="基础射程加当前地形修正。处于高地且目标不在同一高地时，远程兵种有效射程提高 30%。"
          />
        ) : null}
        {definition.key === "warDrum" ? (
          <>
            <SelectionStat
              label="乐曲范围"
              value={WAR_DRUM_AURA_RADIUS}
              help="以战鼓队中心为圆心的实时影响半径。选中战鼓队时，战场上的金色虚线圆会显示这条精确边界。"
            />
            <SelectionStat
              label="重整战鼓"
              value={regiment.skillUses > 0 ? "本场已发动" : "待命"}
              help="每场自动发动一次：范围内尚未永久败退的友军溃逃时，立即恢复 30% 士气、停止逃跑并获得 8 秒重整保护。触发时战场顶部会显示醒目提示。"
            />
            <SelectionStat
              label="命中提升"
              value={`+${WAR_DRUM_ACCURACY_BONUS}`}
              help="每名位于范围内的友军独立提高近战与远程命中率；同军团位于范围外的士兵不会获得效果。"
            />
            <SelectionStat
              label="攻击 / 破甲"
              value={`+${WAR_DRUM_DAMAGE_BONUS} / +${WAR_DRUM_ARMOR_PIERCE_BONUS}`}
              help="每名位于范围内的友军近战和远程攻击提高 2 点，破甲提高 2 点。"
            />
            <SelectionStat
              label="士气减损"
              value={`-${Math.round((1 - WAR_DRUM_MORALE_LOSS_MULTIPLIER) * 100)}%`}
              help="范围内友军受到伤害、阵亡冲击、侧击和包围时的士气损失按此比例降低。"
            />
            <SelectionStat
              label="持续回体"
              value={`+${WAR_DRUM_STAMINA_REGEN_PER_SECOND}/秒`}
              help={`范围内友军无需脱战也会持续缓慢恢复体力；停下休息时仍额外获得 ${Math.round((WAR_DRUM_STAMINA_RECOVERY_MULTIPLIER - 1) * 100)}% 恢复速度。`}
            />
          </>
        ) : null}
        {definition.ammo ? (
          <SelectionStat
            label={definition.key === "skirmisher" ? "剩余标枪" : "剩余箭矢"}
            value={`${regiment.ammo}/${definition.ammo * definition.soldiers}`}
            help={
              definition.key === "skirmisher"
                ? "每名散兵独立携带 5 支标枪。全团标枪耗尽后才会改用短矛近战。"
                : "每名射手独立携带 40 支箭。个人弹药耗尽或无法脱离近敌时会改用较弱近战武器。"
            }
          />
        ) : null}
        {!definition.range || definition.baseType === "horseArcher" ? (
          <>
            <SelectionStat
              label="相对速度"
              value={Math.round(selection.impactRelativeSpeed)}
              help="相对速度=攻击者速度向量−目标速度向量的长度；迎面更高，同向更低。"
            />
            <SelectionStat
              label="当前冲击力"
              value={Math.round(selection.impactForce)}
            help="冲击力=质量×相对速度；达到被撞士兵的实时稳定值时会击倒并冲散。枪兵正面架枪会同时削弱骑兵或战象的冲击力并大幅提高稳定。"
            />
            <SelectionStat
              label="冲锋伤害"
              value={Math.round(selection.impactDamage)}
              help="冲锋伤害=兵种冲锋值×速度比例+冲击力×0.12；冲击骑兵再获得 60×速度比例，最后结算护甲与高地。"
            />
            <SelectionStat
              label="蓄势完成"
              value={`${selection.impactReady}/${selection.alive}`}
              help="连续移动满 3 秒且体力不低于 55%即可蓄势；所有骑兵与战象在移动期间触碰敌人都会立即结算冲撞。"
            />
          </>
        ) : null}
        {definition.baseType === "cavalry" ||
        definition.baseType === "horseArcher" ? (
          <>
            <SelectionStat
              label="本轮冲击"
              value={`${regiment.chargeParticipantIds.length}/${Math.max(
                1,
                Math.ceil(selection.alive * 0.75),
              )}`}
              help="冲击骑兵以及弹药耗尽的骑射手，至少需要 3/4 存活成员打出冲撞，才会凿穿或拉开重整。"
            />
            <SelectionStat
              label="完成冲锋"
              value={regiment.chargeCycles}
              help="已完成的集体冲锋轮数；脱离、恢复体力并重新蓄势后可再次冲锋。"
            />
          </>
        ) : null}
      </div>
      {definition.heroSkill ? (
        <div
          className={`hero-skill-status ${
            selection.skillActiveRemaining > 0 ? "is-active" : ""
          }`}
        >
          <div>
            <small>自动技能</small>
            <strong>{definition.heroSkill.name}</strong>
          </div>
          <b>
            {selection.skillActiveRemaining > 0
              ? `生效 ${Math.ceil(selection.skillActiveRemaining)} 秒`
              : selection.skillCooldownRemaining > 0
                ? `冷却 ${Math.ceil(selection.skillCooldownRemaining)} 秒`
                : "就绪"}
          </b>
          <span>{definition.heroSkill.effect}</span>
          <em>{definition.heroSkill.trigger}</em>
        </div>
      ) : null}
      {definition.passiveSkill ? (
        <div
          className={`hero-skill-status ${passiveActive ? "is-active" : ""}`}
        >
          <div>
            <small>自动被动</small>
            <strong>{definition.passiveSkill.name}</strong>
          </div>
          <b>
            {passiveActive
              ? "生效中"
              : definition.passiveSkill.key === "lastStandFrenzy"
                ? "等待半数触发"
                : definition.passiveSkill.key === "warDrumAura"
                  ? "等待友军进入范围"
                  : "等待架枪"}
          </b>
          <span>{definition.passiveSkill.effect}</span>
          <em>{definition.passiveSkill.trigger}</em>
        </div>
      ) : null}
      <div className="selection-trait-skills">
        <small>固有技能</small>
        {definition.traits.map((trait) => (
          <article key={trait.name}>
            <b>{trait.name}</b>
            <span>{trait.effect}</span>
            {trait.trigger ? <em>{trait.trigger}</em> : null}
          </article>
        ))}
      </div>
      <div className={`terrain-effect terrain-effect--${selection.terrainTone}`}>
        <small>当前地形</small>
        <strong>{selection.terrainName}</strong>
        <span>{selection.terrainDetail}</span>
      </div>
      <div className="target-note">
        <small>{regiment.moveOrder ? "当前命令" : "当前目标"}</small>
        <strong>
          {regiment.moveOrder
            ? `${regiment.moveOrderArrived ? "坚守" : "移动"} · ${Math.round(
                regiment.moveOrder.x,
              )}, ${Math.round(regiment.moveOrder.y)}`
            : `${selection.orderedTarget ? "手动锁定 · " : ""}${selection.targetName}`}
        </strong>
        {regiment.team === "player" && regiment.mode !== "部署" ? (
          <>
            <em className="desktop-only">
              右键地面移动并坚守；右键敌军或左键敌军可锁定攻击目标
            </em>
            <em className="touch-only">
              点地面移动并坚守；点敌军可锁定攻击目标
            </em>
          </>
        ) : null}
        {regiment.mode === "溃逃" ? (
          <em>
            正在溃逃 · 重整进度{" "}
            {Math.round((regiment.rallyProgress / 4.5) * 100)}%
          </em>
        ) : null}
        {regiment.mode === "败退" ? <em>仅余 10% · 正在永久退出战场</em> : null}
        {regiment.mode === "重整" ? <em>幸存者正在重整旗鼓</em> : null}
        {selection.rallyProtectionRemaining > 0 ? (
          <em>
            重整保护 {Math.ceil(selection.rallyProtectionRemaining)} 秒
          </em>
        ) : null}
        {regiment.brace ? <em>枪阵已架好</em> : null}
        {!definition.range && selection.impactReady > 0 ? (
          <em>{selection.impactReady} 人已蓄满冲击</em>
        ) : null}
        {definition.heroRetinue !== undefined ? (
          <em>
            主帅{selection.commanderAlive ? "健在" : "阵亡"} · 亲卫{" "}
            {selection.guardCount}/{definition.heroRetinue}
          </em>
        ) : null}
        <em>
          {definition.heroRetinue !== undefined
            ? "主帅与亲卫永不因士气溃逃"
            : "阵亡 75% 时溃败 · 仅余 10% 时永久退场"}
        </em>
      </div>
      <p className="ai-copy">
        <span>AI</span>
        {definition.ai}
      </p>
      </div>
    </aside>
  );
}

function RegimentLedger({
  team,
  regiments,
}: {
  team: "player" | "enemy";
  regiments: RegimentBattleResult[];
}) {
  const damage = regiments.reduce(
    (sum, regiment) => sum + regiment.damageDealt,
    0,
  );
  const kills = regiments.reduce((sum, regiment) => sum + regiment.kills, 0);
  return (
    <section className={`regiment-ledger regiment-ledger--${team}`}>
      <header className="regiment-ledger__heading">
        <div>
          <p className="eyebrow">{team === "player" ? "蓝方" : "红方"}</p>
          <h2>{team === "player" ? "我方军团战报" : "敌方军团战报"}</h2>
        </div>
        <span>
          总伤害 {damage.toLocaleString("zh-CN")} · 击杀{" "}
          {kills.toLocaleString("zh-CN")}
        </span>
      </header>
      <div className="regiment-ledger__scroll">
        <table>
          <thead>
            <tr>
              <th>兵团</th>
              <th>造成伤害</th>
              <th>击杀</th>
              <th>击倒</th>
              <th>冲锋命中</th>
              <th>完整冲锋</th>
              <th>攻击尝试</th>
              <th>发箭</th>
            </tr>
          </thead>
          <tbody>
            {regiments.map((regiment, index) => {
              const definition = UNITS[regiment.type];
              return (
                <tr key={regiment.id}>
                  <td>
                    <div className="regiment-result-unit">
                      <img src={definition.image} alt="" />
                      <span>
                        <b>
                          {index + 1}. {definition.name}
                        </b>
                        <small>
                          幸存 {regiment.survivors}/{regiment.initialSoldiers} ·
                          伤亡 {regiment.casualties}
                        </small>
                      </span>
                    </div>
                  </td>
                  <td>{regiment.damageDealt.toLocaleString("zh-CN")}</td>
                  <td>{regiment.kills}</td>
                  <td>{regiment.knockdowns}</td>
                  <td>{regiment.chargeImpacts}</td>
                  <td>{regiment.chargeCycles}</td>
                  <td>{regiment.attackAttempts}</td>
                  <td>{regiment.shotsFired}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function PaperWarGame() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [mode, setMode] = useState<Mode>("campaign");
  const [stage, setStage] = useState(0);
  const [coins, setCoins] = useState(1200);
  const [campaignArmy, setCampaignArmy] = useState<ArmyItem[]>([]);
  const [campaignSeed, setCampaignSeed] = useState(73421);
  const [selectedArmyId, setSelectedArmyId] = useState<string>();
  const [sandboxMap, setSandboxMap] = useState<MapKey>("river");
  const [playerCounts, setPlayerCounts] = useState<ArmyCounts>(() =>
    cloneCounts(INITIAL_PLAYER_COUNTS),
  );
  const [enemyCounts, setEnemyCounts] = useState<ArmyCounts>(() =>
    cloneCounts(INITIAL_ENEMY_COUNTS),
  );
  const [scenario, setScenario] = useState<Scenario>();
  const [battleStarted, setBattleStarted] = useState(false);
  const [selection, setSelection] = useState<SelectionView>();
  const [battleOverview, setBattleOverview] = useState<BattleOverview>();
  const [result, setResult] = useState<BattleResult>();
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [inspect, setInspect] = useState(false);
  const [savedCampaign, setSavedCampaign] = useState<SavedCampaign>();
  const battleRef = useRef<BattleCanvasHandle>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("paper-war-campaign");
      if (raw) setSavedCampaign(JSON.parse(raw) as SavedCampaign);
    } catch {
      localStorage.removeItem("paper-war-campaign");
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  useEffect(() => {
    if (mode !== "campaign" || screen === "menu" || !campaignArmy.length) return;
    const save: SavedCampaign = {
      stage,
      coins,
      army: campaignArmy,
      campaignSeed,
    };
    localStorage.setItem("paper-war-campaign", JSON.stringify(save));
    setSavedCampaign(save);
  }, [mode, screen, stage, coins, campaignArmy, campaignSeed]);

  const selectedArmy = campaignArmy.find((item) => item.id === selectedArmyId);
  const campaignValue = useMemo(() => totalArmyValue(campaignArmy), [campaignArmy]);
  const playerPower = useMemo(
    () => armyValueFromCounts(playerCounts),
    [playerCounts],
  );
  const enemyPower = useMemo(
    () => armyValueFromCounts(enemyCounts),
    [enemyCounts],
  );

  const startNewCampaign = () => {
    const seed = Math.floor(Date.now() % 1_000_000);
    setMode("campaign");
    setStage(0);
    setCoins(1200);
    setCampaignArmy([]);
    setCampaignSeed(seed);
    setSelectedArmyId(undefined);
    setScreen("builder");
    localStorage.removeItem("paper-war-campaign");
  };

  const continueCampaign = () => {
    if (!savedCampaign) return;
    setMode("campaign");
    setStage(savedCampaign.stage);
    setCoins(savedCampaign.coins);
    setCampaignArmy(savedCampaign.army);
    setCampaignSeed(savedCampaign.campaignSeed);
    setScreen("builder");
  };

  const buyUnit = (type: UnitKey) => {
    const definition = UNITS[type];
    if (coins < definition.cost || campaignArmy.length >= 16) return;
    const item = armyItem(type);
    setCoins((current) => current - definition.cost);
    setCampaignArmy((current) => [...current, item]);
    setSelectedArmyId(item.id);
  };

  const removeUnit = (item: ArmyItem) => {
    if (stage > 0) return;
    setCampaignArmy((current) => current.filter((candidate) => candidate.id !== item.id));
    setCoins((current) => current + UNITS[item.type].cost);
    if (selectedArmyId === item.id) setSelectedArmyId(undefined);
  };

  const buyUpgrade = (key: UpgradeKey) => {
    if (!selectedArmy) return;
    const totalLevels = Object.values(selectedArmy.upgrades).reduce(
      (sum, level) => sum + (level ?? 0),
      0,
    );
    const upgrade = UPGRADE_LABELS[key];
    if (totalLevels >= 3 || coins < upgrade.cost) return;
    setCoins((current) => current - upgrade.cost);
    setCampaignArmy((current) =>
      current.map((item) =>
        item.id === selectedArmy.id
          ? {
              ...item,
              upgrades: {
                ...item.upgrades,
                [key]: (item.upgrades[key] ?? 0) + 1,
              },
            }
          : item,
      ),
    );
  };

  const prepareCampaignBattle = () => {
    if (!campaignArmy.length) return;
    const mapKey = CAMPAIGN_MAPS[stage];
    const levelSeed = campaignSeed + stage * 9173;
    setMode("campaign");
    setScenario({
      key: `campaign-${stage}-${levelSeed}-${campaignArmy.length}`,
      mapKey,
      playerArmy: campaignArmy,
      enemyArmy: makeEnemyArmy(CAMPAIGN_ENEMY_BUDGETS[stage], mapKey, levelSeed),
      seed: levelSeed,
      enemyStatMultiplier: stage === 7 ? 1.15 : 1,
    });
    setBattleStarted(false);
    setPaused(false);
    setSpeed(1);
    setInspect(false);
    setSelection(undefined);
    setBattleOverview(undefined);
    setScreen("battlefield");
  };

  const totalCount = (counts: ArmyCounts) =>
    UNIT_ORDER.reduce((sum, key) => sum + counts[key], 0);

  const updateCount = (
    team: "player" | "enemy",
    type: UnitKey,
    delta: number,
  ) => {
    const setter = team === "player" ? setPlayerCounts : setEnemyCounts;
    setter((current) => {
      const next = cloneCounts(current);
      if (delta > 0 && totalCount(current) >= 16) return current;
      next[type] = Math.max(0, Math.min(16, next[type] + delta));
      return next;
    });
  };

  const resetCounts = (team: "player" | "enemy") => {
    const setter = team === "player" ? setPlayerCounts : setEnemyCounts;
    setter(cloneCounts(EMPTY_COUNTS));
  };

  const prepareSandboxBattle = () => {
    if (!totalCount(playerCounts) || !totalCount(enemyCounts)) return;
    const seed = Math.floor(Date.now() % 1_000_000);
    setMode("sandbox");
    setScenario({
      key: `sandbox-${seed}`,
      mapKey: sandboxMap,
      playerArmy: armyFromCounts(playerCounts, `sandbox-player-${seed}`),
      enemyArmy: armyFromCounts(enemyCounts, `sandbox-enemy-${seed}`),
      seed,
      enemyStatMultiplier: 1,
    });
    setBattleStarted(false);
    setPaused(false);
    setSpeed(1);
    setInspect(false);
    setSelection(undefined);
    setBattleOverview(undefined);
    setScreen("battlefield");
  };

  const handleBattleEnd = useCallback((battleResult: BattleResult) => {
    setResult(battleResult);
    setScreen("result");
  }, []);

  const handleSelection = useCallback((next?: SelectionView) => {
    setSelection(next);
  }, []);

  const handleOverview = useCallback((next: BattleOverview) => {
    setBattleOverview(next);
  }, []);

  const beginBattle = () => {
    battleRef.current?.startBattle();
    setBattleStarted(true);
  };

  const togglePause = () => {
    setPaused(battleRef.current?.togglePause() ?? false);
  };

  const changeSpeed = (next: number) => {
    setSpeed(next);
    battleRef.current?.setSpeed(next);
  };

  const zoomBattlefield = (factor: number) => {
    battleRef.current?.zoomBy(factor);
  };

  const toggleInspect = () => {
    setInspect(battleRef.current?.toggleInspect() ?? false);
  };

  const changeFormation = (formation: FormationKey) => {
    battleRef.current?.setFormation(formation);
  };

  const clearBattleSelection = () => {
    battleRef.current?.clearSelection();
  };

  const returnHome = () => {
    setBattleStarted(false);
    setPaused(false);
    setSelection(undefined);
    setBattleOverview(undefined);
    setScreen("menu");
  };

  const resolveCampaignResult = () => {
    if (!result) return;
    if (result.winner !== "player") {
      startNewCampaign();
      return;
    }
    if (stage >= 7) {
      localStorage.removeItem("paper-war-campaign");
      setSavedCampaign(undefined);
      setScreen("menu");
      return;
    }
    setStage((current) => current + 1);
    setCoins((current) => current + 400);
    setSelectedArmyId(campaignArmy[0]?.id);
    setScreen("builder");
  };

  return (
    <main className="game-shell">
      {screen === "menu" ? (
        <section className="menu-screen">
          <img
            className="menu-screen__background"
            src={assetPath("concepts/formation.webp")}
            alt=""
          />
          <div className="menu-wash" />
          <div className="menu-card">
            <p className="eyebrow">一个写在旧本子上的自动战争游戏</p>
            <h1>纸上军阵</h1>
            <p className="menu-card__lead">
              买下纸片兵牌，拖到本子上排好队形，然后松开双手看他们自己打。
              地形、朝向、碰撞、命中与每一支箭都会真实参与计算。
            </p>
            <div className="menu-actions">
              <button className="paper-button paper-button--primary" onClick={startNewCampaign}>
                开始八关闯关
              </button>
              {savedCampaign ? (
                <button className="paper-button" onClick={continueCampaign}>
                  继续第 {savedCampaign.stage + 1} 关
                </button>
              ) : null}
              <button
                className="paper-button"
                onClick={() => {
                  setMode("sandbox");
                  setScreen("sandbox");
                }}
              >
                打开沙盒
              </button>
            </div>
            <div className="menu-features">
              <span>九类基础兵种</span>
              <span>八张地形图</span>
              <span>纯自动战斗</span>
              <span>实时弹道检视</span>
            </div>
          </div>
        </section>
      ) : null}

      {screen === "builder" ? (
        <section className="paper-page builder-screen">
          <header className="page-header">
            <div>
              <button className="text-button" onClick={() => setScreen("menu")}>← 返回封面</button>
              <p className="eyebrow">闯关模式 · 每战自动补满人数</p>
              <h1>第 {stage + 1} / 8 战 · 组建军阵</h1>
            </div>
            <div className="budget-note">
              <small>可用经费</small>
              <strong>{coins}</strong>
              <span>军团价值 {campaignValue}</span>
            </div>
          </header>

          <div className="chapter-line">
            {CAMPAIGN_ENEMY_BUDGETS.map((budget, index) => (
              <span
                key={budget}
                className={index < stage ? "is-done" : index === stage ? "is-current" : ""}
              >
                {index + 1}
              </span>
            ))}
          </div>

          <div className="unit-catalogue">
            {UNIT_ORDER.map((type) => (
              <UnitCard
                key={type}
                type={type}
                action={() => buyUnit(type)}
                disabled={coins < UNITS[type].cost || campaignArmy.length >= 16}
              />
            ))}
          </div>

          <section className="roster-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">你的纸片军团</p>
                <h2>选择一队进行强化</h2>
              </div>
              <span>{campaignArmy.length}/16 个军团</span>
            </div>
            <FormationStrip
              army={campaignArmy}
              selectedId={selectedArmyId}
              onSelect={setSelectedArmyId}
              onRemove={stage === 0 ? removeUnit : undefined}
            />
            <div className="upgrade-row">
              {(Object.keys(UPGRADE_LABELS) as UpgradeKey[]).map((key) => {
                const upgrade = UPGRADE_LABELS[key];
                const totalLevels = selectedArmy
                  ? Object.values(selectedArmy.upgrades).reduce(
                      (sum, value) => sum + (value ?? 0),
                      0,
                    )
                  : 0;
                return (
                  <button
                    key={key}
                    className="upgrade-card"
                    disabled={!selectedArmy || coins < upgrade.cost || totalLevels >= 3}
                    onClick={() => buyUpgrade(key)}
                  >
                    <b>{upgrade.name}</b>
                    <span>{upgrade.summary}</span>
                    <small>{upgrade.cost}</small>
                  </button>
                );
              })}
            </div>
          </section>

          <footer className="sticky-action">
            <div>
              <b>下一战：{MAPS[CAMPAIGN_MAPS[stage]].name}</b>
              <span>
                敌军预算 {CAMPAIGN_ENEMY_BUDGETS[stage]}
                {stage === 7 ? " · 首领属性 +15%" : ""}
              </span>
            </div>
            <button
              className="paper-button paper-button--primary"
              disabled={!campaignArmy.length}
              onClick={prepareCampaignBattle}
            >
              进入布阵
            </button>
          </footer>
        </section>
      ) : null}

      {screen === "sandbox" ? (
        <section className="paper-page sandbox-screen">
          <header className="page-header">
            <div>
              <button className="text-button" onClick={() => setScreen("menu")}>← 返回封面</button>
              <p className="eyebrow">沙盒模式 · 经费 ∞ · 双方都可拖动</p>
              <h1>自由配置遭遇战</h1>
            </div>
            <div className="budget-note budget-note--infinite">
              <small>经费</small>
              <strong>∞</strong>
              <span>每方最多 16 个军团</span>
            </div>
          </header>

          <div className="map-picker">
            {(Object.keys(MAPS) as MapKey[]).map((key) => (
              <button
                key={key}
                className={`map-card ${sandboxMap === key ? "is-selected" : ""}`}
                onClick={() => setSandboxMap(key)}
              >
                <MapCardPreview mapKey={key} />
                <span>
                  <b>{MAPS[key].name}</b>
                  <small>{MAPS[key].subtitle}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="sandbox-columns">
            {(["player", "enemy"] as const).map((team) => {
              const counts = team === "player" ? playerCounts : enemyCounts;
              return (
                <section key={team} className={`army-config army-config--${team}`}>
                  <div className="section-heading">
                    <div>
                      <p className="eyebrow">{team === "player" ? "蓝方" : "红方"}</p>
                      <h2>{team === "player" ? "玩家军队" : "电脑军队"}</h2>
                    </div>
                    <div className="army-config__actions">
                      <span>{totalCount(counts)}/16</span>
                      <button
                        className="reset-army-button"
                        disabled={!totalCount(counts)}
                        onClick={() => resetCounts(team)}
                      >
                        清空全部
                      </button>
                    </div>
                  </div>
                  {UNIT_ORDER.map((type) => (
                    <div
                      className="count-row"
                      key={type}
                      tabIndex={0}
                      aria-describedby={`unit-config-${team}-${type}`}
                    >
                      <img src={UNITS[type].image} alt="" />
                      <span>
                        <b>{UNITS[type].name}</b>
                        <small>
                          {UNITS[type].soldiers} 人/队 · {UNITS[type].cost} 军力
                        </small>
                      </span>
                      <button
                        aria-label={`减少一队${UNITS[type].name}`}
                        disabled={counts[type] === 0}
                        onClick={() => updateCount(team, type, -1)}
                      >
                        −
                      </button>
                      <strong>{counts[type]}</strong>
                      <button
                        aria-label={`增加一队${UNITS[type].name}`}
                        disabled={totalCount(counts) >= 16}
                        onClick={() => updateCount(team, type, 1)}
                      >
                        +
                      </button>
                      <UnitConfigTooltip
                        type={type}
                        id={`unit-config-${team}-${type}`}
                      />
                    </div>
                  ))}
                </section>
              );
            })}
          </div>

          <SetupPowerComparison player={playerPower} enemy={enemyPower} />

          <footer className="sticky-action">
            <div>
              <b>{MAPS[sandboxMap].name}</b>
              <span>{MAPS[sandboxMap].notes.join(" · ")}</span>
            </div>
            <button
              className="paper-button paper-button--primary"
              disabled={!totalCount(playerCounts) || !totalCount(enemyCounts)}
              onClick={prepareSandboxBattle}
            >
              进入双方布阵
            </button>
          </footer>
        </section>
      ) : null}

      {screen === "battlefield" && scenario ? (
        <section className="battle-screen">
          <header className="battle-toolbar">
            <div className="battle-title">
              <button
                className="icon-button"
                onClick={returnHome}
                aria-label="返回主页"
                title="返回主页"
              >
                ←
              </button>
              <div>
                <p className="eyebrow">{battleStarted ? "自动战斗中" : "战前布阵"}</p>
                <h1>{MAPS[scenario.mapKey].name}</h1>
              </div>
            </div>
            {battleOverview ? (
              <BattlePowerComparison overview={battleOverview} />
            ) : null}
            <div className="toolbar-actions">
              <button
                className={inspect ? "is-active" : ""}
                onClick={toggleInspect}
                title="显示地形区域、纸片障碍边界、选中军团包围盒、冲击力和弓箭弹道"
              >
                {inspect ? "关闭检视" : "战术检视 I"}
              </button>
              <button
                className="touch-only"
                onClick={() => zoomBattlefield(0.8)}
                aria-label="缩小战场"
              >
                −
              </button>
              <button
                className="touch-only"
                onClick={() => zoomBattlefield(1.25)}
                aria-label="放大战场"
              >
                +
              </button>
              {battleStarted ? (
                <>
                  <button className={paused ? "is-active" : ""} onClick={togglePause}>
                    {paused ? "继续" : "暂停 Space"}
                  </button>
                  {[1, 2, 3].map((value) => (
                    <button
                      key={value}
                      className={speed === value ? "is-active" : ""}
                      onClick={() => changeSpeed(value)}
                    >
                      {value}×
                    </button>
                  ))}
                </>
              ) : (
                <button className="start-battle-button" onClick={beginBattle}>
                  开战
                </button>
              )}
            </div>
          </header>

          <div className="battle-layout">
            <div className="canvas-wrap">
              <PaperBattleCanvas
                ref={battleRef}
                scenarioKey={scenario.key}
                mapKey={scenario.mapKey}
                playerArmy={scenario.playerArmy}
                enemyArmy={scenario.enemyArmy}
                seed={scenario.seed}
                allowEnemyDeployment={mode === "sandbox"}
                enemyStatMultiplier={scenario.enemyStatMultiplier}
                onSelection={handleSelection}
                onOverview={handleOverview}
                onEnd={handleBattleEnd}
              />
              <div className="camera-hint">
                {battleStarted ? (
                  <>
                    <span className="desktop-only">
                      左键选军团 · 右键地面移动 · 右键敌军攻击
                    </span>
                    <span className="touch-only">
                      点己方军团，再点地面移动或点敌军攻击
                    </span>
                    <span className="touch-only">
                      再点已选军团或点“取消选择”即可取消
                    </span>
                  </>
                ) : (
                  <>
                    <span>拖动兵牌布阵 · 可重叠</span>
                    {mode === "sandbox" ? <span>拖动纸片障碍调整地图</span> : null}
                    <span>拖黄色圆点调朝向</span>
                    <span className="touch-only">
                      拖空白处平移 · 用上方 − / + 缩放
                    </span>
                  </>
                )}
                <span className="desktop-only">WASD / 中键移动镜头</span>
                <span className="desktop-only">滚轮缩放</span>
              </div>
            </div>
            <SelectionPanel
              key={selection?.regiment.id ?? "no-selection"}
              selection={selection}
              onFormationChange={changeFormation}
              onDeselect={clearBattleSelection}
            />
          </div>

          <footer className="terrain-notes">
            {MAPS[scenario.mapKey].notes.map((note) => (
              <span key={note}>{note}</span>
            ))}
            <b>
              移动命令会持续坚守目的地；阵型会实际改变速度、稳定、远程命中与骑兵冲击。
            </b>
          </footer>
        </section>
      ) : null}

      {screen === "result" && result ? (
        <section className="result-screen">
          <img
            className="result-screen__background"
            src={
              scenario?.mapKey === "river"
                ? assetPath("concepts/river-battle.webp")
                : assetPath("concepts/village-battle.webp")
            }
            alt=""
          />
          <div className="result-card">
            <div className="result-heading">
              <p className="eyebrow">
                {result.winner === "player"
                  ? "蓝方守住了这一页"
                  : result.winner === "enemy"
                    ? "红方占领了这一页"
                    : "墨水未干，胜负难分"}
              </p>
              <h1>
                {result.winner === "player"
                  ? "胜利"
                  : result.winner === "enemy"
                    ? "战败"
                    : "平局"}
              </h1>
              <span>逐兵团战报 · 所有数值均来自本场实际交战</span>
            </div>
            <div className="result-stats">
              <StatPill label="用时" value={formatTime(result.duration)} />
              <StatPill label="我方剩余价值" value={result.playerRemaining} tone="blue" />
              <StatPill label="敌方剩余价值" value={result.enemyRemaining} tone="red" />
              <StatPill label="我方击杀" value={result.playerKills} tone="blue" />
              <StatPill label="敌方击杀" value={result.enemyKills} tone="red" />
            </div>
            <div className="battle-ledgers">
              <RegimentLedger
                team="player"
                regiments={result.regiments.filter(
                  (regiment) => regiment.team === "player",
                )}
              />
              <RegimentLedger
                team="enemy"
                regiments={result.regiments.filter(
                  (regiment) => regiment.team === "enemy",
                )}
              />
            </div>
            {mode === "campaign" && result.winner === "player" && stage < 7 ? (
              <div className="reward-note">
                <b>战后补给</b>
                <span>全部军团自动补满，并获得 400 经费。</span>
              </div>
            ) : null}
            <div className="menu-actions">
              {mode === "campaign" ? (
                <button
                  className="paper-button paper-button--primary"
                  onClick={resolveCampaignResult}
                >
                  {result.winner !== "player"
                    ? "重新开局"
                    : stage >= 7
                      ? "完成这一局"
                      : "领取奖励并继续"}
                </button>
              ) : (
                <>
                  <button
                    className="paper-button paper-button--primary"
                    onClick={prepareSandboxBattle}
                  >
                    同配置重赛
                  </button>
                  <button className="paper-button" onClick={() => setScreen("sandbox")}>
                    修改配置
                  </button>
                </>
              )}
              <button className="paper-button" onClick={() => setScreen("menu")}>
                返回封面
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
