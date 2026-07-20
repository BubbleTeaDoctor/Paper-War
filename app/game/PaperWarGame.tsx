"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CAMPAIGN_ENEMY_BUDGETS,
  EMPTY_COUNTS,
  MAPS,
  UNIT_ORDER,
  UNITS,
  UPGRADE_LABELS,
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
import type {
  BattleOverview,
  BattleResult,
  SelectionView,
} from "./engine";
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
  "village",
  "hill",
  "village",
  "river",
  "hill",
  "village",
];

const INITIAL_PLAYER_COUNTS: ArmyCounts = {
  swordShield: 2,
  spearShield: 1,
  greatsword: 1,
  archer: 1,
  cavalry: 1,
  heroInfantry: 0,
  heroArcher: 0,
  heroCavalry: 0,
};

const INITIAL_ENEMY_COUNTS: ArmyCounts = {
  swordShield: 2,
  spearShield: 1,
  greatsword: 0,
  archer: 1,
  cavalry: 1,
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

function StatPill({
  label,
  value,
  tone,
}: {
  label: string;
  value: string | number;
  tone?: "red" | "blue" | "gold";
}) {
  return (
    <span className={`stat-pill ${tone ? `stat-pill--${tone}` : ""}`}>
      <small>{label}</small>
      <strong>{value}</strong>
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
            <StatPill label="生命" value={unit.health} />
            <StatPill label="护甲" value={unit.armor} />
            <StatPill label="命中" value={`${unit.accuracy}%`} />
            <StatPill label="伤害" value={unit.meleeDamage} />
            <StatPill label="穿甲" value={unit.armorPierce} />
            <StatPill label="速度" value={unit.speed} />
            <StatPill label="士气" value={unit.morale} />
            <StatPill label="碰撞" value={unit.collisionRadius} />
            {unit.range ? <StatPill label="射程" value={unit.range} tone="blue" /> : null}
            {unit.rangedDamage ? (
              <StatPill label="远伤" value={unit.rangedDamage} tone="blue" />
            ) : null}
          </div>
          <p className="ai-copy">
            <span>AI</span>
            {unit.ai}
          </p>
          <div className="trait-list">
            {unit.traits.map((trait) => (
              <span key={trait}>{trait}</span>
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

function SelectionPanel({ selection }: { selection?: SelectionView }) {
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
  return (
    <aside className="selection-panel">
      <span className="selection-panel__pin">
        {regiment.team === "player" ? "我方" : "敌军"} · {regiment.mode}
      </span>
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
      <div className="selection-stats">
        <span>护甲 <b>{definition.armor}</b></span>
        <span>命中 <b>{selection.hitChance}%</b></span>
        <span>近伤 <b>{definition.meleeDamage}</b></span>
        <span>穿甲 <b>{definition.armorPierce}</b></span>
        <span>碰撞半径 <b>{definition.collisionRadius}</b></span>
        <span>当前速度 <b>{Math.round(regiment.speedNow)}</b></span>
        <span>质量 <b>{definition.mass.toFixed(2)}</b></span>
        {definition.range ? <span>有效射程 <b>{Math.round(selection.effectiveRange)}</b></span> : null}
        {definition.ammo ? (
          <span>
            剩余箭矢{" "}
            <b>
              {regiment.ammo}/{definition.ammo * definition.soldiers}
            </b>
          </span>
        ) : null}
        {!definition.range ? (
          <>
            <span>相对速度 <b>{Math.round(selection.impactRelativeSpeed)}</b></span>
            <span>当前冲击力 <b>{Math.round(selection.impactForce)}</b></span>
            <span>冲锋伤害 <b>{Math.round(selection.impactDamage)}</b></span>
            <span>蓄势完成 <b>{selection.impactReady}/{selection.alive}</b></span>
          </>
        ) : null}
        {definition.baseType === "cavalry" ? (
          <>
            <span>
              本轮冲击{" "}
              <b>
                {regiment.chargeParticipantIds.length}/
                {Math.max(1, Math.ceil(selection.alive * 0.75))}
              </b>
            </span>
            <span>完成冲锋 <b>{regiment.chargeCycles}</b></span>
          </>
        ) : null}
      </div>
      <div className={`terrain-effect terrain-effect--${selection.terrainTone}`}>
        <small>当前地形</small>
        <strong>{selection.terrainName}</strong>
        <span>{selection.terrainDetail}</span>
      </div>
      <div className="target-note">
        <small>当前目标</small>
        <strong>
          {selection.orderedTarget ? "手动锁定 · " : ""}
          {selection.targetName}
        </strong>
        {regiment.team === "player" && regiment.mode !== "部署" ? (
          <em>选中本军团后点击敌军，可更换攻击目标</em>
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
            {regiment.heroFrenzy ? " · 狂暴中" : ""}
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
    </aside>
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

  const toggleInspect = () => {
    setInspect(battleRef.current?.toggleInspect() ?? false);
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
            src="/assets/concepts/formation.webp"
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
              <span>五类兵种</span>
              <span>三张地形图</span>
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
                <img src={MAPS[key].image} alt="" />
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
                    <span>{totalCount(counts)}/16</span>
                  </div>
                  {UNIT_ORDER.map((type) => (
                    <div className="count-row" key={type}>
                      <img src={UNITS[type].image} alt="" />
                      <span>
                        <b>{UNITS[type].name}</b>
                        <small>{UNITS[type].soldiers} 人/队</small>
                      </span>
                      <button onClick={() => updateCount(team, type, -1)}>−</button>
                      <strong>{counts[type]}</strong>
                      <button onClick={() => updateCount(team, type, 1)}>+</button>
                    </div>
                  ))}
                </section>
              );
            })}
          </div>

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
                  <span>点击己方军团，再点击敌军锁定攻击目标</span>
                ) : (
                  <>
                    <span>拖动兵牌布阵 · 可重叠</span>
                    {mode === "sandbox" ? <span>拖动纸片障碍调整地图</span> : null}
                    <span>拖黄色圆点调朝向</span>
                  </>
                )}
                <span>WASD / 中键移动镜头</span>
                <span>滚轮缩放</span>
              </div>
            </div>
            <SelectionPanel selection={selection} />
          </div>

          <footer className="terrain-notes">
            {MAPS[scenario.mapKey].notes.map((note) => (
              <span key={note}>{note}</span>
            ))}
            <b>
              战斗中可指定攻击目标；所有军团拥有体力，低体力无法蓄成冲锋。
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
                ? "/assets/concepts/river-battle.webp"
                : "/assets/concepts/village-battle.webp"
            }
            alt=""
          />
          <div className="result-card">
            <p className="eyebrow">
              {result.winner === "player"
                ? "蓝方守住了这一页"
                : result.winner === "enemy"
                  ? "红方占领了这一页"
                  : "墨水未干，胜负难分"}
            </p>
            <h1>{result.winner === "player" ? "胜利" : "战败"}</h1>
            <div className="result-stats">
              <StatPill label="用时" value={formatTime(result.duration)} />
              <StatPill label="我方剩余价值" value={result.playerRemaining} tone="blue" />
              <StatPill label="敌方剩余价值" value={result.enemyRemaining} tone="red" />
              <StatPill label="我方击杀" value={result.playerKills} tone="blue" />
              <StatPill label="敌方击杀" value={result.enemyKills} tone="red" />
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
