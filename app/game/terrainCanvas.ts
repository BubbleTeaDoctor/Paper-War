import { WORLD_HEIGHT, WORLD_WIDTH } from "./data";
import type { MapDefinition, TerrainShape } from "./data";
import { terrainShapeBounds } from "./terrain";

export function traceTerrainShape(
  context: CanvasRenderingContext2D,
  shape: TerrainShape,
) {
  context.beginPath();
  if (shape.type === "rect") {
    context.rect(
      shape.bounds.x,
      shape.bounds.y,
      shape.bounds.width,
      shape.bounds.height,
    );
    return;
  }
  const [first, ...rest] = shape.points;
  if (!first) return;
  context.moveTo(first.x, first.y);
  for (const point of rest) context.lineTo(point.x, point.y);
  context.closePath();
}

export function drawTerrainComponents(
  context: CanvasRenderingContext2D,
  map: MapDefinition,
  images: Readonly<Record<string, CanvasImageSource | undefined>>,
) {
  if (!map.terrain?.length) return;
  for (const feature of map.terrain) {
    const bounds = terrainShapeBounds(feature.shape);
    const image = feature.image ? images[feature.image] : undefined;
    context.save();
    traceTerrainShape(context, feature.shape);
    context.clip();
    if (image) {
      context.globalAlpha = feature.imageOpacity ?? 1;
      if (feature.imageMode === "world") {
        context.drawImage(image, 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      } else {
        context.drawImage(
          image,
          bounds.x,
          bounds.y,
          bounds.width,
          bounds.height,
        );
      }
    }
    context.restore();
  }
}
