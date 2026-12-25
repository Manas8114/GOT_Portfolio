'use client';

import { useId } from 'react';
import { bayesOptCudaMeasurements } from '@/lib/content/projects';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

export interface CudaBenchmarkExplorerProps {
  className?: string;
}

// Measurements come from lib/content/projects.ts; only presentation lives here.
type DocumentedMeasurement = (typeof bayesOptCudaMeasurements)[number] & {
  displayValue: string;
  fill: string;
  pattern: 'solid' | 'hatched';
};

const presentation = {
  kernel: { fill: '#D6A84B', pattern: 'solid' },
  fp16: { fill: '#ECE7DC', pattern: 'hatched' },
} as const;

const measurements: readonly DocumentedMeasurement[] = bayesOptCudaMeasurements.map(
  (measurement) => ({
    ...measurement,
    displayValue: `${measurement.value.toFixed(2)}x`,
    ...presentation[measurement.id],
  }),
);

function MeasurementChart({
  measurement,
  patternId,
}: {
  measurement: DocumentedMeasurement;
  patternId: string;
}) {
  const fill = measurement.pattern === 'hatched' ? `url(#${patternId})` : measurement.fill;

  return (
    <div aria-hidden="true" className="h-56 min-w-0 sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          accessibilityLayer={false}
          data={[measurement]}
          margin={{ top: 28, right: 16, bottom: 4, left: 0 }}
        >
          <defs>
            <pattern
              id={patternId}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="8" fill={measurement.fill} />
              <rect width="3" height="8" fill="#101114" opacity="0.62" />
            </pattern>
          </defs>
          <CartesianGrid vertical={false} stroke="#34363E" strokeDasharray="3 3" />
          <XAxis
            dataKey="chartLabel"
            interval={0}
            tick={{ fill: '#ECE7DC', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: '#34363E' }}
          />
          <YAxis
            domain={[0, 3.6]}
            ticks={[0, 1, 2, 3]}
            tickFormatter={(value: number) => `${value}x`}
            tick={{ fill: '#ABA69C', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: '#34363E' }}
            width={36}
          />
          <Bar dataKey="value" isAnimationActive={false} maxBarSize={84} radius={[0, 0, 0, 0]}>
            <Cell fill={fill} stroke={measurement.fill} strokeWidth={2} />
            <LabelList
              dataKey="displayValue"
              position="top"
              fill="#D6A84B"
              fontSize={18}
              fontWeight={600}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CudaBenchmarkExplorer({ className }: CudaBenchmarkExplorerProps) {
  const id = useId().replace(/:/g, '');

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={`min-w-0 border-t-2 border-primary pt-8${className ? ` ${className}` : ''}`}
    >
      <div className="space-y-2">
        <h3 id={`${id}-heading`} className="font-heading text-3xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
          Documented BayesOpt-CUDA speed-ups
        </h3>
        <p className="max-w-3xl text-sm leading-6 text-muted">
          Separate panels on one speed-up scale; they should not be read as a head-to-head comparison.
        </p>
      </div>

      <div className="mt-10 grid min-w-0 gap-10 md:grid-cols-2 lg:gap-14">
        {measurements.map((measurement) => (
          <article
            key={measurement.id}
            className="evidence-row min-w-0 border-t border-border pt-6"
          >
            <p className="text-sm font-semibold text-primary">
              {measurement.scope} · {measurement.pattern} bar
            </p>
            <h3 className="mt-3 font-heading text-2xl font-medium leading-snug tracking-[-0.02em] text-foreground">
              {measurement.measurement}
            </h3>
            <p className="mt-4 font-mono text-5xl font-medium tracking-[-0.04em] text-primary">
              {measurement.displayValue}
            </p>
            <MeasurementChart measurement={measurement} patternId={`${id}-${measurement.id}-hatch`} />
            <dl className="mt-4 space-y-4 border-t border-border pt-5 text-sm leading-6">
              <div>
                <dt className="text-sm font-semibold text-primary">Baseline</dt>
                <dd className="mt-1 text-muted">{measurement.baseline}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-primary">Hardware</dt>
                <dd className="mt-1 text-muted">{measurement.hardware}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-primary">Conditions</dt>
                <dd className="mt-1 text-muted">{measurement.conditions}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div
        className="mt-12 overflow-x-visible border-y border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:overflow-x-auto"
        tabIndex={0}
        role="region"
        aria-label="Documented BayesOpt-CUDA measurements (scrollable table)"
      >
        <table className="block w-full min-w-0 border-collapse text-left text-sm sm:table sm:min-w-[44rem]">
          <caption className="block px-0 py-4 text-left font-heading text-xl font-medium text-foreground sm:table-caption">
            Documented BayesOpt-CUDA measurements in table form
          </caption>
          <thead className="border-t-2 border-primary text-foreground max-sm:absolute max-sm:h-px max-sm:w-px max-sm:overflow-hidden max-sm:whitespace-nowrap max-sm:[clip-path:inset(50%)]">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Measurement</th>
              <th scope="col" className="px-4 py-3 font-semibold">Scope</th>
              <th scope="col" className="px-4 py-3 font-semibold">Speed-up</th>
              <th scope="col" className="px-4 py-3 font-semibold">Baseline</th>
              <th scope="col" className="px-4 py-3 font-semibold">Hardware</th>
              <th scope="col" className="px-4 py-3 font-semibold">Conditions</th>
            </tr>
          </thead>
          <tbody className="block divide-y divide-border sm:table-row-group">
            {measurements.map((measurement) => (
              <tr key={measurement.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 py-4 align-top sm:table-row sm:py-0">
                <th scope="row" className="order-1 px-0 py-1 font-semibold text-foreground [overflow-wrap:anywhere] sm:px-4 sm:py-3 sm:font-medium">
                  {measurement.measurement}
                </th>
                <td className="order-3 col-span-2 flex gap-3 px-0 py-1 text-muted [overflow-wrap:anywhere] before:w-24 before:shrink-0 before:pt-0.5 before:font-mono before:text-[0.72rem] before:content-['Scope'] sm:table-cell sm:px-4 sm:py-3 sm:before:content-none">{measurement.scope}</td>
                <td className="order-2 px-0 py-1 text-right font-mono text-base font-semibold text-primary sm:px-4 sm:py-3 sm:text-left">
                  {measurement.displayValue}
                </td>
                <td className="order-4 col-span-2 flex gap-3 px-0 py-1 text-muted [overflow-wrap:anywhere] before:w-24 before:shrink-0 before:pt-0.5 before:font-mono before:text-[0.72rem] before:content-['Baseline'] sm:table-cell sm:px-4 sm:py-3 sm:before:content-none">{measurement.baseline}</td>
                <td className="order-5 col-span-2 flex gap-3 px-0 py-1 text-muted [overflow-wrap:anywhere] before:w-24 before:shrink-0 before:pt-0.5 before:font-mono before:text-[0.72rem] before:content-['Hardware'] sm:table-cell sm:px-4 sm:py-3 sm:before:content-none">{measurement.hardware}</td>
                <td className="order-6 col-span-2 flex gap-3 px-0 py-1 text-muted [overflow-wrap:anywhere] before:w-24 before:shrink-0 before:pt-0.5 before:font-mono before:text-[0.72rem] before:content-['Conditions'] sm:table-cell sm:px-4 sm:py-3 sm:before:content-none">{measurement.conditions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
