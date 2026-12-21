import test from 'node:test';
import assert from 'node:assert/strict';
import { createSessionPlan, getCompanionReply } from '../src/companion.js';

test('creates a balanced plan whose steps add up to the requested time', () => {
  const plan = createSessionPlan(120, 'balanced');
  assert.equal(plan.totalMinutes, 120);
  assert.equal(plan.steps.reduce((sum, step) => sum + step.minutes, 0), 120);
  assert.ok(plan.steps.some((step) => step.label === 'Break'));
});

test('supports a short session without adding a break block', () => {
  const plan = createSessionPlan(30, 'relaxed');
  assert.equal(plan.steps.reduce((sum, step) => sum + step.minutes, 0), 30);
  assert.equal(plan.steps.some((step) => step.label === 'Break'), false);
});

test('falls back to balanced for an unknown goal', () => {
  assert.equal(createSessionPlan(60, 'unknown').goal, 'balanced');
});

test('rejects session lengths outside the supported range', () => {
  assert.throws(() => createSessionPlan(10), RangeError);
  assert.throws(() => createSessionPlan(361), RangeError);
  assert.throws(() => createSessionPlan(30.5), RangeError);
});

test('returns co-op guidance for multiplayer questions', () => {
  assert.match(getCompanionReply('How do I plan a co-op night?'), /voice chat/i);
});

test('returns spoiler-conscious guidance without claiming game knowledge', () => {
  assert.match(getCompanionReply('Can you avoid spoilers?'), /does not have a game database/i);
});
