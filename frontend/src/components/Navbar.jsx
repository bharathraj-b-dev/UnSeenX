import React from 'react';

/**
 * Navbar Component for Abyss Scan
 * Deep navy background with cyan accents and telemetry indicators.
 */
export default function Navbar({ activePage = 'sonar-analysis', onNavigate }) {
  return (
    <header className="abyss-navbar" id="abyss-main-navbar">
      {/* Brand Logo & Name */}
      <div className="navbar-brand-group">
        <div className="brand-radar-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" strokeDasharray="3,3" opacity="0.7" />
            <circle cx="12" cy="12" r="2" fill="#00f0ff" />
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
          </svg>
        </div>
        <div className="brand-title-wrap">
          <span className="brand-name">ABYSS SCAN</span>
          <span className="brand-tag">MARINE DEBRIS AI</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="navbar-links">
        <button
          type="button"
          className={`nav-link-btn ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate && onNavigate('dashboard')}
          id="nav-btn-dashboard"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          className={`nav-link-btn ${activePage === 'sonar-analysis' ? 'active' : ''}`}
          onClick={() => onNavigate && onNavigate('sonar-analysis')}
          id="nav-btn-sonar-analysis"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 12h4l3-9 4 18 3-9h6" />
          </svg>
          <span>Sonar Analysis</span>
          <span className="nav-pill-active-tag">Active</span>
        </button>

        <button
          type="button"
          className={`nav-link-btn ${activePage === 'map' ? 'active' : ''}`}
          onClick={() => onNavigate && onNavigate('map')}
          id="nav-btn-map"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
            <line x1="8" y1="2" x2="8" y2="18" />
            <line x1="16" y1="6" x2="16" y2="22" />
          </svg>
          <span>Marine Map</span>
        </button>
      </nav>

      {/* System Status Indicators */}
      <div className="navbar-right-meta">
        <div className="system-health-pill">
          <span className="health-ping" />
          <span className="health-text">FASTAPI AI READY</span>
        </div>
        <div className="user-profile-badge">
          <span className="survey-callsign">SURVEY-VESSEL 01</span>
        </div>
      </div>
    </header>
  );
}
