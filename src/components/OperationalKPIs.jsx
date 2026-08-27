import React from 'react';
import { kpiMetrics } from '../data/dashboardData';

export default function OperationalKPIs() {
  return (
    <section className="kpi-section" aria-label="Operational Key Performance Indicators">
      {kpiMetrics.map((kpi) => {
        let cardClass = 'kpi-card';
        if (kpi.category === 'risk') cardClass += ' kpi-risk';
        else if (kpi.category === 'coverage') cardClass += ' kpi-coverage';
        else if (kpi.category === 'detection') cardClass += ' kpi-detection';

        return (
          <div key={kpi.id} className={cardClass}>
            <div className="kpi-header">
              <span className="kpi-label">{kpi.label}</span>
              {kpi.trend && (
                <span className={`kpi-trend-pill ${kpi.trendType} font-mono`}>
                  {kpi.trend}
                </span>
              )}
            </div>

            <div className="kpi-value-row">
              <span className="kpi-value font-mono">{kpi.value}</span>
            </div>

            <p className="kpi-description">{kpi.description}</p>
          </div>
        );
      })}
    </section>
  );
}
