export const ROWS = 6;
export const COLS = 6;
export const START = { row: 5, col: 0 };
export const GOAL = { row: 0, col: 5 };
export const ACTIONS = [
  { name: 'Up', arrow: '↑', dr: -1, dc: 0 },
  { name: 'Right', arrow: '→', dr: 0, dc: 1 },
  { name: 'Down', arrow: '↓', dr: 1, dc: 0 },
  { name: 'Left', arrow: '←', dr: 0, dc: -1 },
] as const;
export const ALPHA = 0.2;
export const GAMMA = 0.9;
export const MAX_STEPS = 60;
export const SEED = 20261223;
export const INITIAL_EPSILON = 0.2;
// Bound retained chart points; totals below keep the count and average exact.
export const MAX_HISTORY = 200;

export type Mode = 'Exploring' | 'Exploiting';

export interface SimState {
  row: number;
  col: number;
  episode: number;
  step: number;
  episodeReward: number;
  history: number[];
  completedEpisodes: number;
  rewardTotal: number;
  lastAction: number | null;
  mode: Mode | null;
  lastReward: number | null;
  outcome: string;
  q: number[][];
  rngState: number;
  shieldInterventions: number;
}

export const DEFAULT_OBSTACLES = new Set(['1,2', '2,2', '3,4', '4,1']);

export function initialState(): SimState {
  return {
    row: START.row,
    col: START.col,
    episode: 1,
    step: 0,
    episodeReward: 0,
    history: [],
    completedEpisodes: 0,
    rewardTotal: 0,
    lastAction: null,
    mode: null,
    lastReward: null,
    outcome: 'No episode completed yet.',
    q: Array.from({ length: ROWS * COLS }, () => [0, 0, 0, 0]),
    rngState: SEED,
    shieldInterventions: 0,
  };
}

// mulberry32: small seeded PRNG, so a full reset replays the same sequence.
export function nextRandom(rngState: number): { value: number; rngState: number } {
  const nextState = (rngState + 0x6d2b79f5) >>> 0;
  let t = nextState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { value: ((t ^ (t >>> 14)) >>> 0) / 4294967296, rngState: nextState };
}

export function isCellBlocked(row: number, col: number, obstacles: Set<string>): boolean {
  return (
    row < 0 ||
    row >= ROWS ||
    col < 0 ||
    col >= COLS ||
    obstacles.has(`${row},${col}`)
  );
}

export function stepSim(
  prev: SimState,
  epsilon: number,
  obstacles: Set<string>,
  shieldEnabled: boolean,
): { next: SimState; reachedGoal: boolean; shielded: boolean } {
  const stateIndex = prev.row * COLS + prev.col;
  const decision = nextRandom(prev.rngState);
  let rngState = decision.rngState;
  let action: number;
  let mode: Mode;
  if (decision.value < epsilon) {
    // Epsilon-greedy exploration: uniform random action.
    const pick = nextRandom(rngState);
    rngState = pick.rngState;
    action = Math.floor(pick.value * ACTIONS.length);
    mode = 'Exploring';
  } else {
    // Exploitation: highest Q-value, first action wins ties (deterministic).
    action = prev.q[stateIndex].indexOf(Math.max(...prev.q[stateIndex]));
    mode = 'Exploiting';
  }

  let shielded = false;
  let move = ACTIONS[action];
  let targetRow = prev.row + move.dr;
  let targetCol = prev.col + move.dc;

  if (shieldEnabled && isCellBlocked(targetRow, targetCol, obstacles)) {
    // Safety shield intercepts blocked moves and selects the best valid action.
    let bestSafeAction = -1;
    let bestSafeQ = -Infinity;
    for (let i = 0; i < ACTIONS.length; i += 1) {
      const candidate = ACTIONS[i];
      if (!isCellBlocked(prev.row + candidate.dr, prev.col + candidate.dc, obstacles)) {
        const value = prev.q[stateIndex][i];
        if (value > bestSafeQ) {
          bestSafeQ = value;
          bestSafeAction = i;
        }
      }
    }
    if (bestSafeAction !== -1) {
      shielded = true;
      action = bestSafeAction;
      move = ACTIONS[action];
      targetRow = prev.row + move.dr;
      targetCol = prev.col + move.dc;
    }
  }

  const blocked = isCellBlocked(targetRow, targetCol, obstacles);
  const row = blocked ? prev.row : targetRow;
  const col = blocked ? prev.col : targetCol;
  const reachedGoal = row === GOAL.row && col === GOAL.col;
  const reward = reachedGoal ? 10 : blocked ? -2 : -1;
  const step = prev.step + 1;
  const episodeReward = prev.episodeReward + reward;
  // Tabular Q-learning: Q(s,a) += alpha * (r + gamma * max_a' Q(s',a') - Q(s,a)).
  // Terminal transitions bootstrap from 0 instead of the next state.
  const q = prev.q.map((values) => [...values]);
  const target = reachedGoal ? reward : reward + GAMMA * Math.max(...q[row * COLS + col]);
  q[stateIndex][action] += ALPHA * (target - q[stateIndex][action]);
  const base: SimState = {
    ...prev,
    row,
    col,
    step,
    episodeReward,
    q,
    rngState,
    lastAction: action,
    mode,
    lastReward: reward,
    shieldInterventions: prev.shieldInterventions + (shielded ? 1 : 0),
  };
  if (reachedGoal || step >= MAX_STEPS) {
    return {
      reachedGoal,
      shielded,
      next: {
        ...base,
        row: START.row,
        col: START.col,
        episode: prev.episode + 1,
        step: 0,
        episodeReward: 0,
        history: [...prev.history, episodeReward].slice(-MAX_HISTORY),
        completedEpisodes: prev.completedEpisodes + 1,
        rewardTotal: prev.rewardTotal + episodeReward,
        outcome: `Episode ${prev.episode} ${reachedGoal ? 'reached the goal' : `hit the ${MAX_STEPS}-step limit`} with reward ${episodeReward}. Episode ${prev.episode + 1} has started.`,
      },
    };
  }
  return { reachedGoal: false, shielded, next: base };
}

export function runTrainingBurst(
  start: SimState,
  episodes: number,
  epsilon: number,
  obstacles: Set<string>,
  shieldEnabled: boolean,
): SimState {
  let current = start;
  const targetCompleted = current.completedEpisodes + episodes;
  let guard = episodes * (MAX_STEPS + 1);
  while (current.completedEpisodes < targetCompleted && guard > 0) {
    current = stepSim(current, epsilon, obstacles, shieldEnabled).next;
    guard -= 1;
  }
  return {
    ...current,
    outcome: `Trained ${episodes} episodes. Average reward is now ${current.completedEpisodes ? (current.rewardTotal / current.completedEpisodes).toFixed(1) : '—'}.`,
  };
}
