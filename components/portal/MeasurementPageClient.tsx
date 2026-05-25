'use client';

import { formatDate } from '@/lib/format';
import { MEASUREMENT_CHART_COLORS, chartTheme } from '@/lib/measurement-charts';
import { fulcrumBrand } from '@/lib/brand';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type TooltipPayload = { name?: string; value?: number; color?: string };

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-lg border px-3 py-2 text-sm shadow-md"
      style={{
        backgroundColor: chartTheme.tooltipBg,
        borderColor: chartTheme.tooltipBorder,
      }}
    >
      {label && <p className="mb-1 font-semibold text-foreground">{label}</p>}
      {payload.map((entry) => (
        <p
          key={String(entry.name)}
          className="text-muted-foreground"
          style={{ color: entry.color ?? undefined }}
        >
          <span className="font-medium text-foreground">{entry.name}:</span>{' '}
          {entry.value}
        </p>
      ))}
    </div>
  );
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
      {message}
    </div>
  );
}

export function MeasurementPageClient({
  metrics,
  byDept,
  byType,
  trend,
}: {
  metrics: {
    approvedAssetCount: number;
    hoursSavedPerWeek: number;
    departmentsEnabled: number;
    averageMaturityScore: number | null;
    lastUpdated: Date | null;
  };
  byDept: { name: string; count: number }[];
  byType: { type: string; count: number }[];
  trend: { date: string; hoursSaved: number; approved: number }[];
}) {
  const deptData = [...byDept].sort((a, b) => b.count - a.count);
  const typeData = [...byType].sort((a, b) => b.count - a.count);
  const trendData = [...trend].reverse().map((t) => ({
    label: formatDate(t.date),
    approved: t.approved,
    hoursSaved: Math.round(t.hoursSaved),
  }));

  const deptHeight = Math.max(220, deptData.length * 44);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-2xl font-semibold">Measurement</h1>
        <p className="text-xs text-muted-foreground">
          {metrics.lastUpdated
            ? `Last updated: ${formatDate(metrics.lastUpdated.toISOString())}`
            : 'Pending aggregation'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Tile
          label="Approved assets"
          value={String(metrics.approvedAssetCount)}
        />
        <Tile
          label="Hours saved / week"
          value={Math.round(metrics.hoursSavedPerWeek).toString()}
        />
        <Tile
          label="Teams enabled"
          value={String(metrics.departmentsEnabled)}
        />
        <Tile
          label="Avg maturity"
          value={
            metrics.averageMaturityScore != null
              ? metrics.averageMaturityScore.toFixed(1)
              : '—'
          }
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-lg font-semibold">By department</h2>
          <div className="card-fulcrum p-5">
            {deptData.length === 0 ? (
              <EmptyChart message="No approved assets by department yet." />
            ) : (
              <ResponsiveContainer width="100%" height={deptHeight}>
                <BarChart
                  data={deptData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke={chartTheme.grid}
                  />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fill: chartTheme.axis, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={120}
                    tick={{ fill: chartTheme.axis, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar
                    dataKey="count"
                    name="Assets"
                    fill={fulcrumBrand.red}
                    radius={[0, 6, 6, 0]}
                    maxBarSize={28}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold">By asset type</h2>
          <div className="card-fulcrum p-5">
            {typeData.length === 0 ? (
              <EmptyChart message="No approved assets by type yet." />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={typeData}
                    dataKey="count"
                    nameKey="type"
                    cx="50%"
                    cy="50%"
                    innerRadius={72}
                    outerRadius={108}
                    paddingAngle={3}
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    {typeData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={
                          MEASUREMENT_CHART_COLORS[
                            i % MEASUREMENT_CHART_COLORS.length
                          ]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                  <Legend
                    layout="vertical"
                    align="right"
                    verticalAlign="middle"
                    iconType="circle"
                    formatter={(value) => (
                      <span className="text-xs text-muted-foreground">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Weekly trend</h2>
        <div className="card-fulcrum p-5">
          {trendData.length === 0 ? (
            <EmptyChart message="KPI snapshots will appear after the first aggregation run." />
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart
                data={trendData}
                margin={{ top: 8, right: 48, left: 8, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: chartTheme.axis, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="approved"
                  allowDecimals={false}
                  tick={{ fill: chartTheme.axis, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Approved',
                    angle: -90,
                    position: 'insideLeft',
                    fill: fulcrumBrand.blue,
                    fontSize: 11,
                  }}
                />
                <YAxis
                  yAxisId="hours"
                  orientation="right"
                  allowDecimals={false}
                  tick={{ fill: chartTheme.axis, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Hours / week',
                    angle: 90,
                    position: 'insideRight',
                    fill: fulcrumBrand.red,
                    fontSize: 11,
                  }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Line
                  yAxisId="approved"
                  type="monotone"
                  dataKey="approved"
                  name="Approved assets"
                  stroke={fulcrumBrand.blue}
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: fulcrumBrand.blue }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  yAxisId="hours"
                  type="monotone"
                  dataKey="hoursSaved"
                  name="Hours saved"
                  stroke={fulcrumBrand.red}
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: fulcrumBrand.red }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>
    </div>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-fulcrum p-5">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
    </div>
  );
}
