import React from 'react';

/**
 * ReportSummary Component
 * 
 * Displays compact summary cards for reports overview:
 * - Available Reports (24)
 * - This Month (8)
 * - High-Risk Reports (6)
 */
export default function ReportSummary({ summary }) {
  const cards = [
    {
      id: 'avail-reports',
      label: 'Available Reports',
      value: summary?.availableReports ?? 24,
      category: 'general',
      badge: 'ARCHIVE',
      badgeClass: 'reports-summary-badge'
    },
    {
      id: 'month-reports',
      label: 'This Month',
      value: summary?.thisMonth ?? 8,
      category: 'current',
      badge: 'AUG 2026',
      badgeClass: 'reports-summary-badge'
    },
    {
      id: 'high-risk-reports',
      label: 'High-Risk Reports',
      value: summary?.highRiskReports ?? 6,
      category: 'alert',
      badge: 'ACTION REQ',
      badgeClass: 'reports-summary-badge alert'
    }
  ];

  return (
    <section className="reports-summary-grid" aria-label="Reports Summary Metrics">
      {cards.map((card) => (
        <div key={card.id} className={`reports-summary-card card-${card.category}`}>
          <div className="reports-summary-header">
            <span className="reports-summary-label">{card.label}</span>
            <span className={`reports-summary-badge ${card.category === 'alert' ? 'badge-alert' : ''} font-mono`}>
              {card.badge}
            </span>
          </div>
          <div className="reports-summary-value font-mono">
            {card.value}
          </div>
        </div>
      ))}
    </section>
  );
}
