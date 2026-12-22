const GOALS = {
  progress: {
    warmup: 'Review your current objective and prepare your loadout.',
    main: 'Focus on one mission, level, or milestone.',
    break: 'Step away from the screen, stretch, and hydrate.',
    finish: 'Note your next objective so it is easy to resume.'
  },
  'co-op': {
    warmup: 'Check everyone is ready, update the game, and test voice chat.',
    main: 'Play your chosen co-op activity together.',
    break: 'Pause together and check that everyone wants to continue.',
    finish: 'Agree on the next meetup or save point.'
  },
  relaxed: {
    warmup: 'Choose something low-pressure and settle in.',
    main: 'Explore, experiment, or enjoy a casual activity.',
    break: 'Take a comfortable break whenever you need one.',
    finish: 'Stop at a satisfying point; there is no need to rush.'
  },
  balanced: {
    warmup: 'Pick one clear goal and get comfortable.',
    main: 'Spend your main block on the activity you care about.',
    break: 'Take a screen break, stretch, and get some water.',
    finish: 'Save your progress and jot down what to do next.'
  }
};

export function createSessionPlan(totalMinutes, goal = 'balanced') {
  const minutes = Number(totalMinutes);
  if (!Number.isInteger(minutes) || minutes < 15 || minutes > 360) {
    throw new RangeError('Session length must be a whole number from 15 to 360 minutes.');
  }
  const selected = GOALS[goal] ? goal : 'balanced';
  const warmup = Math.max(5, Math.round(minutes * 0.1));
  const breakTime = minutes >= 60 ? Math.max(5, Math.round(minutes * 0.1)) : 0;
  const finish = Math.max(5, Math.round(minutes * 0.1));
  const main = minutes - warmup - breakTime - finish;
  const copy = GOALS[selected];
  return {
    totalMinutes: minutes,
    goal: selected,
    steps: [
      { label: 'Warm-up', minutes: warmup, description: copy.warmup },
      { label: 'Main session', minutes: main, description: copy.main },
      ...(breakTime ? [{ label: 'Break', minutes: breakTime, description: copy.break }] : []),
      { label: 'Wrap-up', minutes: finish, description: copy.finish }
    ]
  };
}

/**
 * Parse and validate a Pulse JSON export before it is displayed or saved.
 * Accepts either a parsed object or a JSON string.
 */
export function importSessionPlan(input) {
  let plan = input;
  if (typeof input === 'string') {
    try {
      plan = JSON.parse(input);
    } catch {
      throw new TypeError('This file is not valid JSON.');
    }
  }
  if (!plan || typeof plan !== 'object' || Array.isArray(plan)) {
    throw new TypeError('The file must contain a Pulse session plan.');
  }
  if (!Number.isInteger(plan.totalMinutes) || plan.totalMinutes < 15 || plan.totalMinutes > 360) {
    throw new TypeError('The session length must be a whole number from 15 to 360 minutes.');
  }
  if (!Array.isArray(plan.steps) || plan.steps.length < 2 || plan.steps.length > 10) {
    throw new TypeError('The plan must contain between 2 and 10 steps.');
  }
  const steps = plan.steps.map((step) => {
    if (!step || typeof step !== 'object' || typeof step.label !== 'string' ||
        typeof step.description !== 'string' || !step.label.trim() || !step.description.trim() ||
        !Number.isSafeInteger(step.minutes) || step.minutes < 1) {
      throw new TypeError('Each step needs a non-empty label, description, and positive whole-minute duration.');
    }
    return {
      label: step.label.trim().slice(0, 80),
      description: step.description.trim().slice(0, 500),
      minutes: step.minutes
    };
  });
  if (steps.reduce((sum, step) => sum + step.minutes, 0) !== plan.totalMinutes) {
    throw new TypeError('The step durations must add up to the session length.');
  }
  const goal = Object.hasOwn(GOALS, plan.goal) ? plan.goal : 'balanced';
  return { totalMinutes: plan.totalMinutes, goal, steps };
}

export function getCompanionReply(message) {
  const text = String(message).toLowerCase();
  if (/spoiler/.test(text)) {
    return 'For a spoiler-light session, agree on story topics to avoid before you start. Pulse does not have a game database, so it cannot verify plot details.';
  }
  if (/coop|co-op|squad|friends|group|multiplayer/.test(text)) {
    return 'For a smoother co-op night: agree on the game and goal, check updates and voice chat, decide how long you will play, and make sure everyone gets a say.';
  }
  if (/break|tired|long session|hours/.test(text)) {
    return 'Try planning a short break into longer sessions. Stand up, rest your eyes, stretch, and get some water. Adjust the plan whenever you need to.';
  }
  if (/plan|minutes|session|tonight|game night/.test(text)) {
    return 'Use the session planner below to split your time into a warm-up, main activity, optional break, and wrap-up. You can save plans on this device or export them as JSON.';
  }
  return 'I can help with session planning, co-op preparation, breaks, and spoiler-conscious group rules. I use built-in rules rather than an online AI model.';
}
