import React from 'react';

/**
 * Dashboard Component
 *
 * NOTE: This page is being developed separately by teammate.
 * Maintained as a clean modular placeholder to avoid merge conflicts.
 */
export default function Dashboard({ onNavigateToAnalysis }) {
  return (
    <div className="dashboard-placeholder-page" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div
        style={{
          background: 'rgba(10, 25, 47, 0.7)',
          border: '1px solid rgba(0, 240, 255, 0.2)',
          borderRadius: '12px',
          padding: '2.5rem',
          textAlign: 'center'
        }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌊</div>
        <h2 style={{ color: '#00f0ff', fontSize: '1.6rem', marginBottom: '0.5rem', fontWeight: '600' }}>
          Abyss Scan Dashboard
        </h2>
        <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
          This Dashboard is currently in active development by your teammate.
          You can test the <strong>Sonar Analysis</strong> module directly using the navigation above.
        </p>

        <button
          type="button"
          onClick={onNavigateToAnalysis}
          style={{
            background: 'linear-gradient(135deg, #00f0ff 0%, #0099ff 100%)',
            color: '#030816',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '8px',
            fontWeight: '700',
            fontSize: '0.95rem',
            cursor: 'pointer',
            boxShadow: '0 0 16px rgba(0, 240, 255, 0.3)'
          }}
        >
          Go to Sonar Analysis →
        </button>
      </div>
    </div>
  );
}
