import test from 'node:test'
import assert from 'node:assert/strict'
import { streaks, heatDays, valid } from '../src/logic.js'
const at = date => ({ date })
const today = new Date(2026, 2, 1, 12)
test('streak crosses month end', () =>
  assert.deepEqual(streaks([at('2026-02-27'), at('2026-02-28'), at('2026-03-01')], today), { current: 3, best: 3 }))
test('streak survives until today ends', () => assert.equal(streaks([at('2026-02-28')], today).current, 1))
test('gap resets streak', () => assert.equal(streaks([at('2026-02-26')], today).current, 0))
test('heatmap ends today', () => assert.equal(heatDays(today).at(-1), '2026-03-01'))
test('unsafe link rejected', () =>
  assert.equal(valid({ id: '1', title: 'a', level: 'Easy', date: '2026-01-01', topic: '', link: 'javascript:alert(1)' }), false))
