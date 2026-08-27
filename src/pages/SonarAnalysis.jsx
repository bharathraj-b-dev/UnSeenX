import React, { useState } from 'react';
import SonarUploader from '../components/SonarUploader';
import SonarViewer from '../components/SonarViewer';
import ScanInfo from '../components/ScanInfo';
import AnalysisProgress from '../components/AnalysisProgress';
import DetectionResult from '../components/DetectionResult';
import { analyzeSonarImage, DEFAULT_MOCK_DETECTION } from '../api/sonarApi';

/**
 * SonarAnalysis Page Component
 *
 * Orchestrates the full underwater Side-Scan Sonar (SSS) inspection workflow:
 * 1. Upload/Sample Sonar selection
 * 2. Acoustic image preview & metadata inspection
 * 3. AI analysis execution with multi-stage progress telemetry
 * 4. Anomaly detection presentation with bounding box & marine risk report
 */
export default function SonarAnalysis() {
  // Application State
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageDimensions, setImageDimensions] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState({ percent: 0, label: 'Idle', step: 0 });
  const [detectionResult, setDetectionResult] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);

  // File selection handler
  const handleFileSelect = (fileData) => {
    setSelectedFile(fileData);
    setDetectionResult(null);
    setAnalysisError(null);
    setAnalysisProgress({ percent: 0, label: 'Ready', step: 0 });
  };

  // Clear / Reset selected scan
  const handleClear = () => {
    setSelectedFile(null);
    setImageDimensions(null);
    setDetectionResult(null);
    setIsAnalyzing(false);
    setAnalysisError(null);
    setAnalysisProgress({ percent: 0, label: 'Idle', step: 0 });
  };

  // Trigger AI Sonar Analysis Simulation / API Call
  const handleAnalyze = async () => {
    if (!selectedFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setAnalysisError(null);
    setDetectionResult(null);

    try {
      const result = await analyzeSonarImage(
        selectedFile,
        {
          frequency: selectedFile.sampleData?.frequency || '455 kHz',
          depth: selectedFile.sampleData?.depth || '34.6 m'
        },
        (progressUpdate) => {
          setAnalysisProgress(progressUpdate);
        }
      );

      setDetectionResult(result);
    } catch (err) {
      console.error('Sonar analysis failed:', err);
      setAnalysisError(err.message || 'Sonar analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="sonar-analysis-page" id="sonar-analysis-root">
      {/* Page Sub-Header / Breadcrumb & Status */}
      <header className="page-header-bar">
        <div className="page-title-section">
          <div className="system-breadcrumb">
            <span>ABYSS SCAN PLATFORM</span>
            <span className="crumb-separator">/</span>
            <span className="crumb-current">ACOUSTIC INTELLIGENCE</span>
          </div>
          <h1 className="page-main-heading">
            Side-Scan Sonar Analysis
          </h1>
          <p className="page-subheading">
            Upload raw side-scan sonar imagery to detect, classify, and assess marine debris and underwater anomalies in real-time.
          </p>
        </div>

        <div className="header-status-telemetry">
          <div className="telemetry-pill">
            <span className="pill-indicator-dot" />
            <span className="telemetry-key">NEURAL ENGINE:</span>
            <span className="telemetry-val">RT-DETR Acoustic V2</span>
          </div>
          <div className="telemetry-pill">
            <span className="telemetry-key">SSS DUAL-BAND:</span>
            <span className="telemetry-val">455 / 900 kHz</span>
          </div>
        </div>
      </header>

      {/* Main Workflow Layout Container */}
      <main className="sonar-workspace-layout">
        {/* Step 1: Upload Dropzone (Collapses into summary once file is picked) */}
        <section className="workspace-uploader-section">
          <SonarUploader
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
            onClear={handleClear}
            isAnalyzing={isAnalyzing}
          />
        </section>

        {/* Step 2 & 3: Interactive Workspace (Shown when file is selected) */}
        {selectedFile && (
          <div className="analysis-active-grid">
            {/* Left Column: Interactive Sonar Viewer + Action Trigger */}
            <div className="viewer-column">
              <div className="viewer-card-wrapper">
                <div className="section-card-header">
                  <div className="header-label-group">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                    <span className="section-title">Acoustic Sonar Visualizer</span>
                  </div>
                  <span className="section-badge">INTERACTIVE VIEWPORT</span>
                </div>

                {/* The Sonar Viewer Component */}
                <SonarViewer
                  imageUrl={selectedFile.previewUrl}
                  detectionResult={detectionResult}
                  isAnalyzing={isAnalyzing}
                  onImageDimensionsLoaded={setImageDimensions}
                />
              </div>

              {/* Action Toolbar / "Analyze Sonar" CTA */}
              {!detectionResult && !isAnalyzing && (
                <div className="analyze-action-bar">
                  <div className="action-bar-info">
                    <span className="ready-indicator-icon">⚡</span>
                    <div>
                      <div className="action-main-text">Sonar Payload Ready for AI Inference</div>
                      <div className="action-sub-text">Neural pipeline will perform slant-range correction, anomaly localization, and classification.</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-primary-analyze"
                    onClick={handleAnalyze}
                    id="btn-run-sonar-analysis"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    <span>Analyze Sonar</span>
                  </button>
                </div>
              )}

              {/* Live Multi-Stage Analysis Progress */}
              {isAnalyzing && (
                <AnalysisProgress progress={analysisProgress} />
              )}

              {/* Error Alert */}
              {analysisError && (
                <div className="analysis-error-banner">
                  <span className="error-icon">✕</span>
                  <div className="error-content">
                    <strong>Analysis Failed:</strong> {analysisError}
                  </div>
                  <button type="button" className="btn-retry" onClick={handleAnalyze}>
                    Retry Analysis
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Scan Metadata & Detection Results */}
            <div className="telemetry-column">
              {/* Scan Metadata Card */}
              <ScanInfo
                selectedFile={selectedFile}
                imageDimensions={imageDimensions}
              />

              {/* Detection Result Card (Appears after analysis) */}
              {detectionResult && (
                <DetectionResult
                  result={detectionResult}
                  onReset={handleClear}
                  onExportReport={(rpt) => console.log('Exported report:', rpt)}
                />
              )}

              {/* Pre-Analysis Guide / AI Capabilities Card */}
              {!detectionResult && !isAnalyzing && (
                <div className="ai-capabilities-card">
                  <div className="card-mini-header">
                    <span className="cyan-bullet">◈</span>
                    <span>AI Detection Capabilities</span>
                  </div>
                  <ul className="capabilities-list">
                    <li>
                      <span className="cap-tag">Ghost Fishing Nets</span>
                      <span className="cap-desc">Diffuse high-contrast synthetic netting clusters</span>
                    </li>
                    <li>
                      <span className="cap-tag">Submerged Structures</span>
                      <span className="cap-desc">Shipwrecks, metal containers &amp; underwater pipelines</span>
                    </li>
                    <li>
                      <span className="cap-tag">False Positive Filtering</span>
                      <span className="cap-desc">Distinguishes natural bedrock/ridges from artificial hazards</span>
                    </li>
                    <li>
                      <span className="cap-tag">Risk &amp; Depth Sounding</span>
                      <span className="cap-desc">Calculates seabed depth sounding and retrieval priority</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
