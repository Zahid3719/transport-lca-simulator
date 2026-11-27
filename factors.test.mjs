// Checks on the emission-factor data, source tags and core arithmetic in app.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const grab = (name) => {
  const m = src.match(new RegExp('const ' + name + '=(\\[[\\s\\S]*?\\]|\\{[\\s\\S]*?\\});'));
  assert.ok(m, name + ' not found');
  return Function('"use strict";return (' + m[1] + ')')();
};

const CA = grab('CA'), US = grab('US'), PRESETS = grab('PRESETS'), G = grab('GDEF');
const SOURCES = grab('SOURCES'), PSRC = grab('PSRC'), GSRC = grab('GSRC');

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

test('every source has a name, URL and licence', () => {
  for (const [id, s] of Object.entries(SOURCES)) {
    assert.ok(s.short && s.name && s.year, id + ' missing text');
    assert.match(s.url, /^https:\/\//, id + ' URL');
    assert.ok(s.lic && s.att, id + ' missing licence or attribution');
  }
});

test('every default value is tagged with a known source or marked as an assumption', () => {
  const ok = (id) => id === 'A' || id in SOURCES;
  for (const p of PRESETS) {
    const tags = PSRC[p.id];
    assert.ok(tags, 'no tags for ' + p.id);
    const fields = ['cons', 'veh', 'L', 'A', 'occ', 'maint'];
    if (p.pt !== 'ice') fields.push('bat');
    if (p.pt === 'phev') fields.push('elec', 'uf');
    for (const f of fields) assert.ok(ok(tags[f]), `${p.id}.${f} has no valid source tag`);
  }
  for (const k of Object.keys(G)) assert.ok(ok(GSRC[k]), 'global factor ' + k + ' has no valid source tag');
});

test('fuel upstream factors match the Clean Fuel Regulations derivation', () => {
  // baseline CI (g/MJ) × energy density (MJ/L) / 1000 − tailpipe (kg/L)
  assert.ok(Math.abs(95 * 34.69 / 1000 - G.gTTW - G.gWTT) < 0.01, 'gasoline');
  assert.ok(Math.abs(93 * 38.65 / 1000 - G.dTTW - G.dWTT) < 0.01, 'diesel');
});

test('gasoline car tailpipe ≈ 138 g CO2e per passenger-km', () => {
  const car = PRESETS.find((p) => p.id === 'gas_car');
  const g = (car.cons / 100) * G.gTTW * 1000 / car.occ;
  assert.ok(Math.abs(g - 137.7) < 0.5, String(g));
});

test('NRCan vehicle list is complete and plausible', () => {
  const V = JSON.parse(readFileSync(new URL('./vehicles.json', import.meta.url), 'utf8'));
  assert.match(V.meta.licence, /Open Government Licence/);
  assert.ok(V.rows.length > 2000, 'too few vehicles: ' + V.rows.length);
  const pts = new Set();
  for (const r of V.rows) {
    const [y, mk, md, cl, , pt, fu, c, e, rg] = r;
    const id = `${y} ${V.makes[mk]} ${md}`;
    assert.ok(y >= 2012 && y <= 2030, id + ' year');
    assert.ok(V.makes[mk] && V.classes[cl] && md, id + ' names');
    pts.add(pt);
    if (pt === 'bev') assert.ok(c > 8 && c < 60, id + ' kWh/100 km');
    else assert.ok(c > 2 && c < 30 && ['gasoline', 'diesel'].includes(fu), id + ' L/100 km or fuel');
    if (pt === 'phev') assert.ok(e > 8 && e < 60 && rg > 0, id + ' PHEV electric values');
  }
  for (const p of ['ice', 'hev', 'bev', 'phev']) assert.ok(pts.has(p), 'missing powertrain ' + p);
});
