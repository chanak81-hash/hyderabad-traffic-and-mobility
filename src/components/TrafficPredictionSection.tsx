import { AlertTriangle, Clock, Gauge, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getTrafficStyles } from '../data/hyderabadData';
import { JourneyPlan, PlannedRoute } from '../data/hyderabadRouting';

interface TrafficPredictionSectionProps {
  journey: JourneyPlan | null;
  selectedRouteId: string;
}

const TOOLTIP_STYLE = {
  backgroundColor: '#06101F',
  border: '1px solid rgba(34, 211, 238, 0.35)',
  borderRadius: '10px',
  color: '#F8FAFC',
  fontSize: '12px',
};

export function TrafficPredictionSection({
  journey,
  selectedRouteId,
}: TrafficPredictionSectionProps) {
  const route: PlannedRoute | null =
    journey?.routes.find((r) => r.id === selectedRouteId) ?? journey?.routes[0] ?? null;

  if (!journey || !route) return null;

  const style = getTrafficStyles(route.level);

  const predictionCards = [
    {
      label: 'Expected Congestion',
      value: `${route.congestionPercent}%`,
      sub: style.label,
      color: style.textClass,
      icon: AlertTriangle,
    },
    {
      label: 'Est. Average Speed',
      value: `${route.avgSpeedKmh} km/h`,
      sub: 'Across selected corridor',
      color: 'text-cyan-300',
      icon: Gauge,
    },
    {
      label: 'Expected Travel Time',
      value: `${route.durationMin} min`,
      sub: `${route.distanceKm} km road distance`,
      color: 'text-white',
      icon: Clock,
    },
    {
      label: 'Peak Traffic Window',
      value: route.peakPeriod.split('&')[0].trim(),
      sub: route.peakPeriod.split('&')[1]?.trim() || 'Evening rush also applies',
      color: 'text-orange-300',
      icon: TrendingUp,
    },
  ];

  return (
    <section
      id="prediction"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-orange-300">
            Traffic Prediction &amp; Analysis · Simulated Forecast
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Congestion Forecast for {journey.origin.name} → {journey.destination.name}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Viewing simulated analysis for <strong className="font-semibold text-white">{route.code} ({route.corridorName})</strong>. All predictions below use demonstration data, not live government traffic sensors.
          </p>
        </div>

        {/* 4-Level Traffic Scale Indicator */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Low
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
            Moderate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400" aria-hidden="true" />
            High
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" aria-hidden="true" />
            Heavy
          </span>
        </div>
      </div>

      {/* 4 Prediction KPI Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {predictionCards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.label}
              className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                <span>{card.label}</span>
                <Icon className={`h-4 w-4 shrink-0 ${card.color}`} aria-hidden="true" />
              </div>
              <p className={`mt-2.5 font-mono text-2xl font-semibold tabular-nums ${card.color}`}>
                {card.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{card.sub}</p>
            </article>
          );
        })}
      </div>

      {/* Chart + Possible Busy Roads Breakdown */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 sm:p-6 lg:col-span-7">
          <h3 className="font-display text-lg font-semibold text-white">
            Estimated Congestion &amp; Travel Time by Hour
          </h3>
          <p className="text-xs text-slate-400">
            Simulated daily outlook for {route.code} (cyan: congestion %, orange: est. minutes)
          </p>
          <div className="mt-4 h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={route.hourlyForecast} margin={{ top: 8, right: 8, left: -18, bottom: 4 }}>
                <defs>
                  <linearGradient id="predCongGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="predTimeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FB923C" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#FB923C" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1E3456" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(value, name) =>
                    name === 'congestion'
                      ? [`${value}%`, 'Est. Congestion']
                      : [`${value} min`, 'Est. Travel Time']
                  }
                />
                <Area
                  type="monotone"
                  dataKey="congestion"
                  stroke="#22D3EE"
                  strokeWidth={2.5}
                  fill="url(#predCongGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="travelMin"
                  stroke="#FB923C"
                  strokeWidth={2.5}
                  fill="url(#predTimeGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 sm:p-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Possible Busy Roads &amp; Junctions
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Key watchpoints along {route.code} (demonstration data)
            </p>
            <ul className="mt-4 space-y-3">
              {route.hotspots.map((spot) => {
                const hs = getTrafficStyles(spot.level);
                return (
                  <li
                    key={spot.name}
                    className="border-b border-slate-800 pb-3 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{spot.name}</span>
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${hs.textClass}`}>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: hs.hex }}
                          aria-hidden="true"
                        />
                        {hs.shortLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">{spot.reason}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-4 border-t border-slate-800 pt-3 text-xs leading-relaxed text-slate-400">
            Best departure tip: travelling before <strong className="text-cyan-200">8:15 AM</strong> or between <strong className="text-cyan-200">12:00 PM – 3:30 PM</strong> usually yields lower congestion on this corridor.
          </p>
        </div>
      </div>
    </section>
  );
}
