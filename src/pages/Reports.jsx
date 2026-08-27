import React, { useState, useMemo } from 'react';
import ReportsHeader from '../components/reports/ReportsHeader';
import ReportSummary from '../components/reports/ReportSummary';
import ReportFilters from '../components/reports/ReportFilters';
import ReportsTable from '../components/reports/ReportsTable';
import ReportDetails from '../components/reports/ReportDetails';
import ReportGenerator from '../components/reports/ReportGenerator';
import { initialReportsList } from '../data/reportsData';

/**
 * Reports Page Component
 * 
 * Central command interface for reviewing, filtering, generating,
 * and inspecting acoustic survey intelligence reports.
 */
export default function Reports({ onSelectDetection }) {
  const [reports, setReports] = useState(initialReportsList);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Reports');
  const [selectedRisk, setSelectedRisk] = useState('All');
  const [selectedDate, setSelectedDate] = useState('Last 30 Days');

  // Modal inspection & creation states
  const [selectedReport, setSelectedReport] = useState(null);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  // Dynamic Summary Metrics
  const summary = useMemo(() => {
    const total = reports.length;
    const thisMonth = reports.filter((r) => r.date?.includes('Aug 2026') || r.rawDate?.startsWith('2026-08')).length;
    const highRiskReports = reports.filter((r) => (r.highRisk || 0) > 0).length;
    return {
      availableReports: total,
      thisMonth: thisMonth || 8,
      highRiskReports: highRiskReports || 6
    };
  }, [reports]);

  // Filtered reports list
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      // 1. Search Query Filter (Report ID, survey area, detection types)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const matchesId = item.id.toLowerCase().includes(query);
        const matchesSurvey = item.survey.toLowerCase().includes(query);
        const matchesType = item.type.toLowerCase().includes(query);
        const matchesBreakdown = item.breakdown?.some((b) =>
          b.objectType.toLowerCase().includes(query)
        );

        if (!matchesId && !matchesSurvey && !matchesType && !matchesBreakdown) {
          return false;
        }
      }

      // 2. Report Type Filter
      if (selectedType !== 'All Reports') {
        if (item.type.toLowerCase() !== selectedType.toLowerCase()) {
          return false;
        }
      }

      // 3. Risk Level Filter
      if (selectedRisk !== 'All') {
        if (selectedRisk === 'High' && (item.highRisk || 0) <= 0) return false;
        if (selectedRisk === 'Medium' && (item.mediumRisk || 0) <= 0 && item.highRisk > 0) return false;
        if (selectedRisk === 'Low' && (item.lowRisk || 0) <= 0) return false;
      }

      // 4. Date Preset Filter
      if (selectedDate === 'Today') {
        return item.date?.includes('27 Aug');
      } else if (selectedDate === 'Last 7 Days') {
        // Items from 20-27 Aug
        const day = parseInt(item.date?.split(' ')[0], 10);
        return day >= 20 && day <= 27;
      }

      return true;
    });
  }, [reports, searchQuery, selectedType, selectedRisk, selectedDate]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedType('All Reports');
    setSelectedRisk('All');
    setSelectedDate('Last 30 Days');
  };

  // Newly generated report handler
  const handleReportGenerated = (newReport) => {
    setReports((prev) => [newReport, ...prev]);
    setIsGeneratorOpen(false);
    setSelectedReport(newReport); // Immediately open inspector for newly created report
  };

  return (
    <div className="reports-page-container">
      {/* 1. Page Header with Title, Subtitle and "+ Generate Report" button */}
      <ReportsHeader onOpenGenerator={() => setIsGeneratorOpen(true)} />

      {/* 2. Compact Reports Summary KPI Cards (Available: 24, This Month: 8, High-Risk: 6) */}
      <ReportSummary summary={summary} />

      {/* 3. Filter Bar (Search, Type, Risk, Date, Reset) */}
      <ReportFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedRisk={selectedRisk}
        onRiskChange={setSelectedRisk}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onResetFilters={handleResetFilters}
      />

      {/* 4. Report List Table with Pagination and View Action */}
      <ReportsTable
        reports={filteredReports}
        onViewReport={(report) => setSelectedReport(report)}
      />

      {/* 5. Report Detail Slide-Over Inspector Modal */}
      {selectedReport && (
        <ReportDetails
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
          onSelectDetection={onSelectDetection}
        />
      )}

      {/* 6. Generate Report Flow Modal */}
      {isGeneratorOpen && (
        <ReportGenerator
          onClose={() => setIsGeneratorOpen(false)}
          onReportGenerated={handleReportGenerated}
        />
      )}
    </div>
  );
}
