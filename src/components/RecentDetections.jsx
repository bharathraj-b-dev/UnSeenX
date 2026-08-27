import React from 'react';
import { recentDetectionsData } from '../data/dashboardData';

export default function RecentDetections({ onNavigateToHistory }) {
  // Helper for subtle risk pill style
  const getRiskBadgeClass = (risk) => {
    switch (risk) {
      case 'HIGH':
        return 'detection-risk-tag risk-tag-high';
      case 'MEDIUM':
        return 'detection-risk-tag risk-tag-medium';
      case 'LOW':
        return 'detection-risk-tag risk-tag-low';
      default:
        return 'detection-risk-tag';
    }
  };

  // Helper for object type icons
  const getObjectIcon = (type) => {
    switch (type) {
      case 'Ghost Net':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="detection-cell-icon">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        );
      case 'Pipe / Cylinder':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="detection-cell-icon">
            <rect x="2" y="6" width="20" height="12" rx="2" />
            <line x1="6" y1="6" x2="6" y2="18" />
            <line x1="18" y1="6" x2="18" y2="18" />
          </svg>
        );
      case 'Shipwreck':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="detection-cell-icon">
            <path d="M2 20a2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1" />
            <path d="M4 17l6-9 6 9H4z" />
          </svg>
        );
      case 'Other Debris':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="detection-cell-icon">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
        );
      case 'Natural Formation':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="detection-cell-icon">
            <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
          </svg>
        );
      default:
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="detection-cell-icon">
            <circle cx="12" cy="12" r="10" />
          </svg>
        );
    }
  };

  return (
    <div className="panel recent-detections-panel">
      <div className="panel-header">
        <div className="panel-title-block">
          <h2 className="panel-title">Recent Detections</h2>
          <span className="panel-subtitle">Latest verified sonar contact logs</span>
        </div>
      </div>

      <div className="detections-table-container">
        {/* Table Header */}
        <div className="detection-header-row">
          <span>Object Type</span>
          <span>Location</span>
          <span>Confidence</span>
          <span>Risk</span>
          <span style={{ textAlign: 'right' }}>Time</span>
        </div>

        {/* Rows */}
        {recentDetectionsData.map((item) => (
          <div
            key={item.id}
            className="detection-row"
            title={`${item.objectType} detected at depth ${item.depth} (${item.swathId})`}
          >
            {/* Object Type */}
            <div className="detection-cell-name">
              {getObjectIcon(item.objectType)}
              <span>{item.objectType}</span>
            </div>

            {/* Coordinates */}
            <div className="detection-cell-coord font-mono">
              {item.latitude}, {item.longitude}
            </div>

            {/* Confidence */}
            <div className="detection-cell-confidence">
              <span className="confidence-val font-mono">{item.confidence}</span>
              <div className="confidence-bar-bg">
                <div
                  className="confidence-bar-fill"
                  style={{ width: `${item.confidenceNum}%` }}
                ></div>
              </div>
            </div>

            {/* Risk Badge */}
            <div>
              <span className={getRiskBadgeClass(item.risk)}>{item.risk}</span>
            </div>

            {/* Timestamp */}
            <div className="detection-cell-time font-mono">{item.time}</div>
          </div>
        ))}
      </div>

      {/* Footer Navigation Action */}
      <div className="panel-footer-action">
        <button
          type="button"
          className="action-link-btn"
          onClick={onNavigateToHistory}
        >
          <span>View Detection History</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  );
}
