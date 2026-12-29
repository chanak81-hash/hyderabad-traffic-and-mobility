import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DashboardSnapshot, getTrafficStyles } from '../data/hyderabadData';

interface AnalyticsSectionProps {
  snapshot: DashboardSnapshot;
}

const TOOLTIP_STYLE = {
  backgroundColor: '#06101F',
  border: '1px solid rgba(56, 189, 248, 0.35)',
  borderRadius: '10px',
  color: '#F8FAFC',
  fontSize: '12px',
};

export function AnalyticsSection({ snapshot }: AnalyticsSectionProps) {
  const congestionData = snapshot.areas.map((area) => ({
    name: area.name.replace('Secunderabad', 'Sec.bad').replace('Mehdipatnam', 'Mehdi.'),
    fullName: area.name,
    congestion: area.congestionPercent,
    speed: area.avgSpeedKmh,
    color: getTrafficStyles(area.level).hex,
  }));

  return (
    <section
      id="analytics"
      className="border-y border-slate-800/70 bg-[#071426] py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-300">
              Interactive Visual Insights · Demonstration Charts
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Hyderabad Traffic Analytics
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Hover or tap any chart bar, line, or slice to explore sample congestion, vehicle mix, daily rush trends, and public transport usage.
            </p>
          </div>
          <span className="text-xs text-slate-400">
            Scenario: {snapshot.scenarioLabel}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Chart 1: Traffic Congestion by Area */}
          <article className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 sm:p-6">
            <div className="mb-4 flex items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Traffic Congestion by Area (%)
                </h3>
                <p className="text-xs text-slate-400">Green: Low · Yellow: Moderate · Orange: High · Red: Heavy</p>
              </div>
              <span className="font-mono text-xs text-cyan-300 tabular-nums">
                Avg {snapshot.avgCongestion}%
              </span>
            </div>
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={congestionData} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}>
                  <CartesianGrid stroke="#1E3456" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#94A3B8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#1E3456' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    stroke="#94A3B8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    cursor={{ fill: 'rgba(34, 211, 238, 0.08)' }}
                    formatter={(value) => [`${value}% congestion`, 'Level']}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName ?? ''}
                  />
                  <Bar dataKey="congestion" radius={[6, 6, 0, 0]} maxBarSize={38}>
                    {congestionData.map((entry) => (
                      <Cell key={entry.fullName} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>

          {/* Chart 2: Vehicle Types Breakdown */}
          <article className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 sm:p-6">
            <div className="mb-4">
              <h3 className="font-display text-lg font-semibold text-white">
                Vehicle Types on City Roads
              </h3>
              <p className="text-xs text-slate-400">Sample percentage share of vehicles (demonstration data)</p>
            </div>
            <div className="grid h-[290px] grid-cols-1 items-center gap-4 sm:grid-cols-5">
              <div className="h-[220px] sm:col-span-3 sm:h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={snapshot.vehicleTypes}
                      dataKey="share"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={88}
                      paddingAngle={3}
                      stroke="#0C1A30"
                      strokeWidth={2}
                    >
                      {snapshot.vehicleTypes.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      formatter={(value) => [`${value}%`, 'Share']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2.5 text-xs sm:col-span-2 sm:text-sm">
                {snapshot.vehicleTypes.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-slate-200">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {item.share}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Chart 3: Traffic Trends Throughout the Day */}
          <article className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 sm:p-6">
            <div className="mb-4 flex items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Traffic Trends Throughout the Day
                </h3>
                <p className="text-xs text-slate-400">Congestion % (cyan) vs. Average speed km/h (orange)</p>
              </div>
            </div>
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={snapshot.hourlyTrend} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}>
                  <defs>
                    <linearGradient id="congestionGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FB923C" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#FB923C" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1E3456" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="time"
                    stroke="#94A3B8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#1E3456' }}
                  />
                  <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(value, name) =>
                      name === 'congestion'
                        ? [`${value}%`, 'Congestion']
                        : [`${value} km/h`, 'Avg. Speed']
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="congestion"
                    stroke="#22D3EE"
                    strokeWidth={2.5}
                    fill="url(#congestionGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="speed"
                    stroke="#FB923C"
                    strokeWidth={2.5}
                    fill="url(#speedGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </article>

          {/* Chart 4: Public Transport Usage */}
          <article className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 sm:p-6">
            <div className="mb-4">
              <h3 className="font-display text-lg font-semibold text-white">
                Public Transport Daily Usage
              </h3>
              <p className="text-xs text-slate-400">Sample estimated riders in thousands per day (demo)</p>
            </div>
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={snapshot.transitUsage}
                  layout="vertical"
                  margin={{ top: 8, right: 20, left: 20, bottom: 8 }}
                >
                  <CartesianGrid stroke="#1E3456" strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    stroke="#94A3B8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#1E3456' }}
                    unit="k"
                  />
                  <YAxis
                    type="category"
                    dataKey="mode"
                    stroke="#CBD5E1"
                    fontSize={11.5}
                    width={118}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    cursor={{ fill: 'rgba(34, 211, 238, 0.08)' }}
                    formatter={(value) => [`${value}k riders / day`, 'Sample Est.']}
                  />
                  <Bar dataKey="ridersK" radius={[0, 6, 6, 0]} maxBarSize={26}>
                    {snapshot.transitUsage.map((entry) => (
                      <Cell key={entry.mode} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
