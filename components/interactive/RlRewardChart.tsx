import { ALPHA, GAMMA, MAX_STEPS } from './rl-sim';

interface RlRewardChartProps {
  history: number[];
  completedEpisodes: number;
  rewardTotal: number;
}

export function RlRewardChart({
  history,
  completedEpisodes,
  rewardTotal,
}: RlRewardChartProps) {
  const minReward = Math.min(0, ...history);
  const maxReward = Math.max(10, ...history);
  const chartX = (index: number) =>
    history.length <= 1 ? 170 : 36 + (index * 268) / (history.length - 1);
  const chartY = (value: number) =>
    150 - ((value - minReward) / (maxReward - minReward)) * 130;
  const points = history
    .map((value, index) => `${chartX(index)},${chartY(value)}`)
    .join(' ');
  const firstRetainedEpisode = completedEpisodes - history.length + 1;
  const recentCount = Math.min(8, history.length);
  const recent = history.slice(-8).map((reward, index) => ({
    episode: firstRetainedEpisode + history.length - recentCount + index,
    reward,
  }));
  const average = completedEpisodes
    ? (rewardTotal / completedEpisodes).toFixed(1)
    : null;

  return (
    <>
      <figure className='mt-12 min-w-0 border-t border-border pt-8'>
        <figcaption className='text-sm font-semibold text-primary'>
          Episode reward history (learning curve)
        </figcaption>
        <svg
          viewBox='0 0 320 190'
          role='img'
          aria-label={
            history.length
              ? `Line chart of reward per completed episode. ${completedEpisodes} episodes completed${history.length < completedEpisodes ? `, showing the most recent ${history.length} on the chart` : ''}, average reward ${average}, most recent reward ${history[history.length - 1]}.`
              : 'Line chart of reward per completed episode. No episodes completed yet.'
          }
          className='mt-2 h-auto w-full max-w-xl text-muted'
        >
          <line x1='36' y1='20' x2='36' y2='150' stroke='currentColor' strokeWidth='1' />
          <line x1='36' y1='150' x2='304' y2='150' stroke='currentColor' strokeWidth='1' />
          <text x='32' y={chartY(maxReward) + 4} textAnchor='end' fontSize='11' fill='currentColor'>
            {maxReward}
          </text>
          <text x='32' y={chartY(minReward) + 4} textAnchor='end' fontSize='11' fill='currentColor'>
            {minReward}
          </text>
          <text x='4' y='16' fontSize='11' fill='currentColor'>Reward</text>
          <text x='304' y='168' textAnchor='end' fontSize='11' fill='currentColor'>Episode →</text>
          {history.length > 1 ? (
            <polyline points={points} fill='none' stroke='currentColor' strokeWidth='2' className='text-primary' />
          ) : null}
          {history.length > 0 ? (
            <>
              <rect
                x={chartX(history.length - 1) - 4}
                y={chartY(history[history.length - 1]) - 4}
                width='8'
                height='8'
                fill='currentColor'
                className='text-primary'
              />
              <text
                x={history.length === 1 ? chartX(0) : 304}
                textAnchor={history.length === 1 ? 'middle' : 'end'}
                y={Math.max(chartY(history[history.length - 1]) - 10, 14)}
                fontSize='11'
                fill='currentColor'
              >
                Latest: episode {completedEpisodes}, reward {history[history.length - 1]}
              </text>
            </>
          ) : (
            <text x='170' y='90' textAnchor='middle' fontSize='12' fill='currentColor'>
              Complete an episode to start the curve.
            </text>
          )}
        </svg>
      </figure>

      <div className='mt-4 min-w-0'>
        <p className='text-sm leading-6 text-muted'>
          {history.length
            ? `${completedEpisodes} completed ${completedEpisodes === 1 ? 'episode' : 'episodes'}${history.length < completedEpisodes ? `; chart shows the most recent ${history.length}` : ''}; average reward ${average}; most recent reward ${history[history.length - 1]}.`
            : 'No completed episodes yet, so there are no episode rewards to summarise.'}
        </p>
        {recent.length > 0 ? (
          <div className='mt-2 overflow-x-auto'>
            <table className='w-full max-w-md border-collapse text-left text-sm'>
              <caption className='pb-2 text-left font-medium text-foreground'>
                Recent episode rewards
              </caption>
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
    </>
  );
}
