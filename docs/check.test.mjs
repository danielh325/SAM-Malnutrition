import test from 'node:test';
import assert from 'node:assert/strict';
import { check, model, calls, missed } from './check.js';
import { table } from './model.js';

test('WHO lines fall exactly at 115 and 125 mm', () => assert.deepEqual([114, 115, 124, 125].map((mm) => check(mm)), ['severe', 'moderate', 'moderate', 'normal']));
test('swelling in both feet is severe at any arm size', () => assert.equal(check(150, true), 'severe'));
test('the table covers every age from 6 to 59 months', () => { assert.equal(table.length, 54); assert.ok(table.flat().every((p) => p >= 0 && p <= 100)); });
test('the example from the notebook is a miss: 18 months, 110 mm', () => { assert.equal(check(110), 'severe'); assert.equal(calls(18, 110), false); assert.ok(Math.abs(model(18, 110) - 18) < 8); });
test('readings outside the table use its edge', () => assert.equal(model(18, 60), model(18, 85)));
test('missed share', () => { console.log({ 85: missed(85), 100: missed(100), 103: missed(103), 105: missed(105) }); assert.ok(missed(105) > .9); });
