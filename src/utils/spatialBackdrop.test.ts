import test from 'node:test';
import assert from 'node:assert/strict';
import { computeBackdropTelemetry } from './spatialBackdrop.ts';

test('computeBackdropTelemetry clamps scroll progress and pointer ratios safely', () => {
  const result = computeBackdropTelemetry(-100, 900, 900, 2000, -50, 1440);
  assert.equal(result.scrollProgress, 0);
  assert.equal(result.mouseX, '100.0%');
  assert.equal(result.mouseY, '0.0%');
  assert.equal(result.parallaxSlowPx, '0.0px');
  assert.equal(result.nearOpacity, '0.78');
  assert.equal(result.farOpacity, '0.62');
  assert.equal(result.depthScale, '1.000');
});

test('computeBackdropTelemetry peaks far-plane diffusion and parallax smoothly at mid-scroll', () => {
  const mid = computeBackdropTelemetry(1000, 1000, 3000, 720, 500, 1440);
  assert.equal(mid.scrollProgress, 0.5);
  assert.equal(mid.mouseX, '50.0%');
  assert.equal(mid.mouseY, '50.0%');
  assert.equal(mid.parallaxSlowPx, '-24.0px');
  assert.equal(mid.parallaxMidPx, '-46.0px');
  assert.equal(mid.nearOpacity, '0.52');
  assert.equal(mid.farOpacity, '0.92');
  assert.equal(mid.depthScale, '1.045');

  const bottom = computeBackdropTelemetry(2000, 1000, 3000, 360, 225, 1440);
  assert.equal(bottom.scrollProgress, 1);
  assert.equal(bottom.parallaxSlowPx, '-48.0px');
  assert.equal(bottom.parallaxMidPx, '-92.0px');
  assert.equal(bottom.nearOpacity, '0.78');
  assert.equal(bottom.farOpacity, '0.62');
});
