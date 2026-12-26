'use client';

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { playLabSound } from '@/lib/lab-sound';
import {
  ACTIONS,
  COLS,
  DEFAULT_OBSTACLES,
  GOAL,
  INITIAL_EPSILON,
  initialState,
  MAX_STEPS,
  ROWS,
  runTrainingBurst,
  START,
  stepSim,
  type SimState,
} from './rl-sim';
import { RlRewardChart } from './RlRewardChart';

export interface RlPlaygroundProps {
  className?: string;
}

const buttonClass =
  'min-h-11 rounded-none border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none';

export function RlPlayground({ className = '' }: RlPlaygroundProps) {
  const id = useId().replace(/:/g, '');
  const [sim, setSim] = useState<SimState>(initialState);
  const [epsilon, setEpsilon] = useState(INITIAL_EPSILON);
  const [running, setRunning] = useState(false);
  const [obstacles, setObstacles] = useState<Set<string>>(() => new Set(DEFAULT_OBSTACLES));
  const [shieldEnabled, setShieldEnabled] = useState(false);
  const [showPolicy, setShowPolicy] = useState(true);
  const [manualAnnouncement, setManualAnnouncement] = useState('');
  const [focusIndex, setFocusIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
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
  const obstaclesRef = useRef(obstacles);
  const shieldRef = useRef(shieldEnabled);
  const simRef = useRef(sim);

  useEffect(() => { simRef.current = sim; }, [sim]);
  useEffect(() => { epsilonRef.current = epsilon; }, [epsilon]);
  useEffect(() => { obstaclesRef.current = obstacles; }, [obstacles]);
  useEffect(() => { shieldRef.current = shieldEnabled; }, [shieldEnabled]);

  const stepOnce = useCallback(() => {
    const result = stepSim(
      simRef.current,
      epsilonRef.current,
      obstaclesRef.current,
      shieldRef.current,
    );
    simRef.current = result.next;
    setSim(result.next);
    if (result.reachedGoal) playLabSound('chime');
    else if (result.shielded) playLabSound('shield');
  }, []);

  // Only manual steps update this live region; automatic steps stay silent here.
  // A manual step that ends an episode is covered by the outcome live region.
  function manualStep() {
    const result = stepSim(sim, epsilonRef.current, obstaclesRef.current, shieldRef.current);
    const next = result.next;
    simRef.current = next;
    if (result.reachedGoal) playLabSound('chime');
    else if (result.shielded) playLabSound('shield');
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

  function isCellLocked(row: number, col: number): boolean {
    return (
      (row === START.row && col === START.col) ||
      (row === GOAL.row && col === GOAL.col) ||
      (row === sim.row && col === sim.col)
    );
  }

  // Roving tabindex: one cell is in the tab order; arrow keys move between
  // open cells; Space or Enter activates the focused cell's button natively.
  const tabbableIndex = (() => {
    if (!isCellLocked(Math.floor(focusIndex / COLS), focusIndex % COLS)) return focusIndex;
    for (let index = 0; index < ROWS * COLS; index += 1) {
      if (!isCellLocked(Math.floor(index / COLS), index % COLS)) return index;
    }
    return 0;
  })();

  function handleGridKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const deltas: Record<string, { dr: number; dc: number }> = {
      ArrowUp: { dr: -1, dc: 0 },
      ArrowDown: { dr: 1, dc: 0 },
      ArrowLeft: { dr: 0, dc: -1 },
      ArrowRight: { dr: 0, dc: 1 },
    };
    const delta = deltas[event.key];
    if (!delta) return;
    const target = event.target as HTMLElement;
    const cell = target.closest<HTMLElement>('[data-cell-index]');
    if (!cell) return;
    const current = Number(cell.dataset.cellIndex);
    if (Number.isNaN(current)) return;
    let row = Math.floor(current / COLS);
    let col = current % COLS;
    for (let step = 0; step < Math.max(ROWS, COLS); step += 1) {
      row += delta.dr;
      col += delta.dc;
      if (row < 0 || row >= ROWS || col < 0 || col >= COLS) break;
      if (isCellLocked(row, col)) continue;
      event.preventDefault();
      const nextIndex = row * COLS + col;
      setFocusIndex(nextIndex);
      gridRef.current
        ?.querySelector<HTMLButtonElement>(`[data-cell-index="${nextIndex}"]`)
        ?.focus();
      return;
    }
  }

  function toggleObstacle(row: number, col: number) {
    if (isCellLocked(row, col)) return;
    const key = `${row},${col}`;
    setObstacles((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
    playLabSound('click');
  }

  function trainBurst(episodes = 100) {
    setRunning(false);
    const next = runTrainingBurst(
      simRef.current,
      episodes,
      epsilonRef.current,
      obstaclesRef.current,
      shieldRef.current,
    );
    simRef.current = next;
    setSim(next);
    playLabSound('chime');
  }

  function fullReset() {
    setRunning(false);
    setManualAnnouncement('');
    setEpsilon(INITIAL_EPSILON);
    epsilonRef.current = INITIAL_EPSILON;
    setObstacles(new Set(DEFAULT_OBSTACLES));
    setShieldEnabled(false);
    setSim({
      ...initialState(),
      outcome: 'Full reset. Q-values, obstacles, safety shield, history, epsilon (0.20), and the random seed are back to their starting values.',
    });
  }

  const lastAction = sim.lastAction === null ? null : ACTIONS[sim.lastAction];

  return (
    <section aria-labelledby={`${id}-heading`} className={`min-w-0 border-t-2 border-primary pt-8 ${className}`}>
      <h3 id={`${id}-heading`} className='font-heading text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl'>
        Q-learning grid-world
      </h3>
      <p className='mt-2 max-w-2xl text-sm leading-6 text-muted'>
        Tabular Q-learning with an epsilon-greedy policy.
      </p>

      <div className='mt-10 grid min-w-0 gap-10 lg:grid-cols-2 lg:gap-14'>
        <div className='min-w-0'>
          <div
            ref={gridRef}
            role='group'
            aria-label={`Interactive Q-learning grid, ${ROWS} rows by ${COLS} columns. Click any open cell, or move between cells with the arrow keys and press Space or Enter, to toggle an obstacle.`}
            onKeyDown={handleGridKeyDown}
            className='grid max-w-md grid-cols-6 gap-px border border-border bg-border p-px'
          >
            {Array.from({ length: ROWS * COLS }, (_, index) => {
              const row = Math.floor(index / COLS);
              const col = index % COLS;
              const isAgent = row === sim.row && col === sim.col;
              const isGoal = row === GOAL.row && col === GOAL.col;
              const isStart = row === START.row && col === START.col;
              const isObstacle = obstacles.has(`${row},${col}`);
              const qRow = sim.q[index];
              const hasLearned = qRow.some((value) => value !== 0);
              const bestAction = hasLearned ? ACTIONS[qRow.indexOf(Math.max(...qRow))] : null;
              const showArrow = showPolicy && bestAction !== null;
              const locked = isStart || isGoal || isAgent;
              const cellLabel = isAgent
                ? 'agent'
                : isGoal
                  ? 'goal'
                  : isObstacle
                    ? 'obstacle, click to remove'
                    : `empty, click to add obstacle${showArrow && bestAction ? `, learned policy points ${bestAction.name.toLowerCase()}` : ''}`;
              return (
                <button
                  key={index}
                  type='button'
                  disabled={locked}
                  data-cell-index={index}
                  tabIndex={locked ? -1 : index === tabbableIndex ? 0 : -1}
                  aria-label={`Row ${row + 1}, column ${col + 1}: ${cellLabel}`}
                  onFocus={() => setFocusIndex(index)}
                  onClick={() => toggleObstacle(row, col)}
                  className={`flex aspect-square items-center justify-center rounded-none font-mono text-sm font-semibold transition-colors focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary disabled:cursor-default ${
                    isAgent
                      ? 'bg-primary text-background'
                      : isGoal
                        ? 'bg-surface text-primary shadow-[inset_0_0_0_2px_var(--primary)]'
                        : isObstacle
                          ? 'bg-surface-raised text-foreground hover:bg-border'
                          : 'bg-background text-muted hover:bg-surface'
                  }`}
                >
                  {isAgent ? 'A' : isGoal ? 'G' : isObstacle ? '#' : showArrow && bestAction ? <span className='text-primary'>{bestAction.arrow}</span> : '·'}
                </button>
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
            Tip: click any empty or obstacle cell to repaint the maze live, or use the arrow keys to
            move between cells and Space or Enter to toggle. Current obstacle count: {obstacles.size}.
          </p>
        </div>

        <div className='min-w-0'>
          <dl className='grid grid-cols-2 gap-x-6 border-t border-border text-sm'>
            <div className='border-b border-border py-4'><dt className='font-semibold text-primary'>Episode</dt><dd className='mt-1 font-mono text-2xl text-foreground'>{sim.episode}</dd></div>
            <div className='border-b border-border py-4'><dt className='font-semibold text-primary'>Step in episode</dt><dd className='mt-1 font-mono text-2xl text-foreground'>{sim.step} / {MAX_STEPS}</dd></div>
            <div className='border-b border-border py-4'><dt className='font-semibold text-primary'>Episode reward so far</dt><dd className='mt-1 font-mono text-2xl text-foreground'>{sim.episodeReward}</dd></div>
            <div className='border-b border-border py-4'><dt className='font-semibold text-primary'>Last step reward</dt><dd className='mt-1 font-mono text-2xl text-foreground'>{sim.lastReward ?? '—'}</dd></div>
            <div className='border-b border-border py-4'><dt className='font-semibold text-primary'>Last action</dt><dd className='mt-1 text-xl text-foreground'>{lastAction ? `${lastAction.arrow} ${lastAction.name}` : 'None yet'}</dd></div>
            <div className='border-b border-border py-4'><dt className='font-semibold text-primary'>Last selection mode</dt><dd className='mt-1 text-xl text-foreground'>{sim.mode ?? 'Not started'}</dd></div>
            <div className='col-span-2 border-b border-border py-4 flex items-center justify-between gap-4'><dt className='font-semibold text-primary'>Shield interventions</dt><dd className='font-mono text-xl text-foreground'>{sim.shieldInterventions}</dd></div>
          </dl>
          <p aria-live='polite' className='mt-5 border-l-2 border-primary pl-4 text-sm leading-6 text-muted'>{sim.outcome}</p>
          <p aria-live='polite' aria-atomic='true' className='sr-only'>{manualAnnouncement}</p>

          <div className='mt-4'>
            <label htmlFor={`${id}-epsilon`} className='text-sm font-medium text-foreground'>
              Exploration rate (epsilon):{' '}
              <output htmlFor={`${id}-epsilon`} className='font-mono'>{Math.round(epsilon * 100)}%</output>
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
              className='mt-2 min-h-11 w-full accent-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
            />
            <p id={`${id}-epsilon-help`} className='text-sm text-muted'>
              0% always exploits the best known action; 100% always explores at random.
            </p>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            <button type='button' onClick={manualStep} className={buttonClass}>Step</button>
            <button type='button' onClick={() => setRunning((value) => !value)} aria-pressed={running} className={buttonClass}>
              {running ? 'Pause' : 'Run'}
            </button>
            <button type='button' onClick={() => trainBurst(100)} className={`${buttonClass} border-primary text-primary`}>Train 100</button>
            <button type='button' onClick={() => { setShieldEnabled((v) => !v); playLabSound('toggle'); }} aria-pressed={shieldEnabled} className={`${buttonClass} ${shieldEnabled ? 'border-primary bg-primary text-background hover:text-background' : ''}`}>
              {shieldEnabled ? 'Shield: on' : 'Shield: off'}
            </button>
            <button type='button' onClick={() => { setShowPolicy((v) => !v); playLabSound('click'); }} aria-pressed={showPolicy} className={buttonClass}>
              {showPolicy ? 'Arrows: on' : 'Arrows: off'}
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

      <RlRewardChart
        history={sim.history}
        completedEpisodes={sim.completedEpisodes}
        rewardTotal={sim.rewardTotal}
      />
    </section>
  );
}
