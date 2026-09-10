"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  MAPS,
  UNITS,
  WAR_DRUM_AURA_RADIUS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  type ArmyItem,
  type MapKey,
  type MapObstacle,
  type Team,
} from "./data";
import {
  BattleEngine,
  formationSlotPosition,
  rotationHandlePosition,
  type BattleEvent,
  type BattleOverview,
  type BattleResult,
  type FormationKey,
  type Regiment,
  type SelectionView,
} from "./engine";
import {
  consumeBattlefieldGesture,
  isCameraPointerButton,
  shouldDeselectRegimentOnTap,
  BattlefieldTouchGesture,
} from "./battlefieldInput";
import { assetPath } from "./assets";
import { terrainFeatures, terrainShapeBounds } from "./terrain";
import { drawTerrainComponents, traceTerrainShape } from "./terrainCanvas";

export interface BattleCanvasHandle {
  startBattle: () => void;
  clearSelection: () => void;
  togglePause: () => boolean;
  setSpeed: (speed: number) => void;
  zoomBy: (factor: number) => void;
  resetCamera: () => void;
  toggleInspect: () => boolean;
  setFormation: (formation: FormationKey) => boolean;
  getEngine: () => BattleEngine | undefined;
}

interface Props {
  scenarioKey: string;
  mapKey: MapKey;
  playerArmy: ArmyItem[];
  enemyArmy: ArmyItem[];
  seed: number;
  allowEnemyDeployment: boolean;
  enemyStatMultiplier?: number;
  onSelection: (selection?: SelectionView) => void;
  onOverview: (overview: BattleOverview) => void;
  onEvents: (events: BattleEvent[]) => void;
  onEnd: (result: BattleResult) => void;
  onAssetsReady: (ready: boolean) => void;
}

interface CameraState {
  x: number;
  y: number;
  zoom: number;
}

const MIN_CAMERA_ZOOM = 0.62;
const MAX_CAMERA_ZOOM = 6;
const MOBILE_INITIAL_CAMERA_ZOOM = 1.6;

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    const timeout = window.setTimeout(() => finish(new Error(`Image load timed out: ${source}`)), 20000);
    const finish = (error?: Error) => {
      window.clearTimeout(timeout);
      image.onload = null;
      image.onerror = null;
      if (error) reject(error);
      else resolve(image);
    };
    image.onload = () => finish();
    image.onerror = () => finish(new Error(`Image load failed: ${source}`));
    image.src = source;
  });
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function drawRoundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

export const PaperBattleCanvas = forwardRef<BattleCanvasHandle, Props>(
  function PaperBattleCanvas(
    {
      scenarioKey,
      mapKey,
      playerArmy,
      enemyArmy,
      seed,
      allowEnemyDeployment,
      enemyStatMultiplier,
      onSelection,
      onOverview,
      onEvents,
      onEnd,
      onAssetsReady,
    },
    forwardedRef,
  ) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<BattleEngine | undefined>(undefined);
    const cameraRef = useRef<CameraState>({
      x: (MAPS[mapKey].width ?? WORLD_WIDTH) / 2,
      y: (MAPS[mapKey].height ?? WORLD_HEIGHT) / 2,
      zoom: 1,
    });
    const imagesRef = useRef<Record<string, HTMLImageElement>>({});
    const [assetFailures, setAssetFailures] = useState<string[]>([]);
    const [assetAttempt, setAssetAttempt] = useState(0);
    const draggingRef = useRef<
      | {
          type:
            | "formation"
            | "rotate"
            | "camera"
            | "touch-camera"
            | "obstacle";
          regiment?: Regiment;
          obstacle?: MapObstacle;
          lastX: number;
          lastY: number;
          startX?: number;
          startY?: number;
          moved?: boolean;
          wasSelected?: boolean;
        }
      | undefined
    >(undefined);
    const keysRef = useRef(new Set<string>());
    const callbacksRef = useRef({ onSelection, onOverview, onEvents, onEnd, onAssetsReady });
    const scenarioRef = useRef({
      mapKey,
      playerArmy,
      enemyArmy,
      seed,
      allowEnemyDeployment,
      enemyStatMultiplier,
    });
    callbacksRef.current = { onSelection, onOverview, onEvents, onEnd, onAssetsReady };
    scenarioRef.current = {
      mapKey,
      playerArmy,
      enemyArmy,
      seed,
      allowEnemyDeployment,
      enemyStatMultiplier,
    };

    useImperativeHandle(
      forwardedRef,
      () => ({
        startBattle() {
          engineRef.current?.startBattle();
        },
        clearSelection() {
          const engine = engineRef.current;
          if (!engine) return;
          engine.selectedId = undefined;
          engine.selectedObstacleName = undefined;
          callbacksRef.current.onSelection(undefined);
        },
        togglePause() {
          const engine = engineRef.current;
          if (!engine) return false;
          engine.paused = !engine.paused;
          return engine.paused;
        },
        setSpeed(speed: number) {
          if (engineRef.current) engineRef.current.speed = speed;
        },
        zoomBy(factor: number) {
          const camera = cameraRef.current;
          camera.zoom = Math.max(
            MIN_CAMERA_ZOOM,
            Math.min(MAX_CAMERA_ZOOM, camera.zoom * factor),
          );
        },
        resetCamera() {
          cameraRef.current = { x: (MAPS[mapKey].width ?? WORLD_WIDTH) / 2, y: (MAPS[mapKey].height ?? WORLD_HEIGHT) / 2, zoom: 1 };
        },
        toggleInspect() {
          const engine = engineRef.current;
          if (!engine) return false;
          engine.inspect = !engine.inspect;
          return engine.inspect;
        },
        setFormation(formation: FormationKey) {
          const engine = engineRef.current;
          if (!engine?.selectedId) return false;
          const changed = engine.setFormation(engine.selectedId, formation);
          if (changed) {
            callbacksRef.current.onSelection(engine.getSelection());
          }
          return changed;
        },
        getEngine() {
          return engineRef.current;
        },
      }),
      [mapKey],
    );

    useEffect(() => {
      const scenario = scenarioRef.current;
      const engine = new BattleEngine({
        mapKey: scenario.mapKey,
        playerArmy: scenario.playerArmy,
        enemyArmy: scenario.enemyArmy,
        seed: scenario.seed,
        allowEnemyDeployment: scenario.allowEnemyDeployment,
        enemyStatMultiplier: scenario.enemyStatMultiplier,
        onEnd: (result) => callbacksRef.current.onEnd(result),
      });
      engineRef.current = engine;
      cameraRef.current = {
        x: (MAPS[mapKey].width ?? WORLD_WIDTH) / 2,
        y: (MAPS[mapKey].height ?? WORLD_HEIGHT) / 2,
        zoom: 1,
      };
      callbacksRef.current.onSelection(undefined);
      callbacksRef.current.onOverview(engine.getBattleOverview());
      callbacksRef.current.onEvents([]);
    }, [scenarioKey]);

    useEffect(() => {
      const scenario = scenarioRef.current;
      const sources = [
        ...new Set([
          MAPS[scenario.mapKey].image,
          ...[...scenario.playerArmy, ...scenario.enemyArmy].flatMap(({ type }) => {
            const unit = UNITS[type];
            return [unit.image, unit.guardImage ?? UNITS[unit.baseType].image];
          }),
          ...MAPS[scenario.mapKey].obstacles.map((obstacle) => obstacle.image),
          ...terrainFeatures(MAPS[scenario.mapKey]).flatMap((feature) =>
            feature.image ? [feature.image] : [],
          ),
          assetPath("tokens/arrow.png"),
          assetPath("tokens/javelin.png"),
        ]),
      ];
      let cancelled = false;
      callbacksRef.current.onAssetsReady(false);
      Promise.allSettled(
        sources.map(async (source) => {
          const image = await loadImage(source);
          if (!cancelled) imagesRef.current[source] = image;
          return [source, image] as const;
        }),
      )
        .then((entries) => {
          if (cancelled) return;
          const failures = sources.filter((_, index) => entries[index].status === "rejected");
          setAssetFailures(failures);
          callbacksRef.current.onAssetsReady(failures.length === 0);
        });
      return () => {
        cancelled = true;
      };
    }, [scenarioKey, assetAttempt]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      if (!context) return;
      let frame = 0;
      let lastTime = performance.now();
      let lastSelectionUpdate = 0;
      let viewWidth = 1;
      let viewHeight = 1;
      let baseScale = 1;
      let resizeFrame = 0;
      let initialCameraZoomApplied = false;
      const touchGesture = new BattlefieldTouchGesture();

      const applyResize = () => {
        const bounds = canvas.getBoundingClientRect();
        const density = Math.min(2, window.devicePixelRatio || 1);
        viewWidth = Math.max(1, bounds.width);
        viewHeight = Math.max(1, bounds.height);
        const nextWidth = Math.round(viewWidth * density);
        const nextHeight = Math.round(viewHeight * density);
        if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
          canvas.width = nextWidth;
          canvas.height = nextHeight;
        }
        context.setTransform(density, 0, 0, density, 0, 0);
        const frame = engineRef.current?.map.cameraFrame;
        // Fit both axes so tall, narrow phones do not crop the outer regiments.
        baseScale = Math.min(viewWidth / (frame?.width ?? (MAPS[mapKey].width ?? WORLD_WIDTH)), viewHeight / (frame?.height ?? (MAPS[mapKey].height ?? WORLD_HEIGHT)));
        if (!initialCameraZoomApplied) {
          if (viewWidth <= 620 && !frame) {
            cameraRef.current.zoom = Math.max(
              cameraRef.current.zoom,
              MOBILE_INITIAL_CAMERA_ZOOM,
            );
          }
          initialCameraZoomApplied = true;
        }
      };
      const scheduleResize = () => {
        if (resizeFrame) return;
        resizeFrame = requestAnimationFrame(() => {
          resizeFrame = 0;
          applyResize();
        });
      };
      const observer = new ResizeObserver(scheduleResize);
      observer.observe(canvas);
      applyResize();

      const worldFromClient = (clientX: number, clientY: number) => {
        const bounds = canvas.getBoundingClientRect();
        const camera = cameraRef.current;
        const scale = baseScale * camera.zoom;
        return {
          x: camera.x + (clientX - bounds.left - viewWidth / 2) / scale,
          y: camera.y + (clientY - bounds.top - viewHeight / 2) / scale,
        };
      };

      const applyCameraKeys = (delta: number) => {
        const keys = keysRef.current;
        const camera = cameraRef.current;
        const speed = (440 * delta) / camera.zoom;
        if (keys.has("w") || keys.has("arrowup")) camera.y -= speed;
        if (keys.has("s") || keys.has("arrowdown")) camera.y += speed;
        if (keys.has("a") || keys.has("arrowleft")) camera.x -= speed;
        if (keys.has("d") || keys.has("arrowright")) camera.x += speed;
        camera.x = Math.max(0, Math.min((MAPS[mapKey].width ?? WORLD_WIDTH), camera.x));
        camera.y = Math.max(0, Math.min((MAPS[mapKey].height ?? WORLD_HEIGHT), camera.y));
      };

      const drawTerrainInspection = (
        engine: BattleEngine,
        map: (typeof MAPS)[MapKey],
      ) => {
        context.save();
        context.lineWidth = 3;
        context.setLineDash([12, 8]);
        for (const feature of terrainFeatures(map)) {
          context.fillStyle =
            feature.kind === "water"
              ? "rgba(39, 116, 171, .18)"
              : feature.kind === "bridge"
                ? "rgba(229, 187, 89, .24)"
                : feature.kind === "marsh"
                  ? "rgba(129, 126, 66, .24)"
                  : "rgba(118, 197, 211, .24)";
          context.strokeStyle =
            feature.kind === "water"
              ? "rgba(30, 83, 123, .82)"
              : feature.kind === "bridge"
                ? "#89621d"
                : feature.kind === "marsh"
                  ? "#6f6a36"
                  : "#3e7881";
          traceTerrainShape(context, feature.shape);
          context.fill();
          context.stroke();
        }
        if (map.hill) {
          context.beginPath();
          context.ellipse(
            map.hill.x,
            map.hill.y,
            map.hill.radiusX,
            map.hill.radiusY,
            0,
            0,
            Math.PI * 2,
          );
          context.fillStyle = "rgba(186, 142, 43, .11)";
          context.strokeStyle = "#946f21";
          context.fill();
          context.stroke();
        }
        context.restore();

        const selected = engine.regiments.find(
          (regiment) => regiment.id === engine.selectedId,
        );
        if (selected) {
          const bounds = engine.formationBounds(selected);
          context.save();
          context.strokeStyle = selected.team === "player" ? "#225eaa" : "#a3362a";
          context.lineWidth = 3;
          context.setLineDash([9, 7]);
          context.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
          context.restore();
        }
      };

      const drawTerrainCues = (map: (typeof MAPS)[MapKey]) => {
        context.save();
        context.textAlign = "center";
        context.font = '700 24px "KaiTi", "STKaiti", serif';
        if (map.hill) {
          context.fillStyle = "rgba(205, 158, 45, .07)";
          context.strokeStyle = "rgba(133, 93, 27, .42)";
          context.lineWidth = 2;
          context.setLineDash([18, 13]);
          context.beginPath();
          context.ellipse(
            map.hill.x,
            map.hill.y,
            map.hill.radiusX,
            map.hill.radiusY,
            0,
            0,
            Math.PI * 2,
          );
          context.fill();
          context.stroke();
          context.setLineDash([]);
          context.fillStyle = "rgba(103, 70, 20, .82)";
          context.fillText(
            "坡地 · 上坡慢 / 下坡快 · 高打低 ↑",
            map.hill.x,
            map.hill.y - map.hill.radiusY + 34,
          );
        }
        for (const feature of terrainFeatures(map).filter(
          (candidate) =>
            candidate.kind === "ford" || candidate.kind === "marsh",
        )) {
          const bounds = terrainShapeBounds(feature.shape);
          context.fillStyle =
            feature.kind === "marsh"
              ? "rgba(118, 113, 55, .08)"
              : "rgba(41, 132, 158, .08)";
          traceTerrainShape(context, feature.shape);
          context.fill();
          context.fillStyle =
            feature.kind === "marsh"
              ? "rgba(91, 83, 37, .82)"
              : "rgba(34, 91, 107, .82)";
          context.fillText(
            feature.kind === "marsh" ? "浅沼 · 移速 ↓" : "浅滩 · 移速 ↓",
            bounds.x + bounds.width / 2,
            bounds.y + 38,
          );
        }
        context.restore();
      };

      const drawMapObstacles = (
        engine: BattleEngine,
        map: (typeof MAPS)[MapKey],
      ) => {
        for (const obstacle of map.obstacles) {
          const image = imagesRef.current[obstacle.image];
          if (image) {
            context.drawImage(
              image,
              obstacle.sprite.x,
              obstacle.sprite.y,
              obstacle.sprite.width,
              obstacle.sprite.height,
              obstacle.x,
              obstacle.y,
              obstacle.width,
              obstacle.height,
            );
          }
          const selected =
            engine.phase === "deployment" &&
            engine.selectedObstacleName === obstacle.name;
          if (engine.inspect || selected) {
            context.save();
            context.strokeStyle = selected
              ? "#e9a526"
              : "rgba(126, 50, 34, .88)";
            context.fillStyle = selected
              ? "#9a6414"
              : "rgba(126, 50, 34, .78)";
            context.lineWidth = selected ? 5 : 3;
            context.setLineDash([12, 8]);
            if (obstacle.collisionShape === "ellipse") {
              context.beginPath();
              context.ellipse(
                obstacle.x + obstacle.width / 2,
                obstacle.y + obstacle.height / 2,
                obstacle.width / 2,
                obstacle.height / 2,
                0,
                0,
                Math.PI * 2,
              );
              context.stroke();
            } else {
              context.strokeRect(
                obstacle.x,
                obstacle.y,
                obstacle.width,
                obstacle.height,
              );
            }
            context.setLineDash([]);
            context.font = '700 18px "KaiTi", "STKaiti", serif';
            context.textAlign = "center";
            context.fillText(
              obstacle.name,
              obstacle.x + obstacle.width / 2,
              obstacle.y - 9,
            );
            context.restore();
          }
        }
      };

      const drawDeployment = (engine: BattleEngine) => {
        if (engine.phase !== "deployment") return;
        const map = engine.map;
        context.save();
        context.fillStyle = "rgba(41, 100, 172, .08)";
        context.strokeStyle = "rgba(41, 100, 172, .65)";
        context.lineWidth = 3;
        context.setLineDash([16, 10]);
        context.fillRect(
          map.playerDeployment.x,
          map.playerDeployment.y,
          map.playerDeployment.width,
          map.playerDeployment.height,
        );
        context.strokeRect(
          map.playerDeployment.x,
          map.playerDeployment.y,
          map.playerDeployment.width,
          map.playerDeployment.height,
        );
        context.fillStyle = "rgba(176, 53, 42, .07)";
        context.strokeStyle = "rgba(176, 53, 42, .62)";
        context.fillRect(
          map.enemyDeployment.x,
          map.enemyDeployment.y,
          map.enemyDeployment.width,
          map.enemyDeployment.height,
        );
        context.strokeRect(
          map.enemyDeployment.x,
          map.enemyDeployment.y,
          map.enemyDeployment.width,
          map.enemyDeployment.height,
        );
        context.restore();
      };

      const drawProjectiles = (engine: BattleEngine) => {
        const arrow = imagesRef.current[assetPath("tokens/arrow.png")];
        const javelin = imagesRef.current[assetPath("tokens/javelin.png")];
        for (const projectile of engine.projectiles) {
          context.save();
          context.translate(projectile.x, projectile.y);
          context.rotate(Math.atan2(projectile.vy, projectile.vx));
          if (engine.inspect) {
            context.strokeStyle =
              projectile.team === "player"
                ? "rgba(36, 101, 172, .45)"
                : "rgba(181, 66, 50, .45)";
            context.lineWidth = 2;
            context.beginPath();
            context.moveTo(-38, 0);
            context.lineTo(-11, 0);
            context.stroke();
          }
          const projectileImage =
            projectile.kind === "javelin" ? javelin : arrow;
          if (projectileImage) {
            const width =
              projectile.kind === "javelin"
                ? 34
                : projectile.kind === "bolt"
                  ? 48
                  : 26;
            const height =
              projectile.kind === "javelin"
                ? 8
                : projectile.kind === "bolt"
                  ? 7
                  : 5;
            context.drawImage(
              projectileImage,
              -width / 2,
              -height / 2,
              width,
              height,
            );
          } else {
            context.strokeStyle = "#26211d";
            context.lineWidth = 2;
            context.beginPath();
            context.moveTo(-10, 0);
            context.lineTo(10, 0);
            context.stroke();
          }
          context.restore();
        }
      };

      const drawLassos = (engine: BattleEngine) => {
        for (const regiment of engine.regiments) {
          if (
            regiment.type !== "lassoCavalry" ||
            regiment.withdrawn
          ) {
            continue;
          }
          for (const rider of regiment.soldiers) {
            if (!rider.alive || rider.routed || !rider.lassoTargetSoldierId) {
              continue;
            }
            const target = engine.soldiers.find(
              (soldier) =>
                soldier.id === rider.lassoTargetSoldierId && soldier.alive,
            );
            if (
              !target ||
              target.lassoedByRegimentId !== regiment.id ||
              target.lassoedBySoldierId !== rider.id ||
              target.lassoedUntil <= engine.elapsed
            ) {
              continue;
            }
            const middleX = (rider.x + target.x) / 2;
            const middleY = (rider.y + target.y) / 2 - 12;
            context.save();
            context.beginPath();
            context.moveTo(rider.x, rider.y);
            context.quadraticCurveTo(middleX, middleY, target.x, target.y);
            context.strokeStyle = "rgba(37, 27, 17, .88)";
            context.lineWidth = 4;
            context.stroke();
            context.strokeStyle = "rgba(196, 142, 70, .96)";
            context.lineWidth = 2;
            context.stroke();
            context.strokeStyle =
              regiment.team === "player"
                ? "rgba(36, 101, 172, .9)"
                : "rgba(181, 66, 50, .9)";
            context.lineWidth = 3;
            context.setLineDash([6, 4]);
            context.beginPath();
            context.ellipse(target.x, target.y, 25, 17, 0, 0, Math.PI * 2);
            context.stroke();
            context.restore();
          }
        }
      };

      const drawImpacts = (engine: BattleEngine) => {
        for (const impact of engine.impacts) {
          const life = Math.max(0, impact.ttl / impact.maxTtl);
          const spread = 12 + Math.min(72, impact.force * 0.28) * (1 - life);
          context.save();
          context.translate(impact.x, impact.y);
          context.rotate(impact.angle);
          context.strokeStyle = impact.knockdown
            ? `rgba(154, 48, 35, ${life * 0.9})`
            : `rgba(73, 55, 35, ${life * 0.7})`;
          context.lineWidth = impact.knockdown ? 4 : 2.5;
          for (const offset of [-0.42, -0.18, 0.18, 0.42]) {
            context.save();
            context.rotate(offset);
            context.beginPath();
            context.moveTo(-spread * 0.2, 0);
            context.lineTo(spread, 0);
            context.stroke();
            context.restore();
          }
          if (engine.inspect) {
            context.rotate(-impact.angle);
            context.fillStyle = `rgba(87, 55, 31, ${life})`;
            context.font = '800 18px "KaiTi", "STKaiti", serif';
            context.textAlign = "center";
            context.fillText(
              `冲击 ${Math.round(impact.force)} / 稳定 ${Math.round(impact.stability)}`,
              0,
              -22,
            );
          }
          context.restore();
        }
      };

      const drawDamageNumbers = (engine: BattleEngine) => {
        const compact = viewWidth <= 900;
        const pixel = 1 / Math.max(0.01, baseScale * cameraRef.current.zoom);
        const visible = engine.damageEffects
          .filter(
            (effect) =>
              effect.kills > 0 || effect.damage >= 10,
          )
          .slice(compact ? -3 : -6);
        for (const effect of visible) {
          const life = Math.max(0, effect.ttl / effect.maxTtl);
          const progress = 1 - life;
          const tactical =
            effect.kind === "charge" || effect.kind === "brace";
          const size = compact ? (tactical ? 17 : 14) : (tactical ? 28 : 22);
          const x = effect.x + ((effect.id % 3) - 1) * 12 * pixel;
          const y = effect.y - (38 + progress * 54) * pixel;
          const damageSymbol =
            effect.kind === "ranged"
              ? "➶ "
              : effect.kind === "charge"
                ? "»» "
                : effect.kind === "melee"
                  ? "⚔ "
                  : "";
          const text = `${damageSymbol}−${Math.max(1, Math.round(effect.damage))}${
            effect.kills ? ` · 击杀×${effect.kills}` : ""
          }`;
          context.save();
          context.globalAlpha = Math.min(1, life * 1.8);
          context.font = `900 ${(size + (effect.kills ? 3 : 0)) * pixel}px "KaiTi", "STKaiti", serif`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.lineJoin = "round";
          context.lineWidth = (compact ? 3 : tactical ? 8 : 6) * pixel;
          context.strokeStyle = "rgba(255, 248, 218, .98)";
          context.strokeText(text, x, y);
          context.fillStyle =
            effect.sourceTeam === "player" ? "#1763b0" : "#b73529";
          context.fillText(text, x, y);
          context.restore();
        }
      };

      const drawBattleNotices = (engine: BattleEngine) => {
        const portrait = viewHeight > viewWidth;
        const compact = viewWidth <= 900 || portrait;
        const textScale = portrait ? Math.max(1, Math.min(2, viewWidth / 540)) : 1;
        const landscape = compact && viewWidth > viewHeight;
        const report = canvas.closest(".battle-layout")?.querySelector(".selection-panel--empty.selection-panel--has-events");
        const reportBounds = report?.getBoundingClientRect();
        const noticeTop = reportBounds && reportBounds.height > 0 && compact && !landscape
          ? Math.max(18, reportBounds.bottom - canvas.getBoundingClientRect().top + 12)
          : 18;
        const visible = engine.notices.slice(compact ? -1 : -2);
        for (let index = 0; index < visible.length; index += 1) {
          const notice = visible[index];
          const life = Math.max(0, notice.ttl / notice.maxTtl);
          const width = Math.max(1, Math.min(compact ? 340 * textScale : 520, landscape ? viewWidth * 0.46 : viewWidth - 28));
          const height = compact ? 36 * textScale : 50;
          const x = landscape ? 12 : (viewWidth - width) / 2;
          const y = noticeTop + index * (height + 8);
          context.save();
          context.globalAlpha = Math.min(1, life * 2.2);
          context.fillStyle = "rgba(255, 244, 194, .94)";
          context.strokeStyle =
            notice.team === "player" ? "#286aa4" : "#a64232";
          context.lineWidth = 3;
          drawRoundedRect(context, x, y, width, height, 8);
          context.fill();
          context.stroke();
          context.fillStyle = "#604316";
          context.font = `900 ${compact ? 16 * textScale : 22}px "KaiTi", "STKaiti", serif`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(notice.text, x + width / 2, y + height / 2, width - 16);
          context.restore();
        }
      };

      const drawMoraleStatus = (engine: BattleEngine) => {
        for (const regiment of engine.regiments) {
          if (regiment.withdrawn) continue;
          const survivors = regiment.soldiers.filter((soldier) => soldier.alive);
          if (!survivors.length) continue;
          const moraleRatio = regiment.morale / regiment.maxMorale;
          const heroSkill = UNITS[regiment.type].heroSkill;
          let text = "";
          let color = "#8b5f24";
          if (heroSkill && regiment.skillActiveUntil > engine.elapsed) {
            text = `${heroSkill.name}！${Math.ceil(
              regiment.skillActiveUntil - engine.elapsed,
            )} 秒`;
            color = "#9a5b13";
          } else if (
            regiment.heroFrenzy &&
            regiment.frenzyNoticeUntil > engine.elapsed
          ) {
            text = "狂暴";
            color = "#a52f24";
          } else if (regiment.mode === "败退") {
            text = "全军败退！";
            color = "#76261f";
          } else if (regiment.mode === "溃逃") {
            text =
              regiment.rallyProgress > 0
                ? `溃逃 · 重整 ${Math.round(
                    (regiment.rallyProgress / 4.5) * 100,
                  )}%`
                : "溃逃！";
            color = "#a22f28";
          } else if (regiment.mode === "重整") {
            text = "重整旗鼓";
            color = "#397245";
          } else if (
            regiment.orderSource === "strategist" &&
            regiment.strategistCommandKind
          ) {
            text =
              regiment.strategistCommandKind === "flank"
                ? regiment.strategistCommandPhase === "moving"
                  ? "军令 · 侧翼机动"
                  : "军令 · 侧后突击"
                : regiment.strategistCommandKind === "intercept"
                  ? "军令 · 截击"
                  : regiment.strategistCommandKind === "focusFire"
                    ? "军令 · 集火"
                    : "军令 · 协同推进";
            color = "#6a4b19";
          } else if (moraleRatio <= 0.3) {
            text = "濒临溃败";
            color = "#a22f28";
          } else if (moraleRatio <= 0.55) {
            text = "动摇";
          }
          if (!text) continue;

          const bounds = engine.formationBounds(regiment);
          const x = regiment.x;
          const y = bounds.y - 27;
          context.save();
          context.font = '900 20px "KaiTi", "STKaiti", serif';
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.lineWidth = 5;
          context.lineJoin = "round";
          context.strokeStyle = "rgba(255, 247, 218, .94)";
          context.strokeText(text, x, y);
          context.fillStyle = color;
          context.fillText(text, x, y);
          context.restore();
        }
      };

      const drawStaminaBars = (engine: BattleEngine) => {
        for (const regiment of engine.regiments) {
          if (regiment.withdrawn) continue;
          const survivors = regiment.soldiers.filter(
            (soldier) => soldier.alive,
          );
          if (!survivors.length) continue;
          const ratio =
            survivors.reduce(
              (sum, soldier) =>
                sum + soldier.stamina / soldier.maxStamina,
              0,
            ) / survivors.length;
          const bounds = engine.formationBounds(regiment);
          const width = 62;
          const height = 6;
          const x = regiment.x - width / 2;
          const y = bounds.y - 14;
          context.save();
          context.fillStyle = "rgba(48, 40, 29, .55)";
          drawRoundedRect(context, x, y, width, height, 3);
          context.fill();
          context.fillStyle =
            ratio > 0.6
              ? "#79a94f"
              : ratio > 0.3
                ? "#d59a39"
                : "#b64a36";
          drawRoundedRect(context, x, y, width * Math.max(0, ratio), height, 3);
          context.fill();
          context.strokeStyle = "rgba(255, 246, 214, .82)";
          context.lineWidth = 1;
          drawRoundedRect(context, x, y, width, height, 3);
          context.stroke();
          context.restore();
        }
      };

      const drawSoldiers = (engine: BattleEngine) => {
        const selection = engine.getSelection();
        const sorted = [...engine.soldiers].sort((a, b) => a.y - b.y);
        for (const soldier of sorted) {
          const regiment = engine.regiments.find(
            (candidate) => candidate.id === soldier.regimentId,
          );
          if (!regiment || regiment.withdrawn) continue;
          const definition = UNITS[regiment.type];
          const imageSource =
            soldier.isCommander
              ? definition.image
              : definition.guardImage ?? UNITS[definition.baseType].image;
          const image = imagesRef.current[imageSource];
          const cavalry =
            definition.baseType === "cavalry" ||
            definition.baseType === "horseArcher" ||
            definition.baseType === "lassoCavalry";
          const elephant = definition.baseType === "warElephant";
          const ballista = definition.baseType === "ballista";
          // Presentation only: formation spacing and combat collision are unchanged.
          const commanderScale = (soldier.isCommander ? 1.28 : 1) * (viewHeight > viewWidth ? 0.8 : 1);
          const width =
            (elephant ? 64 : ballista ? 34 : cavalry ? 35 : 22) *
            commanderScale;
          const height =
            (elephant ? 72 : ballista ? 48 : cavalry ? 43 : 36) *
            commanderScale;
          const selected = regiment.id === engine.selectedId;
          const teamColor = regiment.team === "player" ? "#2465ac" : "#b54232";
          const attackOffset =
            soldier.attackPulse > 0
              ? Math.sin((1 - soldier.attackPulse) * Math.PI) * 9
              : 0;
          const hitShake =
            soldier.hitPulse > 0
              ? Math.sin((1 - soldier.hitPulse) * Math.PI * 5) * 3.5
              : 0;
          context.save();
          context.translate(
            soldier.x +
              Math.cos(soldier.facing) * attackOffset +
              Math.cos(soldier.hitAngle + Math.PI / 2) * hitShake,
            soldier.y +
              Math.sin(soldier.facing) * attackOffset +
              Math.sin(soldier.hitAngle + Math.PI / 2) * hitShake,
          );
          if (soldier.hitPulse > 0) {
            context.save();
            context.rotate(soldier.hitAngle);
            context.strokeStyle = `rgba(177, 49, 38, ${0.25 + soldier.hitPulse * 0.7})`;
            context.lineWidth = 2.5;
            for (const spread of [-0.38, 0, 0.38]) {
              context.rotate(spread);
              context.beginPath();
              context.moveTo(5, 0);
              context.lineTo(13 + soldier.hitPulse * 5, 0);
              context.stroke();
              context.rotate(-spread);
            }
            context.restore();
          }
          context.rotate(soldier.facing + Math.PI / 2);
          if (!soldier.alive) {
            const fall = Math.min(1, (engine.elapsed - soldier.deathTime) / 0.42);
            const fallenWidth = width + (height - width) * fall;
            const fallenHeight = height + (11 - height) * fall;
            context.rotate((Math.PI / 2) * fall);
            context.globalAlpha = 0.86 - fall * 0.44;
            if (image) {
              context.drawImage(
                image,
                -fallenWidth / 2,
                -fallenHeight / 2,
                fallenWidth,
                fallenHeight,
              );
            }
            context.restore();
            continue;
          }
          if (soldier.knockedUntil > engine.elapsed) {
            const age = engine.elapsed - soldier.knockdownStarted;
            const remaining = soldier.knockedUntil - engine.elapsed;
            let down = Math.min(1, age / 0.22);
            if (remaining < 0.38) down *= Math.max(0, remaining / 0.38);
            const fallenWidth = width + (height - width) * down;
            const fallenHeight = height + (10 - height) * down;
            context.rotate((Math.PI / 2) * down);
            context.globalAlpha = 0.9;
            if (image) {
              context.drawImage(
                image,
                -fallenWidth / 2,
                -fallenHeight / 2,
                fallenWidth,
                fallenHeight,
              );
            }
            context.restore();
            continue;
          }

          context.fillStyle = "rgba(30, 24, 17, .18)";
          context.beginPath();
          context.ellipse(2, height / 2 - 1, width * 0.48, 4, 0, 0, Math.PI * 2);
          context.fill();
          if (selected) {
            context.strokeStyle = "#f4bd3e";
            context.lineWidth = 4;
            drawRoundedRect(
              context,
              -width / 2 - 3,
              -height / 2 - 3,
              width + 6,
              height + 6,
              4,
            );
            context.stroke();
          }
          if (image) {
            context.save();
            context.shadowColor = teamColor;
            context.shadowBlur = 1;
            context.drawImage(image, -width / 2, -height / 2, width, height);
            context.restore();
          } else {
            context.fillStyle = "#f3ead1";
            context.fillRect(-width / 2, -height / 2, width, height);
          }
          context.strokeStyle = "rgba(54, 40, 29, .72)";
          context.lineWidth = Math.min(1, 1.5 / (baseScale * cameraRef.current.zoom));
          drawRoundedRect(
            context,
            -width / 2 - 1,
            -height / 2 - 1,
            width + 2,
            height + 2,
            4,
          );
          context.stroke();
          context.strokeStyle = teamColor;
          context.lineWidth = Math.min(1.5, 2.5 / (baseScale * cameraRef.current.zoom));
          drawRoundedRect(context, -width / 2, -height / 2, width, height, 3);
          context.stroke();
          if (soldier.hitPulse > 0) {
            context.fillStyle = `rgba(188, 48, 38, ${soldier.hitPulse * 0.35})`;
            drawRoundedRect(context, -width / 2, -height / 2, width, height, 3);
            context.fill();
          }
          if (engine.hasWarDrumSupport(regiment, soldier)) {
            const pulse = 7 + Math.sin(engine.elapsed * 5 + soldier.id) * 0.7;
            context.save();
            context.rotate(-(soldier.facing + Math.PI / 2));
            context.translate(width / 2 + 6, -height / 2 - 8);
            context.fillStyle = "rgba(255, 235, 154, .96)";
            context.strokeStyle = "#79551a";
            context.lineWidth = 1.5;
            context.beginPath();
            context.arc(0, 0, pulse, 0, Math.PI * 2);
            context.fill();
            context.stroke();
            context.fillStyle = "#674315";
            context.font = '900 8px "KaiTi", "STKaiti", serif';
            context.textAlign = "center";
            context.textBaseline = "middle";
            context.fillText("鼓", 0, 0.5);
            context.restore();
          }
          if (soldier.isCommander) {
            context.fillStyle = "#f2bd3b";
            context.strokeStyle = "#6f421b";
            context.lineWidth = 1.5;
            context.beginPath();
            context.arc(0, -height / 2 - 8, 7, 0, Math.PI * 2);
            context.fill();
            context.stroke();
            context.fillStyle = "#5d3518";
            context.font = '900 8px "KaiTi", "STKaiti", serif';
            context.textAlign = "center";
            context.textBaseline = "middle";
            context.fillText("帅", 0, -height / 2 - 8);
          }
          if (soldier.hp < soldier.maxHp * 0.94 || selected) {
            const ratio = Math.max(0, soldier.hp / soldier.maxHp);
            context.fillStyle = "rgba(43, 36, 29, .35)";
            context.fillRect(-width / 2, -height / 2 - 6, width, 3);
            context.fillStyle = ratio > 0.45 ? "#4e9a53" : "#be4839";
            context.fillRect(-width / 2, -height / 2 - 6, width * ratio, 3);
          }
          context.restore();
        }

        if (selection) {
          const { regiment, definition } = selection;
          context.save();
          if (selection.terrainName !== "平地") {
            const bounds = engine.formationBounds(regiment);
            const label = `${selection.terrainName} · ${selection.terrainDetail}`;
            context.font = '700 19px "KaiTi", "STKaiti", serif';
            const labelWidth = Math.min(500, context.measureText(label).width + 24);
            const labelX = regiment.x - labelWidth / 2;
            const labelY = bounds.y - 42;
            context.fillStyle =
              selection.terrainTone === "penalty"
                ? "rgba(216, 237, 240, .94)"
                : "rgba(255, 241, 190, .94)";
            context.strokeStyle =
              selection.terrainTone === "penalty" ? "#3e7881" : "#946f21";
            context.lineWidth = 2;
            context.setLineDash([]);
            drawRoundedRect(context, labelX, labelY, labelWidth, 30, 6);
            context.fill();
            context.stroke();
            context.fillStyle = "#3c3024";
            context.textAlign = "center";
            context.textBaseline = "middle";
            context.fillText(label, regiment.x, labelY + 15, labelWidth - 14);
          }
          const warDrumRange =
            regiment.type === "warDrum" ? WAR_DRUM_AURA_RADIUS : 0;
          const displayedRange = warDrumRange || selection.effectiveRange;
          if (definition.range || warDrumRange) {
            context.strokeStyle = warDrumRange
              ? "rgba(151, 105, 25, .82)"
              : "rgba(37, 83, 128, .68)";
            context.fillStyle = warDrumRange
              ? "rgba(226, 177, 61, .12)"
              : "rgba(80, 145, 194, .08)";
            context.lineWidth = 3;
            context.setLineDash([12, 8]);
            context.beginPath();
            context.arc(
              regiment.x,
              regiment.y,
              displayedRange,
              0,
              Math.PI * 2,
            );
            context.fill();
            context.stroke();
            if (warDrumRange) {
              context.setLineDash([]);
              context.font = '800 20px "KaiTi", "STKaiti", serif';
              context.textAlign = "center";
              context.textBaseline = "bottom";
              context.lineWidth = 5;
              context.strokeStyle = "rgba(255, 247, 218, .94)";
              context.strokeText(
                `战鼓光环 ${warDrumRange}`,
                regiment.x,
                regiment.y - warDrumRange - 10,
              );
              context.fillStyle = "#855d18";
              context.fillText(
                `战鼓光环 ${warDrumRange}`,
                regiment.x,
                regiment.y - warDrumRange - 10,
              );
            }
          }
          const target = engine.regiments.find(
            (candidate) => candidate.id === regiment.targetId,
          );
          if (regiment.moveOrder) {
            const destination = regiment.moveOrder;
            context.strokeStyle = "#2d73b7";
            context.lineWidth = 4;
            context.setLineDash([14, 9]);
            context.beginPath();
            context.moveTo(regiment.x, regiment.y);
            context.lineTo(destination.x, destination.y);
            context.stroke();
            context.setLineDash([]);
            context.beginPath();
            context.arc(destination.x, destination.y, 28, 0, Math.PI * 2);
            context.stroke();
            context.globalAlpha = 0.52;
            const destinationFormation = {
              ...regiment,
              x: destination.x,
              y: destination.y,
            };
            const living = regiment.soldiers.filter((soldier) => soldier.alive);
            for (let index = 0; index < living.length; index += 1) {
              const slot = formationSlotPosition(destinationFormation, index);
              const radius = definition.collisionRadius * 0.58;
              context.strokeRect(
                slot.x - radius,
                slot.y - radius,
                radius * 2,
                radius * 2,
              );
            }
            context.globalAlpha = 1;
            context.fillStyle = "#235b91";
            context.font = '900 18px "KaiTi", "STKaiti", serif';
            context.textAlign = "center";
            context.textBaseline = "bottom";
            context.fillText(
              regiment.moveOrderArrived ? "坚守地点" : "移动到此",
              destination.x,
              destination.y - 36,
            );
          }
          if (target && regiment.orderedTargetId === target.id) {
            context.strokeStyle = "#d07b24";
            context.lineWidth = 4;
            context.setLineDash([14, 9]);
            context.beginPath();
            context.moveTo(regiment.x, regiment.y);
            context.lineTo(target.x, target.y);
            context.stroke();
            context.setLineDash([]);
            context.beginPath();
            context.arc(target.x, target.y, 34, 0, Math.PI * 2);
            context.stroke();
            context.fillStyle = "#8f3d24";
            context.font = '900 18px "KaiTi", "STKaiti", serif';
            context.textAlign = "center";
            context.textBaseline = "bottom";
            context.fillText("攻击目标", target.x, target.y - 38);
          }
          if (engine.phase === "deployment") {
            const handle = rotationHandlePosition(regiment);
            context.strokeStyle = "#f0a728";
            context.fillStyle = "#fff2b9";
            context.lineWidth = 4;
            context.setLineDash([]);
            context.beginPath();
            context.moveTo(regiment.x, regiment.y);
            context.lineTo(handle.x, handle.y);
            context.stroke();
            context.beginPath();
            context.arc(handle.x, handle.y, 12, 0, Math.PI * 2);
            context.fill();
            context.stroke();
          }
          context.restore();
        }
      };

      const render = (timestamp: number) => {
        const delta = Math.min(0.05, (timestamp - lastTime) / 1000);
        lastTime = timestamp;
        const engine = engineRef.current;
        if (engine) {
          applyCameraKeys(delta);
          engine.update(delta);
        }
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        const density = canvas.width / viewWidth;
        context.setTransform(density, 0, 0, density, 0, 0);
        context.fillStyle = "#c8b78f";
        context.fillRect(0, 0, viewWidth, viewHeight);

        if (engine) {
          const camera = cameraRef.current;
          const scale = baseScale * camera.zoom;
          context.save();
          context.translate(viewWidth / 2, viewHeight / 2);
          context.scale(scale, scale);
          context.translate(-camera.x, -camera.y);
          const background = imagesRef.current[engine.map.image];
          if (background) {
            context.drawImage(background, 0, 0, (MAPS[mapKey].width ?? WORLD_WIDTH), (MAPS[mapKey].height ?? WORLD_HEIGHT));
          } else {
            context.fillStyle = "#f3ead2";
            context.fillRect(0, 0, (MAPS[mapKey].width ?? WORLD_WIDTH), (MAPS[mapKey].height ?? WORLD_HEIGHT));
          }
          drawTerrainComponents(context, engine.map, imagesRef.current);
          drawTerrainCues(engine.map);
          drawMapObstacles(engine, engine.map);
          if (engine.map.width !== undefined && engine.map.height !== undefined) {
            // Field boundary indicator, matching the simulation's impassable edge.
            context.strokeStyle = "#736044";
            context.lineWidth = 3;
            context.strokeRect(0, 0, engine.map.width, engine.map.height);
          }
          drawDeployment(engine);
          if (engine.inspect) drawTerrainInspection(engine, engine.map);
          drawProjectiles(engine);
          drawLassos(engine);
          drawSoldiers(engine);
          drawStaminaBars(engine);
          drawImpacts(engine);
          drawDamageNumbers(engine);
          drawMoraleStatus(engine);
          context.restore();
          drawBattleNotices(engine);

          if (timestamp - lastSelectionUpdate > 160) {
            callbacksRef.current.onSelection(engine.getSelection());
            callbacksRef.current.onOverview(engine.getBattleOverview());
            callbacksRef.current.onEvents(engine.getBattleEvents());
            lastSelectionUpdate = timestamp;
          }
        }
        frame = requestAnimationFrame(render);
      };

      const pointerDown = (event: PointerEvent) => {
        const engine = engineRef.current;
        if (!engine) return;
        try {
          canvas.setPointerCapture(event.pointerId);
        } catch {
          // Older touch browsers can omit pointer capture while still sending events.
        }
        if (event.pointerType === "touch") {
          consumeBattlefieldGesture(event);
          if (touchGesture.start(event.pointerId, { x: event.clientX, y: event.clientY })) {
            draggingRef.current = undefined;
            return;
          }
        }
        const point = worldFromClient(event.clientX, event.clientY);
        const selected = engine.regiments.find(
          (candidate) => candidate.id === engine.selectedId,
        );
        if (event.button === 2 && engine.phase === "battle") {
          consumeBattlefieldGesture(event);
          if (selected?.team === "player") {
            const clickedRegiment = engine.regimentAt(point, "enemy");
            if (
              clickedRegiment?.team === "enemy" &&
              engine.issueAttackOrder(selected.id, clickedRegiment.id)
            ) {
              engine.selectedId = selected.id;
            } else {
              engine.issueMoveOrder(selected.id, point);
            }
            callbacksRef.current.onSelection(engine.getSelection());
          }
          return;
        }
        if (event.pointerType === "touch" && engine.phase === "battle") {
          consumeBattlefieldGesture(event);
          draggingRef.current = {
            type: "touch-camera",
            lastX: event.clientX,
            lastY: event.clientY,
            startX: event.clientX,
            startY: event.clientY,
            moved: false,
          };
          return;
        }
        if (isCameraPointerButton(event.button)) {
          consumeBattlefieldGesture(event);
          draggingRef.current = {
            type: "camera",
            lastX: event.clientX,
            lastY: event.clientY,
          };
          return;
        }
        const selectableTeam: Team | undefined =
          engine.phase === "deployment" &&
          !scenarioRef.current.allowEnemyDeployment
            ? "player"
            : undefined;
        if (
          engine.phase === "deployment" &&
          selected &&
          (!selectableTeam || selected.team === selectableTeam) &&
          distance(point, rotationHandlePosition(selected)) <
            (event.pointerType === "touch" ? 22 / baseScale : 28) / cameraRef.current.zoom
        ) {
          draggingRef.current = {
            type: "rotate",
            regiment: selected,
            lastX: event.clientX,
            lastY: event.clientY,
          };
          return;
        }
        if (
          engine.phase === "deployment" &&
          scenarioRef.current.allowEnemyDeployment
        ) {
          const obstacle = engine.obstacleAt(point);
          if (obstacle) {
            engine.selectedId = undefined;
            engine.selectedObstacleName = obstacle.name;
            callbacksRef.current.onSelection(undefined);
            draggingRef.current = {
              type: "obstacle",
              obstacle,
              lastX: event.clientX,
              lastY: event.clientY,
            };
            return;
          }
        }
        const regiment = engine.regimentAt(point, selectableTeam);
        if (!regiment) {
          if (event.pointerType === "touch") {
            consumeBattlefieldGesture(event);
            draggingRef.current = {
              type: "touch-camera",
              lastX: event.clientX,
              lastY: event.clientY,
              startX: event.clientX,
              startY: event.clientY,
              moved: false,
            };
            return;
          }
          engine.selectedId = undefined;
          engine.selectedObstacleName = undefined;
          callbacksRef.current.onSelection(undefined);
          return;
        }
        if (
          engine.phase === "battle" &&
          selected?.team === "player" &&
          regiment.team === "enemy" &&
          engine.issueAttackOrder(selected.id, regiment.id)
        ) {
          engine.selectedId = selected.id;
          callbacksRef.current.onSelection(engine.getSelection());
          return;
        }
        engine.selectedObstacleName = undefined;
        engine.selectedId = regiment.id;
        callbacksRef.current.onSelection(engine.getSelection());
        if (engine.phase !== "deployment") return;
        draggingRef.current = {
          type: "formation",
          regiment,
          wasSelected: selected?.id === regiment.id,
          startX: event.clientX,
          startY: event.clientY,
          moved: false,
          lastX: event.clientX,
          lastY: event.clientY,
        };
      };

      const pointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") {
          const pinch = touchGesture.move(event.pointerId, { x: event.clientX, y: event.clientY });
          if (touchGesture.suppressAction) {
            consumeBattlefieldGesture(event);
            if (pinch) {
              const anchor = worldFromClient(pinch.from.x, pinch.from.y);
              const camera = cameraRef.current;
              camera.zoom = Math.max(MIN_CAMERA_ZOOM, Math.min(MAX_CAMERA_ZOOM, camera.zoom * pinch.zoomFactor));
              const shifted = worldFromClient(pinch.to.x, pinch.to.y);
              camera.x = Math.max(0, Math.min((MAPS[mapKey].width ?? WORLD_WIDTH), camera.x + anchor.x - shifted.x));
              camera.y = Math.max(0, Math.min((MAPS[mapKey].height ?? WORLD_HEIGHT), camera.y + anchor.y - shifted.y));
            }
            return;
          }
        }
        const engine = engineRef.current;
        const dragging = draggingRef.current;
        if (!engine || !dragging) return;
        if (dragging.type === "camera" || dragging.type === "touch-camera") {
          consumeBattlefieldGesture(event);
          if (dragging.type === "touch-camera" && !dragging.moved) {
            dragging.moved =
              Math.hypot(
                event.clientX - (dragging.startX ?? event.clientX),
                event.clientY - (dragging.startY ?? event.clientY),
              ) >= 8;
            if (!dragging.moved) return;
          }
          const camera = cameraRef.current;
          const scale = baseScale * camera.zoom;
          camera.x -= (event.clientX - dragging.lastX) / scale;
          camera.y -= (event.clientY - dragging.lastY) / scale;
          camera.x = Math.max(0, Math.min((MAPS[mapKey].width ?? WORLD_WIDTH), camera.x));
          camera.y = Math.max(0, Math.min((MAPS[mapKey].height ?? WORLD_HEIGHT), camera.y));
          dragging.lastX = event.clientX;
          dragging.lastY = event.clientY;
          return;
        }
        const point = worldFromClient(event.clientX, event.clientY);
        if (dragging.type === "obstacle") {
          if (dragging.obstacle) {
            engine.moveObstacle(dragging.obstacle, point);
          }
          return;
        }
        if (!dragging.regiment) return;
        if (dragging.type === "formation") {
          if (event.pointerType === "touch" && !dragging.moved) {
            dragging.moved = Math.hypot(event.clientX - dragging.startX!, event.clientY - dragging.startY!) >= 8;
            if (!dragging.moved) return;
          }
          engine.moveFormation(dragging.regiment, point);
        } else {
          engine.rotateFormation(
            dragging.regiment,
            Math.atan2(point.y - dragging.regiment.y, point.x - dragging.regiment.x),
          );
        }
        callbacksRef.current.onSelection(engine.getSelection());
      };

      const pointerUp = (event: PointerEvent) => {
        if (event.pointerType === "touch" && touchGesture.end(event.pointerId)) {
          consumeBattlefieldGesture(event);
          draggingRef.current = undefined;
          return;
        }
        const dragging = draggingRef.current;
        if (event.pointerType === "touch" && event.type === "pointerup" && dragging?.type === "formation" && dragging.wasSelected && !dragging.moved) {
          const engine = engineRef.current;
          if (engine) {
            engine.selectedId = undefined;
            callbacksRef.current.onSelection(undefined);
          }
        }
        if (dragging?.type === "camera" || dragging?.type === "touch-camera") {
          consumeBattlefieldGesture(event);
        }
        if (
          event.type === "pointerup" &&
          dragging?.type === "touch-camera" &&
          !dragging.moved
        ) {
          const engine = engineRef.current;
          if (engine) {
            const point = worldFromClient(event.clientX, event.clientY);
            const selected = engine.regiments.find(
              (candidate) => candidate.id === engine.selectedId,
            );
            const selectableTeam: Team | undefined =
              engine.phase === "deployment" &&
              !scenarioRef.current.allowEnemyDeployment
                ? "player"
                : undefined;
            const clickedRegiment = engine.regimentAt(point, selectableTeam);
            if (
              shouldDeselectRegimentOnTap(
                event.pointerType,
                selected?.id,
                clickedRegiment?.id,
              )
            ) {
              engine.selectedId = undefined;
              engine.selectedObstacleName = undefined;
            } else if (
              engine.phase === "battle" &&
              selected?.team === "player" &&
              clickedRegiment?.team === "enemy" &&
              engine.issueAttackOrder(selected.id, clickedRegiment.id)
            ) {
              engine.selectedId = selected.id;
            } else if (clickedRegiment) {
              engine.selectedId = clickedRegiment.id;
            } else if (engine.phase === "battle" && selected?.team === "player") {
              engine.issueMoveOrder(selected.id, point);
            } else {
              engine.selectedId = undefined;
              engine.selectedObstacleName = undefined;
            }
            callbacksRef.current.onSelection(engine.getSelection());
          }
        }
        draggingRef.current = undefined;
      };

      const wheel = (event: WheelEvent) => {
        consumeBattlefieldGesture(event);
        const camera = cameraRef.current;
        camera.zoom = Math.max(
          MIN_CAMERA_ZOOM,
          Math.min(
            MAX_CAMERA_ZOOM,
            camera.zoom * Math.exp(-event.deltaY * 0.0012),
          ),
        );
      };

      const auxiliaryMouse = (event: MouseEvent) => {
        if (isCameraPointerButton(event.button)) {
          consumeBattlefieldGesture(event);
        }
      };

      const contextMenu = (event: MouseEvent) => {
        consumeBattlefieldGesture(event);
      };

      const keyDown = (event: KeyboardEvent) => {
        const key = event.key.toLowerCase();
        keysRef.current.add(key);
        if (event.code === "Space") {
          event.preventDefault();
          if (engineRef.current?.phase === "battle") {
            engineRef.current.paused = !engineRef.current.paused;
          }
        }
        if (key === "i" && engineRef.current) {
          engineRef.current.inspect = !engineRef.current.inspect;
        }
      };
      const keyUp = (event: KeyboardEvent) => {
        keysRef.current.delete(event.key.toLowerCase());
      };
      const clearGestures = () => {
        touchGesture.reset();
        draggingRef.current = undefined;
        keysRef.current.clear();
      };

      canvas.addEventListener("pointerdown", pointerDown);
      canvas.addEventListener("pointermove", pointerMove);
      canvas.addEventListener("pointerup", pointerUp);
      canvas.addEventListener("pointercancel", pointerUp);
      canvas.addEventListener("lostpointercapture", pointerUp);
      canvas.addEventListener("wheel", wheel, { passive: false });
      canvas.addEventListener("mousedown", auxiliaryMouse);
      canvas.addEventListener("auxclick", auxiliaryMouse);
      canvas.addEventListener("contextmenu", contextMenu);
      window.addEventListener("keydown", keyDown);
      window.addEventListener("keyup", keyUp);
      window.addEventListener("blur", clearGestures);
      frame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(frame);
        if (resizeFrame) cancelAnimationFrame(resizeFrame);
        observer.disconnect();
        canvas.removeEventListener("pointerdown", pointerDown);
        canvas.removeEventListener("pointermove", pointerMove);
        canvas.removeEventListener("pointerup", pointerUp);
        canvas.removeEventListener("pointercancel", pointerUp);
        canvas.removeEventListener("lostpointercapture", pointerUp);
        canvas.removeEventListener("wheel", wheel);
        canvas.removeEventListener("mousedown", auxiliaryMouse);
        canvas.removeEventListener("auxclick", auxiliaryMouse);
        canvas.removeEventListener("contextmenu", contextMenu);
        window.removeEventListener("keydown", keyDown);
        window.removeEventListener("keyup", keyUp);
        window.removeEventListener("blur", clearGestures);
      };
    }, [scenarioKey]);

    return (
      <>
      <canvas
        ref={canvasRef}
        className="battle-canvas"
        aria-label="纸上军阵战场"
        onPointerDown={(event: ReactPointerEvent<HTMLCanvasElement>) =>
          event.currentTarget.focus()
        }
        tabIndex={0}
      />
      {assetFailures.length > 0 && <div className="battle-asset-error" role="alert">
        <strong>有 {assetFailures.length} 张战场图片未能载入</strong>
        <span>请检查网络后重试。</span>
        <button className="paper-button" onClick={() => setAssetAttempt((attempt) => attempt + 1)}>重新载入图片</button>
      </div>}
      </>
    );
  },
);
