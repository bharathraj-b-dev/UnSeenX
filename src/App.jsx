import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import SystemStatus from './components/SystemStatus';
import Dashboard from './pages/Dashboard';
import SonarAnalysis from './pages/SonarAnalysis';
import MarineDetectionMap from './components/MarineDetectionMap';
import RecentDetections from './components/RecentDetections';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Register from './pages/Register';

/**
 * AppContent Component
 * 
 * Manages protected routing based on authentication state.
 */
function AppContent() {
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' | 'register'

  // Loading splash screen while verifying active session
  if (isLoading) {
    return (
      <div className="auth-splash-container">
        <div className="auth-splash-radar">
          <div className="radar-sweep"></div>
          <div className="radar-ping"></div>
        </div>
        <div className="auth-splash-text font-mono">
          <div className="splash-title">DEEPSCAN // ABYSS SCAN</div>
          <div className="splash-subtitle">INITIALIZING SECURE HYDROGRAPHIC LINK...</div>
        </div>
      </div>
    );
  }

  // Unauthenticated State: Show Login or Register
  if (!isAuthenticated) {
    if (authView === 'register') {
      return <Register onNavigateToLogin={() => setAuthView('login')} />;
    }
    return (
      <Login
        onNavigateToRegister={() => setAuthView('register')}
        onLoginSuccess={() => setActiveTab('overview')}
      />
    );
  }

  // Authenticated State: Protected Command Center
  return (
    <div className="app-container">
      {/* Fixed Left Command Center Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Viewport */}
      <div className="main-wrapper">
        {/* Top Header */}
        <TopHeader
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        {/* Dynamic Page Content Routing */}
        {activeTab === 'overview' && (
          <Dashboard setActiveTab={setActiveTab} />
        )}

        {activeTab === 'sonar-analysis' && (
          <div className="dashboard-scroll-area" style={{ padding: '0' }}>
            <SonarAnalysis />
          </div>
        )}

        {activeTab === 'marine-map' && (
          <div className="dashboard-scroll-area">
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-white)', marginBottom: '4px' }}>
                Geospatial Marine Debris Map
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>
                Active oceanographic GIS survey zones, telemetry tracking, and localized anomaly vectors.
              </p>
            </div>
            <MarineDetectionMap />
          </div>
        )}

        {activeTab === 'detection-history' && (
          <div className="dashboard-scroll-area">
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-white)', marginBottom: '4px' }}>
                Historical Acoustic Sonar Records
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>
                Comprehensive log of side-scan sonar transect detections and environmental risk classifications.
              </p>
            </div>
            <RecentDetections onNavigateToHistory={() => {}} />
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="dashboard-scroll-area">
            <Reports />
          </div>
        )}

        {activeTab !== 'overview' &&
          activeTab !== 'sonar-analysis' &&
          activeTab !== 'marine-map' &&
          activeTab !== 'detection-history' &&
          activeTab !== 'reports' && (
            <div className="dashboard-scroll-area">
              <div className="panel" style={{ textAlign: 'center', padding: '60px 20px' }}>
                <div style={{ maxWidth: '480px', margin: '0 auto' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      background: 'rgba(6, 182, 212, 0.1)',
                      border: '1px solid var(--accent-cyan-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px auto',
                      color: 'var(--accent-cyan)'
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <h2 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-white)', marginBottom: '8px' }}>
                    {activeTab.replace('-', ' ').toUpperCase()} MODULE
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--text-dim)', marginBottom: '20px' }}>
                    Module ready for bathymetric report generation and automated export pipelines.
                  </p>
                  <button
                    type="button"
                    className="action-link-btn"
                    style={{ display: 'inline-flex', margin: '0 auto' }}
                    onClick={() => setActiveTab('overview')}
                  >
                    ← Return to Marine Survey Overview
                  </button>
                </div>
              </div>
            </div>
          )}

        {/* Bottom System Status Bar */}
        <SystemStatus />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

