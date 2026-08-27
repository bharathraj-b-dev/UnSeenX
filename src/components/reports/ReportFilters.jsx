import React from 'react';
import { reportTypes, riskLevels, dateFilterOptions } from '../../data/reportsData';

/**
 * ReportFilters Component
 * 
 * Compact filter bar with search input, report type dropdown,
 * risk level filter, date preset selector, and a reset trigger.
 */
export default function ReportFilters({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedRisk,
  onRiskChange,
  selectedDate,
  onDateChange,
  onResetFilters
}) {
  const isFiltered =
    searchQuery.trim() !== '' ||
    selectedType !== 'All Reports' ||
    selectedRisk !== 'All' ||
    selectedDate !== 'Last 30 Days';

  return (
    <section className="reports-filters-bar" aria-label="Report Search & Filters">
      {/* Search Input Box */}
      <div className="reports-search-box">
        <svg
          className="reports-search-icon"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="reports-search-input"
          placeholder="Search reports by ID, survey area or detection type..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search reports by ID, survey area or detection type"
        />
        {searchQuery && (
          <button
            type="button"
            className="reports-search-clear"
            onClick={() => onSearchChange('')}
            title="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* Dropdown Filters Group */}
      <div className="reports-filters-controls">
        {/* Report Type Dropdown */}
        <div className="reports-filter-select-wrapper">
          <label htmlFor="filter-report-type" className="reports-filter-label">Type</label>
          <select
            id="filter-report-type"
            className="reports-filter-select"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
          >
            {reportTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Risk Level Dropdown */}
        <div className="reports-filter-select-wrapper">
          <label htmlFor="filter-risk-level" className="reports-filter-label">Risk</label>
          <select
            id="filter-risk-level"
            className="reports-filter-select"
            value={selectedRisk}
            onChange={(e) => onRiskChange(e.target.value)}
          >
            {riskLevels.map((risk) => (
              <option key={risk} value={risk}>
                {risk === 'All' ? 'All Risk Levels' : `${risk} Risk`}
              </option>
            ))}
          </select>
        </div>

        {/* Date Filter Dropdown */}
        <div className="reports-filter-select-wrapper">
          <label htmlFor="filter-date-range" className="reports-filter-label">Date</label>
          <select
            id="filter-date-range"
            className="reports-filter-select"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
          >
            {dateFilterOptions.map((dateOpt) => (
              <option key={dateOpt} value={dateOpt}>
                {dateOpt}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Filters Action */}
        {isFiltered && (
          <button
            type="button"
            className="reports-reset-btn"
            onClick={onResetFilters}
            title="Reset all filters to defaults"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </section>
  );
}
