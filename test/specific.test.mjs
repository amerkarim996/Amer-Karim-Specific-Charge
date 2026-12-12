import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import s from '../lib.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const electron = s.particle('electron');
const proton = s.particle('proton');

test('the specific charge of the electron is 1.759e11 coulombs per kilogram', () => {
  assert.ok(Math.abs(s.ratio(electron.mass, electron.charge) - 1.7588e11) < 1e9);
});

test('the proton comes out about 1836 times smaller', () => {
  const ratio = s.ratio(proton.mass, proton.charge);
  assert.ok(Math.abs(ratio - 9.5788e7) < 1e5);
  assert.ok(Math.abs(s.ratio(electron.mass, electron.charge) / ratio - 1836) < 5);
});

test('alpha is two charges on four nucleons, so half the proton ratio', () => {
  const alpha = s.particle('alpha');
  const ratio = s.ratio(alpha.mass, alpha.charge);
  assert.ok(Math.abs(ratio / s.ratio(proton.mass, proton.charge) - 0.5) < 0.02);
});

test('a thousand volts gives the electron 1.876e7 metres per second', () => {
  assert.ok(Math.abs(s.speed(1000, electron.mass, electron.charge) - 1.8755e7) < 1e4);
});

test('in a millitesla that electron curves on a 10.66 cm radius', () => {
  const r = s.radius(1000, 1e-3, electron.mass, electron.charge);
  assert.ok(Math.abs(r.radiusM - 0.10664) < 1e-4);
  assert.ok(Math.abs(r.periodS - 3.5724e-8) < 1e-11);
});

test('crossed fields read the specific charge back out of the radius', () => {
  const v = 2e7;
  const b = 1e-2;
  const r = electron.mass * v / (electron.charge * b);
  const back = s.fromCrossedFields(v * b, b, r);
  assert.ok(Math.abs(back.speed - v) < 1);
  assert.ok(Math.abs(back.ratio - s.ratio(electron.mass, electron.charge)) < 1e8);
});

test('nonsense is refused rather than turned into a number', () => {
  assert.throws(() => s.ratio(0, 1e-19), /الكتلة لازم يكون أكبر من صفر/);
  assert.throws(() => s.ratio(1e-30, 0), /الشحنة لازم يكون أكبر من صفر/);
  assert.throws(() => s.speed(0, electron.mass, electron.charge), /فولت التعجيل لازم يكون أكبر من صفر/);
  assert.throws(() => s.radius(1000, 0, electron.mass, electron.charge), /كثافة الفيض لازم يكون أكبر من صفر/);
  assert.throws(() => s.fromCrossedFields(1, 1, 0), /نصف القطر لازم يكون أكبر من صفر/);
  assert.throws(() => s.particle('muon'), /جسيم غير معروف/);
  assert.throws(() => s.ratio('abc', 1e-19), /لازم يكون رقم/);
});

test('the comparison lists the three particles from the lightest', () => {
  const rows = s.compare();
  assert.equal(rows.length, 3);
  assert.equal(rows[0].key, 'electron');
  assert.ok(rows[0].ratio > rows[1].ratio);
  assert.ok(rows[1].ratio > rows[2].ratio);
});

test('the library defines its global in a bare context with no module object', () => {
  const source = readFileSync(path.join(root, 'lib.js'), 'utf8');
  const sandbox = { globalThis: {} };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox);
  assert.equal(typeof sandbox.globalThis.SpecificCharge.radius, 'function');
  assert.ok(Math.abs(sandbox.globalThis.SpecificCharge.ratio(9.1093837015e-31, 1.602176634e-19) - 1.7588e11) < 1e9);
});

test('the page loads the same library the tests run and holds no second copy of the constants', () => {
  const page = readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(page, /<script src="lib\.js\?v=\d{8}"><\/script>/);
  assert.match(page, /SpecificCharge\.radius/);
  assert.match(page, /SpecificCharge\.fromCrossedFields/);
  assert.doesNotMatch(page, /9\.1093837015e-31/);
});
