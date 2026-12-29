import L from 'leaflet';
import { Layers, MapPin, Navigation, Wind } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AreaTrafficData, getAqiCategory, getTrafficStyles } from '../data/hyderabadData';
import { JourneyPlan } from '../data/hyderabadRouting';

interface HyderabadTrafficMapProps {
  areas: AreaTrafficData[];
  selectedAreaId: string;
  onSelectArea: (areaId: string) => void;
  journey: JourneyPlan | null;
  selectedRouteId: string;
  onSelectRoute: (routeId: string) => void;
}

const DARK_TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const OSM_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

export function HyderabadTrafficMap({
  areas,
  selectedAreaId,
  onSelectArea,
  journey,
  selectedRouteId,
  onSelectRoute,
}: HyderabadTrafficMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routeLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const hotspotLayerGroupRef = useRef<L.LayerGroup | null>(null);

  const [mapStyle, setMapStyle] = useState<'dark' | 'street'>('dark');
  const [showAreaMarkers, setShowAreaMarkers] = useState(true);

  const selectedArea = areas.find((a) => a.id === selectedAreaId) ?? areas[0];
  const selectedRoute =
    journey?.routes.find((r) => r.id === selectedRouteId) ?? journey?.routes[0] ?? null;
  const areaStyle = getTrafficStyles(selectedArea.level);
  const aqiMeta = getAqiCategory(selectedArea.aqi);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [17.4065, 78.465],
      zoom: 12,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    tileLayerRef.current = L.tileLayer(DARK_TILE_URL, {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 18,
    }).addTo(map);

    routeLayerGroupRef.current = L.layerGroup().addTo(map);
    hotspotLayerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routeLayerGroupRef.current = null;
      hotspotLayerGroupRef.current = null;
    };
  }, []);

  // Switch Base Tile Layer (Dark Smart-City / OpenStreetMap Street)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const url = mapStyle === 'dark' ? DARK_TILE_URL : OSM_TILE_URL;
    const attribution =
      mapStyle === 'dark'
        ? '&copy; OpenStreetMap contributors &copy; CARTO'
        : '&copy; OpenStreetMap contributors';

    tileLayerRef.current = L.tileLayer(url, { attribution, maxZoom: 18 }).addTo(map);
    tileLayerRef.current.bringToBack();
  }, [mapStyle]);

  // Render Planned Journey Routes & Markers
  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = routeLayerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    if (!journey) return;

    const bounds = L.latLngBounds([]);

    // Draw non-selected routes first so selected route stays crisply on top
    const ordered = [...journey.routes].sort((a, b) =>
      a.id === selectedRouteId ? 1 : b.id === selectedRouteId ? -1 : 0
    );

    ordered.forEach((route) => {
      const style = getTrafficStyles(route.level);
      const isSelected = route.id === selectedRouteId;

      if (isSelected) {
        // Subtle outer glow polyline for visual focus
        L.polyline(route.coordinates, {
          color: '#FFFFFF',
          weight: 9,
          opacity: 0.25,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(layerGroup);
      }

      const line = L.polyline(route.coordinates, {
        color: style.hex,
        weight: isSelected ? 6 : 3.5,
        opacity: isSelected ? 0.96 : 0.48,
        dashArray: isSelected ? undefined : '8 7',
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layerGroup);

      line.bindPopup(`
        <div style="min-width:190px;font-family:'Plus Jakarta Sans',sans-serif;">
          <div style="font-size:11px;color:#67E8F9;font-weight:600;">${route.code} · ${route.role}</div>
          <div style="font-size:14px;color:#FFFFFF;font-weight:700;margin-top:2px;">${route.corridorName}</div>
          <div style="margin-top:6px;font-size:12px;color:#CBD5E1;">
            Distance: <strong style="color:#fff;">${route.distanceKm} km</strong><br/>
            Est. Time: <strong style="color:#fff;">${route.durationMin} min</strong><br/>
            Traffic: <strong style="color:${style.hex};">${style.label} (${route.congestionPercent}%)</strong><br/>
            Hotspots: <strong style="color:#fff;">${route.hotspotsCount}</strong>
          </div>
          <div style="margin-top:5px;font-size:10px;color:#94A3B8;">Demonstration traffic estimate</div>
        </div>
      `);

      line.on('click', () => {
        onSelectRoute(route.id);
      });

      route.coordinates.forEach((pt) => bounds.extend(pt));

      // Draw junction hotspot dots along the selected route
      if (isSelected) {
        route.hotspots.forEach((spot) => {
          const hs = getTrafficStyles(spot.level);
          const marker = L.circleMarker([spot.lat, spot.lng], {
            radius: 6,
            color: '#06101F',
            weight: 2,
            fillColor: hs.hex,
            fillOpacity: 0.95,
          }).addTo(layerGroup);

          marker.bindPopup(`
            <div style="min-width:170px;">
              <div style="font-size:11px;color:${hs.hex};font-weight:700;">Route Hotspot · ${hs.shortLabel}</div>
              <div style="font-size:13px;color:#fff;font-weight:700;margin-top:2px;">${spot.name}</div>
              <div style="font-size:11.5px;color:#CBD5E1;margin-top:4px;">${spot.reason}</div>
            </div>
          `);
        });
      }
    });

    // Origin Marker (Cyan Pin)
    const originIcon = L.divIcon({
      className: '',
      html: `<div style="display:flex;align-items:center;gap:5px;transform:translate(-14px,-14px);">
        <div style="width:28px;height:28px;border-radius:9999px;background:#22D3EE;border:3px solid #06101F;color:#06101F;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(34,211,238,0.5);">A</div>
        <span class="hyd-marker-label">${journey.origin.name}</span>
      </div>`,
      iconSize: [28, 28],
    });

    L.marker([journey.origin.lat, journey.origin.lng], { icon: originIcon, zIndexOffset: 900 })
      .addTo(layerGroup)
      .bindPopup(`
        <div>
          <div style="font-size:11px;color:#22D3EE;font-weight:700;">Starting Location</div>
          <div style="font-size:14px;color:#fff;font-weight:700;">${journey.origin.name}</div>
          <div style="font-size:12px;color:#CBD5E1;margin-top:3px;">${journey.origin.landmark}</div>
        </div>
      `);

    // Destination Marker (Orange Pin)
    const destIcon = L.divIcon({
      className: '',
      html: `<div style="display:flex;align-items:center;gap:5px;transform:translate(-14px,-14px);">
        <div style="width:28px;height:28px;border-radius:9999px;background:#FB923C;border:3px solid #06101F;color:#06101F;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(251,146,60,0.5);">B</div>
        <span class="hyd-marker-label">${journey.destination.name}</span>
      </div>`,
      iconSize: [28, 28],
    });

    L.marker([journey.destination.lat, journey.destination.lng], { icon: destIcon, zIndexOffset: 900 })
      .addTo(layerGroup)
      .bindPopup(`
        <div>
          <div style="font-size:11px;color:#FB923C;font-weight:700;">Destination</div>
          <div style="font-size:14px;color:#fff;font-weight:700;">${journey.destination.name}</div>
          <div style="font-size:12px;color:#CBD5E1;margin-top:3px;">${journey.destination.landmark}</div>
        </div>
      `);

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [48, 48], maxZoom: 13 });
    }
  }, [journey, selectedRouteId, onSelectRoute]);

  // Render Clickable 8 Monitoring Area Markers
  useEffect(() => {
    const group = hotspotLayerGroupRef.current;
    if (!group) return;
    group.clearLayers();
    if (!showAreaMarkers) return;

    areas.forEach((area) => {
      const style = getTrafficStyles(area.level);
      const isSelected = area.id === selectedAreaId;

      const marker = L.circleMarker([area.lat, area.lng], {
        radius: isSelected ? 10 : 7.5,
        color: isSelected ? '#FFFFFF' : '#06101F',
        weight: isSelected ? 2.5 : 1.8,
        fillColor: style.hex,
        fillOpacity: 0.92,
      }).addTo(group);

      marker.bindTooltip(`${area.name}: ${style.shortLabel} (${area.congestionPercent}%)`, {
        direction: 'top',
        offset: [0, -8],
      });

      marker.bindPopup(`
        <div style="min-width:190px;">
          <div style="font-size:11px;color:${style.hex};font-weight:700;">${style.label} · Demo</div>
          <div style="font-size:14px;color:#fff;font-weight:700;margin-top:2px;">${area.name}</div>
          <div style="font-size:12px;color:#CBD5E1;margin-top:5px;">
            Congestion: <strong style="color:#fff;">${area.congestionPercent}%</strong><br/>
            Avg. Speed: <strong style="color:#fff;">${area.avgSpeedKmh} km/h</strong><br/>
            Vehicles/hr: <strong style="color:#fff;">${area.vehiclesPerHour.toLocaleString('en-IN')}</strong><br/>
            AQI (Sample): <strong style="color:#fff;">${area.aqi}</strong>
          </div>
          <div style="font-size:11px;color:#94A3B8;margin-top:4px;">${area.keyCorridor}</div>
        </div>
      `);

      marker.on('click', () => {
        onSelectArea(area.id);
      });
    });
  }, [areas, selectedAreaId, showAreaMarkers, onSelectArea]);

  return (
    <section
      id="traffic"
      className="border-y border-slate-800/70 bg-[#071426] py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-300">
              Real Coordinates · Leaflet &amp; OpenStreetMap
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Interactive Hyderabad Traffic Map
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Zoom, pan, and click any route line or location marker to inspect traffic hotspots and compare road paths across Hyderabad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAreaMarkers((prev) => !prev)}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                showAreaMarkers
                  ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-200'
                  : 'border-slate-700 bg-[#0C1A30] text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Area Markers</span>
            </button>
            <button
              type="button"
              onClick={() => setMapStyle((prev) => (prev === 'dark' ? 'street' : 'dark'))}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-orange-400/60 bg-orange-500/12 px-3 text-xs font-semibold text-orange-200 transition-colors hover:bg-orange-500/20 cursor-pointer sm:text-sm"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{mapStyle === 'dark' ? 'Street Map View' : 'Dark Smart View'}</span>
            </button>
          </div>
        </div>

        {/* Route Switcher Bar Above Map */}
        {journey && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/45 bg-[#0C1A30] px-4 py-3">
            <div className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm">
              <Navigation className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
              <span>
                Active Journey:{' '}
                <strong className="text-white">{journey.origin.name}</strong> →{' '}
                <strong className="text-white">{journey.destination.name}</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {journey.routes.map((route) => {
                const style = getTrafficStyles(route.level);
                const active = route.id === selectedRouteId;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => onSelectRoute(route.id)}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-cyan-400 text-[#06101F]'
                        : 'bg-[#06101F] text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active ? '#06101F' : style.hex }}
                      aria-hidden="true"
                    />
                    {route.code} · {route.durationMin}m
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Map Canvas + Right Inspector Split */}
        <div className="mt-5 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Real Leaflet Map */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-700/50 bg-[#061224] lg:col-span-8">
            <div
              ref={mapContainerRef}
              className="h-[440px] w-full sm:h-[510px]"
              aria-label="Interactive OpenStreetMap traffic map of Hyderabad"
            />
            {/* 4-Level Traffic Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 px-4 py-3 text-xs text-slate-300">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Low (&lt;38%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
                  Moderate (38–57%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-400" aria-hidden="true" />
                  High (58–74%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" aria-hidden="true" />
                  Heavy (75%+)
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Solid line: selected route · Dashed: alternatives
              </span>
            </div>
          </div>

          {/* Right Panel: Selected Route & Area Inspector */}
          <aside className="flex flex-col justify-between gap-5 rounded-xl border border-slate-700/50 bg-[#0C1A30] p-6 lg:col-span-4">
            {/* Selected Route Summary */}
            {selectedRoute && (
              <div className="border-b border-slate-700/45 pb-5">
                <p className="text-xs font-semibold text-cyan-300">
                  Selected Route · {selectedRoute.role}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {selectedRoute.code}: {selectedRoute.corridorName}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{selectedRoute.mainRoads}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-[#06101F] p-2.5">
                    <span className="block text-[11px] text-slate-400">Time</span>
                    <span className="font-mono text-base font-semibold text-white tabular-nums">
                      {selectedRoute.durationMin}m
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#06101F] p-2.5">
                    <span className="block text-[11px] text-slate-400">Distance</span>
                    <span className="font-mono text-base font-semibold text-white tabular-nums">
                      {selectedRoute.distanceKm} km
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#06101F] p-2.5">
                    <span className="block text-[11px] text-slate-400">Traffic</span>
                    <span className={`font-mono text-base font-semibold tabular-nums ${getTrafficStyles(selectedRoute.level).textClass}`}>
                      {selectedRoute.congestionPercent}%
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Selected Area Live Demo Details */}
            <div key={selectedArea.id} className="flex-1 animate-fade-rise">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-orange-300">Area Monitor Details · Demo</p>
                  <h4 className="mt-0.5 font-display text-xl font-bold text-white">
                    {selectedArea.name}
                  </h4>
                  <p className="text-xs text-slate-400">{selectedArea.zone}</p>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${areaStyle.textClass}`}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: areaStyle.hex }} aria-hidden="true" />
                  {areaStyle.shortLabel}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">{selectedArea.note}</p>

              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">Average Speed</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">{selectedArea.avgSpeedKmh} km/h</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">Vehicles / Hour</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">{selectedArea.vehiclesPerHour.toLocaleString('en-IN')}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">Key Corridor</dt>
                  <dd className="text-right text-slate-200">{selectedArea.keyCorridor}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="inline-flex items-center gap-1 text-slate-400">
                    <Wind className="h-3.5 w-3.5" aria-hidden="true" /> Sample AQI
                  </dt>
                  <dd className={`font-semibold ${aqiMeta.color}`}>
                    {selectedArea.aqi} ({aqiMeta.label})
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-slate-700/45 pt-4">
              {areas.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    onSelectArea(a.id);
                    mapRef.current?.setView([a.lat, a.lng], 13, { animate: true });
                  }}
                  className={`min-h-[30px] rounded-md px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    a.id === selectedArea.id
                      ? 'bg-orange-500 text-white'
                      : 'bg-[#06101F] text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {a.name}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
