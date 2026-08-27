import React from 'react';

/**
 * ReportsHeader Component
 * 
 * Renders the top title block and primary "+ Generate Report" action trigger.
 */
export default function ReportsHeader({ onOpenGenerator }) {
  return (
    <div className="reports-page-header">
      <div className="reports-title-block">
        <h1 className="reports-main-title">Reports</h1>
        <p className="reports-subtitle">
          Review and generate marine survey intelligence reports
        </p>
      </div>

      <div className="reports-header-actions">
        <button
          type="button"
          className="reports-btn-primary"
          onClick={onOpenGenerator}
          id="btn-generate-report-trigger"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>+ Generate Report</span>
        </button>
      </div>
    </div>
  );
}
