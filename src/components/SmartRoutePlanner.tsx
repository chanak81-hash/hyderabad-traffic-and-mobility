import {
  AlertCircle,
  ArrowLeftRight,
  Check,
  CheckCircle2,
  Clock,
  Columns2,
  Eye,
  Loader2,
  MapPin,
  Navigation,
  Route,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { getTrafficStyles } from '../data/hyderabadData';
import {
  HYDERABAD_LOCATIONS,
  JourneyPlan,
  PlannedRoute,
  POPULAR_PRESETS,
} from '../data/hyderabadRouting';

interface SmartRoutePlannerProps {
  journey: JourneyPlan | null;
  selectedRouteId: string;
  isPlanning: boolean;
  onPlanJourney: (originName: string, destName: string) => void;
  onSelectRoute: (routeId: string) => void;
  onViewRouteOnMap: (routeId: string) => void;
}

export function SmartRoutePlanner({
  journey,
  selectedRouteId,
  isPlanning,
  onPlanJourney,
  onSelectRoute,
  onViewRouteOnMap,
}: SmartRoutePlannerProps) {
  const [fromInput, setFromInput] = useState(journey?.origin.name ?? 'Charminar');
  const [toInput, setToInput] = useState(journey?.destination.name ?? 'Madhapur');
  const [formError, setFormError] = useState('');
  const [showComparison, setShowComparison] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fromMatch = HYDERABAD_LOCATIONS.find(
      (l) => l.name.toLowerCase() === fromInput.trim().toLowerCase()
    );
    const toMatch = HYDERABAD_LOCATIONS.find(
      (l) => l.name.toLowerCase() === toInput.trim().toLowerCase()
    );

    if (!fromMatch || !toMatch) {
      setFormError('Please pick valid Hyderabad locations from the suggestions list.');
      return;
    }
    if (fromMatch.id === toMatch.id) {
      setFormError('Starting location and destination must be different.');
      return;
    }

    setFormError('');
    onPlanJourney(fromMatch.name, toMatch.name);
  };

  const handleSwap = () => {
    setFromInput(toInput);
    setToInput(fromInput);
    setFormError('');
  };

  const handlePreset = (from: string, to: string) => {
    setFromInput(from);
    setToInput(to);
    setFormError('');
    onPlanJourney(from, to);
  };

  const handleOpenCompare = () => {
    setShowComparison(true);
    window.setTimeout(() => {
      document.getElementById('route-comparison')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const orderedRoutes: PlannedRoute[] = journey
    ? [...journey.routes].sort((a, b) => a.code.localeCompare(b.code))
    : [];

  return (
    <section
      id="route-planner"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Smart Route Planner · Illustrative Journey Comparison
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Plan Your Journey Across Hyderabad
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Enter your start and destination to compare three routes with estimated distance, travel time, hotspots, and traffic levels. All traffic predictions are <strong className="font-semibold text-white">illustrative demonstration data</strong>, not verified live feeds.
          </p>
        </div>
        {journey && (
          <span className="text-xs text-slate-400">
            {journey.geometrySource === 'osrm'
              ? 'Road geometry: OpenStreetMap / OSRM · Demo traffic'
              : 'Road geometry: Hyderabad corridor fallback · Demo traffic'}
          </span>
        )}
      </div>

      {/* Journey Input Bar */}
      <div className="mt-8 rounded-xl border border-slate-700/50 bg-[#0C1A30] p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end" noValidate>
          <div className="lg:col-span-4">
            <label htmlFor="origin-input" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Starting Location
            </label>
            <input
              id="origin-input"
              list="hyd-locations"
              type="text"
              value={fromInput}
              onChange={(e) => setFromInput(e.target.value)}
              placeholder="e.g. Charminar"
              className="h-12 w-full rounded-lg border border-slate-600/80 bg-[#06101F] px-4 text-sm font-medium text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          <div className="flex justify-center lg:col-span-1">
            <button
              type="button"
              onClick={handleSwap}
              title="Swap starting location and destination"
              aria-label="Swap starting location and destination"
              className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-600/80 bg-[#06101F] text-slate-300 transition-colors hover:border-cyan-400 hover:text-cyan-300 cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="dest-input" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-orange-300">
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              Destination
            </label>
            <input
              id="dest-input"
              list="hyd-locations"
              type="text"
              value={toInput}
              onChange={(e) => setToInput(e.target.value)}
              placeholder="e.g. Madhapur"
              className="h-12 w-full rounded-lg border border-slate-600/80 bg-[#06101F] px-4 text-sm font-medium text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              disabled={isPlanning}
              className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 text-sm font-semibold text-[#06101F] transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 disabled:opacity-70 cursor-pointer"
            >
              {isPlanning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Calculating...</span>
                </>
              ) : (
                <>
                  <Route className="h-4 w-4" aria-hidden="true" />
                  <span>Find Best Route</span>
                </>
              )}
            </button>
          </div>

          <datalist id="hyd-locations">
            {HYDERABAD_LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.name}>
                {loc.zone} · {loc.landmark}
              </option>
            ))}
          </datalist>
        </form>

        {formError && (
          <p role="alert" className="mt-3 flex items-center gap-2 text-sm font-medium text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {formError}
          </p>
        )}

        {/* Quick-Pick Popular Journeys */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-700/45 pt-4">
          <span className="mr-1 text-xs font-medium text-slate-400">Popular journeys:</span>
          {POPULAR_PRESETS.map((preset) => {
            const active =
              journey?.origin.name === preset.from && journey?.destination.name === preset.to;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePreset(preset.from, preset.to)}
                className={`min-h-[34px] whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-orange-500 text-white'
                    : 'bg-[#06101F] text-slate-300 hover:bg-slate-800 hover:text-cyan-200'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Recommendation Summary & 3 Route Cards */}
      {journey && (
        <div className="mt-6 space-y-6 animate-fade-rise">
          <div className="flex flex-col gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-emerald-300">
                  {journey.origin.name} → {journey.destination.name} · Updated {journey.calculatedAt}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white sm:text-base">
                  {journey.recommendationSummary}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowComparison((prev) => !prev)}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/50 bg-[#06101F] px-4 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/15 cursor-pointer sm:text-sm"
            >
              <Columns2 className="h-4 w-4" aria-hidden="true" />
              <span>{showComparison ? 'Hide Comparison' : 'Compare Routes'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {orderedRoutes.map((route) => {
              const style = getTrafficStyles(route.level);
              const isSelected = route.id === selectedRouteId;

              return (
                <article
                  key={route.id}
                  className={`flex h-full flex-col justify-between rounded-xl border p-5 transition-all duration-150 ${
                    isSelected
                      ? 'border-cyan-400 bg-[#102440]'
                      : route.isRecommended
                        ? 'border-emerald-500/45 bg-[#0C1A30] hover:border-cyan-400/70'
                        : 'border-slate-700/45 bg-[#0C1A30] hover:border-slate-500/70'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-cyan-300">
                          {route.code} · {route.role}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-white">
                          {route.corridorName}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold ${style.textClass}`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: style.hex }}
                          aria-hidden="true"
                        />
                        {style.shortLabel}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      Main roads: <span className="text-slate-200">{route.mainRoads}</span>
                    </p>

                    {/* Route Key Numbers */}
                    <div className="mt-4 grid grid-cols-3 gap-2 border-y border-slate-700/45 py-3 text-center">
                      <div>
                        <span className="block text-[11px] text-slate-400">Est. Time</span>
                        <span className="mt-0.5 block font-mono text-lg font-semibold text-white tabular-nums">
                          {route.durationMin}m
                        </span>
                      </div>
                      <div className="border-x border-slate-700/40">
                        <span className="block text-[11px] text-slate-400">Distance</span>
                        <span className="mt-0.5 block font-mono text-lg font-semibold text-white tabular-nums">
                          {route.distanceKm} km
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Hotspots</span>
                        <span className={`mt-0.5 block font-mono text-lg font-semibold tabular-nums ${style.textClass}`}>
                          {route.hotspotsCount}
                        </span>
                      </div>
                    </div>

                    {/* Congestion Bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Congestion (Demo)</span>
                        <span className="font-mono font-semibold text-white tabular-nums">
                          {route.congestionPercent}% · {route.avgSpeedKmh} km/h avg
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full ${style.barColor}`}
                          style={{ width: `${route.congestionPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Pros & Cons */}
                    <div className="mt-4 space-y-2 text-xs leading-relaxed">
                      {route.advantages.map((adv) => (
                        <p key={adv} className="flex items-start gap-2 text-emerald-200/90">
                          <ThumbsUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                          <span>{adv}</span>
                        </p>
                      ))}
                      {route.disadvantages.map((dis) => (
                        <p key={dis} className="flex items-start gap-2 text-orange-200/90">
                          <ThumbsDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" aria-hidden="true" />
                          <span>{dis}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions: View Route, Compare Routes, Select This Route */}
                  <div className="mt-5 space-y-2 border-t border-slate-700/40 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectRoute(route.id)}
                      className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-400 text-[#06101F]'
                          : 'bg-[#06101F] text-cyan-200 border border-cyan-400/50 hover:bg-cyan-400 hover:text-[#06101F]'
                      }`}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{isSelected ? 'Selected on Map' : 'Select This Route'}</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onViewRouteOnMap(route.id)}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#06101F] px-2 text-xs font-medium text-slate-200 hover:border-cyan-400/60 hover:text-white cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Route</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleOpenCompare}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#06101F] px-2 text-xs font-medium text-slate-200 hover:border-orange-400/60 hover:text-white cursor-pointer"
                      >
                        <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Compare Routes</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Side-by-Side Comparison Table */}
          {showComparison && (
            <div
              id="route-comparison"
              className="overflow-hidden rounded-xl border border-slate-700/50 bg-[#0C1A30] animate-fade-rise"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/50 px-5 py-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Side-by-Side Route Comparison
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparing {journey.origin.name} to {journey.destination.name} (demonstration traffic data)
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  Scenario: {journey.scenarioLabel}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#071426] text-xs font-semibold text-slate-300">
                    <tr>
                      <th className="px-5 py-3">Route</th>
                      <th className="px-4 py-3 text-right">Distance</th>
                      <th className="px-4 py-3 text-right">Est. Time</th>
                      <th className="px-4 py-3 text-right">Avg. Speed</th>
                      <th className="px-4 py-3">Traffic Level</th>
                      <th className="px-4 py-3 text-right">Hotspots</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {orderedRoutes.map((route) => {
                      const style = getTrafficStyles(route.level);
                      const isSelected = route.id === selectedRouteId;
                      return (
                        <tr
                          key={route.id}
                          className={`transition-colors ${isSelected ? 'bg-cyan-400/10' : 'hover:bg-slate-800/35'}`}
                        >
                          <td className="px-5 py-3.5">
                            <p className="font-semibold text-white">
                              {route.code} · {route.corridorName}
                            </p>
                            <p className="text-xs text-slate-400">
                              {route.isRecommended ? 'Recommended choice' : route.role}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono text-slate-100 tabular-nums">
                            {route.distanceKm} km
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono font-semibold text-white tabular-nums">
                            {route.durationMin} min
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono text-slate-200 tabular-nums">
                            {route.avgSpeedKmh} km/h
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${style.textClass}`}>
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: style.hex }}
                                aria-hidden="true"
                              />
                              {style.shortLabel} ({route.congestionPercent}%)
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono text-slate-200 tabular-nums">
                            {route.hotspotsCount}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => onViewRouteOnMap(route.id)}
                              className="whitespace-nowrap rounded-md border border-cyan-400/50 bg-[#06101F] px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-[#06101F] cursor-pointer"
                            >
                              {isSelected ? 'Viewing' : 'Highlight'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
