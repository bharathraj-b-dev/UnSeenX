import React from 'react';

/**
 * ConfidenceBar component displaying confidence score with a gradient glow bar.
 */
export default function ConfidenceBar({ confidence = 94.7, showLabel = true, height = 8 }) {
  const numVal = Math.min(100, Math.max(0, Number(confidence) || 0));

  // Determine bar color tone based on confidence tier
  let barGradient = 'linear-gradient(90deg, #00f0ff 0%, #38bdf8 100%)';
  let glowColor = 'rgba(0, 240, 255, 0.4)';
  if (numVal < 60) {
    barGradient = 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)';
    glowColor = 'rgba(245, 158, 11, 0.4)';
  } else if (numVal < 40) {
    barGradient = 'linear-gradient(90deg, #ef4444 0%, #f87171 100%)';
    glowColor = 'rgba(239, 68, 68, 0.4)';
  }

  return (
    <div className="confidence-container" style={{ width: '100%' }}>
      {showLabel && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '6px',
            fontFamily: "'JetBrains Mono', monospace"
          }}
        >
          <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            AI Model Confidence
          </span>
          <span style={{ fontSize: '1.05rem', fontWeight: '700', color: '#00f0ff' }}>
            {numVal.toFixed(1)}%
          </span>
        </div>
      )}

      <div
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          borderRadius: '9999px',
          overflow: 'hidden',
          border: '1px solid rgba(0, 240, 255, 0.2)',
          position: 'relative'
        }}
      >
        <div
          style={{
            width: `${numVal}%`,
            height: '100%',
            background: barGradient,
            borderRadius: '9999px',
            boxShadow: `0 0 12px ${glowColor}`,
            transition: 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        />
      </div>
    </div>
  );
}
