import React, { useState } from 'react';
import ConfidenceBar from './ConfidenceBar';
import RiskBadge from './RiskBadge';

/**
 * DetectionResult Component
 *
 * Displays the AI object detection, classification, depth estimation,
 * and environmental risk priority report.
 */
export default function DetectionResult({
  result,
  onReset,
  onExportReport
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'acoustic' | 'geospatial'
  const [downloadStatus, setDownloadStatus] = useState('');

  if (!result) return null;

  const {
    object = 'Ghost Net',
    confidence = 94.7,
    category = 'Artificial',
    risk = 'HIGH',
    estimatedDepth = 34.6,
    coordinates = {
      lat: '13.0827° N',
      lon: '80.2707° E',
      surveyZone: 'Bay of Bengal - Sector 4B'
    },
    acousticSignature = {
      frequency: '455 kHz (High-Res SSS)',
      swathRange: '75 m Port / 75 m Starboard',
      towAltitude: '8.2 m',
      acousticShadowLength: '12.4 m'
    },
    classificationDetails = {
      primaryClassification: 'Artificial Debris (Ghost Fishing Net)',
      environmentalRiskAssessment: 'Critical entanglement hazard for marine life and coral reef structures. High retrieval priority.'
    }
  } = result;

  const handleDownloadReport = (format = 'json') => {
    setDownloadStatus(`Exporting ${format.toUpperCase()}...`);
    const reportData = {
      system: 'Abyss Scan Underwater Debris Platform',
      reportId: `RPT-${Date.now().toString(36).toUpperCase()}`,
      detection: {
        object,
        confidence: `${confidence}%`,
        category,
        risk,
        estimatedDepth: `${estimatedDepth} m`,
        coordinates,
        acousticSignature
      },
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AbyssScan_Report_${object.replace(/\s+/g, '_')}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setDownloadStatus('Report Downloaded ✓');
      setTimeout(() => setDownloadStatus(''), 2500);
    }, 500);

    if (onExportReport) onExportReport(reportData);
  };

  return (
    <div className="detection-result-card" id="detection-result-panel">
      {/* Top Banner with Object Identification & Status */}
      <div className="result-header">
        <div className="result-header-left">
          <div className="detection-verified-pill">
            <span className="pill-dot" />
            <span>AI ANOMALY IDENTIFIED</span>
          </div>
          <h2 className="detected-object-title">
            <span className="object-icon">🎣</span>
            <span className="object-name" id="detected-object-name">{object}</span>
          </h2>
        </div>

        <div className="result-header-right">
          <RiskBadge risk={risk} size="lg" />
        </div>
      </div>

      {/* Primary Key Metrics 4-Column Grid */}
      <div className="key-metrics-grid">
        {/* Metric 1: Object & Classification */}
        <div className="metric-box">
          <span className="metric-title">TARGET OBJECT</span>
          <div className="metric-primary-value" id="metric-object-val">{object}</div>
          <div className="metric-sub-tag">
            <span className="category-indicator is-artificial">● {category}</span>
          </div>
        </div>

        {/* Metric 2: Confidence Score */}
        <div className="metric-box">
          <span className="metric-title">AI CONFIDENCE</span>
          <div className="metric-primary-value cyan-glow" id="metric-confidence-val">
            {typeof confidence === 'number' ? confidence.toFixed(1) : confidence}%
          </div>
          <div className="metric-sub-tag">
            <span>RT-DETR Acoustic V2</span>
          </div>
        </div>

        {/* Metric 3: Category */}
        <div className="metric-box">
          <span className="metric-title">CATEGORY</span>
          <div className="metric-primary-value text-artificial" id="metric-category-val">
            {category}
          </div>
          <div className="metric-sub-tag">
            <span>Non-Natural Debris</span>
          </div>
        </div>

        {/* Metric 4: Estimated Depth */}
        <div className="metric-box">
          <span className="metric-title">ESTIMATED DEPTH</span>
          <div className="metric-primary-value" id="metric-depth-val">
            {estimatedDepth} <span className="metric-unit">m</span>
          </div>
          <div className="metric-sub-tag">
            <span>Benthic Seabed Level</span>
          </div>
        </div>
      </div>

      {/* Confidence Bar Visualizer */}
      <div className="confidence-section-wrap">
        <ConfidenceBar confidence={confidence} height={10} />
      </div>

      {/* Detailed Telemetry Tabs */}
      <div className="result-tab-nav">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Risk &amp; Recommendation
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'acoustic' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('acoustic')}
        >
          Acoustic Profile
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'geospatial' ? 'active' : ''}`}
          onClick={() => setActiveTab('geospatial')}
        >
          Geospatial Coordinates
        </button>
      </div>

      <div className="tab-content-panel">
        {activeTab === 'overview' && (
          <div className="tab-overview">
            <div className="risk-statement-box">
              <div className="statement-header">
                <span className="statement-icon">⚠</span>
                <strong>ENVIRONMENTAL &amp; NAVIGATION THREAT ASSESSMENT:</strong>
              </div>
              <p className="statement-text">
                {classificationDetails.environmentalRiskAssessment ||
                  'Critical entanglement hazard for marine life and coral reef structures. High retrieval priority.'}
              </p>
            </div>

            <div className="threat-factors-row">
              <div className="factor-item">
                <span className="factor-label">Entanglement Hazard:</span>
                <span className="factor-value high-threat">CRITICAL</span>
              </div>
              <div className="factor-item">
                <span className="factor-label">Vessel Propeller Risk:</span>
                <span className="factor-value med-threat">MODERATE</span>
              </div>
              <div className="factor-item">
                <span className="factor-label">Recommended Action:</span>
                <span className="factor-value action-tag">ROV / Diver Recovery</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'acoustic' && (
          <div className="tab-acoustic">
            <div className="acoustic-specs-list">
              <div className="spec-row">
                <span className="spec-k">Sonar Frequency:</span>
                <span className="spec-v">{acousticSignature.frequency || '455 kHz'}</span>
              </div>
              <div className="spec-row">
                <span className="spec-k">Acoustic Shadow Length:</span>
                <span className="spec-v">{acousticSignature.acousticShadowLength || '12.4 m'}</span>
              </div>
              <div className="spec-row">
                <span className="spec-k">Swath Configuration:</span>
                <span className="spec-v">{acousticSignature.swathRange || '75 m Port / 75 m Starboard'}</span>
              </div>
              <div className="spec-row">
                <span className="spec-k">Tow Altitude:</span>
                <span className="spec-v">{acousticSignature.towAltitude || '8.2 m Above Seabed'}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'geospatial' && (
          <div className="tab-geospatial">
            <div className="geo-coords-grid">
              <div className="geo-coord-card">
                <span className="geo-label">LATITUDE</span>
                <span className="geo-val">{coordinates.lat || '13.0827° N'}</span>
              </div>
              <div className="geo-coord-card">
                <span className="geo-label">LONGITUDE</span>
                <span className="geo-val">{coordinates.lon || '80.2707° E'}</span>
              </div>
              <div className="geo-coord-card">
                <span className="geo-label">SURVEY ZONE</span>
                <span className="geo-val">{coordinates.surveyZone || 'Sector 4B (Bay of Bengal)'}</span>
              </div>
              <div className="geo-coord-card">
                <span className="geo-label">DEPTH SOUNDING</span>
                <span className="geo-val">{estimatedDepth} m</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="result-actions-footer">
        <div className="export-btn-group">
          <button
            type="button"
            className="btn-export-report"
            onClick={() => handleDownloadReport('json')}
            id="btn-export-json"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{downloadStatus || 'Export JSON Report'}</span>
          </button>
        </div>

        <button
          type="button"
          className="btn-analyze-new"
          onClick={onReset}
          id="btn-analyze-another"
        >
          <span>↻ Analyze Another Scan</span>
        </button>
      </div>
    </div>
  );
}
