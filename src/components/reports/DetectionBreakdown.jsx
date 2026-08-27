import React from 'react';

/**
 * DetectionBreakdown Component
 * 
 * Shows a structured table of detected object categories, counts,
 * and maximum severity classifications for a selected report.
 */
export default function DetectionBreakdown({ breakdown = [] }) {
  const getRiskBadgeClass = (risk) => {
    switch (risk?.toUpperCase()) {
      case 'HIGH':
        return 'reports-risk-badge risk-high';
      case 'MEDIUM':
        return 'reports-risk-badge risk-medium';
      case 'LOW':
        return 'reports-risk-badge risk-low';
      default:
        return 'reports-risk-badge';
    }
  };

  const getObjectIcon = (type) => {
    switch (type) {
      case 'Ghost Net':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        );
      case 'Pipe / Cylinder':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <rect x="2" y="6" width="20" height="12" rx="2" />
            <line x1="6" y1="6" x2="6" y2="18" />
            <line x1="18" y1="6" x2="18" y2="18" />
          </svg>
        );
      case 'Shipwreck':
      case 'Shipwreck Fragment':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <path d="M2 20a2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1" />
            <path d="M4 17l6-9 6 9H4z" />
          </svg>
        );
      case 'Synthetic Container':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="21" x2="9" y2="9" />
          </svg>
        );
      case 'Submerged Cable Line':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        );
      case 'Natural Formation':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
          </svg>
        );
      default:
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="breakdown-icon">
            <circle cx="12" cy="12" r="10" />
          </svg>
        );
    }
  };

  return (
    <div className="reports-breakdown-wrapper">
      <div className="reports-section-subtitle">
        <span>Detection Breakdown</span>
      </div>
      <div className="reports-breakdown-table-container">
        <table className="reports-breakdown-table">
          <thead>
            <tr>
              <th style={{ width: '50%' }}>Object Type</th>
              <th style={{ width: '25%', textAlign: 'center' }}>Count</th>
              <th style={{ width: '25%', textAlign: 'right' }}>Highest Risk</th>
            </tr>
          </thead>
          <tbody>
            {breakdown.map((item, idx) => (
              <tr key={idx}>
                <td>
                  <div className="breakdown-type-cell">
                    {getObjectIcon(item.objectType)}
                    <span>{item.objectType}</span>
                  </div>
                </td>
                <td style={{ textAlign: 'center' }} className="font-mono">
                  {item.count}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span className={getRiskBadgeClass(item.highestRisk)}>
                    {item.highestRisk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
