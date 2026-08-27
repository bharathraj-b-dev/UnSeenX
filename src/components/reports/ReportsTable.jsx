import React, { useState } from 'react';

/**
 * ReportsTable Component
 * 
 * Displays the main tabular log of marine survey reports with pagination,
 * status indicators, sorting, and view triggers.
 */
export default function ReportsTable({
  reports = [],
  onViewReport,
  itemsPerPage = 6
}) {
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination calculation
  const totalItems = reports.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * itemsPerPage;
  const currentItems = reports.slice(startIndex, startIndex + itemsPerPage);

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return (
          <span className="reports-status-pill status-completed">
            <span className="status-dot-sm completed" />
            <span>Completed</span>
          </span>
        );
      case 'processing':
        return (
          <span className="reports-status-pill status-processing">
            <span className="status-dot-sm processing" />
            <span>Processing</span>
          </span>
        );
      case 'draft':
        return (
          <span className="reports-status-pill status-draft">
            <span className="status-dot-sm draft" />
            <span>Draft</span>
          </span>
        );
      default:
        return (
          <span className="reports-status-pill">
            <span>{status}</span>
          </span>
        );
    }
  };

  if (reports.length === 0) {
    return (
      <div className="reports-table-panel empty-state">
        <div className="reports-empty-view">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-dim)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <h3 className="empty-title">No Matching Reports Found</h3>
          <p className="empty-desc">
            No acoustic intelligence records match your active search or filter criteria.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-table-panel">
      <div className="reports-table-container">
        <table className="reports-main-table">
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Survey</th>
              <th>Type</th>
              <th style={{ textAlign: 'center' }}>Detections</th>
              <th style={{ textAlign: 'center' }}>High Risk</th>
              <th>Date</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((report) => (
              <tr key={report.id} className="reports-table-row">
                {/* Report ID */}
                <td className="cell-report-id font-mono">
                  <div className="report-id-group">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--accent-cyan)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    <span>{report.id}</span>
                  </div>
                </td>

                {/* Survey */}
                <td className="cell-survey">
                  <span className="survey-name" title={report.survey}>
                    {report.survey}
                  </span>
                </td>

                {/* Type */}
                <td className="cell-type">
                  <span className="report-type-tag">{report.type}</span>
                </td>

                {/* Total Detections */}
                <td className="cell-detections font-mono" style={{ textAlign: 'center' }}>
                  {report.detections}
                </td>

                {/* High Risk Count */}
                <td className="cell-high-risk font-mono" style={{ textAlign: 'center' }}>
                  {report.highRisk > 0 ? (
                    <span className="high-risk-count-badge font-mono">
                      {report.highRisk}
                    </span>
                  ) : (
                    <span className="zero-risk-tag">0</span>
                  )}
                </td>

                {/* Date */}
                <td className="cell-date font-mono">
                  {report.date}
                </td>

                {/* Status */}
                <td className="cell-status">
                  {getStatusBadge(report.status)}
                </td>

                {/* Action */}
                <td className="cell-action" style={{ textAlign: 'right' }}>
                  <button
                    type="button"
                    className="reports-view-action-btn"
                    onClick={() => onViewReport(report)}
                    title={`Inspect full report for ${report.id}`}
                  >
                    <span>View</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="reports-table-pagination">
        <div className="pagination-info font-mono">
          Showing <span className="text-white">{startIndex + 1}</span>–
          <span className="text-white">{Math.min(startIndex + itemsPerPage, totalItems)}</span> of{' '}
          <span className="text-white">{totalItems}</span> reports
        </div>

        <div className="pagination-controls">
          <button
            type="button"
            className="pagination-nav-btn"
            disabled={validPage <= 1}
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            title="Previous Page"
          >
            ← Prev
          </button>

          <div className="pagination-pages font-mono">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                className={`pagination-page-btn ${p === validPage ? 'active' : ''}`}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="pagination-nav-btn"
            disabled={validPage >= totalPages}
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            title="Next Page"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
