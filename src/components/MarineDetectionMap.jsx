import React, { useState } from 'react';
import { mapDetectionsData } from '../data/dashboardData';

export default function MarineDetectionMap({ onNavigateToMap }) {
  // Currently inspected marker (defaults to first High-Risk detection: Ghost Net)
  const [selectedMarker, setSelectedMarker] = useState(mapDetectionsData[0]);
  const [hoveredMarker, setHoveredMarker] = useState(null);

  const activeData = hoveredMarker || selectedMarker || mapDetectionsData[0];

  const getMarkerRiskClass = (risk) => {
    switch (risk) {
      case 'HIGH':
        return 'marker-high';
      case 'MEDIUM':
        return 'marker-medium';
      case 'LOW':
        return 'marker-low';
      default:
        return 'marker-low';
    }
  };

  return (
    <div className="panel marine-map-panel">
      <div className="panel-header">
        <div className="panel-title-block">
          <h2 className="panel-title">Marine Detection Map</h2>
          <span className="panel-subtitle">Spatial distribution of detected anomalies</span>
        </div>
        <div className="font-mono text-dim" style={{ fontSize: '10.5px' }}>
          SECTOR: 13.08°N / 80.27°E
        </div>
      </div>

      <div className="gis-map-container" aria-label="Marine GIS Survey Preview Map">
        <div className="gis-map-canvas">
          {/* Spatial Grid Overlay */}
          <div className="gis-grid-overlay"></div>

          {/* SVG Vector Coastline & Bathymetry Contours */}
          <svg className="gis-coastline-svg" viewBox="0 0 400 240" preserveAspectRatio="none">
            <defs>
              {/* Bathymetric depth shading */}
              <linearGradient id="bathy-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0B1B38" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#071326" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#040913" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Continental Shelf Contour */}
            <path
              d="M -10 250 L -10 40 Q 60 80 110 50 T 190 90 T 260 40 T 410 80 L 410 250 Z"
              fill="url(#bathy-gradient)"
              opacity="0.6"
            />

            {/* Bathymetric Depth Isoline 1 (-20m) */}
            <path
              d="M 0 60 Q 70 100 130 75 T 210 110 T 290 65 T 400 105"
              fill="none"
              stroke="#1E3A5F"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text x="350" y="98" fill="#4B6B94" fontSize="7.5" fontFamily="monospace">
              -20m
            </text>

            {/* Bathymetric Depth Isoline 2 (-35m) */}
            <path
              d="M 0 140 Q 80 170 150 145 T 240 180 T 330 135 T 400 170"
              fill="none"
              stroke="#1E3A5F"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text x="350" y="163" fill="#4B6B94" fontSize="7.5" fontFamily="monospace">
              -35m
            </text>

            {/* Coastline Polygon (West / Left side) */}
            <path
              d="M 0 0 L 45 0 Q 35 60 55 120 T 30 200 T 50 240 L 0 240 Z"
              fill="#0F1D33"
              stroke="#2B466D"
              strokeWidth="1.5"
            />
            <text x="8" y="24" fill="#6482A6" fontSize="8" fontWeight="600" letterSpacing="0.08em">
              COASTLINE
            </text>

            {/* Swath Sonar Survey Track Lines */}
            <line x1="80" y1="50" x2="360" y2="50" stroke="#06B6D4" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="6 3" />
            <line x1="80" y1="100" x2="360" y2="100" stroke="#06B6D4" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="6 3" />
            <line x1="80" y1="150" x2="360" y2="150" stroke="#06B6D4" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="6 3" />
            <line x1="80" y1="200" x2="360" y2="200" stroke="#06B6D4" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="6 3" />
          </svg>

          {/* Survey Area Zone Perimeter */}
          <div className="survey-corridor">
            <span className="survey-label">SURVEY BOUNDARY • COROMANDEL 04B</span>
          </div>

          {/* Interactive GIS Anomaly Detection Markers */}
          {mapDetectionsData.map((item) => {
            const isSelected = activeData.id === item.id;
            const riskClass = getMarkerRiskClass(item.risk);

            return (
              <div
                key={item.id}
                className={`map-marker ${riskClass} ${isSelected ? 'active' : ''}`}
                style={{
                  left: `${item.xPercent}%`,
                  top: `${item.yPercent}%`
                }}
                onClick={() => setSelectedMarker(item)}
                onMouseEnter={() => setHoveredMarker(item)}
                onMouseLeave={() => setHoveredMarker(null)}
                title={`${item.objectType} (${item.risk} Risk, ${item.confidence})`}
              >
                <div className="marker-ring"></div>
                <div className="marker-inner"></div>
              </div>
            );
          })}

          {/* Detailed Inspector Card (Interactive Floating GIS HUD) */}
          {activeData && (
            <div className="map-inspector-card">
              <div className="inspector-header">
                <span className="inspector-title">{activeData.objectType}</span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '9.5px',
                    fontWeight: 700,
                    color:
                      activeData.risk === 'HIGH'
                        ? '#EF4444'
                        : activeData.risk === 'MEDIUM'
                        ? '#F59E0B'
                        : '#10B981'
                  }}
                >
                  {activeData.risk} RISK
                </span>
              </div>

              <div className="inspector-row">
                <span>Confidence:</span>
                <span className="inspector-value font-mono">{activeData.confidence}</span>
              </div>

              <div className="inspector-row">
                <span>Latitude:</span>
                <span className="inspector-value font-mono">{activeData.latitude}</span>
              </div>

              <div className="inspector-row">
                <span>Longitude:</span>
                <span className="inspector-value font-mono">{activeData.longitude}</span>
              </div>

              {activeData.depth && (
                <div className="inspector-row">
                  <span>Depth:</span>
                  <span className="inspector-value font-mono">{activeData.depth}</span>
                </div>
              )}
            </div>
          )}

          {/* GIS Metric Scale Bar */}
          <div className="gis-scale-bar">
            <div className="scale-line"></div>
            <span>500 m</span>
          </div>
        </div>
      </div>

      {/* Action to View Full Map */}
      <div className="panel-footer-action">
        <button
          type="button"
          className="action-link-btn"
          onClick={onNavigateToMap}
        >
          <span>View Full Map</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  );
}
