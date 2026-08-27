import React from 'react';

/**
 * ScanInfo Component
 *
 * Displays marine acoustic survey metadata, sensor telemetry, and
 * file technical specifications.
 */
export default function ScanInfo({ selectedFile, imageDimensions, customMetadata = {} }) {
  if (!selectedFile) return null;

  const fileSizeFormatted = selectedFile.size
    ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`
    : '4.8 MB';

  const dimensionsText = imageDimensions
    ? `${imageDimensions.naturalWidth} × ${imageDimensions.naturalHeight} px (${imageDimensions.aspectRatio}:1)`
    : selectedFile.sampleData?.dimensions
    ? `${selectedFile.sampleData.dimensions} px`
    : '2048 × 1024 px';

  const metadataItems = [
    {
      label: 'SOURCE FILE',
      value: selectedFile.name,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <polyline points="13 2 13 9 20 9" />
        </svg>
      )
    },
    {
      label: 'FILE SIZE',
      value: fileSizeFormatted,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      )
    },
    {
      label: 'RESOLUTION',
      value: dimensionsText,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      )
    },
    {
      label: 'SONAR FREQUENCY',
      value: customMetadata.frequency || selectedFile.sampleData?.frequency || '455 kHz (High Resolution SSS)',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <path d="M2 12h4l3-9 4 18 3-9h6" />
        </svg>
      )
    },
    {
      label: 'SWATH RANGE',
      value: customMetadata.swath || '150 m (75m Port / 75m Stbd)',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <line x1="2" y1="12" x2="22" y2="12" />
          <polyline points="6 8 2 12 6 16" />
          <polyline points="18 8 22 12 18 16" />
        </svg>
      )
    },
    {
      label: 'TOWFISH ALTITUDE',
      value: customMetadata.altitude || '8.2 m Above Seabed',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <polygon points="12 2 19 21 12 17 5 21 12 2" />
        </svg>
      )
    },
    {
      label: 'SURVEY SECTOR',
      value: 'Bay of Bengal - Sector 4B',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polygon points="12 8 8 12 12 16 16 12 12 8" />
        </svg>
      )
    },
    {
      label: 'ACOUSTIC PAYLOAD',
      value: 'Dual Slant-Range Corrected',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a10 10 0 0 1 10 10" />
          <path d="M12 6a6 6 0 0 1 6 6" />
        </svg>
      )
    }
  ];

  return (
    <div className="scan-info-card" id="scan-metadata-panel">
      <div className="scan-info-header">
        <div className="scan-info-title-group">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span className="scan-info-heading">Acoustic Survey Telemetry &amp; File Metadata</span>
        </div>
        <span className="telemetry-badge">TELEMETRY SYNCED</span>
      </div>

      <div className="scan-info-grid">
        {metadataItems.map((item, idx) => (
          <div key={idx} className="metadata-cell">
            <div className="metadata-icon-label">
              <span className="meta-icon">{item.icon}</span>
              <span className="metadata-label">{item.label}</span>
            </div>
            <div className="metadata-value" title={item.value}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
