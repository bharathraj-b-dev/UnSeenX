import React from 'react';
import { systemMeta } from '../data/dashboardData';
import { useAuth } from '../context/AuthContext';

export default function TopHeader({ mobileOpen, setMobileOpen }) {
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    if (!name) return 'OP';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className="header-title-block">
          <h1 className="header-main-title">MARINE SURVEY OVERVIEW</h1>
          <span className="header-subtitle">Current underwater anomaly intelligence</span>
        </div>
      </div>

      <div className="header-right">
        {/* Live Operational Status */}
        <div className="status-indicator-badge">
          <span className="status-dot"></span>
          <span>{systemMeta.systemStatus}</span>
        </div>

        {/* Current Date */}
        <div className="header-date-badge font-mono">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>{systemMeta.currentDate}</span>
        </div>

        {/* Action Controls */}
        <div className="header-actions">
          <button
            type="button"
            className="header-icon-btn"
            title="System Notifications (2 Unread)"
            aria-label="System notifications"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="notification-dot"></span>
          </button>

          {/* Operator Profile & Logout */}
          <div className="operator-profile" title={user ? `Signed in as ${user.name} (${user.email})` : "Signed in as MoES Hydrographic Survey Lead"}>
            <div className="operator-avatar">{getInitials(user?.name)}</div>
            <div className="operator-details">
              <span className="operator-id">{user?.name || "MoES Operator #04"}</span>
              <span className="operator-role font-mono">{user?.email || "ORV SAGAR NIDHI"}</span>
            </div>
            <button
              type="button"
              className="operator-logout-btn"
              onClick={logout}
              title="Sign Out of Abyss Scan"
              aria-label="Sign Out"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
