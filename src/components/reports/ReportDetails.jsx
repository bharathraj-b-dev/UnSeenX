import React, { useState } from 'react';
import DetectionBreakdown from './DetectionBreakdown';
import HighRiskFindings from './HighRiskFindings';
import { generateReportPdf } from '../../utils/reportPdfGenerator';

/**
 * ReportDetails Component
 * 
 * Comprehensive slide-over inspector modal displaying:
 * - Official Report Header
 * - Executive Summary
 * - Detection Summary Metrics (Total, High, Medium, Low)
 * - Detection Breakdown Table
 * - High-Risk Findings List
 * - GIS Survey Map Preview with Anomaly Coordinates
 * - Export Options (PDF, CSV, JSON)
 */
export default function ReportDetails({ report, onClose, onSelectDetection }) {
  const [exportFeedback, setExportFeedback] = useState(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  if (!report) return null;

  const handleExport = async (format) => {
    if (format === 'pdf') {
      setIsExportingPdf(true);
      setExportFeedback('Generating PDF...');

      try {
        await generateReportPdf(report);
        setExportFeedback('PDF downloaded successfully');
        setTimeout(() => {
          setExportFeedback(null);
        }, 3000);
      } catch (err) {
        console.error('PDF export error:', err);
        setExportFeedback('Unable to generate PDF. Please try again.');
        setTimeout(() => {
          setExportFeedback(null);
        }, 3500);
      } finally {
        setIsExportingPdf(false);
      }
      return;
    }

    setExportFeedback(`Preparing ${format.toUpperCase()} export for ${report.id}...`);

    if (format === 'json') {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(report, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `DeepScan_Report_${report.id}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setExportFeedback('JSON downloaded successfully');
      setTimeout(() => setExportFeedback(null), 3000);
    } else if (format === 'csv') {
      const csvHeader = 'Report ID,Survey,Date,Status,Total Detections,High Risk,Medium Risk,Low Risk\n';
      const csvRow = `"${report.id}","${report.survey}","${report.date}","${report.status}",${report.detections},${report.highRisk},${report.mediumRisk || 0},${report.lowRisk || 0}\n`;
      const blob = new Blob([csvHeader + csvRow], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `DeepScan_Report_${report.id}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setExportFeedback('CSV downloaded successfully');
      setTimeout(() => setExportFeedback(null), 3000);
    }
  };

  return (
    <div className="reports-detail-overlay" onClick={onClose}>
      <div
        className="reports-detail-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="report-modal-title"
        aria-modal="true"
      >
        {/* Top Modal Navigation Header */}
        <div className="reports-modal-header">
          <div className="modal-header-left">
            <button
              type="button"
              className="reports-back-btn"
              onClick={onClose}
              title="Return to Reports list"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Reports</span>
            </button>
            <span className="modal-breadcrumb-sep">/</span>
            <span className="modal-breadcrumb-id font-mono">{report.id}</span>
          </div>

          <div className="modal-header-actions">
            {/* Export Toolbar */}
            <div className="reports-export-group">
              <span className="export-label">Export:</span>
              <button
                type="button"
                className="reports-export-btn"
                onClick={() => handleExport('pdf')}
                disabled={isExportingPdf}
                title="Export as official PDF summary"
              >
                {isExportingPdf ? 'PDF...' : 'PDF'}
              </button>
              <button
                type="button"
                className="reports-export-btn"
                onClick={() => handleExport('csv')}
                title="Export raw tabular CSV"
              >
                CSV
              </button>
              <button
                type="button"
                className="reports-export-btn"
                onClick={() => handleExport('json')}
                title="Export full machine-readable JSON"
              >
                JSON
              </button>
            </div>

            <button
              type="button"
              className="reports-modal-close-btn"
              onClick={onClose}
              aria-label="Close report inspector"
            >
              ×
            </button>
          </div>
        </div>

        {/* Temporary Export Notification Feedback */}
        {exportFeedback && (
          <div className="reports-export-alert font-mono">
            <span className="export-alert-dot" />
            <span>{exportFeedback}</span>
          </div>
        )}

        {/* Scrollable Report Content Area */}
        <div className="reports-modal-body">
          {/* 1. Official Report Header Card */}
          <div className="reports-official-header-card">
            <div className="header-meta-primary">
              <div className="header-badge-row">
                <span className="authority-tag font-mono">MoES HYDROGRAPHIC INTELLIGENCE</span>
                <span className={`reports-status-pill status-${report.status?.toLowerCase()}`}>
                  <span className={`status-dot-sm ${report.status?.toLowerCase()}`} />
                  <span>{report.status}</span>
                </span>
              </div>
              <h2 id="report-modal-title" className="report-detail-title">
                {report.survey}
              </h2>
              <div className="report-detail-submeta font-mono">
                <span>REPORT ID: <strong style={{ color: 'var(--text-white)' }}>{report.id}</strong></span>
                <span className="submeta-sep">•</span>
                <span>DATE: <strong style={{ color: 'var(--text-white)' }}>{report.date}</strong></span>
                <span className="submeta-sep">•</span>
                <span>TYPE: <strong style={{ color: 'var(--accent-cyan)' }}>{report.type}</strong></span>
              </div>
            </div>

            <div className="header-meta-secondary-grid font-mono">
              <div className="meta-secondary-item">
                <span className="sec-label">SURVEY VESSEL</span>
                <span className="sec-val">{report.vessel || 'ORV Sagar Nidhi'}</span>
              </div>
              <div className="meta-secondary-item">
                <span className="sec-label">ACOUSTIC SENSOR</span>
                <span className="sec-val">{report.sensor || '455 kHz Side-Scan Sonar'}</span>
              </div>
              <div className="meta-secondary-item">
                <span className="sec-label">OPERATIONAL SECTOR</span>
                <span className="sec-val">{report.sector || 'Sector 04B — Coastal Shelf'}</span>
              </div>
              <div className="meta-secondary-item">
                <span className="sec-label">OPERATOR AUTHORITY</span>
                <span className="sec-val">{report.operator || 'MoES Hydrographer #04'}</span>
              </div>
            </div>
          </div>

          {/* 2. Executive Summary */}
          <div className="reports-section-card">
            <div className="reports-section-subtitle">
              <span>Executive Summary</span>
            </div>
            <p className="reports-executive-text">
              {report.executiveSummary ||
                `${report.detections} potential underwater anomalies were identified during this survey. ${report.highRisk} detections were classified as high priority and require further inspection.`}
            </p>
          </div>

          {/* 3. Detection Summary Metrics */}
          <div className="reports-detection-summary-grid">
            <div className="summary-metric-box total">
              <span className="summary-metric-label">Total Detections</span>
              <span className="summary-metric-val font-mono">{report.detections}</span>
            </div>
            <div className="summary-metric-box high">
              <span className="summary-metric-label">High Risk</span>
              <span className="summary-metric-val font-mono text-high">{report.highRisk}</span>
            </div>
            <div className="summary-metric-box medium">
              <span className="summary-metric-label">Medium Risk</span>
              <span className="summary-metric-val font-mono text-medium">{report.mediumRisk || 0}</span>
            </div>
            <div className="summary-metric-box low">
              <span className="summary-metric-label">Low Risk</span>
              <span className="summary-metric-val font-mono text-low">{report.lowRisk || 0}</span>
            </div>
          </div>

          {/* Two-Column Grid: Detection Breakdown & High-Risk Findings */}
          <div className="reports-details-two-col">
            {/* 4. Detection Breakdown */}
            <div className="reports-section-card">
              <DetectionBreakdown breakdown={report.breakdown} />
            </div>

            {/* 5. High-Risk Findings */}
            <div className="reports-section-card">
              <HighRiskFindings
                findings={report.highRiskFindings}
                onSelectDetection={onSelectDetection}
              />
            </div>
          </div>

          {/* 6. Survey Map Preview */}
          <div className="reports-section-card">
            <div className="reports-section-subtitle">
              <span>Survey Map Preview</span>
              <span className="map-coordinates-summary font-mono">
                BATHYMETRY TRANSECT: 13.08° N, 80.27° E
              </span>
            </div>

            <div className="reports-map-container">
              <div className="reports-map-canvas">
                {/* Sonar Bathymetric Grid */}
                <div className="reports-map-grid" />

                {/* Survey Corridor Bounds */}
                <div className="reports-survey-corridor">
                  <span className="corridor-tag font-mono">TRANSECT ZONE: {report.survey}</span>
                </div>

                {/* Anomaly Detection Markers */}
                {(report.mapCoordinates || [
                  { id: 'M1', label: 'High Priority Net', risk: 'HIGH', x: 52, y: 46 },
                  { id: 'M2', label: 'Inert Cylinder', risk: 'MEDIUM', x: 72, y: 30 },
                  { id: 'M3', label: 'Benthic Outcrop', risk: 'LOW', x: 38, y: 64 }
                ]).map((marker, idx) => (
                  <div
                    key={marker.id || idx}
                    className={`reports-map-marker marker-${marker.risk?.toLowerCase()}`}
                    style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                    title={`${marker.label || 'Contact'} (${marker.risk} Risk)`}
                  >
                    <span className="marker-core" />
                    <span className="marker-label-tooltip font-mono">
                      {marker.label}
                    </span>
                  </div>
                ))}

                {/* Map Bottom Legend */}
                <div className="reports-map-legend font-mono">
                  <span className="legend-item"><span className="legend-dot high" /> High Risk</span>
                  <span className="legend-item"><span className="legend-dot medium" /> Medium</span>
                  <span className="legend-item"><span className="legend-dot low" /> Low</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
