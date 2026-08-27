/**
 * DeepScan Dashboard Mock Data
 * Centralized data layer for Ministry of Earth Sciences (MoES) Marine Intelligence Platform
 * Structure is prepared for future FastAPI backend integration
 */

export const systemMeta = {
  appName: 'DeepScan',
  brandSubtitle: 'MARINE INTELLIGENCE',
  fullSubtitle: 'AI-Powered Underwater Intelligence & Marine Anomaly Detection',
  organization: 'Ministry of Earth Sciences (MoES)',
  systemStatus: 'SYSTEM OPERATIONAL',
  currentDate: '27 AUG 2026',
  currentTime: '09:42 IST',
  activeSurveySector: 'Sector 04B — Coromandel Coastal Shelf',
  surveyVessel: 'ORV Sagar Nidhi',
  sonarFrequency: '450 kHz Side-Scan Sonar'
};

export const kpiMetrics = [
  {
    id: 'kpi-scans',
    label: 'SONAR SCANS',
    value: '1,248',
    rawValue: 1248,
    description: 'Processed survey scans',
    trend: '+38 today',
    trendType: 'positive',
    category: 'coverage'
  },
  {
    id: 'kpi-anomalies',
    label: 'ANOMALIES DETECTED',
    value: '347',
    rawValue: 347,
    description: 'Potential underwater objects',
    trend: '+14 new',
    trendType: 'neutral',
    category: 'detection'
  },
  {
    id: 'kpi-high-risk',
    label: 'HIGH-RISK DETECTIONS',
    value: '42',
    rawValue: 42,
    description: 'Require operator attention',
    trend: 'Priority queue',
    trendType: 'alert',
    category: 'risk'
  }
];

export const detectionActivityData = {
  title: 'Detection Activity',
  subtitle: 'Anomalies detected during the last 7 days',
  total7Days: 347,
  days: [
    { day: 'Mon', date: '21 Aug', detections: 42, highRisk: 5, sonarKm2: 18.2 },
    { day: 'Tue', date: '22 Aug', detections: 58, highRisk: 8, sonarKm2: 24.5 },
    { day: 'Wed', date: '23 Aug', detections: 49, highRisk: 6, sonarKm2: 21.0 },
    { day: 'Thu', date: '24 Aug', detections: 65, highRisk: 9, sonarKm2: 27.8 },
    { day: 'Fri', date: '25 Aug', detections: 52, highRisk: 7, sonarKm2: 22.4 },
    { day: 'Sat', date: '26 Aug', detections: 38, highRisk: 3, sonarKm2: 16.5 },
    { day: 'Sun', date: '27 Aug', detections: 43, highRisk: 4, sonarKm2: 19.1 }
  ]
};

export const riskDistributionData = {
  title: 'Risk Overview',
  subtitle: 'Current detection severity distribution',
  totalDetections: 347,
  categories: [
    {
      level: 'LOW',
      label: 'Low Risk',
      percentage: 58,
      count: 201,
      color: '#10B981', // Restrained emerald/teal
      bgLight: 'rgba(16, 185, 129, 0.12)',
      description: 'Natural formations, minor biological clusters'
    },
    {
      level: 'MEDIUM',
      label: 'Medium Risk',
      percentage: 30,
      count: 104,
      color: '#F59E0B', // Restrained amber
      bgLight: 'rgba(245, 158, 11, 0.12)',
      description: 'Submerged infrastructure, inert debris'
    },
    {
      level: 'HIGH',
      label: 'High Risk',
      percentage: 12,
      count: 42,
      color: '#EF4444', // Noticeable crimson
      bgLight: 'rgba(239, 68, 68, 0.12)',
      description: 'Hazardous ghost nets, navigational obstacles'
    }
  ]
};

export const recentDetectionsData = [
  {
    id: 'DET-2026-0842',
    objectType: 'Ghost Net',
    category: 'Hazardous Debris',
    latitude: '13.0827° N',
    longitude: '80.2707° E',
    latNum: 13.0827,
    lonNum: 80.2707,
    confidence: '94.7%',
    confidenceNum: 94.7,
    risk: 'HIGH',
    time: '08:42',
    depth: '22.4 m',
    swathId: 'SW-04B-882'
  },
  {
    id: 'DET-2026-0817',
    objectType: 'Pipe / Cylinder',
    category: 'Subsea Infrastructure',
    latitude: '13.0912° N',
    longitude: '80.2814° E',
    latNum: 13.0912,
    lonNum: 80.2814,
    confidence: '88.2%',
    confidenceNum: 88.2,
    risk: 'MEDIUM',
    time: '08:17',
    depth: '31.8 m',
    swathId: 'SW-04B-879'
  },
  {
    id: 'DET-2026-0754',
    objectType: 'Shipwreck',
    category: 'Archaeological / Navigational',
    latitude: '13.0743° N',
    longitude: '80.2631° E',
    latNum: 13.0743,
    lonNum: 80.2631,
    confidence: '96.1%',
    confidenceNum: 96.1,
    risk: 'MEDIUM',
    time: '07:54',
    depth: '28.5 m',
    swathId: 'SW-04B-864'
  },
  {
    id: 'DET-2026-0731',
    objectType: 'Other Debris',
    category: 'Anthropogenic Waste',
    latitude: '13.0881° N',
    longitude: '80.2748° E',
    latNum: 13.0881,
    lonNum: 80.2748,
    confidence: '91.4%',
    confidenceNum: 91.4,
    risk: 'HIGH',
    time: '07:31',
    depth: '19.7 m',
    swathId: 'SW-04B-858'
  },
  {
    id: 'DET-2026-0712',
    objectType: 'Natural Formation',
    category: 'Benthic Outcrop',
    latitude: '13.0795° N',
    longitude: '80.2682° E',
    latNum: 13.0795,
    lonNum: 80.2682,
    confidence: '92.4%',
    confidenceNum: 92.4,
    risk: 'LOW',
    time: '07:12',
    depth: '16.2 m',
    swathId: 'SW-04B-851'
  }
];

export const mapDetectionsData = [
  {
    id: 'M-01',
    objectType: 'Ghost Net',
    risk: 'HIGH',
    confidence: '94.7%',
    latitude: '13.0827° N',
    longitude: '80.2707° E',
    xPercent: 54,
    yPercent: 44,
    depth: '22.4 m',
    time: '08:42',
    dimensions: '18m × 6m mesh',
    sensor: 'SSS High-Freq (900kHz)'
  },
  {
    id: 'M-02',
    objectType: 'Pipe / Cylinder',
    risk: 'MEDIUM',
    confidence: '88.2%',
    latitude: '13.0912° N',
    longitude: '80.2814° E',
    xPercent: 78,
    yPercent: 26,
    depth: '31.8 m',
    time: '08:17',
    dimensions: '12m linear segment',
    sensor: 'SSS Dual-Freq'
  },
  {
    id: 'M-03',
    objectType: 'Shipwreck',
    risk: 'MEDIUM',
    confidence: '96.1%',
    latitude: '13.0743° N',
    longitude: '80.2631° E',
    xPercent: 32,
    yPercent: 68,
    depth: '28.5 m',
    time: '07:54',
    dimensions: '34m hull outline',
    sensor: 'Bathymetric Swath'
  },
  {
    id: 'M-04',
    objectType: 'Other Debris',
    risk: 'HIGH',
    confidence: '91.4%',
    latitude: '13.0881° N',
    longitude: '80.2748° E',
    xPercent: 65,
    yPercent: 33,
    depth: '19.7 m',
    time: '07:31',
    dimensions: '4.2m metallic cluster',
    sensor: 'SSS High-Freq'
  },
  {
    id: 'M-05',
    objectType: 'Natural Formation',
    risk: 'LOW',
    confidence: '92.4%',
    latitude: '13.0795° N',
    longitude: '80.2682° E',
    xPercent: 46,
    yPercent: 52,
    depth: '16.2 m',
    time: '07:12',
    dimensions: 'Reef outcrop',
    sensor: 'SSS Standard'
  },
  {
    id: 'M-06',
    objectType: 'Synthetic Container',
    risk: 'HIGH',
    confidence: '93.1%',
    latitude: '13.0860° N',
    longitude: '80.2780° E',
    xPercent: 72,
    yPercent: 40,
    depth: '26.0 m',
    time: '06:48',
    dimensions: '6.1m ISO container',
    sensor: 'SSS High-Freq'
  },
  {
    id: 'M-07',
    objectType: 'Submerged Cable Line',
    risk: 'LOW',
    confidence: '95.0%',
    latitude: '13.0720° N',
    longitude: '80.2590° E',
    xPercent: 22,
    yPercent: 75,
    depth: '14.8 m',
    time: '06:15',
    dimensions: 'Linear conduit',
    sensor: 'Magnetic + SSS'
  }
];

export const systemStatusData = [
  {
    name: 'SONAR PROCESSING',
    status: 'ONLINE',
    indicator: 'online',
    detail: '450 kHz Raw Swath Pipeline'
  },
  {
    name: 'AI DETECTION ENGINE',
    status: 'ONLINE',
    indicator: 'online',
    detail: 'YOLO-Sonar v4.2 & SAM-Marine'
  },
  {
    name: 'GEOLOCATION SERVICE',
    status: 'ONLINE',
    indicator: 'online',
    detail: 'DGPS / USBL Acoustic Positioning'
  },
  {
    name: 'DATA SYNC',
    status: '2 MIN AGO',
    indicator: 'synced',
    detail: 'MoES Central Telemetry Server'
  }
];

export const navigationItems = [
  { id: 'overview', label: 'Overview', active: true },
  { id: 'sonar-analysis', label: 'Sonar Analysis', active: false },
  { id: 'marine-map', label: 'Marine Map', active: false },
  { id: 'detection-history', label: 'Detection History', active: false },
  { id: 'reports', label: 'Reports', active: false }
];
