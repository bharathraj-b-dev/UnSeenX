import React, { useState } from 'react';
import { riskDistributionData } from '../data/dashboardData';

export default function RiskOverview() {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const { totalDetections, categories, title, subtitle } = riskDistributionData;

  // Donut chart math
  const radius = 52;
  const circumference = 2 * Math.PI * radius; // ~326.72

  // Compute strokeDasharray and strokeDashoffset for each segment
  let accumulatedPercent = 0;
  const segments = categories.map((cat) => {
    const strokeDasharray = `${(cat.percentage / 100) * circumference} ${circumference}`;
    const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
    accumulatedPercent += cat.percentage;
    return {
      ...cat,
      strokeDasharray,
      strokeDashoffset
    };
  });

  return (
    <div className="panel risk-overview-panel">
      <div className="panel-header">
        <div className="panel-title-block">
          <h2 className="panel-title">{title}</h2>
          <span className="panel-subtitle">{subtitle}</span>
        </div>
      </div>

      <div className="risk-content-layout">
        {/* SVG Precision Donut Chart */}
        <div className="donut-chart-wrapper">
          <svg className="donut-svg" viewBox="0 0 140 140">
            {/* Background Track Circle */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke="#0D1525"
              strokeWidth="18"
            />

            {/* Render Category Arcs */}
            {segments.map((seg) => {
              const isHovered = hoveredCategory === seg.level;
              return (
                <circle
                  key={seg.level}
                  cx="70"
                  cy="70"
                  r={radius}
                  className="donut-segment"
                  stroke={seg.color}
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  style={{
                    opacity: hoveredCategory && !isHovered ? 0.45 : 1,
                    strokeWidth: isHovered ? 21 : 18
                  }}
                  onMouseEnter={() => setHoveredCategory(seg.level)}
                  onMouseLeave={() => setHoveredCategory(null)}
                />
              );
            })}
          </svg>

          {/* Central Metric Indicator */}
          <div className="donut-center-info">
            <span className="donut-total-num font-mono">
              {hoveredCategory
                ? categories.find((c) => c.level === hoveredCategory)?.count
                : totalDetections}
            </span>
            <span className="donut-total-label">
              {hoveredCategory
                ? `${hoveredCategory} RISK`
                : 'TOTAL DETECTIONS'}
            </span>
          </div>
        </div>

        {/* Risk Distribution Breakdown Legend */}
        <div className="risk-legend-list">
          {categories.map((cat) => {
            const isHovered = hoveredCategory === cat.level;
            return (
              <div
                key={cat.level}
                className="risk-legend-item"
                style={{
                  borderColor: isHovered ? cat.color : undefined,
                  backgroundColor: isHovered ? 'var(--bg-panel-hover)' : undefined
                }}
                onMouseEnter={() => setHoveredCategory(cat.level)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div className="risk-legend-left">
                  <span
                    className="risk-color-dot"
                    style={{ backgroundColor: cat.color }}
                  ></span>
                  <span className="risk-level-title">{cat.label}</span>
                </div>

                <div className="risk-legend-right">
                  <span className="risk-count-sub font-mono">
                    {cat.count} obj
                  </span>
                  <span className="risk-pct-badge font-mono" style={{ color: cat.color }}>
                    {cat.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
