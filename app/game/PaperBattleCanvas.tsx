"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  MAPS,
  UNITS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  type ArmyItem,
  type MapKey,
  type Team,
} from "./data";
import {
  BattleEngine,
  rotationHandlePosition,
  type BattleResult,
  type Regiment,
  type SelectionView,
} from "./engine";

export interface BattleCanvasHandle {
  startBattle: () => void;
  togglePause: () => boolean;
  setSpeed: (speed: number) => void;
  toggleInspect: () => boolean;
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
  onEnd: (result: BattleResult) => void;
}

interface CameraState {
  x: number;
  y: number;
  zoom: number;
}

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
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
      onEnd,
    },
    forwardedRef,
  ) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<BattleEngine | undefined>(undefined);
    const cameraRef = useRef<CameraState>({ x: 800, y: 450, zoom: 1 });
    const imagesRef = useRef<Record<string, HTMLImageElement>>({});
    const draggingRef = useRef<
      | {
      type: "formation" | "rotate" | "camera";
      regiment?: Regiment;
      lastX: number;
      lastY: number;
        }
      | undefined
    >(undefined);
    const keysRef = useRef(new Set<string>());

    useImperativeHandle(
      forwardedRef,
      () => ({
        startBattle() {
          engineRef.current?.startBattle();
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
        toggleInspect() {
          const engine = engineRef.current;
          if (!engine) return false;
          engine.inspect = !engine.inspect;
          return engine.inspect;
        },
        getEngine() {
          return engineRef.current;
        },
      }),
      [],
    );

    useEffect(() => {
      const engine = new BattleEngine({
        mapKey,
        playerArmy,
        enemyArmy,
        seed,
        allowEnemyDeployment,
        enemyStatMultiplier,
        onEnd,
      });
      engineRef.current = engine;
      cameraRef.current = { x: 800, y: 450, zoom: 1 };
      onSelection(undefined);

      const sources = [
        MAPS[mapKey].image,
        ...Object.values(UNITS).map((unit) => unit.image),
        "/assets/tokens/arrow.png",
      ];
      let cancelled = false;
      Promise.all(
        sources.map(async (source) => {
          const image = await loadImage(source);
          return [source, image] as const;
        }),
      )
        .then((entries) => {
          if (!cancelled) imagesRef.current = Object.fromEntries(entries);
        })
        .catch(() => {
          // The canvas still renders collision and state overlays if an image is unavailable.
        });
      return () => {
        cancelled = true;
      };
    }, [
      scenarioKey,
      mapKey,
      playerArmy,
      enemyArmy,
      seed,
      allowEnemyDeployment,
      enemyStatMultiplier,
      onEnd,
      onSelection,
    ]);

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

      const resize = () => {
        const bounds = canvas.getBoundingClientRect();
        const density = Math.min(2, window.devicePixelRatio || 1);
        viewWidth = Math.max(1, bounds.width);
        viewHeight = Math.max(1, bounds.height);
        canvas.width = Math.round(viewWidth * density);
        canvas.height = Math.round(viewHeight * density);
        context.setTransform(density, 0, 0, density, 0, 0);
        baseScale = Math.min(viewWidth / WORLD_WIDTH, viewHeight / WORLD_HEIGHT);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      resize();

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
        camera.x = Math.max(0, Math.min(WORLD_WIDTH, camera.x));
        camera.y = Math.max(0, Math.min(WORLD_HEIGHT, camera.y));
      };

      const drawTerrainInspection = (
        engine: BattleEngine,
        map: (typeof MAPS)[MapKey],
      ) => {
        context.save();
        context.lineWidth = 3;
        context.setLineDash([12, 8]);
        if (map.water) {
          context.fillStyle = "rgba(39, 116, 171, .18)";
          context.strokeStyle = "rgba(30, 83, 123, .82)";
          context.fillRect(
            map.water.x,
            map.water.y,
            map.water.width,
            map.water.height,
          );
          context.strokeRect(
            map.water.x,
            map.water.y,
            map.water.width,
            map.water.height,
          );
        }
        if (map.bridge) {
          context.fillStyle = "rgba(229, 187, 89, .24)";
          context.strokeStyle = "#89621d";
          context.fillRect(
            map.bridge.x,
            map.bridge.y,
            map.bridge.width,
            map.bridge.height,
          );
          context.strokeRect(
            map.bridge.x,
            map.bridge.y,
            map.bridge.width,
            map.bridge.height,
          );
        }
        if (map.ford) {
          context.fillStyle = "rgba(118, 197, 211, .24)";
          context.strokeStyle = "#3e7881";
          context.fillRect(
            map.ford.x,
            map.ford.y,
            map.ford.width,
            map.ford.height,
          );
          context.strokeRect(
            map.ford.x,
            map.ford.y,
            map.ford.width,
            map.ford.height,
          );
        }
        for (const obstacle of map.obstacles) {
          context.fillStyle = "rgba(126, 50, 34, .15)";
          context.strokeStyle = "#7e3222";
          context.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height,
          );
          context.strokeRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height,
          );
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
        const arrow = imagesRef.current["/assets/tokens/arrow.png"];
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
          if (arrow) {
            context.drawImage(arrow, -13, -2.5, 26, 5);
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

      const drawSoldiers = (engine: BattleEngine) => {
        const selection = engine.getSelection();
        const sorted = [...engine.soldiers].sort((a, b) => a.y - b.y);
        for (const soldier of sorted) {
          const regiment = engine.regiments.find(
            (candidate) => candidate.id === soldier.regimentId,
          );
          if (!regiment) continue;
          const definition = UNITS[regiment.type];
          const image = imagesRef.current[definition.image];
          const cavalry = regiment.type === "cavalry";
          const width = cavalry ? 35 : 22;
          const height = cavalry ? 43 : 36;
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
          context.strokeStyle = teamColor;
          context.lineWidth = 2.5;
          drawRoundedRect(context, -width / 2, -height / 2, width, height, 3);
          context.stroke();
          if (image) {
            context.drawImage(image, -width / 2, -height / 2, width, height);
          } else {
            context.fillStyle = "#f3ead1";
            context.fillRect(-width / 2, -height / 2, width, height);
          }
          if (soldier.hitPulse > 0) {
            context.fillStyle = `rgba(188, 48, 38, ${soldier.hitPulse * 0.35})`;
            drawRoundedRect(context, -width / 2, -height / 2, width, height, 3);
            context.fill();
          }
          if (soldier.hp < soldier.maxHp * 0.94 || selected) {
            const ratio = Math.max(0, soldier.hp / soldier.maxHp);
            context.fillStyle = "rgba(43, 36, 29, .35)";
            context.fillRect(-width / 2, -height / 2 - 6, width, 3);
            context.fillStyle = ratio > 0.45 ? "#4e9a53" : "#be4839";
            context.fillRect(-width / 2, -height / 2 - 6, width * ratio, 3);
          }
          if (engine.inspect) {
            context.strokeStyle =
              regiment.team === "player"
                ? "rgba(36, 101, 172, .55)"
                : "rgba(181, 66, 50, .55)";
            context.lineWidth = 1.4;
            context.beginPath();
            context.arc(0, 0, definition.collisionRadius, 0, Math.PI * 2);
            context.stroke();
          }
          context.restore();
        }

        if (selection) {
          const { regiment, definition } = selection;
          context.save();
          if (definition.range) {
            context.strokeStyle = "rgba(37, 83, 128, .68)";
            context.fillStyle = "rgba(80, 145, 194, .08)";
            context.lineWidth = 3;
            context.setLineDash([12, 8]);
            context.beginPath();
            context.arc(
              regiment.x,
              regiment.y,
              selection.effectiveRange,
              0,
              Math.PI * 2,
            );
            context.fill();
            context.stroke();
            const target = engine.regiments.find(
              (candidate) => candidate.id === regiment.targetId,
            );
            if (target) {
              context.strokeStyle = "#a23c32";
              context.beginPath();
              context.moveTo(regiment.x, regiment.y);
              context.lineTo(target.x, target.y);
              context.stroke();
            }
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
            context.drawImage(background, 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
          } else {
            context.fillStyle = "#f3ead2";
            context.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
          }
          drawDeployment(engine);
          if (engine.inspect) drawTerrainInspection(engine, engine.map);
          drawProjectiles(engine);
          drawSoldiers(engine);
          context.restore();

          if (timestamp - lastSelectionUpdate > 160) {
            onSelection(engine.getSelection());
            lastSelectionUpdate = timestamp;
          }
        }
        frame = requestAnimationFrame(render);
      };

      const pointerDown = (event: PointerEvent) => {
        const engine = engineRef.current;
        if (!engine) return;
        canvas.setPointerCapture(event.pointerId);
        if (event.button === 1 || event.button === 2) {
          draggingRef.current = {
            type: "camera",
            lastX: event.clientX,
            lastY: event.clientY,
          };
          return;
        }
        const point = worldFromClient(event.clientX, event.clientY);
        const selectableTeam: Team | undefined =
          engine.phase === "deployment" && !allowEnemyDeployment
            ? "player"
            : undefined;
        const selected = engine.regiments.find(
          (candidate) => candidate.id === engine.selectedId,
        );
        if (
          engine.phase === "deployment" &&
          selected &&
          (!selectableTeam || selected.team === selectableTeam) &&
          distance(point, rotationHandlePosition(selected)) <
            28 / cameraRef.current.zoom
        ) {
          draggingRef.current = {
            type: "rotate",
            regiment: selected,
            lastX: event.clientX,
            lastY: event.clientY,
          };
          return;
        }
        const regiment = engine.regimentAt(point, selectableTeam);
        if (!regiment) {
          engine.selectedId = undefined;
          onSelection(undefined);
          return;
        }
        engine.selectedId = regiment.id;
        onSelection(engine.getSelection());
        if (engine.phase !== "deployment") return;
        draggingRef.current = {
          type: "formation",
          regiment,
          lastX: event.clientX,
          lastY: event.clientY,
        };
      };

      const pointerMove = (event: PointerEvent) => {
        const engine = engineRef.current;
        const dragging = draggingRef.current;
        if (!engine || !dragging) return;
        if (dragging.type === "camera") {
          const camera = cameraRef.current;
          const scale = baseScale * camera.zoom;
          camera.x -= (event.clientX - dragging.lastX) / scale;
          camera.y -= (event.clientY - dragging.lastY) / scale;
          camera.x = Math.max(0, Math.min(WORLD_WIDTH, camera.x));
          camera.y = Math.max(0, Math.min(WORLD_HEIGHT, camera.y));
          dragging.lastX = event.clientX;
          dragging.lastY = event.clientY;
          return;
        }
        const point = worldFromClient(event.clientX, event.clientY);
        if (!dragging.regiment) return;
        if (dragging.type === "formation") {
          engine.moveFormation(dragging.regiment, point);
        } else {
          engine.rotateFormation(
            dragging.regiment,
            Math.atan2(point.y - dragging.regiment.y, point.x - dragging.regiment.x),
          );
        }
        onSelection(engine.getSelection());
      };

      const pointerUp = () => {
        draggingRef.current = undefined;
      };

      const wheel = (event: WheelEvent) => {
        event.preventDefault();
        const camera = cameraRef.current;
        camera.zoom = Math.max(
          0.62,
          Math.min(1.85, camera.zoom * Math.exp(-event.deltaY * 0.0012)),
        );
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

      canvas.addEventListener("pointerdown", pointerDown);
      canvas.addEventListener("pointermove", pointerMove);
      canvas.addEventListener("pointerup", pointerUp);
      canvas.addEventListener("pointercancel", pointerUp);
      canvas.addEventListener("wheel", wheel, { passive: false });
      canvas.addEventListener("contextmenu", (event) => event.preventDefault());
      window.addEventListener("keydown", keyDown);
      window.addEventListener("keyup", keyUp);
      frame = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        canvas.removeEventListener("pointerdown", pointerDown);
        canvas.removeEventListener("pointermove", pointerMove);
        canvas.removeEventListener("pointerup", pointerUp);
        canvas.removeEventListener("pointercancel", pointerUp);
        canvas.removeEventListener("wheel", wheel);
        window.removeEventListener("keydown", keyDown);
        window.removeEventListener("keyup", keyUp);
      };
    }, [allowEnemyDeployment, onEnd, onSelection, scenarioKey]);

    return (
      <canvas
        ref={canvasRef}
        className="battle-canvas"
        aria-label="纸上军阵战场"
        onPointerDown={(event: ReactPointerEvent<HTMLCanvasElement>) =>
          event.currentTarget.focus()
        }
        tabIndex={0}
      />
    );
  },
);
