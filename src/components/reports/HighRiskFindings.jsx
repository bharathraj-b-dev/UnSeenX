import React from 'react';

/**
 * HighRiskFindings Component
 * 
 * Lists high-risk anomalies identified in the report with confidence metrics,
 * bathymetric coordinates, depth estimation, and a "View Detection →" forward link.
 */
export default function HighRiskFindings({ findings = [], onSelectDetection }) {
  if (!findings || findings.length === 0) {
    return (
      <div className="reports-high-risk-wrapper">
        <div className="reports-section-subtitle">
          <span>High-Risk Findings</span>
        </div>
        <div className="reports-empty-findings-box">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>No critical high-priority environmental or navigational hazards logged.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-high-risk-wrapper">
      <div className="reports-section-subtitle">
        <span>High-Risk Findings ({findings.length})</span>
      </div>

      <div className="reports-findings-list">
        {findings.map((item, idx) => (
          <div key={item.id || idx} className="reports-finding-card">
            <div className="finding-card-header">
              <div className="finding-title-group">
                <span className="finding-indicator-dot" />
                <h4 className="finding-object-type">{item.objectType}</h4>
                {item.id && <span className="finding-id-tag font-mono">{item.id}</span>}
              </div>
              <span className="reports-risk-badge risk-high font-mono">
                {item.priority || 'HIGH'}
              </span>
            </div>

            <div className="finding-metrics-grid">
              <div className="finding-metric-item">
                <span className="finding-metric-label">Confidence:</span>
                <span className="finding-metric-val font-mono">{item.confidence}</span>
              </div>
              <div className="finding-metric-item">
                <span className="finding-metric-label">Coordinates:</span>
                <span className="finding-metric-val font-mono">{item.coordinates}</span>
              </div>
              <div className="finding-metric-item">
                <span className="finding-metric-label">Depth:</span>
                <span className="finding-metric-val font-mono">{item.depth}</span>
              </div>
              <div className="finding-metric-item">
                <span className="finding-metric-label">Dimensions:</span>
                <span className="finding-metric-val">{item.dimensions || 'N/A'}</span>
              </div>
            </div>

            {item.hazard && (
              <p className="finding-hazard-desc">
                <strong style={{ color: 'var(--text-muted)' }}>Hazard Assessment: </strong>
                {item.hazard}
              </p>
            )}

            <div className="finding-action-row">
              <button
                type="button"
                className="finding-view-btn"
                onClick={() => onSelectDetection && onSelectDetection(item)}
                title="Inspect in Detection Details"
              >
                <span>View Detection</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
