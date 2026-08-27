import React, { useState, useRef, useEffect } from 'react';

/**
 * SonarViewer Component
 *
 * Provides a high-precision acoustic sonar display with:
 * - Zoom In (+), Zoom Out (-), Reset Zoom (1:1)
 * - Panning/drag support when zoomed in while keeping image contained
 * - Port/Starboard channel grid indicators and nadir line
 * - Dynamic AI detection bounding box overlay for Ghost Net / anomalies
 * - Filter color modes (Standard Sonar / Thermal Acoustic / High Contrast)
 */
export default function SonarViewer({
  imageUrl,
  detectionResult,
  isAnalyzing,
  onImageDimensionsLoaded
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showOverlay, setShowOverlay] = useState(true);
  const [colorMode, setColorMode] = useState('standard'); // 'standard' | 'thermal' | 'emerald'
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef(null);
  const imageRef = useRef(null);

  const MIN_ZOOM = 0.5;
  const MAX_ZOOM = 4.0;
  const ZOOM_STEP = 0.25;

  // Zoom handlers
  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Mouse wheel zoom
  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  // Drag & Pan handlers to keep image contained
  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || zoom <= 1) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;

    // Constrain pan within reasonable boundaries based on zoom
    const maxPanX = (zoom - 1) * 300;
    const maxPanY = (zoom - 1) * 200;

    setPan({
      x: Math.max(-maxPanX, Math.min(maxPanX, newX)),
      y: Math.max(-maxPanY, Math.min(maxPanY, newY))
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleImageLoad = (e) => {
    if (onImageDimensionsLoaded) {
      onImageDimensionsLoaded({
        naturalWidth: e.target.naturalWidth || 2048,
        naturalHeight: e.target.naturalHeight || 1024,
        aspectRatio: (e.target.naturalWidth / e.target.naturalHeight).toFixed(2)
      });
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Filter styles for acoustic false coloring
  const getFilterStyle = () => {
    switch (colorMode) {
      case 'thermal':
        return 'hue-rotate(180deg) saturate(1.8) contrast(1.2)';
      case 'emerald':
        return 'hue-rotate(90deg) brightness(1.1) contrast(1.3)';
      default:
        return 'none';
    }
  };

  return (
    <div
      ref={containerRef}
      className={`sonar-viewer-container ${isFullscreen ? 'fullscreen-active' : ''}`}
      id="sonar-viewport"
    >
      {/* Top Telemetry Header Bar */}
      <div className="viewer-toolbar">
        <div className="toolbar-left">
          <div className="status-live-indicator">
            <span className="live-dot" />
            <span>SSS ACOUSTIC VIEWPORT</span>
          </div>
          <div className="channel-indicator">
            <span className="channel-pill">PORT / STBD CHANNELS</span>
          </div>
        </div>

        {/* Sonar View Controls */}
        <div className="toolbar-controls">
          {/* Color Palette Toggle */}
          <div className="control-group">
            <span className="control-label">Acoustic LUT:</span>
            <button
              type="button"
              className={`lut-btn ${colorMode === 'standard' ? 'active' : ''}`}
              onClick={() => setColorMode('standard')}
              title="Standard Ocean Cyan"
            >
              Ocean
            </button>
            <button
              type="button"
              className={`lut-btn ${colorMode === 'thermal' ? 'active' : ''}`}
              onClick={() => setColorMode('thermal')}
              title="Thermal Acoustic"
            >
              Thermal
            </button>
          </div>

          <div className="toolbar-divider" />

          {/* Overlay Toggle (if detection available) */}
          {detectionResult && (
            <button
              type="button"
              className={`btn-overlay-toggle ${showOverlay ? 'active' : ''}`}
              onClick={() => setShowOverlay(!showOverlay)}
              id="btn-toggle-detection-overlay"
              title="Toggle AI Bounding Box Overlay"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="4,3" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>{showOverlay ? 'Hide Overlay' : 'Show Overlay'}</span>
            </button>
          )}

          {/* Zoom In, Zoom Out, Reset */}
          <div className="zoom-controls-group">
            <button
              type="button"
              className="btn-zoom"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              title="Zoom Out (-)"
              id="btn-zoom-out"
            >
              −
            </button>
            <span className="zoom-level-badge" id="zoom-percentage-badge">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              className="btn-zoom"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              title="Zoom In (+)"
              id="btn-zoom-in"
            >
              +
            </button>
            <button
              type="button"
              className="btn-zoom-reset"
              onClick={handleResetZoom}
              title="Reset Zoom (1:1)"
              id="btn-zoom-reset"
            >
              ↺ Reset
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            type="button"
            className="btn-fullscreen"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            id="btn-viewer-fullscreen"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isFullscreen ? (
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
              ) : (
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Main Acoustic Viewport Frame */}
      <div
        className={`viewport-screen ${isDragging ? 'grabbing' : zoom > 1 ? 'grab' : ''}`}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Sonar Channel Grid Overlays */}
        <div className="channel-grid-lines">
          <div className="grid-depth-marker marker-top">0m (Port Margin)</div>
          <div className="grid-depth-marker marker-center">Nadir (Towfish Track)</div>
          <div className="grid-depth-marker marker-bottom">150m (Starboard Margin)</div>
        </div>

        {/* Acoustic Range Ticks */}
        <div className="range-ruler-top">
          <span>0m</span>
          <span>25m</span>
          <span>50m</span>
          <span>75m (Nadir)</span>
          <span>100m</span>
          <span>125m</span>
          <span>150m</span>
        </div>

        {/* Contained Image & Detection Layer Container */}
        <div
          className="viewport-image-wrapper"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.15s ease-out'
          }}
        >
          {imageUrl ? (
            <div className="image-relative-container">
              <img
                ref={imageRef}
                src={imageUrl}
                alt="Side-Scan Sonar Acoustic Data"
                className="sonar-display-image"
                style={{ filter: getFilterStyle() }}
                onLoad={handleImageLoad}
                draggable={false}
              />

              {/* Scanning Ray effect during Analysis */}
              {isAnalyzing && (
                <div className="acoustic-sweep-beam" />
              )}

              {/* AI Detection Bounding Box & Target Callout */}
              {detectionResult && showOverlay && (
                <div
                  className="detection-bounding-box"
                  style={{
                    left: `${detectionResult.boundingBox?.x || 35}%`,
                    top: `${detectionResult.boundingBox?.y || 38}%`,
                    width: `${detectionResult.boundingBox?.width || 28}%`,
                    height: `${detectionResult.boundingBox?.height || 32}%`
                  }}
                >
                  {/* Highlighting Reticle Corners */}
                  <span className="reticle-corner top-left" />
                  <span className="reticle-corner top-right" />
                  <span className="reticle-corner bottom-left" />
                  <span className="reticle-corner bottom-right" />

                  {/* Sonar Acoustic Target Badge */}
                  <div className="detection-pin-tag">
                    <span className="pin-warning-icon">⚠</span>
                    <span className="pin-object-name">{detectionResult.object}</span>
                    <span className="pin-conf">{(detectionResult.confidence || 94.7).toFixed(1)}%</span>
                  </div>

                  {/* Target Acoustic Crosshairs */}
                  <div className="target-crosshair" />
                </div>
              )}
            </div>
          ) : (
            <div className="viewport-empty-placeholder">
              <p>No sonar image loaded.</p>
            </div>
          )}
        </div>

        {/* Viewport Floating Mini-HUD */}
        <div className="viewport-mini-hud">
          <div className="hud-metric">
            <span className="hud-metric-label">ZOOM:</span>
            <span className="hud-metric-value">{zoom.toFixed(2)}x</span>
          </div>
          <div className="hud-metric">
            <span className="hud-metric-label">SWATH:</span>
            <span className="hud-metric-value">150m Dual</span>
          </div>
          {detectionResult && (
            <div className="hud-metric hud-alert">
              <span className="hud-metric-label">TARGET:</span>
              <span className="hud-metric-value">{detectionResult.object} (HIGH RISK)</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
