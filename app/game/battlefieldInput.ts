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
