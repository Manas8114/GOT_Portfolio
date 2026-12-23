'use client';

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';

export interface RlPlaygroundProps {
  className?: string;
}

const ROWS = 6;
const COLS = 6;
const START = { row: 5, col: 0 };
const GOAL = { row: 0, col: 5 };
const OBSTACLES = new Set(['1,2', '2,2', '3,4', '4,1']);
const ACTIONS = [
  { name: 'Up', arrow: '↑', dr: -1, dc: 0 },
  { name: 'Right', arrow: '→', dr: 0, dc: 1 },
  { name: 'Down', arrow: '↓', dr: 1, dc: 0 },
  { name: 'Left', arrow: '←', dr: 0, dc: -1 },
] as const;
const ALPHA = 0.2;
const GAMMA = 0.9;
const MAX_STEPS = 60;
const SEED = 20261223;
const INITIAL_EPSILON = 0.2;
// Bound retained chart points; totals below keep the count and average exact.
const MAX_HISTORY = 200;

type Mode = 'Exploring' | 'Exploiting';

interface SimState {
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
}

function initialState(): SimState {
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
  };
}

// mulberry32: small seeded PRNG, so a full reset replays the same sequence.
function nextRandom(rngState: number): { value: number; rngState: number } {
  const nextState = (rngState + 0x6d2b79f5) >>> 0;
  let t = nextState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { value: ((t ^ (t >>> 14)) >>> 0) / 4294967296, rngState: nextState };
}

function stepSim(prev: SimState, epsilon: number): SimState {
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
  const move = ACTIONS[action];
  const targetRow = prev.row + move.dr;
  const targetCol = prev.col + move.dc;
  const blocked =
    targetRow < 0 || targetRow >= ROWS || targetCol < 0 || targetCol >= COLS ||
    OBSTACLES.has(`${targetRow},${targetCol}`);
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
    ...prev, row, col, step, episodeReward, q, rngState,
    lastAction: action, mode, lastReward: reward,
  };
  if (reachedGoal || step >= MAX_STEPS) {
    return {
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
    };
  }
  return base;
}

const buttonClass =
  'min-h-11 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan';

export function RlPlayground({ className = '' }: RlPlaygroundProps) {
  const id = useId().replace(/:/g, '');
  const [sim, setSim] = useState<SimState>(initialState);
  const [epsilon, setEpsilon] = useState(INITIAL_EPSILON);
  const [running, setRunning] = useState(false);
  const [manualAnnouncement, setManualAnnouncement] = useState('');
  const reducedMotion = useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia('(prefers-reduced-motion: reduce)');
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );
  const epsilonRef = useRef(epsilon);

  useEffect(() => {
    epsilonRef.current = epsilon;
  }, [epsilon]);

  const stepOnce = useCallback(() => {
    setSim((prev) => stepSim(prev, epsilonRef.current));
  }, []);

  // Only manual steps update this live region; automatic steps stay silent here.
  // A manual step that ends an episode is covered by the outcome live region.
  function manualStep() {
    const next = stepSim(sim, epsilonRef.current);
    setSim(next);
    if (next.completedEpisodes !== sim.completedEpisodes) {
      setManualAnnouncement('');
      return;
    }
    const action = next.lastAction === null ? null : ACTIONS[next.lastAction];
    if (!action || !next.mode) return;
    const blocked = next.row === sim.row && next.col === sim.col;
    setManualAnnouncement(
      `Manual step in episode ${next.episode}, step ${next.step} of ${MAX_STEPS}: ${action.name} (${next.mode.toLowerCase()}), reward ${next.lastReward}. Agent ${blocked ? 'stays' : 'is'} at row ${next.row + 1}, column ${next.col + 1}.`,
    );
  }

  // Never auto-runs on mount; the timer exists only after the user presses Run,
  // and is always cleaned up on pause or unmount.
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(stepOnce, 350);
    return () => window.clearInterval(timer);
  }, [running, stepOnce]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) setRunning(false);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  function resetEpisode() {
    setRunning(false);
    setManualAnnouncement('');
    setSim((prev) => ({
      ...prev,
      row: START.row,
      col: START.col,
      step: 0,
      episodeReward: 0,
      lastAction: null,
      mode: null,
      lastReward: null,
      outcome: `Episode ${prev.episode} restarted. Learned Q-values and reward history are kept.`,
    }));
  }

  function fullReset() {
    setRunning(false);
    setManualAnnouncement('');
    setEpsilon(INITIAL_EPSILON);
    epsilonRef.current = INITIAL_EPSILON;
    setSim({ ...initialState(), outcome: 'Full reset. Q-values, history, epsilon (0.20), and the random seed are back to their starting values.' });
  }

  const history = sim.history;
  const minReward = Math.min(0, ...history);
  const maxReward = Math.max(10, ...history);
  const chartX = (index: number) =>
    history.length <= 1 ? 170 : 36 + (index * 268) / (history.length - 1);
  const chartY = (value: number) => 150 - ((value - minReward) / (maxReward - minReward)) * 130;
  const points = history.map((value, index) => `${chartX(index)},${chartY(value)}`).join(' ');
  const firstRetainedEpisode = sim.completedEpisodes - history.length + 1;
  const recentCount = Math.min(8, history.length);
  const recent = history.slice(-8).map((reward, index) => ({
    episode: firstRetainedEpisode + history.length - recentCount + index,
    reward,
  }));
  const average = sim.completedEpisodes
    ? (sim.rewardTotal / sim.completedEpisodes).toFixed(1)
    : null;
  const lastAction = sim.lastAction === null ? null : ACTIONS[sim.lastAction];

  return (
    <section aria-labelledby={`${id}-heading`} className={`min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-6 ${className}`}>
      <h3 id={`${id}-heading`} className='font-heading text-xl text-foreground sm:text-2xl'>
        Reinforcement-learning playground
      </h3>
      <p className='mt-2 max-w-2xl text-sm leading-6 text-muted'>
        Illustrative demonstration only. This toy grid-world is not research evidence and does not
        show TRUST-RL++ results; it simply visualises tabular Q-learning with an epsilon-greedy policy.
      </p>

      <div className='mt-5 grid min-w-0 gap-6 lg:grid-cols-2'>
        <div className='min-w-0'>
          <div
            role='img'
            aria-label={`Grid, ${ROWS} rows by ${COLS} columns. Agent at row ${sim.row + 1}, column ${sim.col + 1}. Goal at row ${GOAL.row + 1}, column ${GOAL.col + 1}. Obstacles at row 2 column 3, row 3 column 3, row 4 column 5, and row 5 column 2.`}
            className='grid max-w-sm grid-cols-6 gap-1'
          >
            {Array.from({ length: ROWS * COLS }, (_, index) => {
              const row = Math.floor(index / COLS);
              const col = index % COLS;
              const isAgent = row === sim.row && col === sim.col;
              const isGoal = row === GOAL.row && col === GOAL.col;
              const isObstacle = OBSTACLES.has(`${row},${col}`);
              return (
                <div
                  key={index}
                  aria-hidden='true'
                  className={`flex aspect-square items-center justify-center rounded-md border font-mono text-sm font-semibold ${
                    isAgent
                      ? 'border-primary bg-primary text-background'
                      : isGoal
                        ? 'border-cyan text-cyan'
                        : isObstacle
                          ? 'border-border bg-surface-raised text-muted'
                          : 'border-border bg-background text-muted'
                  }`}
                >
                  {isAgent ? 'A' : isGoal ? 'G' : isObstacle ? '#' : '·'}
                </div>
              );
            })}
          </div>
          <ul className='mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted'>
            <li><span className='font-mono font-semibold text-foreground'>A</span> agent</li>
            <li><span className='font-mono font-semibold text-foreground'>G</span> goal (+10)</li>
            <li><span className='font-mono font-semibold text-foreground'>#</span> obstacle (blocked, −2)</li>
            <li>Wall (blocked, also −2)</li>
            <li>Each other step costs −1.</li>
          </ul>
          <p className='mt-2 text-sm text-muted'>
            Agent position: row {sim.row + 1}, column {sim.col + 1} (counted from the top-left). Goal:
            row {GOAL.row + 1}, column {GOAL.col + 1}. Obstacles: row 2, column 3; row 3, column 3;
            row 4, column 5; and row 5, column 2.
          </p>
        </div>

        <div className='min-w-0'>
          <dl className='grid grid-cols-2 gap-3 text-sm'>
            <div><dt className='text-muted'>Episode</dt><dd className='font-mono text-lg text-foreground'>{sim.episode}</dd></div>
            <div><dt className='text-muted'>Step in episode</dt><dd className='font-mono text-lg text-foreground'>{sim.step} / {MAX_STEPS}</dd></div>
            <div><dt className='text-muted'>Episode reward so far</dt><dd className='font-mono text-lg text-foreground'>{sim.episodeReward}</dd></div>
            <div><dt className='text-muted'>Last step reward</dt><dd className='font-mono text-lg text-foreground'>{sim.lastReward ?? '—'}</dd></div>
            <div><dt className='text-muted'>Last action</dt><dd className='text-lg text-foreground'>{lastAction ? `${lastAction.arrow} ${lastAction.name}` : 'None yet'}</dd></div>
            <div><dt className='text-muted'>Last selection mode</dt><dd className='text-lg text-foreground'>{sim.mode ?? 'Not started'}</dd></div>
          </dl>
          <p aria-live='polite' className='mt-3 text-sm leading-6 text-muted'>{sim.outcome}</p>
          <p aria-live='polite' aria-atomic='true' className='sr-only'>{manualAnnouncement}</p>

          <div className='mt-4'>
            <label htmlFor={`${id}-epsilon`} className='text-sm font-medium text-foreground'>
              Exploration rate (epsilon):{' '}
              <output htmlFor={`${id}-epsilon`} className='font-mono'>{epsilon.toFixed(2)}</output>
            </label>
            <input
              id={`${id}-epsilon`}
              type='range'
              min={0}
              max={1}
              step={0.05}
              value={epsilon}
              onChange={(event) => setEpsilon(Number(event.target.value))}
              aria-describedby={`${id}-epsilon-help`}
              className='mt-2 min-h-11 w-full accent-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan'
            />
            <p id={`${id}-epsilon-help`} className='text-sm text-muted'>
              0 always exploits the best known action; 1 always explores at random.
            </p>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            <button type='button' onClick={manualStep} className={buttonClass}>Step</button>
            <button type='button' onClick={() => setRunning((value) => !value)} aria-pressed={running} className={buttonClass}>
              {running ? 'Pause' : 'Run'}
            </button>
            <button type='button' onClick={resetEpisode} className={buttonClass}>Reset episode</button>
            <button type='button' onClick={fullReset} className={buttonClass}>Full reset</button>
          </div>
          {reducedMotion ? (
            <p className='mt-3 text-sm text-muted'>
              Reduced motion is on, so nothing starts automatically. Use Step to advance one move at a
              time, or choose Run if you explicitly want automatic stepping to start.
            </p>
          ) : null}
        </div>
      </div>

      <figure className='mt-6 min-w-0'>
        <figcaption className='text-sm font-medium text-foreground'>Episode reward history (learning curve)</figcaption>
        <svg
          viewBox='0 0 320 190'
          role='img'
          aria-label={history.length ? `Line chart of reward per completed episode. ${sim.completedEpisodes} episodes completed${history.length < sim.completedEpisodes ? `, showing the most recent ${history.length} on the chart` : ''}, average reward ${average}, most recent reward ${history[history.length - 1]}.` : 'Line chart of reward per completed episode. No episodes completed yet.'}
          className='mt-2 h-auto w-full max-w-xl text-muted'
        >
          <line x1='36' y1='20' x2='36' y2='150' stroke='currentColor' strokeWidth='1' />
          <line x1='36' y1='150' x2='304' y2='150' stroke='currentColor' strokeWidth='1' />
          <text x='32' y={chartY(maxReward) + 4} textAnchor='end' fontSize='11' fill='currentColor'>{maxReward}</text>
          <text x='32' y={chartY(minReward) + 4} textAnchor='end' fontSize='11' fill='currentColor'>{minReward}</text>
          <text x='4' y='16' fontSize='11' fill='currentColor'>Reward</text>
          <text x='304' y='168' textAnchor='end' fontSize='11' fill='currentColor'>Episode →</text>
          {history.length > 1 ? (
            <polyline points={points} fill='none' stroke='currentColor' strokeWidth='2' className='text-cyan' />
          ) : null}
          {history.length > 0 ? (
            <>
              <circle cx={chartX(history.length - 1)} cy={chartY(history[history.length - 1])} r='4' fill='currentColor' className='text-cyan' />
              <text x={history.length === 1 ? chartX(0) : 304} textAnchor={history.length === 1 ? 'middle' : 'end'} y={Math.max(chartY(history[history.length - 1]) - 10, 14)} fontSize='11' fill='currentColor'>
                Latest: episode {sim.completedEpisodes}, reward {history[history.length - 1]}
              </text>
            </>
          ) : (
            <text x='170' y='90' textAnchor='middle' fontSize='12' fill='currentColor'>Complete an episode to start the curve.</text>
          )}
        </svg>
      </figure>

      <div className='mt-4 min-w-0'>
        <p className='text-sm leading-6 text-muted'>
          {history.length
            ? `${sim.completedEpisodes} completed ${sim.completedEpisodes === 1 ? 'episode' : 'episodes'}${history.length < sim.completedEpisodes ? `; chart shows the most recent ${history.length}` : ''}; average reward ${average}; most recent reward ${history[history.length - 1]}.`
            : 'No completed episodes yet, so there are no episode rewards to summarise.'}
        </p>
        {recent.length > 0 ? (
          <div className='mt-2 overflow-x-auto'>
            <table className='w-full max-w-md border-collapse text-left text-sm'>
              <caption className='pb-2 text-left font-medium text-foreground'>Recent episode rewards</caption>
              <thead>
                <tr className='border-b border-border text-muted'>
                  <th scope='col' className='py-1 pr-4 font-medium'>Episode</th>
                  <th scope='col' className='py-1 font-medium'>Reward</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((entry) => (
                  <tr key={entry.episode} className='border-b border-border/60'>
                    <td className='py-1 pr-4 font-mono text-foreground'>{entry.episode}</td>
                    <td className='py-1 font-mono text-foreground'>{entry.reward}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <p className='mt-4 max-w-2xl text-sm leading-6 text-muted'>
          Method: tabular Q-learning with learning rate {ALPHA} and discount factor {GAMMA}, seeded
          pseudo-random exploration so a full reset replays reproducibly. Episodes end at the goal or
          after {MAX_STEPS} steps.
        </p>
      </div>
    </section>
  );
}
