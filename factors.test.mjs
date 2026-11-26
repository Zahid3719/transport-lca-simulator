// Sanity tests on the emission-factor data and core arithmetic in site/assets/app.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../site/assets/app.js', import.meta.url), 'utf8');
const grab = (name) => {
  const m = src.match(new RegExp('const ' + name + '=(\\[[\\s\\S]*?\\]|\\{[\\s\\S]*?\\});'));
  assert.ok(m, name + ' not found');
  return Function('"use strict";return (' + m[1] + ')')();
};

const CA = grab('CA'), US = grab('US'), PRESETS = grab('PRESETS'), G = grab('GDEF');

test('every province and territory has a grid intensity', () => {
  assert.equal(CA.length, 13);
  for (const [, name, g] of CA) assert.ok(g >= 0 && g < 1000, name);
});

test('US grid rates are plausible (lb/MWh)', () => {
  for (const [, name, g] of US) assert.ok(g > 100 && g < 2000, name);
});

test('presets have positive lifetime, occupancy and consumption', () => {
  for (const p of PRESETS) {
    assert.ok(p.L > 0 && p.A > 0 && p.occ > 0 && p.cons > 0, p.id);
    assert.ok(['passenger', 'freight'].includes(p.seg), p.id);
  }
});

test('gasoline car tailpipe ≈ 138 g CO2e per passenger-km', () => {
  const car = PRESETS.find((p) => p.id === 'gas_car');
  const g = (car.cons / 100) * G.gTTW * 1000 / car.occ;
  assert.ok(Math.abs(g - 137.7) < 0.5, String(g));
});
