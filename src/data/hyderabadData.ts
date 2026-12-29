export type TrafficLevel = 'low' | 'moderate' | 'high' | 'heavy';

export interface AreaTrafficData {
  id: string;
  name: string;
  zone: string;
  lat: number;
  lng: number;
  level: TrafficLevel;
  congestionPercent: number;
  avgSpeedKmh: number;
  vehiclesPerHour: number;
  aqi: number;
  peakHours: string;
  keyCorridor: string;
  transitAccess: string;
  note: string;
  travelTip: string;
  baseCongestion: number;
  baseSpeed: number;
  baseVehicles: number;
  baseAqi: number;
}

export interface HourlyTrendPoint {
  time: string;
  congestion: number;
  speed: number;
  vehiclesK: number;
}

export interface VehicleTypePoint {
  name: string;
  share: number;
  color: string;
}

export interface PublicTransitUsagePoint {
  mode: string;
  ridersK: number;
  color: string;
}

export interface DashboardSnapshot {
  areas: AreaTrafficData[];
  totalVehicles: number;
  avgCongestion: number;
  avgSpeed: number;
  majorHotspots: number;
  cityAqi: number;
  pm25: number;
  pm10: number;
  hourlyTrend: HourlyTrendPoint[];
  vehicleTypes: VehicleTypePoint[];
  transitUsage: PublicTransitUsagePoint[];
  generatedAt: string;
  scenarioLabel: string;
  scenarioDelta: number;
  snapshotNumber: number;
}

export interface PublicTransportInfo {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  stats: { label: string; value: string }[];
  highlights: string[];
  accent: 'cyan' | 'orange';
}

export interface SafetyRule {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FeedbackEntry {
  id: string;
  name: string;
  area: string;
  category: string;
  message: string;
  submittedAt: string;
}

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hyderabad_hero_traffic_1798533307575.jpg',
  metro: '/src/assets/images/hyderabad_metro_transit_1798533307918.jpg',
  evBus: '/src/assets/images/hyderabad_ev_mobility_1798533309581.jpg',
  necklaceRoad: '/src/assets/images/hyderabad_necklace_road_1798533308989.jpg',
};

const BASE_AREAS: Omit<
  AreaTrafficData,
  'level' | 'congestionPercent' | 'avgSpeedKmh' | 'vehiclesPerHour' | 'aqi' | 'note'
>[] = [
  {
    id: 'hitech-city',
    name: 'Hitech City',
    zone: 'West Corridor',
    lat: 17.4435,
    lng: 78.3772,
    peakHours: '8:30 AM – 11:00 AM, 5:30 PM – 8:30 PM',
    keyCorridor: 'Cyber Towers & Mindspace Junction',
    transitAccess: 'Blue Line Metro (Hitec City, Raidurg) · EV Shuttle',
    travelTip: 'Use the Blue Line Metro from Ameerpet or take Durgam Cheruvu Cable Bridge during non-peak windows.',
    baseCongestion: 78,
    baseSpeed: 18,
    baseVehicles: 9840,
    baseAqi: 108,
  },
  {
    id: 'madhapur',
    name: 'Madhapur',
    zone: 'West Corridor',
    lat: 17.4483,
    lng: 78.3915,
    peakHours: '9:00 AM – 11:30 AM, 6:00 PM – 9:00 PM',
    keyCorridor: 'Ayyappa Society & Kavuri Hills Road',
    transitAccess: 'Blue Line Metro (Madhapur, Durgam Cheruvu)',
    travelTip: 'Avoid Ayyappa Society cross-roads around office exit hours; share rides or board at Durgam Cheruvu station.',
    baseCongestion: 68,
    baseSpeed: 21,
    baseVehicles: 8620,
    baseAqi: 112,
  },
  {
    id: 'gachibowli',
    name: 'Gachibowli',
    zone: 'Financial District',
    lat: 17.4401,
    lng: 78.3489,
    peakHours: '8:30 AM – 10:45 AM, 5:45 PM – 8:15 PM',
    keyCorridor: 'Gachibowli Flyover & ORR Entry',
    transitAccess: 'TSRTC Airport Shuttle · IT Corridor EV Buses',
    travelTip: 'Keep right on the flyover for Outer Ring Road access and yield carefully near Biodiversity Circle.',
    baseCongestion: 50,
    baseSpeed: 29,
    baseVehicles: 7950,
    baseAqi: 94,
  },
  {
    id: 'kukatpally',
    name: 'Kukatpally',
    zone: 'North-West',
    lat: 17.4948,
    lng: 78.3996,
    peakHours: '8:00 AM – 10:30 AM, 5:30 PM – 8:30 PM',
    keyCorridor: 'NH-65 (Mumbai Highway) & JNTU Junction',
    transitAccess: 'Red Line Metro (KPHB, Kukatpally) · TSRTC 10H',
    travelTip: 'Metro trains on the Red Line bypass NH-65 signal queues completely for fast trips toward Ameerpet.',
    baseCongestion: 64,
    baseSpeed: 23,
    baseVehicles: 9120,
    baseAqi: 124,
  },
  {
    id: 'ameerpet',
    name: 'Ameerpet',
    zone: 'Central Hub',
    lat: 17.4375,
    lng: 78.4482,
    peakHours: '9:00 AM – 12:00 PM, 5:00 PM – 8:45 PM',
    keyCorridor: 'Ameerpet Interchange & Panjagutta Flyover',
    transitAccess: 'Red & Blue Metro Interchange · MMTS Nearby',
    travelTip: 'Always use the foot overbridges and pedestrian zebra crossings around the busy metro interchange.',
    baseCongestion: 82,
    baseSpeed: 16,
    baseVehicles: 10350,
    baseAqi: 132,
  },
  {
    id: 'secunderabad',
    name: 'Secunderabad',
    zone: 'North-East Hub',
    lat: 17.4399,
    lng: 78.4983,
    peakHours: '8:15 AM – 11:00 AM, 5:15 PM – 8:30 PM',
    keyCorridor: 'Paradise Circle & Railway Station Road',
    transitAccess: 'Blue & Green Metro · MMTS · Major Rail Terminal',
    travelTip: 'Use the Metro interchange at Parade Ground when transferring between Secunderabad and Begumpet.',
    baseCongestion: 44,
    baseSpeed: 31,
    baseVehicles: 7680,
    baseAqi: 101,
  },
  {
    id: 'charminar',
    name: 'Charminar',
    zone: 'Old City',
    lat: 17.3616,
    lng: 78.4747,
    peakHours: '11:00 AM – 2:00 PM, 5:00 PM – 9:30 PM',
    keyCorridor: 'Laad Bazaar, Madina & Nayapul Approach',
    transitAccess: 'TSRTC Heritage Buses · E-Autos · MGBS Nearby',
    travelTip: 'Park outside the pedestrian zone near Charminar and explore the historic lanes safely on foot.',
    baseCongestion: 58,
    baseSpeed: 19,
    baseVehicles: 6140,
    baseAqi: 118,
  },
  {
    id: 'mehdipatnam',
    name: 'Mehdipatnam',
    zone: 'South-West',
    lat: 17.395,
    lng: 78.44,
    peakHours: '8:30 AM – 11:00 AM, 5:30 PM – 8:30 PM',
    keyCorridor: 'PVNR Expressway Entry & Rethibowli',
    transitAccess: 'TSRTC Hub (216, 113) · PVNR Airport Corridor',
    travelTip: 'Use the dedicated bus bays carefully and check overhead signage before entering the PVNR Expressway.',
    baseCongestion: 32,
    baseSpeed: 36,
    baseVehicles: 5920,
    baseAqi: 86,
  },
];

const SCENARIOS = [
  { label: 'Evening Peak Sample', delta: 0 },
  { label: 'Mid-Morning Balanced Flow', delta: -14 },
  { label: 'Rainy Rush Hour Simulation', delta: 11 },
  { label: 'Sunday Calm Mobility', delta: -24 },
];

export function classifyTraffic(congestion: number): TrafficLevel {
  if (congestion >= 75) return 'heavy';
  if (congestion >= 58) return 'high';
  if (congestion >= 38) return 'moderate';
  return 'low';
}

function getAreaNote(level: TrafficLevel, corridor: string): string {
  if (level === 'heavy') return `Severe queues reported near ${corridor} (demo simulation).`;
  if (level === 'high') return `Slow-moving traffic building up around ${corridor}.`;
  if (level === 'moderate') return `Steady traffic flow with short signal waits at ${corridor}.`;
  return `Smooth vehicle movement along ${corridor} with minimal delays.`;
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function generateDemoSnapshot(snapshotNumber = 1): DashboardSnapshot {
  const scenario = SCENARIOS[(snapshotNumber - 1) % SCENARIOS.length];

  const areas: AreaTrafficData[] = BASE_AREAS.map((base, idx) => {
    const jitter = Math.round((pseudoRandom(snapshotNumber * 17 + idx * 31) - 0.5) * 16);
    const congestionPercent = Math.min(95, Math.max(18, base.baseCongestion + scenario.delta + jitter));
    const speedFactor = 1 - (congestionPercent - base.baseCongestion) * 0.009;
    const avgSpeedKmh = Math.min(54, Math.max(11, Math.round(base.baseSpeed * speedFactor)));
    const vehiclesFactor = 0.85 + congestionPercent / 180;
    const vehiclesPerHour = Math.round((base.baseVehicles * vehiclesFactor) / 10) * 10;
    const aqi = Math.min(185, Math.max(58, Math.round(base.baseAqi + (congestionPercent - base.baseCongestion) * 0.7)));
    const level = classifyTraffic(congestionPercent);

    return {
      ...base,
      congestionPercent,
      avgSpeedKmh,
      vehiclesPerHour,
      aqi,
      level,
      note: getAreaNote(level, base.keyCorridor),
    };
  });

  const totalVehicles = areas.reduce((sum, a) => sum + a.vehiclesPerHour, 0) * 14;
  const avgCongestion = Math.round(areas.reduce((sum, a) => sum + a.congestionPercent, 0) / areas.length);
  const avgSpeed = Math.round(areas.reduce((sum, a) => sum + a.avgSpeedKmh, 0) / areas.length);
  const majorHotspots = areas.filter((a) => a.level === 'heavy' || a.level === 'high').length;
  const cityAqi = Math.round(areas.reduce((sum, a) => sum + a.aqi, 0) / areas.length);
  const pm25 = Math.round(cityAqi * 0.44);
  const pm10 = Math.round(cityAqi * 0.78);

  const hourCurve = [
    { time: '6 AM', base: 24, speed: 46, vol: 34 },
    { time: '8 AM', base: 58, speed: 29, vol: 76 },
    { time: '10 AM', base: 76, speed: 20, vol: 98 },
    { time: '12 PM', base: 52, speed: 31, vol: 68 },
    { time: '2 PM', base: 49, speed: 33, vol: 64 },
    { time: '4 PM', base: 61, speed: 26, vol: 81 },
    { time: '6 PM', base: 84, speed: 17, vol: 112 },
    { time: '8 PM', base: 71, speed: 22, vol: 94 },
    { time: '10 PM', base: 36, speed: 40, vol: 48 },
  ];

  const hourlyTrend: HourlyTrendPoint[] = hourCurve.map((pt, idx) => {
    const shift = Math.round(scenario.delta * 0.65 + (pseudoRandom(snapshotNumber * 11 + idx * 7) - 0.5) * 10);
    const congestion = Math.min(96, Math.max(15, pt.base + shift));
    const speed = Math.min(55, Math.max(12, Math.round(pt.speed - shift * 0.25)));
    const vehiclesK = Math.max(22, Math.round(pt.vol + shift * 0.5));
    return { time: pt.time, congestion, speed, vehiclesK };
  });

  const vehicleTypes: VehicleTypePoint[] = [
    { name: 'Two-Wheelers', share: 48, color: '#22D3EE' },
    { name: 'Private Cars', share: 25, color: '#FB923C' },
    { name: 'Auto-Rickshaws', share: 13, color: '#FACC15' },
    { name: 'TSRTC & EV Buses', share: 8, color: '#22C55E' },
    { name: 'Commercial Trucks', share: 6, color: '#94A3B8' },
  ];

  const transitUsage: PublicTransitUsagePoint[] = [
    { mode: 'TSRTC Buses', ridersK: 1480 + (snapshotNumber % 3) * 45, color: '#FB923C' },
    { mode: 'Hyderabad Metro', ridersK: 495 + (snapshotNumber % 4) * 20, color: '#22D3EE' },
    { mode: 'Auto-Rickshaws', ridersK: 340 + (snapshotNumber % 3) * 15, color: '#FACC15' },
    { mode: 'EV Shuttles', ridersK: 112 + (snapshotNumber % 3) * 12, color: '#22C55E' },
    { mode: 'MMTS Trains', ridersK: 86 + (snapshotNumber % 2) * 8, color: '#60A5FA' },
  ];

  const now = new Date();
  const generatedAt = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return {
    areas,
    totalVehicles,
    avgCongestion,
    avgSpeed,
    majorHotspots,
    cityAqi,
    pm25,
    pm10,
    hourlyTrend,
    vehicleTypes,
    transitUsage,
    generatedAt,
    scenarioLabel: scenario.label,
    scenarioDelta: scenario.delta,
    snapshotNumber,
  };
}

export const PUBLIC_TRANSPORT_MODES: PublicTransportInfo[] = [
  {
    id: 'metro',
    name: 'Hyderabad Metro Rail',
    subtitle: 'Elevated rapid transit network',
    summary: 'Air-conditioned electric trains running above city traffic across Red, Blue, and Green lines.',
    stats: [
      { label: 'Network Length', value: '69 km' },
      { label: 'Stations', value: '57' },
    ],
    highlights: [
      'Direct interchange at Ameerpet, Parade Ground, and MG Bus Station',
      'Solar-powered station rooftops supporting clean energy goals',
    ],
    accent: 'cyan',
  },
  {
    id: 'tsrtc',
    name: 'TSRTC Buses',
    subtitle: 'City-wide road transport backbone',
    summary: 'Extensive ordinary, Metro Express, Pushpak Airport Shuttle, and electric bus fleet connecting every neighborhood.',
    stats: [
      { label: 'City Routes', value: '2,800+ trips' },
      { label: 'Daily Riders', value: '~1.5M demo' },
    ],
    highlights: [
      'Affordable fares connecting students to schools and colleges',
      'Dedicated Pushpak AC buses linking RGIA Airport to city hubs',
    ],
    accent: 'orange',
  },
  {
    id: 'mmts',
    name: 'MMTS Trains',
    subtitle: 'Suburban commuter rail service',
    summary: 'Multi-Modal Transport System linking Lingampally, Secunderabad, Falaknuma, and Nampally.',
    stats: [
      { label: 'Rail Network', value: '50+ km' },
      { label: 'Core Hubs', value: 'Secunderabad & Falaknuma' },
    ],
    highlights: [
      'Very low ticket cost for long-distance daily commuters',
      'Zero road traffic delays during monsoon or peak hours',
    ],
    accent: 'cyan',
  },
  {
    id: 'autos',
    name: 'Auto-Rickshaws',
    subtitle: 'Last-mile neighborhood mobility',
    summary: 'Agile three-wheelers bridging the short gap between Metro stations, bus stops, and residential lanes.',
    stats: [
      { label: 'Best Role', value: 'Last-Mile' },
      { label: 'Green Shift', value: 'LPG & E-Autos' },
    ],
    highlights: [
      'Shared autos keep fares affordable on popular feeder roads',
      'Growing fleet of electric autos cutting noise and smoke',
    ],
    accent: 'orange',
  },
  {
    id: 'ev',
    name: 'Electric Vehicles (EVs)',
    subtitle: 'Zero-tailpipe urban future',
    summary: 'Battery-powered buses, e-scooters, e-autos, and private EV cars reducing carbon emissions across Telangana.',
    stats: [
      { label: 'Tailpipe Smoke', value: 'Zero' },
      { label: 'Grid Growth', value: 'Expanding Chargers' },
    ],
    highlights: [
      'Charging hubs increasing across Hitech City, Gachibowli, and Metro lots',
      'Quieter streets and lower fuel cost per kilometer traveled',
    ],
    accent: 'cyan',
  },
];

export const SAFETY_RULES: SafetyRule[] = [
  {
    id: 'helmet',
    title: 'Always Wear Helmets',
    summary: 'Protect your head on every two-wheeler ride.',
    detail: 'Both the rider and the pillion passenger should wear a properly strapped ISI-marked helmet—even for short trips near home.',
  },
  {
    id: 'signals',
    title: 'Follow Traffic Signals',
    summary: 'Red means stop, amber means prepare, green means go.',
    detail: 'Wait behind the stop line so pedestrians can safely use the zebra crossing at junctions like Ameerpet and Paradise.',
  },
  {
    id: 'seatbelt',
    title: 'Wear Seat Belts',
    summary: 'Buckle up in both front and rear seats.',
    detail: 'Seat belts prevent serious injury during sudden braking and help airbags protect passengers effectively.',
  },
  {
    id: 'mobile',
    title: 'Avoid Mobile Phones',
    summary: 'Eyes on the road, never on a screen.',
    detail: 'Reading one text message while riding takes your eyes off traffic for 5 seconds—enough to miss a sudden stop ahead.',
  },
  {
    id: 'speed',
    title: 'Follow Speed Limits',
    summary: 'Slower speeds save lives inside city zones.',
    detail: 'School zones and busy market streets around Charminar and Kukatpally require extra care and gentle braking speeds.',
  },
  {
    id: 'emergency',
    title: 'Give Way to Emergency Vehicles',
    summary: 'Clear a lane immediately for ambulances and fire engines.',
    detail: 'Calmly move to the left side when you hear a siren. Every second saved can protect a patient’s life.',
  },
];

export const SAFETY_TIPS: string[] = [
  'Cross roads only at zebra crossings or foot overbridges, and make eye contact with stopping drivers before stepping forward.',
  'During Hyderabad monsoon showers, double your following distance because wet asphalt and oil patches increase braking distance.',
  'Wear bright or reflective gear when cycling or walking near Necklace Road, KBR Park, or school bus stops after sunset.',
  'Never overtake a TSRTC bus from its left blind spot—passengers often step off or turn near bus bays.',
  'Check tire pressure, horn, indicators, and headlights once every week to keep your family vehicle safe and fuel-efficient.',
  'If waiting at a red light longer than 45 seconds, switch off the engine to save fuel and cut neighborhood air pollution.',
];

export const INITIAL_FEEDBACK: FeedbackEntry[] = [
  {
    id: 'fb-1',
    name: 'Ananya Reddy',
    area: 'Madhapur',
    category: 'Road Safety',
    message: 'Adding brighter LED zebra crossings outside schools near Kavuri Hills will help students cross safely.',
    submittedAt: 'Sample suggestion',
  },
  {
    id: 'fb-2',
    name: 'Karthik Rao',
    area: 'Secunderabad',
    category: 'Public Transport',
    message: 'More electric feeder autos right outside Parade Ground station would make last-mile trips much easier.',
    submittedAt: 'Sample suggestion',
  },
];

export function getTrafficStyles(level: TrafficLevel) {
  switch (level) {
    case 'low':
      return {
        label: 'Low Traffic',
        shortLabel: 'Low',
        hex: '#22C55E',
        textClass: 'text-emerald-400',
        bgSoft: 'bg-emerald-500/12',
        borderSoft: 'border-emerald-500/30',
        barColor: 'bg-emerald-400',
      };
    case 'moderate':
      return {
        label: 'Moderate Traffic',
        shortLabel: 'Moderate',
        hex: '#FACC15',
        textClass: 'text-amber-300',
        bgSoft: 'bg-amber-400/12',
        borderSoft: 'border-amber-400/30',
        barColor: 'bg-amber-300',
      };
    case 'high':
      return {
        label: 'High Traffic',
        shortLabel: 'High',
        hex: '#FB923C',
        textClass: 'text-orange-400',
        bgSoft: 'bg-orange-500/12',
        borderSoft: 'border-orange-500/30',
        barColor: 'bg-orange-400',
      };
    case 'heavy':
      return {
        label: 'Heavy Traffic',
        shortLabel: 'Heavy',
        hex: '#EF4444',
        textClass: 'text-red-400',
        bgSoft: 'bg-red-500/12',
        borderSoft: 'border-red-500/30',
        barColor: 'bg-red-400',
      };
  }
}

export function getAqiCategory(aqi: number) {
  if (aqi <= 50) return { label: 'Good', color: 'text-emerald-400', desc: 'Clean air ideal for outdoor play and cycling.' };
  if (aqi <= 100) return { label: 'Satisfactory', color: 'text-cyan-300', desc: 'Acceptable air quality for most citizens.' };
  if (aqi <= 150) return { label: 'Moderate', color: 'text-amber-300', desc: 'Sensitive groups should prefer shaded routes and public transit.' };
  return { label: 'Poor', color: 'text-orange-400', desc: 'High vehicle dust & emissions; masks help near heavy junctions.' };
}
