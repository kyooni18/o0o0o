import test from 'node:test';
import assert from 'node:assert/strict';
import { MotionEngine, motionValue, timing, curves } from '../src/index.js';

test('timing reaches exact target', async () => {
  const engine = new MotionEngine({ autoStart: false, wasm: false });
  const x = motionValue(10);
  const controls = engine.animate(x, 20, timing({ duration: 0.2, curve: curves.easeInOut }));
  for (let i = 0; i < 20; i += 1) engine.step(1000 / 60);
  const result = await controls.finished;
  assert.equal(result.status, 'finished');
  assert.equal(x.get(), 20);
});
