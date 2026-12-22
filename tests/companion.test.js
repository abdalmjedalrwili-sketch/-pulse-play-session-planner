import test from 'node:test';
import assert from 'node:assert/strict';
import { createSessionPlan, getCompanionReply, importSessionPlan } from '../src/companion.js';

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

test('imports a valid JSON export and preserves its schedule', () => {
  const original = createSessionPlan(90, 'co-op');
  const imported = importSessionPlan(JSON.stringify(original));
  assert.deepEqual(imported, original);
});

test('imports an object and normalizes an unknown goal safely', () => {
  const imported = importSessionPlan({
    totalMinutes: 30, goal: 'unexpected',
    steps: [
      { label: 'Start', minutes: 10, description: 'Get ready' },
      { label: 'Play', minutes: 20, description: 'Enjoy the game' }
    ]
  });
  assert.equal(imported.goal, 'balanced');
});

test('rejects malformed JSON and invalid step totals', () => {
  assert.throws(() => importSessionPlan('{not json'), /valid JSON/i);
  assert.throws(() => importSessionPlan({
    totalMinutes: 30, goal: 'balanced',
    steps: [{ label: 'Play', minutes: 20, description: 'Play' }, { label: 'End', minutes: 5, description: 'Stop' }]
  }), /add up/i);
});

test('rejects unsafe or incomplete plan structures', () => {
  assert.throws(() => importSessionPlan(null), /Pulse session plan/i);
  assert.throws(() => importSessionPlan({ totalMinutes: 500, steps: [] }), /session length/i);
  assert.throws(() => importSessionPlan({
    totalMinutes: 15, steps: [{ label: 'Start', minutes: 10, description: 'Get ready' }, { label: 'Missing description', minutes: 5 }]
  }), /Each step/i);
});


test('keeps valid plans within the minimum and maximum supported boundaries', () => {
  for (const minutes of [15, 16, 59, 60, 359, 360]) {
    const plan = createSessionPlan(minutes);
    assert.equal(plan.steps.reduce((sum, step) => sum + step.minutes, 0), minutes);
    assert.ok(plan.steps.every((step) => Number.isInteger(step.minutes) && step.minutes > 0));
  }
});

test('rejects imported steps with blank labels or descriptions', () => {
  assert.throws(() => importSessionPlan({
    totalMinutes: 15,
    steps: [
      { label: '  ', minutes: 5, description: 'Ready' },
      { label: 'Play', minutes: 10, description: 'Have fun' }
    ]
  }), /non-empty label/i);
  assert.throws(() => importSessionPlan({
    totalMinutes: 15,
    steps: [
      { label: 'Ready', minutes: 5, description: '  ' },
      { label: 'Play', minutes: 10, description: 'Have fun' }
    ]
  }), /non-empty label/i);
});

test('trims and bounds imported step text', () => {
  const imported = importSessionPlan({
    totalMinutes: 15,
    steps: [
      { label: '  ' + 'L'.repeat(100) + '  ', minutes: 5, description: '  Start  ' },
      { label: 'Play', minutes: 10, description: 'D'.repeat(600) }
    ]
  });
  assert.equal(imported.steps[0].label.length, 80);
  assert.equal(imported.steps[0].description, 'Start');
  assert.equal(imported.steps[1].description.length, 500);
});
