import React from 'react';
import OperationalKPIs from '../components/OperationalKPIs';
import DetectionActivity from '../components/DetectionActivity';
import RiskOverview from '../components/RiskOverview';
import RecentDetections from '../components/RecentDetections';
import MarineDetectionMap from '../components/MarineDetectionMap';

export default function Dashboard({ setActiveTab }) {
  const handleNavigateToHistory = () => {
    setActiveTab('detection-history');
  };

  const handleNavigateToMap = () => {
    setActiveTab('marine-map');
  };

  return (
    <div className="dashboard-scroll-area">
      {/* 1. Primary Operational KPIs (Scans, Anomalies, High-Risk Detections) */}
      <OperationalKPIs />

      {/* 2. Main Analytics Grid (Detection Activity & Risk Severity Distribution) */}
      <section className="analytics-grid" aria-label="Anomaly Analytics">
        <DetectionActivity />
        <RiskOverview />
      </section>

      {/* 3. Lower Content Grid (Recent Detection Records & Marine Detection Map Preview) */}
      <section className="lower-content-grid" aria-label="Recent Detections and Geospatial Distribution">
        <RecentDetections onNavigateToHistory={handleNavigateToHistory} />
        <MarineDetectionMap onNavigateToMap={handleNavigateToMap} />
      </section>
    </div>
  );
}
