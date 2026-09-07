export interface BattlefieldGestureEvent {
  preventDefault: () => void;
  stopPropagation: () => void;
}

export function consumeBattlefieldGesture(event: BattlefieldGestureEvent) {
  event.preventDefault();
  event.stopPropagation();
}

export function isCameraPointerButton(button: number) {
  return button === 1 || button === 2;
}

export function shouldDeselectRegimentOnTap(
  pointerType: string,
  selectedId?: string,
  clickedId?: string,
) {
  return (
    pointerType === "touch" &&
    selectedId !== undefined &&
    clickedId === selectedId
  );
}

type TouchPoint = { x: number; y: number };

/** Keeps a two-finger gesture from becoming a move/attack when one finger lifts. */
export class BattlefieldTouchGesture {
  private points = new Map<number, TouchPoint>();
  private consumed = false;
  private previous?: { center: TouchPoint; distance: number };

  private geometry() {
    const [first, second] = [...this.points.values()];
    if (!first || !second) return undefined;
    return {
      center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
      distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
    };
  }

  start(id: number, point: TouchPoint) {
    this.points.set(id, point);
    if (this.points.size >= 2) {
      this.consumed = true;
      this.previous = this.geometry();
    }
    return this.consumed;
  }

  move(id: number, point: TouchPoint) {
    if (!this.points.has(id)) return undefined;
    this.points.set(id, point);
    const next = this.geometry();
    const previous = this.previous;
    this.previous = next;
    if (!next || !previous) return undefined;
    return { from: previous.center, to: next.center, zoomFactor: next.distance / previous.distance };
  }

  get suppressAction() { return this.consumed; }

  end(id: number) {
    const consumed = this.consumed;
    this.points.delete(id);
    this.previous = this.geometry();
    if (!this.points.size) this.consumed = false;
    return consumed;
  }

  reset() {
    this.points.clear();
    this.previous = undefined;
    this.consumed = false;
  }
}
