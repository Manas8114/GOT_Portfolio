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
  kernel: { fill: '#4f74e8', pattern: 'solid' },
  fp16: { fill: '#2aa9c9', pattern: 'hatched' },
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
              <rect width="3" height="8" fill="#10121a" opacity="0.55" />
            </pattern>
          </defs>
          <CartesianGrid vertical={false} stroke="#2a3042" strokeDasharray="3 3" />
          <XAxis
            dataKey="chartLabel"
            interval={0}
            tick={{ fill: '#f4f6fb', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: '#2a3042' }}
          />
          <YAxis
            domain={[0, 3.6]}
            ticks={[0, 1, 2, 3]}
            tickFormatter={(value: number) => `${value}x`}
            tick={{ fill: '#a7b0c2', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: '#2a3042' }}
            width={36}
          />
          <Bar dataKey="value" isAnimationActive={false} maxBarSize={76} radius={[4, 4, 0, 0]}>
            <Cell fill={fill} stroke={measurement.fill} strokeWidth={2} />
            <LabelList
              dataKey="displayValue"
              position="top"
              fill="#f4f6fb"
              fontSize={16}
              fontWeight={700}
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
      className={`min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-6${className ? ` ${className}` : ''}`}
    >
      <h2 id={`${id}-heading`} className="sr-only">
        CUDA benchmark explorer
      </h2>

      <div className="space-y-2">
        <p className="font-heading text-xl leading-snug text-foreground sm:text-2xl">
          Documented BayesOpt-CUDA speed-ups
        </p>
        <p className="max-w-3xl text-sm leading-6 text-muted">
          The kernel-level result and the FP16 mixed-precision result are separate documented
          claims with different scopes. They are shown in separate
          panels on the same speed-up scale and should not be read as a head-to-head comparison.
        </p>
      </div>

      <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
        {measurements.map((measurement) => (
          <article
            key={measurement.id}
            className="min-w-0 rounded-xl border border-border bg-background p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {measurement.scope} · {measurement.pattern} bar
            </p>
            <h3 className="mt-2 font-heading text-lg leading-snug text-foreground">
              {measurement.measurement}
            </h3>
            <p className="mt-1 font-mono text-2xl font-semibold text-foreground">
              {measurement.displayValue}
            </p>
            <MeasurementChart measurement={measurement} patternId={`${id}-${measurement.id}-hatch`} />
            <dl className="mt-2 space-y-2 text-sm leading-6">
              <div>
                <dt className="font-medium text-foreground">Baseline</dt>
                <dd className="text-muted">{measurement.baseline}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Hardware</dt>
                <dd className="text-muted">{measurement.hardware}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Conditions</dt>
                <dd className="text-muted">{measurement.conditions}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div
        className="mt-6 overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
        tabIndex={0}
        role="region"
        aria-label="Documented BayesOpt-CUDA measurements (scrollable table)"
      >
        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
          <caption className="bg-background px-4 py-3 text-left font-medium text-foreground">
            Documented BayesOpt-CUDA measurements in table form
          </caption>
          <thead className="bg-surface-raised text-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Measurement</th>
              <th scope="col" className="px-4 py-3 font-semibold">Scope</th>
              <th scope="col" className="px-4 py-3 font-semibold">Speed-up</th>
              <th scope="col" className="px-4 py-3 font-semibold">Baseline</th>
              <th scope="col" className="px-4 py-3 font-semibold">Hardware</th>
              <th scope="col" className="px-4 py-3 font-semibold">Conditions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-background">
            {measurements.map((measurement) => (
              <tr key={measurement.id} className="align-top">
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  {measurement.measurement}
                </th>
                <td className="px-4 py-3 text-muted">{measurement.scope}</td>
                <td className="px-4 py-3 font-mono font-semibold text-foreground">
                  {measurement.displayValue}
                </td>
                <td className="px-4 py-3 text-muted">{measurement.baseline}</td>
                <td className="px-4 py-3 text-muted">{measurement.hardware}</td>
                <td className="px-4 py-3 text-muted">{measurement.conditions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
