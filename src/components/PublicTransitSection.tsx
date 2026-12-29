import { Bus, CarFront, Check, TrainFront, TramFront, Zap } from 'lucide-react';
import { GENERATED_IMAGES, PUBLIC_TRANSPORT_MODES } from '../data/hyderabadData';

const MODE_ICONS = {
  metro: TrainFront,
  tsrtc: Bus,
  mmts: TramFront,
  autos: CarFront,
  ev: Zap,
};

export function PublicTransitSection() {
  return (
    <section id="transit" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Connected Mobility · City Network
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Public Transportation in Hyderabad
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Reliable shared transport reduces road jams, saves money for students and families, and keeps Hyderabad&apos;s air cleaner.
          </p>
        </div>
        <span className="text-xs text-slate-400">
          Ridership notes are approximate sample values
        </span>
      </div>

      {/* Featured Visual Pair */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <figure className="group relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-700/45 bg-gradient-to-br from-[#0C1A30] to-[#112B4A]">
          <img
            src={GENERATED_IMAGES.metro}
            alt="Elevated Hyderabad Metro Rail train arriving at an illuminated modern station at dusk"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/25 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-lg font-semibold text-white">
              Elevated Rapid Transit
            </p>
            <p className="mt-0.5 text-sm text-slate-200">
              Hyderabad Metro Rail glides above busy road junctions on clean electric power.
            </p>
          </figcaption>
        </figure>

        <figure className="group relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-700/45 bg-gradient-to-br from-[#0C1A30] to-[#122C42]">
          <img
            src={GENERATED_IMAGES.evBus}
            alt="Modern electric city bus parked at a glowing cyan charging station along a tree-lined avenue"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/25 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-lg font-semibold text-white">
              Electric Buses & Clean Corridors
            </p>
            <p className="mt-0.5 text-sm text-slate-200">
              Zero-emission buses and EV charging lanes help cut city noise and tailpipe smoke.
            </p>
          </figcaption>
        </figure>
      </div>

      {/* 5 Transit Modes Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PUBLIC_TRANSPORT_MODES.map((mode) => {
          const Icon = MODE_ICONS[mode.id as keyof typeof MODE_ICONS] ?? Bus;
          const iconColor = mode.accent === 'cyan' ? 'text-cyan-300' : 'text-orange-400';

          return (
            <article
              key={mode.id}
              className="flex h-full flex-col rounded-xl border border-slate-700/45 bg-[#0C1A30] p-6 transition-colors duration-150 hover:border-cyan-400/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {mode.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    {mode.subtitle}
                  </p>
                </div>
                <Icon className={`h-6 w-6 shrink-0 ${iconColor}`} aria-hidden="true" />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {mode.summary}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-700/40 py-3">
                {mode.stats.map((st) => (
                  <div key={st.label}>
                    <dt className="text-xs text-slate-400">{st.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                      {st.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300">
                {mode.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${iconColor}`} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}

        {/* Sixth Slot: Student Quick Tip Card for Balanced 3x2 Desktop Grid */}
        <article className="flex h-full flex-col justify-between rounded-xl border border-cyan-500/30 bg-[#0D213B] p-6">
          <div>
            <p className="text-xs font-semibold text-cyan-300">Smart Commute Idea</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-white">
              One Bus Replaces 30+ Cars
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              When students and commuters combine Hyderabad Metro, TSRTC buses, and shared autos for one trip, road queues shrink dramatically and every passenger saves fuel.
            </p>
          </div>
          <div className="mt-6 border-t border-cyan-500/20 pt-4">
            <a
              href="#environment"
              className="inline-flex h-10 items-center text-sm font-semibold text-orange-300 transition-colors hover:text-orange-200"
            >
              See Pollution & AQI Impact →
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
