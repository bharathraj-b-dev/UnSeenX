/**
 * Abyss Scan - Sonar Analysis API Service
 *
 * This module handles communication with the backend detection pipeline.
 * Currently configured with mock data simulating AI processing stages.
 * Can be seamlessly replaced with a real FastAPI endpoint: POST /api/detect
 */

// Toggle between Mock Mode and live FastAPI Backend
export const USE_MOCK_API = true;
export const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://localhost:8000';

/**
 * Standard detection result schema matching Abyss Scan specifications.
 */
export const DEFAULT_MOCK_DETECTION = {
  id: 'DET-2026-089-GN',
  object: 'Ghost Net',
  confidence: 94.7, // 94.7%
  category: 'Artificial', // 'Artificial' | 'Natural'
  risk: 'HIGH', // 'LOW' | 'MEDIUM' | 'HIGH'
  estimatedDepth: 34.6, // in meters
  coordinates: {
    lat: '13.0827° N',
    lon: '80.2707° E',
    mgrs: '44NVP88414457',
    surveyZone: 'Bay of Bengal - Sector 4B'
  },
  boundingBox: {
    x: 35, // percentage from left
    y: 38, // percentage from top
    width: 28, // percentage width
    height: 32 // percentage height
  },
  acousticSignature: {
    frequency: '455 kHz (High-Res SSS)',
    swathRange: '75 m Port / 75 m Starboard',
    towAltitude: '8.2 m',
    signalToNoiseRatio: '+24.8 dB',
    acousticShadowLength: '12.4 m',
    backscatterIntensity: 'High Contrast Diffuse'
  },
  classificationDetails: {
    primaryClassification: 'Artificial Debris (Ghost Fishing Net)',
    secondaryAlternatives: [
      { label: 'Submerged Rope Cluster', confidence: 3.2 },
      { label: 'Natural Reef Outcrop', confidence: 2.1 }
    ],
    environmentalRiskAssessment: 'Critical entanglement hazard for marine megafauna and benthic ecosystems. High recovery priority.'
  },
  metadata: {
    analyzedAt: new Date().toISOString(),
    aiModel: 'AbyssNet-v2 (RT-DETR Acoustic)',
    inferenceTimeMs: 420
  }
};

/**
 * Curated Side-Scan Sonar Sample Images for instant demo and testing
 */
export const SAMPLE_SONAR_SCANS = [
  {
    id: 'sample-ghost-net',
    name: 'SSS_Survey_BayOfBengal_0402.png',
    title: 'Ghost Net Entanglement Field',
    description: 'High-density synthetic netting resting on silt seafloor with extended acoustic shadow.',
    category: 'Debris Target',
    depth: '34.6 m',
    frequency: '455 kHz',
    fileSize: '4.8 MB',
    dimensions: '2048 x 1024',
    // High-resolution SVG acoustic sonar rendering
    previewUrl: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
        <defs>
          <radialGradient id="sonarGlow" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#162c4a"/>
            <stop offset="50%" stop-color="#0a192f"/>
            <stop offset="100%" stop-color="#040b16"/>
          </radialGradient>
          <linearGradient id="waterColumn" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#050e1c"/>
            <stop offset="48%" stop-color="#02050b"/>
            <stop offset="50%" stop-color="#00f0ff" stop-opacity="0.3"/>
            <stop offset="52%" stop-color="#02050b"/>
            <stop offset="100%" stop-color="#050e1c"/>
          </linearGradient>
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" result="noise" />
            <feColorMatrix type="matrix" values="0.1 0 0 0 0.05  0 0.3 0 0 0.18  0 0 0.4 0 0.28  0 0 0 0.6 0" />
            <feBlend mode="screen" in="SourceGraphic" result="blend" />
          </filter>
          <pattern id="gridPattern" width="50" height="50" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="50" y2="0" stroke="rgba(0, 240, 255, 0.07)" stroke-width="1" />
            <line x1="0" y1="0" x2="0" y2="50" stroke="rgba(0, 240, 255, 0.07)" stroke-width="1" />
          </pattern>
        </defs>
        
        <!-- Background Sonar Bed -->
        <rect width="1000" height="500" fill="url(#sonarGlow)"/>
        
        <!-- Acoustic Noise / Seabed Texture -->
        <rect width="1000" height="500" fill="url(#gridPattern)"/>
        
        <!-- Seafloor Ripple Bands -->
        <path d="M0,80 Q250,110 500,85 T1000,90" fill="none" stroke="rgba(0,210,255,0.12)" stroke-width="14" />
        <path d="M0,140 Q300,120 600,145 T1000,135" fill="none" stroke="rgba(0,180,240,0.1)" stroke-width="18" />
        <path d="M0,360 Q200,380 500,355 T1000,370" fill="none" stroke="rgba(0,210,255,0.12)" stroke-width="16" />
        <path d="M0,420 Q350,440 700,415 T1000,430" fill="none" stroke="rgba(0,180,240,0.1)" stroke-width="20" />
        
        <!-- Center Nadir / Towfish Track Line (Blind Zone / Water Column) -->
        <rect x="0" y="235" width="1000" height="30" fill="url(#waterColumn)" />
        <line x1="0" y1="250" x2="1000" y2="250" stroke="#00f0ff" stroke-width="1.5" stroke-dasharray="8,6" opacity="0.6"/>
        <text x="20" y="246" fill="#00f0ff" font-family="monospace" font-size="11" opacity="0.8">◄ PORT CHANNEL</text>
        <text x="20" y="262" fill="#00f0ff" font-family="monospace" font-size="11" opacity="0.8">► STARBOARD CHANNEL</text>
        
        <!-- Anomaly Target: Ghost Net on Port Swath -->
        <!-- Acoustic Reflection Highlight -->
        <g transform="translate(370, 150)">
          <!-- Acoustic Highlight (Bright returns from dense net meshes) -->
          <ellipse cx="60" cy="40" rx="65" ry="32" fill="rgba(0, 240, 255, 0.28)" filter="blur(6px)"/>
          <path d="M15,30 Q40,15 80,25 T120,45 Q90,65 50,55 Z" fill="#46d6ea" opacity="0.85" />
          <path d="M25,35 L105,35 M35,25 L95,50 M30,45 L100,20 M50,15 L80,60" stroke="#b2f5ea" stroke-width="2" opacity="0.9" stroke-dasharray="4,2"/>
          
          <!-- Acoustic Shadow (Dark zone behind object away from towfish track) -->
          <path d="M15,20 L5,-40 L135,-40 L120,35 Z" fill="#01060e" opacity="0.95"/>
          <path d="M5,-40 Q70,-50 135,-40" stroke="rgba(0,0,0,0.8)" stroke-width="2"/>
        </g>
        
        <!-- Natural Bedrock Formations (Reference) -->
        <g transform="translate(720, 340)">
          <path d="M0,20 Q30,5 70,25 T130,15" fill="none" stroke="rgba(255, 255, 255, 0.25)" stroke-width="6"/>
          <path d="M10,25 L10,60 L120,60 L125,20 Z" fill="#020812" opacity="0.85"/>
        </g>
        
        <!-- Range Scale & Grid telemetry -->
        <line x1="200" y1="10" x2="200" y2="490" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3"/>
        <line x1="400" y1="10" x2="400" y2="490" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3"/>
        <line x1="600" y1="10" x2="600" y2="490" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3"/>
        <line x1="800" y1="10" x2="800" y2="490" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3"/>
        
        <!-- Top Overlay Telemetry -->
        <rect x="15" y="15" width="220" height="42" rx="4" fill="rgba(6, 16, 33, 0.85)" stroke="rgba(0, 240, 255, 0.3)" stroke-width="1"/>
        <text x="25" y="32" fill="#00f0ff" font-family="monospace" font-size="11" font-weight="bold">ABYSS SCAN | SSS-455kHz</text>
        <text x="25" y="47" fill="#94a3b8" font-family="monospace" font-size="9">RANGE: 75m | DEPTH: 34.6m</text>
      </svg>
    `)
  },
  {
    id: 'sample-shipwreck-frame',
    name: 'SSS_HullStructure_Transect_081.png',
    title: 'Submerged Hull Timber Anomaly',
    description: 'Linear structural acoustic shadow corresponding to artificial wreckage anomaly.',
    category: 'Wreck Target',
    depth: '42.1 m',
    frequency: '900 kHz',
    fileSize: '6.2 MB',
    dimensions: '2048 x 1024',
    previewUrl: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
        <defs>
          <radialGradient id="sonarGlow2" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#192b45"/>
            <stop offset="100%" stop-color="#040914"/>
          </radialGradient>
        </defs>
        <rect width="1000" height="500" fill="url(#sonarGlow2)"/>
        <!-- Nadir Track -->
        <rect x="0" y="240" width="1000" height="20" fill="#020408"/>
        <line x1="0" y1="250" x2="1000" y2="250" stroke="#00f0ff" stroke-width="1" stroke-dasharray="6,6" opacity="0.5"/>
        <!-- Hull Structure Shape -->
        <g transform="translate(420, 110)">
          <path d="M0,60 L140,20 L160,35 L20,75 Z" fill="#67e8f9" opacity="0.9"/>
          <path d="M0,60 L20,-20 L180,-60 L160,35 Z" fill="#01040a" opacity="0.95"/>
          <line x1="30" y1="52" x2="45" y2="-10" stroke="#b2f5ea" stroke-width="1.5"/>
          <line x1="70" y1="40" x2="85" y2="-22" stroke="#b2f5ea" stroke-width="1.5"/>
          <line x1="110" y1="28" x2="125" y2="-34" stroke="#b2f5ea" stroke-width="1.5"/>
        </g>
        <text x="25" y="32" fill="#00f0ff" font-family="monospace" font-size="11" font-weight="bold">ABYSS SCAN | SSS-900kHz</text>
        <text x="25" y="47" fill="#94a3b8" font-family="monospace" font-size="9">RANGE: 50m | DEPTH: 42.1m</text>
      </svg>
    `)
  }
];

/**
 * Simulates the AI pipeline with realistic progressive stages or calls POST /api/detect.
 *
 * @param {File|Object} fileData - The selected sonar image file or sample metadata
 * @param {Object} metadata - Optional survey parameters (depth, frequency, tow altitude)
 * @param {Function} onProgress - Callback receiving ({ stage, percent, label })
 * @returns {Promise<Object>} Detection results
 */
export async function analyzeSonarImage(fileData, metadata = {}, onProgress = null) {
  // If connected to a real FastAPI backend:
  if (!USE_MOCK_API) {
    return await callFastApiDetect(fileData, metadata, onProgress);
  }

  // --- MOCK PIPELINE SIMULATION ---
  const stages = [
    { percent: 18, label: 'Reading Sonar Acoustic Headers & Metadata', step: 1 },
    { percent: 42, label: 'Applying Slant-Range Correction & Speckle Denoising', step: 2 },
    { percent: 68, label: 'Executing Deep Neural Acoustic Inference (RT-DETR)', step: 3 },
    { percent: 86, label: 'Distinguishing Natural Seafloor vs Artificial Debris', step: 4 },
    { percent: 96, label: 'Evaluating Bathymetric Depth & Environmental Risk', step: 5 },
    { percent: 100, label: 'Analysis Complete', step: 6 }
  ];

  for (const stage of stages) {
    if (onProgress) {
      onProgress(stage);
    }
    // Dynamic delay between stages for natural feel
    await new Promise((resolve) => setTimeout(resolve, stage.percent === 100 ? 250 : 420));
  }

  // Build dynamic mock response based on input
  return {
    ...DEFAULT_MOCK_DETECTION,
    fileName: fileData?.name || 'Sonar_Scan_Input.png',
    fileSize: fileData?.size ? `${(fileData.size / (1024 * 1024)).toFixed(2)} MB` : '4.8 MB',
    surveyMetadata: {
      sonarFrequency: metadata.frequency || '455 kHz (High Resolution)',
      towAltitude: metadata.towAltitude || '8.2 m Above Seabed',
      swathWidth: metadata.swathWidth || '150 m Total (75m Port / 75m Stbd)',
      acousticChannel: 'Dual-Channel Side-Scan',
      depthRange: '30m - 50m Bathymetry'
    },
    analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  };
}

/**
 * Future FastAPI Connector for POST /api/detect
 * Ready to be connected when backend server is online.
 */
async function callFastApiDetect(fileData, metadata, onProgress) {
  if (onProgress) {
    onProgress({ percent: 20, label: 'Uploading sonar payload to FastAPI /api/detect...' });
  }

  const formData = new FormData();
  if (fileData instanceof File) {
    formData.append('file', fileData);
  } else if (fileData?.url) {
    formData.append('file_url', fileData.url);
  }
  formData.append('frequency', metadata.frequency || '455kHz');
  formData.append('survey_zone', metadata.zone || 'Sector-4B');

  const response = await fetch(`${API_BASE_URL}/api/detect`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error(`Detection API error (${response.status}): ${response.statusText}`);
  }

  if (onProgress) {
    onProgress({ percent: 100, label: 'Detection Complete' });
  }

  const data = await response.json();
  return data;
}
