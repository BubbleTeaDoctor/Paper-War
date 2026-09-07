import { createRoot } from "react-dom/client";
import "../app/globals.css";
import PaperWarGame from "../app/game/PaperWarGame";
import { assetPath } from "../app/game/assets";
import { MAPS, UNITS } from "../app/game/data";

for (const unit of Object.values(UNITS)) {
  unit.image = assetPath(unit.image);
  if (unit.guardImage) unit.guardImage = assetPath(unit.guardImage);
}

for (const map of Object.values(MAPS)) {
  map.image = assetPath(map.image);
  for (const obstacle of map.obstacles) {
    obstacle.image = assetPath(obstacle.image);
  }
  for (const feature of map.terrain ?? []) {
    if (feature.image) feature.image = assetPath(feature.image);
  }
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing GitHub Pages root element");

createRoot(root).render(<PaperWarGame />);
