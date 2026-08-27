import React from 'react';

/**
 * RiskBadge component displaying LOW / MEDIUM / HIGH risk status with marine research styling.
 */
export default function RiskBadge({ risk = 'HIGH', size = 'md', showPulse = true }) {
  const normalized = (risk || 'HIGH').toUpperCase();

  const config = {
    HIGH: {
      label: 'HIGH RISK',
      colorClass: 'risk-high',
      bg: 'rgba(239, 68, 68, 0.15)',
      border: 'rgba(239, 68, 68, 0.4)',
      text: '#f87171',
      pulseColor: '#ef4444'
    },
    MEDIUM: {
      label: 'MEDIUM RISK',
      colorClass: 'risk-medium',
      bg: 'rgba(245, 158, 11, 0.15)',
      border: 'rgba(245, 158, 11, 0.4)',
      text: '#fbbf24',
      pulseColor: '#f59e0b'
    },
    LOW: {
      label: 'LOW RISK',
      colorClass: 'risk-low',
      bg: 'rgba(16, 185, 129, 0.15)',
      border: 'rgba(16, 185, 129, 0.4)',
      text: '#34d399',
      pulseColor: '#10b981'
    }
  };

  const current = config[normalized] || config.HIGH;

  return (
    <span
      className={`risk-badge risk-badge-${size} ${current.colorClass}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: size === 'lg' ? '6px 14px' : size === 'sm' ? '2px 8px' : '4px 10px',
        borderRadius: '6px',
        backgroundColor: current.bg,
        border: `1px solid ${current.border}`,
        color: current.text,
        fontSize: size === 'lg' ? '0.85rem' : size === 'sm' ? '0.7rem' : '0.75rem',
        fontWeight: '700',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        fontFamily: "'JetBrains Mono', monospace",
        boxShadow: `0 0 10px ${current.bg}`
      }}
    >
      {showPulse && (
        <span
          style={{
            width: size === 'lg' ? '8px' : '6px',
            height: size === 'lg' ? '8px' : '6px',
            borderRadius: '50%',
            backgroundColor: current.pulseColor,
            boxShadow: `0 0 8px ${current.pulseColor}`,
            animation: 'pulseDot 2s infinite ease-in-out'
          }}
        />
      )}
      {current.label}
    </span>
  );
}
