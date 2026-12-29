import { Clock, MapPin, RefreshCw, Search } from 'lucide-react';
import {
  AreaTrafficData,
  getTrafficStyles,
  TrafficLevel,
} from '../data/hyderabadData';

interface TrafficMonitorSectionProps {
  areas: AreaTrafficData[];
  selectedAreaId: string;
  onSelectArea: (areaId: string) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  filterLevel: 'all' | TrafficLevel;
  onFilterChange: (level: 'all' | TrafficLevel) => void;
  onRefresh: () => void;
  scenarioLabel: string;
  generatedAt: string;
}

const FILTERS: { value: 'all' | TrafficLevel; label: string }[] = [
  { value: 'all', label: 'All Areas' },
  { value: 'low', label: 'Low' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'high', label: 'High' },
  { value: 'heavy', label: 'Heavy' },
];

export function TrafficMonitorSection({
  areas,
  selectedAreaId,
  onSelectArea,
  searchQuery,
  onSearchChange,
  filterLevel,
  onFilterChange,
  onRefresh,
  scenarioLabel,
  generatedAt,
}: TrafficMonitorSectionProps) {
  const filteredAreas = areas.filter((area) => {
    const matchesLevel = filterLevel === 'all' || area.level === filterLevel;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      area.name.toLowerCase().includes(q) ||
      area.zone.toLowerCase().includes(q) ||
      area.keyCorridor.toLowerCase().includes(q);
    return matchesLevel && matchesSearch;
  });

  return (
    <section
      id="monitoring"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Smart Area Monitor · Sample Snapshot
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Traffic Monitoring Across Hyderabad
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            All figures shown below are <strong className="font-semibold text-white">demonstration data</strong> created for learning and awareness — not real-time live traffic information.
          </p>
        </div>

        {/* Color-Coded Legend with explicit text labels (accessible) */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300 sm:text-sm">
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

      {/* Smart Controls Toolbar: Search + Filter Tabs + Refresh */}
      <div className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-700/45 bg-[#0C1A30] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="location-search" className="sr-only">
            Search Hyderabad locations
          </label>
          <input
            id="location-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search area or corridor (e.g. Madhapur, Ameerpet)"
            className="h-11 w-full rounded-lg border border-slate-700/70 bg-[#06101F] pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filter locations by traffic condition"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#06101F] p-1"
          >
            {FILTERS.map((f) => {
              const active = filterLevel === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => onFilterChange(f.value)}
                  className={`min-h-[36px] whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors duration-150 cursor-pointer sm:text-sm ${
                    active
                      ? 'bg-cyan-400 text-[#06101F]'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-orange-400/50 bg-orange-500/10 px-4 text-sm font-semibold text-orange-300 transition-colors hover:bg-orange-500/20 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>New Sample</span>
          </button>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Showing {filteredAreas.length} of {areas.length} Hyderabad areas · Scenario: {scenarioLabel} · Updated {generatedAt} (click any card to highlight on the map)
      </p>

      {/* Area Cards Grid */}
      {filteredAreas.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-700/45 bg-[#0C1A30] px-6 py-12 text-center">
          <p className="text-base font-medium text-white">No Hyderabad areas match your current search or filter.</p>
          <p className="mt-1 text-sm text-slate-400">Try clearing the search text or selecting All Areas.</p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onFilterChange('all');
            }}
            className="mt-5 inline-flex h-10 items-center rounded-lg bg-cyan-400 px-4 text-sm font-semibold text-[#06101F] hover:bg-cyan-300 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredAreas.map((area) => {
            const style = getTrafficStyles(area.level);
            const isSelected = area.id === selectedAreaId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  onSelectArea(area.id);
                  document.getElementById('traffic')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`group flex h-full flex-col rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'border-cyan-400 bg-[#112440]'
                    : 'border-slate-700/45 bg-[#0C1A30] hover:border-slate-500/70 hover:bg-[#10223D]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                      {area.name}
                    </h3>
                    <p className="text-xs text-slate-400">{area.zone}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold ${style.textClass}`}>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: style.hex }}
                      aria-hidden="true"
                    />
                    {style.shortLabel}
                  </span>
                </div>

                {/* Congestion Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-400">Congestion</span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {area.congestionPercent}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${style.barColor}`}
                      style={{ width: `${area.congestionPercent}%` }}
                    />
                  </div>
                </div>

                {/* Key Tabular Stats */}
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-700/40 pt-3 text-xs">
                  <div>
                    <span className="block text-slate-400">Avg. Speed</span>
                    <span className="mt-0.5 block font-mono text-sm font-semibold text-white tabular-nums">
                      {area.avgSpeedKmh} km/h
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-slate-400">Vehicles / hr</span>
                    <span className="mt-0.5 block font-mono text-sm font-semibold text-white tabular-nums">
                      {area.vehiclesPerHour.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400/80" aria-hidden="true" />
                  <span className="truncate">{area.keyCorridor}</span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Peak: {area.peakHours.split(',')[0]}</span>
                </p>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
