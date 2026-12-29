import { AlertTriangle, ArrowDownRight, Car, Gauge, Activity } from 'lucide-react';
import { DashboardSnapshot, GENERATED_IMAGES } from '../data/hyderabadData';

interface HeroSectionProps {
  snapshot: DashboardSnapshot;
}

export function HeroSection({ snapshot }: HeroSectionProps) {
  const stats = [
    {
      label: 'Total Vehicles',
      value: snapshot.totalVehicles.toLocaleString('en-IN'),
      unit: 'est. daily count',
      detail: 'Sample city corridor estimate',
      icon: Car,
      accent: 'text-cyan-300',
    },
    {
      label: 'Congestion Level',
      value: `${snapshot.avgCongestion}%`,
      unit:
        snapshot.avgCongestion >= 75
          ? 'heavy'
          : snapshot.avgCongestion >= 58
            ? 'high'
            : snapshot.avgCongestion >= 38
              ? 'moderate'
              : 'low',
      detail: `${snapshot.scenarioLabel}`,
      icon: Activity,
      accent:
        snapshot.avgCongestion >= 75
          ? 'text-red-400'
          : snapshot.avgCongestion >= 58
            ? 'text-orange-400'
            : snapshot.avgCongestion >= 38
              ? 'text-amber-300'
              : 'text-emerald-400',
    },
    {
      label: 'Average Speed',
      value: `${snapshot.avgSpeed}`,
      unit: 'km/h',
      detail: 'Across 8 major Hyderabad zones',
      icon: Gauge,
      accent: 'text-cyan-300',
    },
    {
      label: 'Major Hotspots',
      value: `${snapshot.majorHotspots}`,
      unit: `of ${snapshot.areas.length} areas`,
      detail: 'Heavy traffic demonstration zones',
      icon: AlertTriangle,
      accent: 'text-orange-400',
    },
  ];

  return (
    <section id="overview" className="relative overflow-hidden border-b border-slate-800/70">
      {/* Hero Banner with Twilight Hyderabad Imagery + Measured Contrast Scrim */}
      <div className="relative min-h-[430px] sm:min-h-[480px] flex items-end bg-gradient-to-br from-[#06101F] via-[#0B1E38] to-[#0E2947]">
        <img
          src={GENERATED_IMAGES.hero}
          alt="Twilight aerial view of Hyderabad skyline and Durgam Cheruvu cable-stayed bridge with illuminated highways"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#06101F] via-[#06101F]/72 to-[#06101F]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06101F]/90 via-[#06101F]/55 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 lg:px-8 lg:pb-16">
          <p className="mb-3 text-xs font-medium tracking-wide text-cyan-300 sm:text-sm">
            Hyderabad, Telangana · Demonstration Data ({snapshot.scenarioLabel})
          </p>
          <h1 className="text-balance max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            Hyderabad Traffic and Mobility Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Making Hyderabad&apos;s Roads Smarter, Safer and Faster.
          </p>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Find the fastest, least congested route across Hyderabad, compare alternatives on an interactive OpenStreetMap view, and avoid busy traffic hotspots.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#route-planner"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 text-sm font-semibold text-[#06101F] transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span>Plan Your Journey</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#traffic"
              className="inline-flex h-11 items-center whitespace-nowrap rounded-lg border border-orange-400/70 bg-orange-500/15 px-5 text-sm font-semibold text-orange-200 backdrop-blur-sm transition-colors duration-150 hover:bg-orange-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Explore Traffic
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column KPI Strip Below Hero */}
      <div className="bg-[#06101F] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>City Overview Metrics · Updated {snapshot.generatedAt} (Demonstration Data)</span>
            <span>Not actual live government traffic telemetry</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.label}
                  className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-5 transition-colors duration-150 hover:border-cyan-400/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-300">{item.label}</span>
                    <Icon className={`h-5 w-5 shrink-0 ${item.accent}`} aria-hidden="true" />
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">
                      {item.value}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{item.unit}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
