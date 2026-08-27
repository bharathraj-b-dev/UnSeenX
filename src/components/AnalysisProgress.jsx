import React from 'react';

/**
 * AnalysisProgress Component
 *
 * Displays a multi-stage AI pipeline progress visualizer with animated
 * acoustic waveforms, stage checkpoints, and telemetry logs.
 */
export default function AnalysisProgress({ progress = { percent: 0, label: 'Initializing...', step: 1 } }) {
  const steps = [
    { number: 1, title: 'Header Ingestion', desc: 'Validating SSS acoustic frequency' },
    { number: 2, title: 'Denoise & Preprocess', desc: 'Slant-range correction' },
    { number: 3, title: 'Neural Detection', desc: 'RT-DETR anomaly bounding' },
    { number: 4, title: 'Classification', desc: 'Natural seafloor vs Artificial' },
    { number: 5, title: 'Risk Modeling', desc: 'Depth & priority estimation' }
  ];

  const currentStep = progress.step || 1;
  const percent = Math.min(100, Math.max(0, progress.percent || 0));

  return (
    <div className="analysis-progress-panel" id="analysis-progress-container">
      {/* Visual Header with Acoustic Radar Pulse */}
      <div className="progress-header">
        <div className="radar-spinner-container">
          <div className="radar-pulse-ring ring-1" />
          <div className="radar-pulse-ring ring-2" />
          <div className="radar-sweep-cone" />
          <div className="radar-center-core" />
        </div>

        <div className="progress-title-block">
          <div className="progress-status-badge">
            <span className="live-pulse-dot" />
            <span>AI ACOUSTIC PIPELINE ACTIVE</span>
          </div>
          <h3 className="progress-current-label">{progress.label}</h3>
          <p className="progress-sub-label">Processing side-scan sonar imagery through deep neural acoustic models...</p>
        </div>

        <div className="progress-percentage-display">
          <span className="progress-number">{percent}%</span>
          <span className="progress-unit">INFERENCE</span>
        </div>
      </div>

      {/* Main Glowing Progress Bar */}
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{
            width: `${percent}%`,
            transition: 'width 0.35s ease-in-out'
          }}
        >
          <div className="progress-glow-tip" />
        </div>
      </div>

      {/* Multi-Stage Stepper Grid */}
      <div className="pipeline-steps-grid">
        {steps.map((step) => {
          const isDone = currentStep > step.number || percent === 100;
          const isActive = currentStep === step.number && percent < 100;

          return (
            <div
              key={step.number}
              className={`pipeline-step-card ${isDone ? 'step-done' : ''} ${isActive ? 'step-active' : ''}`}
            >
              <div className="step-badge">
                {isDone ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <span>0{step.number}</span>
                )}
              </div>
              <div className="step-info">
                <div className="step-title">{step.title}</div>
                <div className="step-desc">{step.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
