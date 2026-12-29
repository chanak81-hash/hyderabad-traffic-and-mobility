import { useCallback, useEffect, useState } from 'react';
import { AnalyticsSection } from './components/AnalyticsSection';
import { FeedbackFooterSection } from './components/FeedbackFooterSection';
import { HeroSection } from './components/HeroSection';
import { HyderabadTrafficMap } from './components/HyderabadTrafficMap';
import { Navbar } from './components/Navbar';
import { PublicTransitSection } from './components/PublicTransitSection';
import { SafetyEnvironmentSection } from './components/SafetyEnvironmentSection';
import { SmartRoutePlanner } from './components/SmartRoutePlanner';
import { TrafficMonitorSection } from './components/TrafficMonitorSection';
import { TrafficPredictionSection } from './components/TrafficPredictionSection';
import {
  FeedbackEntry,
  generateDemoSnapshot,
  INITIAL_FEEDBACK,
  TrafficLevel,
} from './data/hyderabadData';
import {
  HYDERABAD_LOCATIONS,
  JourneyPlan,
  planHyderabadJourney,
} from './data/hyderabadRouting';

const FEEDBACK_STORAGE_KEY = 'hyd_mobility_feedback_v1';

export default function App() {
  const [snapshotCount, setSnapshotCount] = useState(1);
  const [snapshot, setSnapshot] = useState(() => generateDemoSnapshot(1));
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [journey, setJourney] = useState<JourneyPlan | null>(null);
  const [selectedRouteId, setSelectedRouteId] = useState<string>('');
  const [isPlanning, setIsPlanning] = useState(false);

  const [selectedAreaId, setSelectedAreaId] = useState('hitech-city');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState<'all' | TrafficLevel>('all');

  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FeedbackEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback cleanly to starter sample suggestions if storage unavailable
    }
    return INITIAL_FEEDBACK;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbackList));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [feedbackList]);

  const runRoutePlan = useCallback(
    async (originName: string, destName: string, delta: number, label: string) => {
      const origin =
        HYDERABAD_LOCATIONS.find((l) => l.name.toLowerCase() === originName.toLowerCase()) ??
        HYDERABAD_LOCATIONS[0];
      const dest =
        HYDERABAD_LOCATIONS.find((l) => l.name.toLowerCase() === destName.toLowerCase()) ??
        HYDERABAD_LOCATIONS[1];

      setIsPlanning(true);
      const plan = await planHyderabadJourney(origin, dest, delta, label);
      setJourney(plan);
      setSelectedRouteId(plan.recommendedRouteId);
      setIsPlanning(false);
    },
    []
  );

  // Preload Charminar -> Madhapur demonstration journey on first load
  useEffect(() => {
    void runRoutePlan('Charminar', 'Madhapur', snapshot.scenarioDelta, snapshot.scenarioLabel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePlanJourney = (originName: string, destName: string) => {
    void runRoutePlan(originName, destName, snapshot.scenarioDelta, snapshot.scenarioLabel);
  };

  const handleViewRouteOnMap = (routeId: string) => {
    setSelectedRouteId(routeId);
    document.getElementById('traffic')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRefreshDemoData = () => {
    setIsRefreshing(true);
    const nextCount = snapshotCount + 1;
    window.setTimeout(() => {
      const nextSnap = generateDemoSnapshot(nextCount);
      setSnapshotCount(nextCount);
      setSnapshot(nextSnap);
      setIsRefreshing(false);
      if (journey) {
        void runRoutePlan(
          journey.origin.name,
          journey.destination.name,
          nextSnap.scenarioDelta,
          nextSnap.scenarioLabel
        );
      }
    }, 240);
  };

  const handleSubmitFeedback = (entry: Omit<FeedbackEntry, 'id' | 'submittedAt'>) => {
    const newItem: FeedbackEntry = {
      ...entry,
      id: `fb-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-IN'),
    };
    setFeedbackList((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#06101F] text-[#F1F5F9]">
      <Navbar onRefresh={handleRefreshDemoData} isRefreshing={isRefreshing} />

      <main>
        <HeroSection snapshot={snapshot} />

        <SmartRoutePlanner
          journey={journey}
          selectedRouteId={selectedRouteId}
          isPlanning={isPlanning}
          onPlanJourney={handlePlanJourney}
          onSelectRoute={setSelectedRouteId}
          onViewRouteOnMap={handleViewRouteOnMap}
        />

        <HyderabadTrafficMap
          areas={snapshot.areas}
          selectedAreaId={selectedAreaId}
          onSelectArea={setSelectedAreaId}
          journey={journey}
          selectedRouteId={selectedRouteId}
          onSelectRoute={setSelectedRouteId}
        />

        <TrafficPredictionSection
          journey={journey}
          selectedRouteId={selectedRouteId}
        />

        <TrafficMonitorSection
          areas={snapshot.areas}
          selectedAreaId={selectedAreaId}
          onSelectArea={setSelectedAreaId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterLevel={filterLevel}
          onFilterChange={setFilterLevel}
          onRefresh={handleRefreshDemoData}
          scenarioLabel={snapshot.scenarioLabel}
          generatedAt={snapshot.generatedAt}
        />

        <PublicTransitSection />

        <SafetyEnvironmentSection snapshot={snapshot} />

        <AnalyticsSection snapshot={snapshot} />

        <FeedbackFooterSection
          areas={snapshot.areas}
          feedbackList={feedbackList}
          onSubmitFeedback={handleSubmitFeedback}
        />
      </main>
    </div>
  );
}
