import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SonarAnalysis from './pages/SonarAnalysis';
import Dashboard from './pages/Dashboard';

/**
 * Abyss Scan Main App Component
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState('sonar-analysis');

  return (
    <div className="abyss-app-root">
      {/* Top Application Navigation */}
      <Navbar activePage={currentPage} onNavigate={setCurrentPage} />

      {/* Main Page Routing Switcher */}
      <div className="app-main-content">
        {currentPage === 'sonar-analysis' && <SonarAnalysis />}
        {currentPage === 'dashboard' && (
          <Dashboard onNavigateToAnalysis={() => setCurrentPage('sonar-analysis')} />
        )}
        {currentPage === 'map' && (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
            <h2 style={{ color: '#00f0ff', marginBottom: '1rem' }}>Marine GIS Map View</h2>
            <p>Geospatial layer visualization for confirmed sonar anomalies.</p>
            <button
              onClick={() => setCurrentPage('sonar-analysis')}
              style={{
                marginTop: '1rem',
                background: 'rgba(0, 240, 255, 0.15)',
                color: '#00f0ff',
                border: '1px solid #00f0ff',
                padding: '8px 18px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Return to Sonar Analysis
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
