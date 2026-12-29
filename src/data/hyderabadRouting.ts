import { classifyTraffic, TrafficLevel } from './hyderabadData';

export interface HyderabadLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  zone: string;
  landmark: string;
}

export interface RouteHotspot {
  name: string;
  lat: number;
  lng: number;
  level: TrafficLevel;
  reason: string;
}

export interface PlannedRoute {
  id: string;
  code: 'Route A' | 'Route B' | 'Route C';
  role: 'Recommended Route' | 'Alternative Route 1' | 'Alternative Route 2';
  corridorName: string;
  mainRoads: string;
  distanceKm: number;
  durationMin: number;
  avgSpeedKmh: number;
  congestionPercent: number;
  level: TrafficLevel;
  hotspotsCount: number;
  hotspots: RouteHotspot[];
  busyRoads: string[];
  peakPeriod: string;
  advantages: string[];
  disadvantages: string[];
  coordinates: [number, number][];
  isRecommended: boolean;
  geometrySource: 'osrm' | 'corridor';
  hourlyForecast: { time: string; congestion: number; travelMin: number }[];
}

export interface JourneyPlan {
  origin: HyderabadLocation;
  destination: HyderabadLocation;
  routes: PlannedRoute[];
  recommendedRouteId: string;
  recommendationSummary: string;
  geometrySource: 'osrm' | 'corridor';
  calculatedAt: string;
  scenarioLabel: string;
}

export const HYDERABAD_LOCATIONS: HyderabadLocation[] = [
  { id: 'charminar', name: 'Charminar', lat: 17.3616, lng: 78.4747, zone: 'Old City', landmark: 'Historic Monument & Laad Bazaar' },
  { id: 'madhapur', name: 'Madhapur', lat: 17.4483, lng: 78.3915, zone: 'West Corridor', landmark: 'Ayyappa Society & Durgam Cheruvu' },
  { id: 'hitech-city', name: 'Hitech City', lat: 17.4435, lng: 78.3772, zone: 'IT Corridor', landmark: 'Cyber Towers & Mindspace' },
  { id: 'gachibowli', name: 'Gachibowli', lat: 17.4401, lng: 78.3489, zone: 'Financial District', landmark: 'ORR Entry & Biodiversity Circle' },
  { id: 'kukatpally', name: 'Kukatpally', lat: 17.4948, lng: 78.3996, zone: 'North-West', landmark: 'KPHB & JNTU Junction' },
  { id: 'ameerpet', name: 'Ameerpet', lat: 17.4375, lng: 78.4482, zone: 'Central Hub', landmark: 'Metro Interchange & Mytrivanam' },
  { id: 'secunderabad', name: 'Secunderabad', lat: 17.4399, lng: 78.4983, zone: 'North-East Hub', landmark: 'Railway Station & Paradise Circle' },
  { id: 'mehdipatnam', name: 'Mehdipatnam', lat: 17.395, lng: 78.44, zone: 'South-West', landmark: 'PVNR Expressway & Rethibowli' },
  { id: 'lb-nagar', name: 'LB Nagar', lat: 17.3457, lng: 78.5522, zone: 'South-East', landmark: 'Inner Ring Road & Metro Terminal' },
  { id: 'banjara-hills', name: 'Banjara Hills', lat: 17.4156, lng: 78.4347, zone: 'Central West', landmark: 'Road No. 12 & KBR Park' },
  { id: 'jubilee-hills', name: 'Jubilee Hills', lat: 17.4326, lng: 78.4071, zone: 'Central West', landmark: 'Checkpost & Road No. 36' },
  { id: 'uppal', name: 'Uppal', lat: 17.3984, lng: 78.5583, zone: 'East Corridor', landmark: 'Stadium & Warangal Highway' },
];

export const POPULAR_PRESETS: { from: string; to: string; label: string }[] = [
  { from: 'Charminar', to: 'Madhapur', label: 'Charminar → Madhapur' },
  { from: 'Secunderabad', to: 'Hitech City', label: 'Secunderabad → Hitech City' },
  { from: 'LB Nagar', to: 'Gachibowli', label: 'LB Nagar → Gachibowli' },
  { from: 'Kukatpally', to: 'Banjara Hills', label: 'Kukatpally → Banjara Hills' },
];

interface CorridorWaypoint {
  name: string;
  lat: number;
  lng: number;
  baseLevel: number;
  reason: string;
}

const WAYPOINT_HUBS: Record<string, CorridorWaypoint> = {
  nayapul: { name: 'Nayapul Bridge', lat: 17.3728, lng: 78.4757, baseLevel: 66, reason: 'Narrow Musi river crossing & market turns' },
  nampally: { name: 'Nampally / Lakdikapul', lat: 17.4048, lng: 78.4614, baseLevel: 64, reason: 'Dense signalized junction near Assembly' },
  panjagutta: { name: 'Panjagutta Flyover', lat: 17.426, lng: 78.4513, baseLevel: 76, reason: 'Heavy mall & office merge zone' },
  ameerpet: { name: 'Ameerpet Interchange', lat: 17.4375, lng: 78.4482, baseLevel: 82, reason: 'Metro hub with heavy pedestrian & bus flow' },
  begumpet: { name: 'Begumpet Flyover', lat: 17.4447, lng: 78.4664, baseLevel: 69, reason: 'East-west IT commuter bottleneck' },
  banjara: { name: 'Banjara Hills Rd 12', lat: 17.4125, lng: 78.4385, baseLevel: 52, reason: 'Hill road signals & school pickups' },
  jubilee: { name: 'Jubilee Hills Checkpost', lat: 17.4282, lng: 78.4145, baseLevel: 61, reason: 'Multi-road convergence near KBR Park' },
  durgam: { name: 'Durgam Cheruvu Cable Bridge', lat: 17.4291, lng: 78.3886, baseLevel: 38, reason: 'Fast elevated crossing with smooth flow' },
  mehdipatnam: { name: 'Mehdipatnam / Rethibowli', lat: 17.395, lng: 78.44, baseLevel: 44, reason: 'PVNR Expressway ramp merge' },
  tolichowki: { name: 'Tolichowki / Shaikpet', lat: 17.3994, lng: 78.4148, baseLevel: 48, reason: 'Wide flyover corridor with brief signal waits' },
  biodiversity: { name: 'Biodiversity Circle', lat: 17.4292, lng: 78.3765, baseLevel: 56, reason: 'Office exit rush toward Gachibowli' },
  attapur: { name: 'Attapur Ring Road', lat: 17.3712, lng: 78.431, baseLevel: 34, reason: 'Open arterial ring road stretch' },
  amberpet: { name: 'Amberpet / Tarnaka', lat: 17.4095, lng: 78.526, baseLevel: 58, reason: 'Flyover approach & university zone' },
  tankbund: { name: 'Tank Bund / Necklace Rd', lat: 17.4239, lng: 78.4738, baseLevel: 42, reason: 'Scenic lakefront bypass with steady speeds' },
  balanagar: { name: 'Balanagar / Moosapet', lat: 17.4694, lng: 78.4342, baseLevel: 62, reason: 'Industrial corridor & flyover merge' },
  kphb: { name: 'KPHB / JNTU Junction', lat: 17.4933, lng: 78.3914, baseLevel: 72, reason: 'High-density retail & college crossing' },
  nagole: { name: 'Nagole / Habsiguda', lat: 17.392, lng: 78.554, baseLevel: 55, reason: 'Metro corridor arterial junction' },
  santoshnagar: { name: 'Santoshnagar / Inner Ring', lat: 17.3502, lng: 78.5042, baseLevel: 49, reason: 'Wide ring road linking Old City & East' },
  mindspace: { name: 'Mindspace Underpass', lat: 17.4422, lng: 78.3812, baseLevel: 74, reason: 'Peak IT park exit volume' },
};

interface RouteTemplate {
  code: 'Route A' | 'Route B' | 'Route C';
  corridorName: string;
  mainRoads: string;
  waypointKeys: string[];
  congestionOffset: number;
  advantages: string[];
  disadvantages: string[];
  peakPeriod: string;
}

function haversineKm(a: [number, number], b: [number, number]): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

function polylineDistanceKm(coords: [number, number][]): number {
  let total = 0;
  for (let i = 1; i < coords.length; i++) {
    total += haversineKm(coords[i - 1], coords[i]);
  }
  return total;
}

function buildTemplates(origin: HyderabadLocation, destination: HyderabadLocation): RouteTemplate[] {
  const pair = [origin.id, destination.id].sort().join('__');

  // Tailored showcase corridors for Charminar <-> Madhapur
  if (pair === 'charminar__madhapur') {
    const rev = origin.id === 'madhapur';
    return [
      {
        code: 'Route A',
        corridorName: rev ? 'Banjara Hills – Nampally Direct' : 'Nampally – Banjara Hills Central',
        mainRoads: 'Nayapul · Lakdikapul · Banjara Hills Rd 12 · Jubilee Hills Checkpost',
        waypointKeys: rev ? ['jubilee', 'banjara', 'nampally', 'nayapul'] : ['nayapul', 'nampally', 'banjara', 'jubilee'],
        congestionOffset: 4,
        advantages: ['Shorter direct distance through central Hyderabad', 'Easy access to Metro feeders & hospitals'],
        disadvantages: ['Moderate queues around Lakdikapul and Jubilee Hills signals'],
        peakPeriod: '9:00 AM – 11:00 AM & 6:00 PM – 8:30 PM',
      },
      {
        code: 'Route B',
        corridorName: rev ? 'Cable Bridge – Mehdipatnam Express' : 'Mehdipatnam – Durgam Cheruvu Bypass',
        mainRoads: 'Attapur · Mehdipatnam · Tolichowki Flyover · Durgam Cheruvu Bridge',
        waypointKeys: rev ? ['durgam', 'tolichowki', 'mehdipatnam', 'attapur'] : ['attapur', 'mehdipatnam', 'tolichowki', 'durgam'],
        congestionOffset: -18,
        advantages: ['Lowest congestion along Tolichowki & Cable Bridge flyovers', 'Smoothest average speeds and fewer signal stops'],
        disadvantages: ['Slightly longer road distance by about 1.5–2.5 km'],
        peakPeriod: '8:45 AM – 10:15 AM & 6:15 PM – 7:45 PM',
      },
      {
        code: 'Route C',
        corridorName: rev ? 'Ameerpet – Panjagutta Corridor' : 'Panjagutta – Ameerpet Main Road',
        mainRoads: 'Nayapul · Panjagutta Flyover · Ameerpet Interchange · Mindspace',
        waypointKeys: rev ? ['mindspace', 'ameerpet', 'panjagutta', 'nayapul'] : ['nayapul', 'panjagutta', 'ameerpet', 'mindspace'],
        congestionOffset: 24,
        advantages: ['Directly parallels Red & Blue Metro stations if switching to rail'],
        disadvantages: ['Heavy congestion at Panjagutta and Ameerpet interchange', 'Longest estimated journey time'],
        peakPeriod: '8:30 AM – 12:00 PM & 5:00 PM – 9:00 PM',
      },
    ];
  }

  // Dynamic geographically sensible 3-corridor builder for ANY Hyderabad origin-destination pair
  const midLat = (origin.lat + destination.lat) / 2;
  const midLng = (origin.lng + destination.lng) / 2;

  const available = Object.entries(WAYPOINT_HUBS).filter(
    ([, wp]) =>
      haversineKm([wp.lat, wp.lng], [origin.lat, origin.lng]) > 1.2 &&
      haversineKm([wp.lat, wp.lng], [destination.lat, destination.lng]) > 1.2
  );

  // Pick hubs nearest to midpoint + north/east & south/west offsets for real spatial diversity
  const pickNearest = (targetLat: number, targetLng: number, exclude: Set<string>): string => {
    let bestKey = available[0]?.[0] ?? 'banjara';
    let bestDist = Infinity;
    for (const [k, wp] of available) {
      if (exclude.has(k)) continue;
      const d = haversineKm([wp.lat, wp.lng], [targetLat, targetLng]);
      if (d < bestDist) {
        bestDist = d;
        bestKey = k;
      }
    }
    return bestKey;
  };

  const usedA = new Set<string>();
  const a1 = pickNearest(midLat, midLng, usedA);
  usedA.add(a1);

  const usedB = new Set<string>([a1]);
  const b1 = pickNearest(midLat - 0.022, midLng - 0.025, usedB);
  usedB.add(b1);

  const usedC = new Set<string>([a1, b1]);
  const c1 = pickNearest(midLat + 0.024, midLng + 0.026, usedC);
  usedC.add(c1);

  const wpA = WAYPOINT_HUBS[a1];
  const wpB = WAYPOINT_HUBS[b1];
  const wpC = WAYPOINT_HUBS[c1];

  return [
    {
      code: 'Route A',
      corridorName: `Via ${wpA.name}`,
      mainRoads: `${origin.name} · ${wpA.name} · ${destination.name}`,
      waypointKeys: [a1],
      congestionOffset: 2,
      advantages: ['Direct central alignment connecting major landmarks', 'Frequent TSRTC bus and auto availability'],
      disadvantages: [`Moderate-to-busy signals around ${wpA.name}`],
      peakPeriod: '9:00 AM – 11:00 AM & 6:00 PM – 8:30 PM',
    },
    {
      code: 'Route B',
      corridorName: `Via ${wpB.name} (Bypass)`,
      mainRoads: `${origin.name} · ${wpB.name} · ${destination.name}`,
      waypointKeys: [b1],
      congestionOffset: -16,
      advantages: ['Lower estimated congestion with steadier cruising speed', 'Avoids busiest central signal queues'],
      disadvantages: ['May add a short detour depending on exact lane turns'],
      peakPeriod: '8:45 AM – 10:15 AM & 6:15 PM – 8:00 PM',
    },
    {
      code: 'Route C',
      corridorName: `Via ${wpC.name}`,
      mainRoads: `${origin.name} · ${wpC.name} · ${destination.name}`,
      waypointKeys: [c1],
      congestionOffset: 19,
      advantages: ['Useful alternative when road work blocks the primary corridor'],
      disadvantages: [`Higher congestion risk near ${wpC.name}`, 'Longer estimated travel time during peak hours'],
      peakPeriod: '8:30 AM – 11:30 AM & 5:30 PM – 8:45 PM',
    },
  ];
}

function buildFallbackCoordinates(
  origin: HyderabadLocation,
  destination: HyderabadLocation,
  waypointKeys: string[]
): { coords: [number, number][]; distanceKm: number } {
  const rawPts: [number, number][] = [
    [origin.lat, origin.lng],
    ...waypointKeys.map((k): [number, number] => [WAYPOINT_HUBS[k].lat, WAYPOINT_HUBS[k].lng]),
    [destination.lat, destination.lng],
  ];

  // Interpolate smooth intermediate curve points to follow city corridor cleanly
  const smooth: [number, number][] = [];
  for (let i = 0; i < rawPts.length - 1; i++) {
    const p1 = rawPts[i];
    const p2 = rawPts[i + 1];
    smooth.push(p1);
    const steps = 6;
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const offset = Math.sin(t * Math.PI) * 0.0022 * (i % 2 === 0 ? 1 : -1);
      smooth.push([p1[0] + (p2[0] - p1[0]) * t + offset, p1[1] + (p2[1] - p1[1]) * t - offset * 0.6]);
    }
  }
  smooth.push(rawPts[rawPts.length - 1]);

  // Road distance in Hyderabad averages ~1.24x straight segmented path
  const distanceKm = Number((polylineDistanceKm(smooth) * 1.18).toFixed(1));
  return { coords: smooth, distanceKm: Math.max(2.1, distanceKm) };
}

async function fetchOsrmRoute(
  origin: HyderabadLocation,
  destination: HyderabadLocation,
  waypointKeys: string[]
): Promise<{ coords: [number, number][]; distanceKm: number } | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3800);

  try {
    const points = [
      [origin.lng, origin.lat],
      ...waypointKeys.map((k) => [WAYPOINT_HUBS[k].lng, WAYPOINT_HUBS[k].lat]),
      [destination.lng, destination.lat],
    ];
    const coordParam = points.map(([lng, lat]) => `${lng.toFixed(5)},${lat.toFixed(5)}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordParam}?overview=full&geometries=geojson`;

    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const data = await res.json();
    const route = data?.routes?.[0];
    if (!route?.geometry?.coordinates?.length) return null;

    const coords: [number, number][] = route.geometry.coordinates.map(
      ([lng, lat]: [number, number]) => [lat, lng]
    );
    const distanceKm = Number((route.distance / 1000).toFixed(1));
    return { coords, distanceKm: Math.max(1.5, distanceKm) };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function planHyderabadJourney(
  origin: HyderabadLocation,
  destination: HyderabadLocation,
  scenarioDelta = 0,
  scenarioLabel = 'Evening Peak Sample'
): Promise<JourneyPlan> {
  const templates = buildTemplates(origin, destination);

  // Fetch all 3 corridors in parallel via OSRM with graceful Hyderabad corridor fallback
  const geomResults = await Promise.all(
    templates.map((tpl) => fetchOsrmRoute(origin, destination, tpl.waypointKeys))
  );

  const usedOsrm = geomResults.some((g) => g !== null);

  const rawRoutes: PlannedRoute[] = templates.map((tpl, idx) => {
    const osrmGeom = geomResults[idx];
    const fallbackGeom = osrmGeom ?? buildFallbackCoordinates(origin, destination, tpl.waypointKeys);
    const coords = fallbackGeom.coords;
    const distanceKm = fallbackGeom.distanceKm;

    // Average corridor congestion based on hubs + active scenario
    const hubAvg =
      tpl.waypointKeys.reduce((sum, k) => sum + WAYPOINT_HUBS[k].baseLevel, 0) /
      Math.max(1, tpl.waypointKeys.length);

    const congestionPercent = Math.min(
      94,
      Math.max(18, Math.round(hubAvg + tpl.congestionOffset + scenarioDelta * 0.7))
    );
    const level = classifyTraffic(congestionPercent);

    // Realistic urban speed curve: 42 km/h at low congestion down to 14 km/h at severe jams
    const avgSpeedKmh = Math.max(13, Math.min(44, Math.round(45 - congestionPercent * 0.34)));
    const durationMin = Math.max(7, Math.round((distanceKm / avgSpeedKmh) * 60 + (congestionPercent > 65 ? 5 : 2)));

    // Build hotspots along the route
    const hotspots: RouteHotspot[] = tpl.waypointKeys.map((k) => {
      const hub = WAYPOINT_HUBS[k];
      const hubCong = Math.min(95, Math.max(18, Math.round(hub.baseLevel + scenarioDelta * 0.6 + tpl.congestionOffset * 0.3)));
      return {
        name: hub.name,
        lat: hub.lat,
        lng: hub.lng,
        level: classifyTraffic(hubCong),
        reason: hub.reason,
      };
    });

    const extraHotspotCount = level === 'heavy' ? 2 : level === 'high' ? 1 : 0;
    const hotspotsCount = hotspots.length + extraHotspotCount;

    const busyRoads = hotspots
      .filter((h) => h.level === 'heavy' || h.level === 'high' || h.level === 'moderate')
      .map((h) => h.name);

    const forecastHours = ['7 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'];
    const curveShift = [-28, 12, -14, -10, 18, -16];
    const hourlyForecast = forecastHours.map((time, i) => {
      const c = Math.min(96, Math.max(15, congestionPercent + curveShift[i]));
      const s = Math.max(13, Math.min(45, Math.round(45 - c * 0.34)));
      const t = Math.max(6, Math.round((distanceKm / s) * 60 + 2));
      return { time, congestion: c, travelMin: t };
    });

    return {
      id: `route-${tpl.code.toLowerCase().replace(' ', '-')}`,
      code: tpl.code,
      role: 'Alternative Route 1', // reassigned after scoring
      corridorName: tpl.corridorName,
      mainRoads: tpl.mainRoads,
      distanceKm,
      durationMin,
      avgSpeedKmh,
      congestionPercent,
      level,
      hotspotsCount,
      hotspots,
      busyRoads: busyRoads.length > 0 ? busyRoads : ['Smooth flow across major junctions'],
      peakPeriod: tpl.peakPeriod,
      advantages: tpl.advantages,
      disadvantages: tpl.disadvantages,
      coordinates: coords,
      isRecommended: false,
      geometrySource: osrmGeom ? 'osrm' : 'corridor',
      hourlyForecast,
    };
  });

  // Score each route strictly from travel time + congestion (lower is better)
  const ranked = [...rawRoutes].sort(
    (a, b) => a.durationMin + a.congestionPercent * 0.28 - (b.durationMin + b.congestionPercent * 0.28)
  );
  const winner = ranked[0];
  const alt1 = ranked[1];
  const alt2 = ranked[2];

  const finalRoutes: PlannedRoute[] = rawRoutes.map((r) => {
    if (r.id === winner.id) return { ...r, isRecommended: true, role: 'Recommended Route' };
    if (r.id === alt1.id) return { ...r, isRecommended: false, role: 'Alternative Route 1' };
    return { ...r, isRecommended: false, role: 'Alternative Route 2' };
  });

  const timeSavedVsWorst = Math.max(0, alt2.durationMin - winner.durationMin);
  const congestionDiff = Math.max(0, alt2.congestionPercent - winner.congestionPercent);
  const recommendationSummary = `Recommended: ${winner.code} (${winner.corridorName}) because it offers ${winner.congestionPercent}% congestion (${winner.level}) and an estimated ${winner.durationMin} min travel time—saving about ${timeSavedVsWorst} min and ${congestionDiff}% congestion compared with ${alt2.code}. (Based on demonstration traffic data.)`;

  return {
    origin,
    destination,
    routes: finalRoutes,
    recommendedRouteId: winner.id,
    recommendationSummary,
    geometrySource: usedOsrm ? 'osrm' : 'corridor',
    calculatedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    scenarioLabel,
  };
}
