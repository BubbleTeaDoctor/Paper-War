import type {
  MapDefinition,
  MapPoint,
  Rect,
  TerrainFeature,
  TerrainFeatureKind,
  TerrainShape,
} from "./data";

function rectFeature(
  id: string,
  name: string,
  kind: TerrainFeatureKind,
  bounds: Rect,
): TerrainFeature {
  return {
    id,
    name,
    kind,
    shape: { type: "rect", bounds },
  };
}

export function terrainFeatures(map: MapDefinition): TerrainFeature[] {
  if (map.terrain?.length) return map.terrain;

  const features: TerrainFeature[] = [];
  if (map.water) {
    features.push(rectFeature(`${map.key}-water`, "深水", "water", map.water));
  }
  if (map.bridge) {
    features.push(rectFeature(`${map.key}-bridge`, "桥面", "bridge", map.bridge));
  }
  for (const [index, bridge] of (map.bridges ?? []).entries()) {
    features.push(
      rectFeature(`${map.key}-bridge-${index}`, "桥面", "bridge", bridge),
    );
  }
  if (map.ford) {
    features.push(rectFeature(`${map.key}-ford`, "浅滩", "ford", map.ford));
  }
  for (const [index, ford] of (map.fords ?? []).entries()) {
    features.push(rectFeature(`${map.key}-ford-${index}`, "浅滩", "ford", ford));
  }
  return features;
}

function pointOnSegment(point: MapPoint, start: MapPoint, end: MapPoint) {
  const cross =
    (point.y - start.y) * (end.x - start.x) -
    (point.x - start.x) * (end.y - start.y);
  if (Math.abs(cross) > 0.001) return false;
  const dot =
    (point.x - start.x) * (end.x - start.x) +
    (point.y - start.y) * (end.y - start.y);
  if (dot < 0) return false;
  const lengthSquared =
    (end.x - start.x) ** 2 + (end.y - start.y) ** 2;
  return dot <= lengthSquared;
}

export function pointInTerrainShape(point: MapPoint, shape: TerrainShape) {
  if (shape.type === "rect") {
    return (
      point.x >= shape.bounds.x &&
      point.x <= shape.bounds.x + shape.bounds.width &&
      point.y >= shape.bounds.y &&
      point.y <= shape.bounds.y + shape.bounds.height
    );
  }

  let inside = false;
  const points = shape.points;
  for (let index = 0, previous = points.length - 1; index < points.length; previous = index++) {
    const start = points[previous];
    const end = points[index];
    if (pointOnSegment(point, start, end)) return true;
    const crosses =
      start.y > point.y !== end.y > point.y &&
      point.x <
        ((end.x - start.x) * (point.y - start.y)) / (end.y - start.y) +
          start.x;
    if (crosses) inside = !inside;
  }
  return inside;
}

function distanceToSegment(point: MapPoint, start: MapPoint, end: MapPoint) {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const lengthSquared = deltaX * deltaX + deltaY * deltaY;
  const ratio =
    lengthSquared > 0
      ? Math.max(
          0,
          Math.min(
            1,
            ((point.x - start.x) * deltaX +
              (point.y - start.y) * deltaY) /
              lengthSquared,
          ),
        )
      : 0;
  return Math.hypot(
    point.x - (start.x + deltaX * ratio),
    point.y - (start.y + deltaY * ratio),
  );
}

function shapeEdges(shape: TerrainShape): Array<[MapPoint, MapPoint]> {
  if (shape.type === "rect") {
    const { x, y, width, height } = shape.bounds;
    const points = [
      { x, y },
      { x: x + width, y },
      { x: x + width, y: y + height },
      { x, y: y + height },
    ];
    return points.map((point, index) => [
      point,
      points[(index + 1) % points.length],
    ]);
  }
  return shape.points.map((point, index) => [
    point,
    shape.points[(index + 1) % shape.points.length],
  ]);
}

export function circleIntersectsTerrainShape(
  point: MapPoint,
  radius: number,
  shape: TerrainShape,
) {
  if (pointInTerrainShape(point, shape)) return true;
  if (radius <= 0) return false;
  return shapeEdges(shape).some(
    ([start, end]) => distanceToSegment(point, start, end) <= radius,
  );
}

export function circleInsideTerrainShape(
  point: MapPoint,
  radius: number,
  shape: TerrainShape,
) {
  if (!pointInTerrainShape(point, shape)) return false;
  if (radius <= 0) return true;
  return shapeEdges(shape).every(
    ([start, end]) => distanceToSegment(point, start, end) >= radius,
  );
}

function someTerrainShape(
  map: MapDefinition,
  kind: TerrainFeatureKind,
  predicate: (shape: TerrainShape) => boolean,
) {
  if (map.terrain?.length) {
    return map.terrain.some(
      (feature) => feature.kind === kind && predicate(feature.shape),
    );
  }
  if (kind === "water") {
    return Boolean(
      map.water && predicate({ type: "rect", bounds: map.water }),
    );
  }
  if (kind === "marsh") return false;
  const primary = kind === "bridge" ? map.bridge : map.ford;
  if (primary && predicate({ type: "rect", bounds: primary })) return true;
  const rest = kind === "bridge" ? map.bridges : map.fords;
  return Boolean(
    rest?.some((bounds) => predicate({ type: "rect", bounds })),
  );
}

export function pointInTerrain(
  map: MapDefinition,
  kind: TerrainFeatureKind,
  point: MapPoint,
) {
  return someTerrainShape(map, kind, (shape) =>
    pointInTerrainShape(point, shape),
  );
}

export function circleIntersectsTerrain(
  map: MapDefinition,
  kind: TerrainFeatureKind,
  point: MapPoint,
  radius: number,
) {
  return someTerrainShape(map, kind, (shape) =>
    circleIntersectsTerrainShape(point, radius, shape),
  );
}

export function circleInsideTerrain(
  map: MapDefinition,
  kind: TerrainFeatureKind,
  point: MapPoint,
  radius: number,
) {
  return someTerrainShape(map, kind, (shape) =>
    circleInsideTerrainShape(point, radius, shape),
  );
}

export function terrainShapeBounds(shape: TerrainShape): Rect {
  if (shape.type === "rect") return shape.bounds;
  const xs = shape.points.map((point) => point.x);
  const ys = shape.points.map((point) => point.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return {
    x,
    y,
    width: Math.max(...xs) - x,
    height: Math.max(...ys) - y,
  };
}

export function cloneTerrainFeature(feature: TerrainFeature): TerrainFeature {
  return {
    ...feature,
    shape:
      feature.shape.type === "rect"
        ? { type: "rect", bounds: { ...feature.shape.bounds } }
        : {
            type: "polygon",
            points: feature.shape.points.map((point) => ({ ...point })),
          },
  };
}
