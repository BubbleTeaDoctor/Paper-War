import test from 'node:test';
import assert from 'node:assert/strict';
import { BattlefieldTouchGesture } from '../app/game/battlefieldInput';
import { assetPath } from '../app/game/assets';

test('single-finger taps and drags stay available to selection and movement', () => {
  const gesture = new BattlefieldTouchGesture();
  assert.equal(gesture.start(1, { x: 20, y: 50 }), false);
  assert.equal(gesture.move(1, { x: 40, y: 70 }), undefined);
  assert.equal(gesture.suppressAction, false);
  assert.equal(gesture.end(1), false);
});

test('pinch scales around its midpoint and consumes both finger releases', () => {
  const gesture = new BattlefieldTouchGesture();
  gesture.start(1, { x: 0, y: 0 });
  assert.equal(gesture.start(2, { x: 100, y: 0 }), true);
  assert.deepEqual(gesture.move(2, { x: 200, y: 0 }), {
    from: { x: 50, y: 0 }, to: { x: 100, y: 0 }, zoomFactor: 2,
  });
  assert.equal(gesture.end(2), true);
  assert.equal(gesture.move(1, { x: 20, y: 0 }), undefined);
  assert.equal(gesture.suppressAction, true);
  assert.equal(gesture.end(1), true);
  assert.equal(gesture.suppressAction, false);
  gesture.start(3, { x: 20, y: 20 });
  assert.equal(gesture.end(3), false);
});

test('cancel and focus loss do not leave a stuck pinch or non-finite zoom', () => {
  const gesture = new BattlefieldTouchGesture();
  gesture.start(1, { x: 10, y: 10 });
  gesture.start(2, { x: 10, y: 10 });
  assert.ok(Number.isFinite(gesture.move(2, { x: 20, y: 10 })!.zoomFactor));
  gesture.reset();
  assert.equal(gesture.suppressAction, false);
  assert.equal(gesture.move(2, { x: 20, y: 10 }), undefined);
  assert.equal(gesture.start(4, { x: 0, y: 0 }), false);
});

test('third finger cannot release pinch suppression while another finger remains', () => {
  const gesture = new BattlefieldTouchGesture();
  gesture.start(1, { x: 0, y: 0 });
  gesture.start(2, { x: 100, y: 0 });
  gesture.start(3, { x: 200, y: 0 });
  assert.equal(gesture.end(1), true);
  assert.equal(gesture.end(2), true);
  assert.equal(gesture.suppressAction, true);
  assert.equal(gesture.end(3), true);
  assert.equal(gesture.suppressAction, false);
});

test('asset paths remain stable across remounts and nested static deployments', () => {
  const runtime = globalThis as unknown as { window?: { __PAPER_WAR_ASSET_BASE__?: string } };
  const original = runtime.window;
  try {
    for (const base of ['/assets', './public/assets', '/paper-war/public/assets']) {
      runtime.window = { __PAPER_WAR_ASSET_BASE__: base };
      const path = assetPath('/assets/tokens/sword-shield.png');
      assert.equal(path, `${base}/tokens/sword-shield.png`);
      assert.equal(assetPath(path), path);
    }
  } finally {
    if (original === undefined) delete runtime.window;
    else runtime.window = original;
  }
});
