import {
  Bike,
  Gauge,
  HardHat,
  Lightbulb,
  PhoneOff,
  RefreshCw,
  ShieldCheck,
  Siren,
  TrafficCone,
  Wind,
} from 'lucide-react';
import { useState } from 'react';
import {
  DashboardSnapshot,
  GENERATED_IMAGES,
  getAqiCategory,
  SAFETY_RULES,
  SAFETY_TIPS,
} from '../data/hyderabadData';

interface SafetyEnvironmentSectionProps {
  snapshot: DashboardSnapshot;
}

const RULE_ICONS = {
  helmet: HardHat,
  signals: TrafficCone,
  seatbelt: ShieldCheck,
  mobile: PhoneOff,
  speed: Gauge,
  emergency: Siren,
};

export function SafetyEnvironmentSection({ snapshot }: SafetyEnvironmentSectionProps) {
  const [tipIndex, setTipIndex] = useState(0);
  const aqiMeta = getAqiCategory(snapshot.cityAqi);

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length);
  };

  return (
    <>
      {/* Section 6: Traffic Safety Awareness */}
      <section
        id="safety"
        className="border-y border-slate-800/70 bg-[#071426] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-orange-300">
                Road Safety Awareness
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Six Golden Rules for Safer Roads
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Simple habits practiced by every rider, driver, and pedestrian prevent accidents and protect lives across Hyderabad.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_RULES.map((rule, index) => {
              const Icon = RULE_ICONS[rule.id as keyof typeof RULE_ICONS] ?? ShieldCheck;
              return (
                <article
                  key={rule.id}
                  className="flex h-full flex-col rounded-xl border border-slate-700/45 bg-[#0C1A30] p-6 transition-colors duration-150 hover:border-orange-400/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-cyan-300 tabular-nums">
                      0{index + 1}
                    </span>
                    <Icon className="h-6 w-6 text-orange-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-cyan-100">
                    {rule.summary}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {rule.detail}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Interactive Traffic Safety Tip Box */}
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-cyan-500/30 bg-[#0C1A30] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-cyan-300">
                  Traffic Safety Tip {tipIndex + 1} of {SAFETY_TIPS.length}
                </p>
                <p
                  key={tipIndex}
                  className="animate-fade-rise mt-1 max-w-3xl text-sm leading-relaxed text-white sm:text-base"
                >
                  {SAFETY_TIPS[tipIndex]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleNextTip}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-400 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Next Tip</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 7: Pollution & Environment */}
      <section id="environment" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Visual Showcase: Hussain Sagar / Necklace Road */}
          <figure className="relative flex min-h-[300px] overflow-hidden rounded-xl border border-slate-700/45 bg-gradient-to-br from-[#0C1A30] to-[#0E2B44] lg:col-span-5">
            <img
              src={GENERATED_IMAGES.necklaceRoad}
              alt="Scenic twilight view of Hussain Sagar Lake and Necklace Road cycling track and walkway in Hyderabad"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#06101F]/90 via-[#06101F]/25 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-xs font-medium text-cyan-300">Clean Mobility Goal</p>
              <p className="mt-1 font-display text-xl font-semibold text-white">
                Safer Lanes for Walking & Cycling
              </p>
              <p className="mt-1 text-sm text-slate-200">
                Green waterfront paths like Necklace Road encourage zero-pollution evening travel.
              </p>
            </figcaption>
          </figure>

          {/* Right Content: AQI Demo Data + Awareness */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-cyan-300">
                Pollution and Environment · Demonstration Data
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Cleaner Air Starts With Smarter Trips
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Vehicle exhaust adds smoke and fine dust (PM2.5) to city air. The sample readings below are <strong className="font-semibold text-white">demonstration values</strong> for student awareness.
              </p>

              {/* Sample AQI Metrics Row */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Avg. AQI (Sample)</span>
                    <Wind className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  </div>
                  <p className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${aqiMeta.color}`}>
                    {snapshot.cityAqi}
                  </p>
                  <p className={`mt-1 text-xs font-medium ${aqiMeta.color}`}>{aqiMeta.label}</p>
                </div>

                <div className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-4">
                  <span className="text-xs text-slate-400">PM2.5 Fine Dust (Demo)</span>
                  <p className="mt-2 font-mono text-3xl font-semibold text-white tabular-nums">
                    {snapshot.pm25}
                    <span className="ml-1 text-xs font-normal text-slate-400">µg/m³</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Vehicle smoke particles</p>
                </div>

                <div className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-4">
                  <span className="text-xs text-slate-400">PM10 Road Dust (Demo)</span>
                  <p className="mt-2 font-mono text-3xl font-semibold text-white tabular-nums">
                    {snapshot.pm10}
                    <span className="ml-1 text-xs font-normal text-slate-400">µg/m³</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Coarse airborne dust</p>
                </div>
              </div>
            </div>

            {/* Three Key Environmental Takeaways */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-700/40 bg-[#0A182D] p-4">
                <h3 className="font-display text-base font-semibold text-white">
                  Vehicle Pollution Awareness
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Idling in heavy jams burns extra fuel and releases carbon dioxide and nitrogen oxides near schools and homes.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700/40 bg-[#0A182D] p-4">
                <h3 className="font-display text-base font-semibold text-cyan-200">
                  Power of Public Transit
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Choosing Metro, MMTS, or TSRTC buses cuts carbon emissions per passenger dramatically compared to solo cars.
                </p>
              </div>
              <div className="rounded-xl border border-slate-700/40 bg-[#0A182D] p-4">
                <h3 className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-orange-300">
                  <Bike className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Cycling & Walking
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Short trips under 2 km on foot or bicycle improve heart health, save pocket money, and create zero smoke.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
