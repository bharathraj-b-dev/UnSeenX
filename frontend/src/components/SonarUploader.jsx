import React, { useState, useRef } from 'react';
import { SAMPLE_SONAR_SCANS } from '../api/sonarApi';

/**
 * SonarUploader Component
 *
 * Provides a drag-and-drop and file browser upload interface tailored for
 * Side-Scan Sonar (SSS) data files and image formats. Includes curated
 * sample scans for instant testing.
 */
export default function SonarUploader({ onFileSelect, selectedFile, onClear, isAnalyzing }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  const acceptedFormats = ['.png', '.jpg', '.jpeg', '.tiff', '.tif', '.bmp', '.dat'];

  const validateAndProcessFile = (file) => {
    setErrorMessage('');
    if (!file) return;

    // Check size (50MB max)
    const maxSizeMB = 50;
    if (file.size > maxSizeMB * 1024 * 1024) {
      setErrorMessage(`File exceeds the maximum limit of ${maxSizeMB}MB.`);
      return;
    }

    // Process file and create preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      onFileSelect({
        file: file,
        name: file.name,
        size: file.size,
        type: file.type || 'image/sonar-raw',
        previewUrl: e.target.result,
        uploadedAt: new Date(),
        isSample: false
      });
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read sonar file. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAnalyzing) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (isAnalyzing) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      validateAndProcessFile(file);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleSampleClick = (sample) => {
    if (isAnalyzing) return;
    setErrorMessage('');
    onFileSelect({
      file: null,
      name: sample.name,
      size: 4.8 * 1024 * 1024,
      type: 'image/png (Sample SSS)',
      previewUrl: sample.previewUrl,
      uploadedAt: new Date(),
      isSample: true,
      sampleData: sample
    });
  };

  return (
    <div className="sonar-uploader-wrapper">
      {/* Drag and Drop Zone */}
      <div
        className={`sonar-dropzone ${isDragOver ? 'drag-over' : ''} ${selectedFile ? 'has-file' : ''} ${isAnalyzing ? 'disabled' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !isAnalyzing && !selectedFile && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedFormats.join(',')}
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
          disabled={isAnalyzing}
          id="sonar-file-input"
        />

        {!selectedFile ? (
          <div className="dropzone-content">
            <div className="dropzone-radar-icon">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" opacity="0.3" />
                <path d="M12 6a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" opacity="0.6" />
                <line x1="12" y1="12" x2="19" y2="5" className="radar-sweep-needle" />
                <circle cx="12" cy="12" r="2" fill="#00f0ff" />
              </svg>
            </div>

            <div className="dropzone-text">
              <h3 className="dropzone-title">
                Drag &amp; Drop Sonar Scan Image
              </h3>
              <p className="dropzone-subtitle">
                or <span className="browse-link">browse from your computer</span>
              </p>
              <div className="format-pills">
                <span className="format-pill">PNG</span>
                <span className="format-pill">JPEG</span>
                <span className="format-pill">TIFF / TIF</span>
                <span className="format-pill">BMP</span>
                <span className="format-pill">RAW SSS</span>
              </div>
              <span className="file-size-hint">Max file size: 50MB (Dual/Single Channel Side-Scan)</span>
            </div>
          </div>
        ) : (
          <div className="selected-file-summary">
            <div className="file-info-header">
              <div className="file-icon-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <div className="file-details">
                <div className="file-name" title={selectedFile.name}>{selectedFile.name}</div>
                <div className="file-meta">
                  <span>{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</span>
                  <span className="bullet-sep">•</span>
                  <span>{selectedFile.isSample ? 'Sample Acoustic Feed' : 'Uploaded Sonar Image'}</span>
                  <span className="bullet-sep">•</span>
                  <span className="status-ready">Ready for AI Inference</span>
                </div>
              </div>
            </div>

            {!isAnalyzing && (
              <div className="uploader-actions">
                <button
                  type="button"
                  className="btn-change-file"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  id="btn-browse-replace"
                >
                  Replace File
                </button>
                <button
                  type="button"
                  className="btn-clear-file"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClear();
                  }}
                  id="btn-clear-sonar"
                  title="Remove selected scan"
                >
                  ✕ Clear
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="uploader-error">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Quick Test Drive / Sample Sonar Selector */}
      {!selectedFile && (
        <div className="sample-scans-panel">
          <div className="sample-panel-header">
            <span className="sample-tag">QUICK TEST SAMPLES</span>
            <span className="sample-subtext">Click a pre-loaded side-scan survey to test instantly:</span>
          </div>

          <div className="sample-cards-grid">
            {SAMPLE_SONAR_SCANS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className="sample-card-btn"
                onClick={() => handleSampleClick(sample)}
                disabled={isAnalyzing}
                id={`sample-btn-${sample.id}`}
              >
                <div className="sample-badge-row">
                  <span className="sample-target-type">{sample.category}</span>
                  <span className="sample-depth-tag">{sample.depth}</span>
                </div>
                <div className="sample-card-title">{sample.title}</div>
                <div className="sample-card-desc">{sample.description}</div>
                <div className="sample-card-footer">
                  <span>{sample.frequency}</span>
                  <span className="load-action-text">Load Scan →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
