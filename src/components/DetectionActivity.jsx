import React, { useState } from 'react';
import { detectionActivityData } from '../data/dashboardData';

export default function DetectionActivity() {
  const [hoveredDay, setHoveredDay] = useState(null);
  const days = detectionActivityData.days;

  // Chart coordinate calculations
  const svgWidth = 540;
  const svgHeight = 180;
  const paddingLeft = 36;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = svgWidth - paddingLeft - paddingRight;
  const chartHeight = svgHeight - paddingTop - paddingBottom;

  const maxVal = 70; // Y max limit
  const minVal = 0;

  const getX = (index) => paddingLeft + (index / (days.length - 1)) * chartWidth;
  const getY = (val) => paddingTop + chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight;

  // Generate SVG path for line
  const points = days.map((d, i) => `${getX(i)},${getY(d.detections)}`);
  const pathD = `M ${points.join(' L ')}`;

  // Generate SVG area fill path
  const areaD = `${pathD} L ${getX(days.length - 1)},${paddingTop + chartHeight} L ${getX(0)},${paddingTop + chartHeight} Z`;

  // Grid levels for Y axis (0, 20, 40, 60)
  const yTicks = [20, 40, 60];

  return (
    <div className="panel detection-activity-panel">
      <div className="panel-header">
        <div className="panel-title-block">
          <h2 className="panel-title">{detectionActivityData.title}</h2>
          <span className="panel-subtitle">{detectionActivityData.subtitle}</span>
        </div>
        <div className="font-mono text-dim" style={{ fontSize: '11px' }}>
          7D SUM: <strong style={{ color: 'var(--text-white)' }}>{detectionActivityData.total7Days}</strong>
        </div>
      </div>

      <div className="chart-container">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          preserveAspectRatio="none"
          onMouseLeave={() => setHoveredDay(null)}
        >
          <defs>
            <linearGradient id="cyan-gradient-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {yTicks.map((tick) => (
            <g key={tick}>
              <line
                x1={paddingLeft}
                y1={getY(tick)}
                x2={svgWidth - paddingRight}
                y2={getY(tick)}
                className="chart-grid-line"
              />
              <text
                x={paddingLeft - 8}
                y={getY(tick) + 3}
                className="chart-axis-label-y"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Area Gradient Fill */}
          <path d={areaD} className="chart-area" />

          {/* Line Chart Stroke */}
          <path d={pathD} className="chart-line" />

          {/* Vertical Crosshair on Hover */}
          {hoveredDay !== null && (
            <line
              x1={getX(hoveredDay)}
              y1={paddingTop}
              x2={getX(hoveredDay)}
              y2={paddingTop + chartHeight}
              stroke="rgba(6, 182, 212, 0.4)"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          )}

          {/* Data Nodes & Interaction Hitboxes */}
          {days.map((item, index) => {
            const cx = getX(index);
            const cy = getY(item.detections);
            const isHovered = hoveredDay === index;

            return (
              <g key={item.day}>
                {/* Visual Circle Node */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 5.5 : 3.5}
                  className={`chart-point ${isHovered ? 'active' : ''}`}
                />

                {/* X Axis Day Label */}
                <text
                  x={cx}
                  y={svgHeight - 10}
                  className="chart-axis-label"
                  style={{
                    fontWeight: isHovered ? 600 : 400,
                    fill: isHovered ? 'var(--text-white)' : 'var(--text-dim)'
                  }}
                >
                  {item.day}
                </text>

                {/* Transparent Wide Interaction Hitbox */}
                <rect
                  x={cx - 24}
                  y={paddingTop}
                  width={48}
                  height={chartHeight}
                  fill="transparent"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredDay(index)}
                />
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip */}
        {hoveredDay !== null && (
          <div
            className="chart-tooltip-box"
            style={{
              left: `${(getX(hoveredDay) / svgWidth) * 100}%`,
              top: `${(getY(days[hoveredDay].detections) / svgHeight) * 100}%`
            }}
          >
            <span className="tooltip-date font-mono">
              {days[hoveredDay].day}, {days[hoveredDay].date}
            </span>
            <div className="tooltip-val-row">
              <span className="tooltip-val font-mono">
                {days[hoveredDay].detections}
              </span>
              <span className="tooltip-label">anomalies</span>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--text-dim)' }}>
              High-Risk: {days[hoveredDay].highRisk}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
