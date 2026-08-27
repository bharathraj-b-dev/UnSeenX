import React from 'react';
import { systemStatusData, systemMeta } from '../data/dashboardData';

export default function SystemStatus() {
  return (
    <footer className="system-status-strip" aria-label="System Operational Telemetry">
      <div className="status-strip-left">
        <div className="status-strip-title">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <span>SYSTEM STATUS</span>
        </div>

        <div className="status-services-list">
          {systemStatusData.map((svc) => (
            <div key={svc.name} className="status-service-item" title={svc.detail}>
              <span className="service-name">{svc.name}</span>
              <span className={`service-indicator ${svc.indicator === 'synced' ? 'sync' : ''}`}>
                <span className="service-dot"></span>
                <span>{svc.status}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="status-strip-right">
        <span>MISSION: {systemMeta.surveyVessel}</span>
        <span>•</span>
        <span>{systemMeta.sonarFrequency}</span>
      </div>
    </footer>
  );
}
