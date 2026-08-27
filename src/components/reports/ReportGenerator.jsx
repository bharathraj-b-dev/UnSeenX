import React, { useState } from 'react';
import { surveyOptions, createMockReport } from '../../data/reportsData';

/**
 * ReportGenerator Component
 * 
 * Government-grade report generator modal allowing operators to configure:
 * - Target Survey
 * - Report Classification Type
 * - Start & End Date Range
 * - Granular Report Sections (Checkboxes)
 */
export default function ReportGenerator({ onClose, onReportGenerated }) {
  const [survey, setSurvey] = useState('Chennai Coastal Survey');
  const [reportType, setReportType] = useState('Anomaly Detection');
  const [startDate, setStartDate] = useState('2026-08-01');
  const [endDate, setEndDate] = useState('2026-08-27');
  const [isGenerating, setIsGenerating] = useState(false);

  const [includes, setIncludes] = useState({
    detectionSummary: true,
    highRiskFindings: true,
    detectionMap: true,
    confidenceInfo: true,
    coordinates: true,
    surveyStatistics: true
  });

  const handleCheckboxToggle = (key) => {
    setIncludes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      const generated = createMockReport({
        survey,
        type: reportType,
        startDate,
        endDate,
        includes
      });

      setIsGenerating(false);
      onReportGenerated(generated);
    }, 600);
  };

  return (
    <div className="reports-generator-overlay" onClick={onClose}>
      <div
        className="reports-generator-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="generator-modal-title"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="generator-modal-header">
          <div className="generator-title-group">
            <span className="generator-authority-badge font-mono">
              MoES INTELLIGENCE PIPELINE
            </span>
            <h2 id="generator-modal-title" className="generator-main-title">
              Generate Survey Report
            </h2>
            <p className="generator-subtitle">
              Configure parameters to synthesize bathymetric and sonar detection intelligence.
            </p>
          </div>

          <button
            type="button"
            className="reports-modal-close-btn"
            onClick={onClose}
            aria-label="Close generator modal"
          >
            ×
          </button>
        </div>

        {/* Generator Form */}
        <form onSubmit={handleSubmit} className="generator-form">
          {/* Survey Selection */}
          <div className="generator-form-group">
            <label htmlFor="gen-survey" className="generator-form-label">
              Survey Area / Corridor <span className="text-cyan">*</span>
            </label>
            <select
              id="gen-survey"
              className="generator-form-select"
              value={survey}
              onChange={(e) => setSurvey(e.target.value)}
              required
            >
              {surveyOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Report Type */}
          <div className="generator-form-group">
            <label htmlFor="gen-type" className="generator-form-label">
              Report Type <span className="text-cyan">*</span>
            </label>
            <select
              id="gen-type"
              className="generator-form-select"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              required
            >
              <option value="Survey Summary">Survey Summary</option>
              <option value="Anomaly Detection">Anomaly Detection</option>
              <option value="Marine Debris Report">Marine Debris Report</option>
              <option value="High-Risk Assessment">High-Risk Assessment</option>
            </select>
          </div>

          {/* Date Range Fields */}
          <div className="generator-form-row">
            <div className="generator-form-group">
              <label htmlFor="gen-start-date" className="generator-form-label">
                Start Date
              </label>
              <input
                type="date"
                id="gen-start-date"
                className="generator-form-input font-mono"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="generator-form-group">
              <label htmlFor="gen-end-date" className="generator-form-label">
                End Date
              </label>
              <input
                type="date"
                id="gen-end-date"
                className="generator-form-input font-mono"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Include Sections (Checkboxes) */}
          <div className="generator-form-group">
            <label className="generator-form-label">
              Include in Intelligence Report
            </label>
            <div className="generator-checkboxes-grid">
              <label className="generator-checkbox-item">
                <input
                  type="checkbox"
                  checked={includes.detectionSummary}
                  onChange={() => handleCheckboxToggle('detectionSummary')}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label-text">Detection Summary</span>
              </label>

              <label className="generator-checkbox-item">
                <input
                  type="checkbox"
                  checked={includes.highRiskFindings}
                  onChange={() => handleCheckboxToggle('highRiskFindings')}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label-text">High-Risk Findings</span>
              </label>

              <label className="generator-checkbox-item">
                <input
                  type="checkbox"
                  checked={includes.detectionMap}
                  onChange={() => handleCheckboxToggle('detectionMap')}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label-text">Detection Map</span>
              </label>

              <label className="generator-checkbox-item">
                <input
                  type="checkbox"
                  checked={includes.confidenceInfo}
                  onChange={() => handleCheckboxToggle('confidenceInfo')}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label-text">Confidence Information</span>
              </label>

              <label className="generator-checkbox-item">
                <input
                  type="checkbox"
                  checked={includes.coordinates}
                  onChange={() => handleCheckboxToggle('coordinates')}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label-text">Coordinates</span>
              </label>

              <label className="generator-checkbox-item">
                <input
                  type="checkbox"
                  checked={includes.surveyStatistics}
                  onChange={() => handleCheckboxToggle('surveyStatistics')}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label-text">Survey Statistics</span>
              </label>
            </div>
          </div>

          {/* Action Footer */}
          <div className="generator-form-actions">
            <button
              type="button"
              className="reports-btn-secondary"
              onClick={onClose}
              disabled={isGenerating}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="reports-btn-primary"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <span className="btn-spinner" />
                  <span>Synthesizing Report...</span>
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <line x1="9" y1="15" x2="15" y2="15" />
                  </svg>
                  <span>Generate Report</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
