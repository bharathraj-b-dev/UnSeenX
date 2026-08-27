/**
 * DeepScan Reports Mock Data
 * Centralized data layer for Ministry of Earth Sciences (MoES) Marine Survey Reports
 * Structure prepared for future FastAPI / PostgreSQL backend integration
 */

export const reportsSummary = {
  availableReports: 24,
  thisMonth: 8,
  highRiskReports: 6
};

export const surveyOptions = [
  'Chennai Coastal Survey',
  'Bay Survey Sector B',
  'Coastal Survey Sector A',
  'Eastern Survey Zone',
  'Marine Survey Zone C',
  'Coromandel Deep Trench'
];

export const reportTypes = [
  'All Reports',
  'Survey Summary',
  'Anomaly Detection',
  'High-Risk Assessment',
  'Marine Debris Report'
];

export const riskLevels = [
  'All',
  'High',
  'Medium',
  'Low'
];

export const dateFilterOptions = [
  'Today',
  'Last 7 Days',
  'Last 30 Days',
  'Custom Range'
];

export const initialReportsList = [
  {
    id: 'DS-2026-00124',
    survey: 'Chennai Coastal Survey',
    type: 'Anomaly Detection',
    detections: 18,
    highRisk: 3,
    mediumRisk: 7,
    lowRisk: 8,
    date: '27 Aug 2026',
    rawDate: '2026-08-27',
    status: 'Completed',
    vessel: 'ORV Sagar Nidhi',
    sector: 'Sector 04B — Coromandel Coastal Shelf',
    sensor: 'Dual-Frequency Side-Scan Sonar (455/900 kHz)',
    operator: 'MoES Operator #04',
    executiveSummary: '18 potential underwater anomalies were identified during this survey. 3 detections were classified as high priority and require further inspection.',
    breakdown: [
      { objectType: 'Ghost Net', count: 6, highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: 4, highestRisk: 'MEDIUM' },
      { objectType: 'Shipwreck', count: 2, highestRisk: 'MEDIUM' },
      { objectType: 'Other Debris', count: 3, highestRisk: 'HIGH' },
      { objectType: 'Natural Formation', count: 3, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0842',
        objectType: 'Ghost Net',
        confidence: '94.7%',
        coordinates: '13.0827° N, 80.2707° E',
        depth: '34.6 m',
        priority: 'HIGH',
        dimensions: '18m × 6m synthetic mesh',
        hazard: 'Critical entanglement risk to marine life and fishing trawlers.'
      },
      {
        id: 'DET-2026-0731',
        objectType: 'Other Debris',
        confidence: '91.4%',
        coordinates: '13.0881° N, 80.2748° E',
        depth: '19.7 m',
        priority: 'HIGH',
        dimensions: '4.2m metallic cluster',
        hazard: 'Submerged navigational hazard in shallow shipping lane.'
      },
      {
        id: 'DET-2026-0688',
        objectType: 'Synthetic Container',
        confidence: '93.1%',
        coordinates: '13.0860° N, 80.2780° E',
        depth: '26.0 m',
        priority: 'HIGH',
        dimensions: '6.1m ISO container',
        hazard: 'Possible chemical contaminant container resting on seabed.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.0827, lon: 80.2707, label: 'Ghost Net', risk: 'HIGH', x: 54, y: 44 },
      { id: 'M2', lat: 13.0912, lon: 80.2814, label: 'Pipe / Cylinder', risk: 'MEDIUM', x: 78, y: 26 },
      { id: 'M3', lat: 13.0743, lon: 80.2631, label: 'Shipwreck', risk: 'MEDIUM', x: 32, y: 68 },
      { id: 'M4', lat: 13.0881, lon: 80.2748, label: 'Other Debris', risk: 'HIGH', x: 65, y: 33 },
      { id: 'M5', lat: 13.0795, lon: 80.2682, label: 'Natural Formation', risk: 'LOW', x: 46, y: 52 }
    ]
  },
  {
    id: 'DS-2026-00123',
    survey: 'Bay Survey Sector B',
    type: 'Marine Debris Report',
    detections: 24,
    highRisk: 5,
    mediumRisk: 11,
    lowRisk: 8,
    date: '26 Aug 2026',
    rawDate: '2026-08-26',
    status: 'Completed',
    vessel: 'ORV Sagar Kanya',
    sector: 'Bay of Bengal — Sector 02',
    sensor: 'Bathymetric Multibeam + SSS',
    operator: 'MoES Hydrographer #02',
    executiveSummary: 'Comprehensive benthic survey across 32 km² identified 24 anthropogenic debris contacts, including 5 high-threat commercial fishing gear clusters.',
    breakdown: [
      { objectType: 'Ghost Net', count: 8, highestRisk: 'HIGH' },
      { objectType: 'Synthetic Container', count: 4, highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: 5, highestRisk: 'MEDIUM' },
      { objectType: 'Shipwreck Fragment', count: 3, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 4, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0771',
        objectType: 'Ghost Net',
        confidence: '96.2%',
        coordinates: '13.1120° N, 80.2940° E',
        depth: '42.1 m',
        priority: 'HIGH',
        dimensions: '25m heavy monofilament netting',
        hazard: 'Active ghost fishing hazard spanning coral ridge.'
      },
      {
        id: 'DET-2026-0765',
        objectType: 'Synthetic Container',
        confidence: '89.8%',
        coordinates: '13.1054° N, 80.2882° E',
        depth: '38.5 m',
        priority: 'HIGH',
        dimensions: '8m corroded tank',
        hazard: 'Structural degradation with benthic silt disturbance.'
      },
      {
        id: 'DET-2026-0750',
        objectType: 'Ghost Net',
        confidence: '93.5%',
        coordinates: '13.0988° N, 80.2810° E',
        depth: '36.2 m',
        priority: 'HIGH',
        dimensions: '14m purse seine remnant',
        hazard: 'Surface buoy line snag hazard.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.1120, lon: 80.2940, label: 'Ghost Net', risk: 'HIGH', x: 70, y: 25 },
      { id: 'M2', lat: 13.1054, lon: 80.2882, label: 'Synthetic Container', risk: 'HIGH', x: 60, y: 40 },
      { id: 'M3', lat: 13.0988, lon: 80.2810, label: 'Ghost Net', risk: 'HIGH', x: 45, y: 55 }
    ]
  },
  {
    id: 'DS-2026-00122',
    survey: 'Coastal Survey Sector A',
    type: 'High-Risk Assessment',
    detections: 11,
    highRisk: 4,
    mediumRisk: 4,
    lowRisk: 3,
    date: '25 Aug 2026',
    rawDate: '2026-08-25',
    status: 'Completed',
    vessel: 'ORV Sagar Nidhi',
    sector: 'North Coastal Zone A',
    sensor: 'High-Resolution 900 kHz Sonar',
    operator: 'MoES Lead Scientist #01',
    executiveSummary: 'Targeted high-risk assessment along shipping fairway. 11 underwater objects surveyed; 4 urgent physical obstructions documented.',
    breakdown: [
      { objectType: 'Ghost Net', count: 3, highestRisk: 'HIGH' },
      { objectType: 'Submerged Cable Line', count: 2, highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: 3, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 3, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0640',
        objectType: 'Submerged Cable Line',
        confidence: '95.4%',
        coordinates: '13.0650° N, 80.2520° E',
        depth: '18.4 m',
        priority: 'HIGH',
        dimensions: '120m unmapped cable segment',
        hazard: 'Anchorage snag and vessel anchor fouling risk.'
      },
      {
        id: 'DET-2026-0632',
        objectType: 'Ghost Net',
        confidence: '92.1%',
        coordinates: '13.0712° N, 80.2598° E',
        depth: '22.0 m',
        priority: 'HIGH',
        dimensions: '16m trawl net',
        hazard: 'Diver and submersible propeller entanglement.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.0650, lon: 80.2520, label: 'Submerged Cable Line', risk: 'HIGH', x: 25, y: 75 },
      { id: 'M2', lat: 13.0712, lon: 80.2598, label: 'Ghost Net', risk: 'HIGH', x: 38, y: 60 }
    ]
  },
  {
    id: 'DS-2026-00121',
    survey: 'Eastern Survey Zone',
    type: 'Survey Summary',
    detections: 31,
    highRisk: 2,
    mediumRisk: 14,
    lowRisk: 15,
    date: '24 Aug 2026',
    rawDate: '2026-08-24',
    status: 'Completed',
    vessel: 'BTV Sagar Sampada',
    sector: 'Eastern Continental Slope',
    sensor: 'Multi-Frequency SSS + Magnetometer',
    operator: 'MoES Operator #03',
    executiveSummary: 'Routine acoustic transect mapping of Eastern Zone across 50 km². 31 seabed contacts cataloged with predominant geological and inert formations.',
    breakdown: [
      { objectType: 'Natural Formation', count: 12, highestRisk: 'LOW' },
      { objectType: 'Pipe / Cylinder', count: 8, highestRisk: 'MEDIUM' },
      { objectType: 'Shipwreck', count: 4, highestRisk: 'MEDIUM' },
      { objectType: 'Ghost Net', count: 4, highestRisk: 'HIGH' },
      { objectType: 'Other Debris', count: 3, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0512',
        objectType: 'Ghost Net',
        confidence: '90.3%',
        coordinates: '13.1240° N, 80.3100° E',
        depth: '58.2 m',
        priority: 'HIGH',
        dimensions: '20m gill net bundle',
        hazard: 'Benthic fauna trap in marine protected sanctuary boundary.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.1240, lon: 80.3100, label: 'Ghost Net', risk: 'HIGH', x: 82, y: 18 },
      { id: 'M2', lat: 13.1180, lon: 80.3010, label: 'Shipwreck', risk: 'MEDIUM', x: 68, y: 30 }
    ]
  },
  {
    id: 'DS-2026-00120',
    survey: 'Marine Survey Zone C',
    type: 'Anomaly Detection',
    detections: 16,
    highRisk: 1,
    mediumRisk: 6,
    lowRisk: 9,
    date: '22 Aug 2026',
    rawDate: '2026-08-22',
    status: 'Completed',
    vessel: 'ORV Sagar Nidhi',
    sector: 'Central Shelf Zone C',
    sensor: 'Side-Scan Sonar 450 kHz',
    operator: 'MoES Operator #04',
    executiveSummary: '16 seabed acoustic anomalies logged. 1 high-priority derelict fishing apparatus confirmed for ROV retrieval.',
    breakdown: [
      { objectType: 'Ghost Net', count: 2, highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: 4, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 8, highestRisk: 'LOW' },
      { objectType: 'Other Debris', count: 2, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0498',
        objectType: 'Ghost Net',
        confidence: '93.8%',
        coordinates: '13.0780° N, 80.2670° E',
        depth: '29.4 m',
        priority: 'HIGH',
        dimensions: '15m tangled nylon rope & mesh',
        hazard: 'Entanglement hazard on submarine communication corridor.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.0780, lon: 80.2670, label: 'Ghost Net', risk: 'HIGH', x: 48, y: 50 }
    ]
  },
  {
    id: 'DS-2026-00119',
    survey: 'Coromandel Deep Trench',
    type: 'High-Risk Assessment',
    detections: 22,
    highRisk: 6,
    mediumRisk: 10,
    lowRisk: 6,
    date: '20 Aug 2026',
    rawDate: '2026-08-20',
    status: 'Completed',
    vessel: 'ORV Sagar Kanya',
    sector: 'Deep Bathymetric Trench',
    sensor: 'Deep-Tow Synthetic Aperture Sonar',
    operator: 'MoES Lead Scientist #01',
    executiveSummary: 'Deep trench inspection revealed 6 critical metal containers and heavy fishing gear debris at 85m bathymetry.',
    breakdown: [
      { objectType: 'Synthetic Container', count: 4, highestRisk: 'HIGH' },
      { objectType: 'Ghost Net', count: 5, highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: 7, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 6, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0410',
        objectType: 'Synthetic Container',
        confidence: '97.1%',
        coordinates: '13.1402° N, 80.3420° E',
        depth: '84.6 m',
        priority: 'HIGH',
        dimensions: '12m ISO shipping container',
        hazard: 'Seafloor impact with potential toxic payload.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.1402, lon: 80.3420, label: 'Synthetic Container', risk: 'HIGH', x: 88, y: 12 }
    ]
  },
  {
    id: 'DS-2026-00118',
    survey: 'Chennai Coastal Survey',
    type: 'Survey Summary',
    detections: 14,
    highRisk: 0,
    mediumRisk: 5,
    lowRisk: 9,
    date: '18 Aug 2026',
    rawDate: '2026-08-18',
    status: 'Completed',
    vessel: 'ORV Sagar Nidhi',
    sector: 'South Harbor Approach',
    sensor: 'Side-Scan Sonar 450 kHz',
    operator: 'MoES Operator #04',
    executiveSummary: 'South harbor approach clear of high-risk obstructions. 14 minor low/medium contacts recorded.',
    breakdown: [
      { objectType: 'Pipe / Cylinder', count: 4, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 7, highestRisk: 'LOW' },
      { objectType: 'Other Debris', count: 3, highestRisk: 'LOW' }
    ],
    highRiskFindings: [],
    mapCoordinates: [
      { id: 'M1', lat: 13.0620, lon: 80.2480, label: 'Pipe Segment', risk: 'MEDIUM', x: 20, y: 80 }
    ]
  },
  {
    id: 'DS-2026-00117',
    survey: 'Bay Survey Sector B',
    type: 'Marine Debris Report',
    detections: 19,
    highRisk: 2,
    mediumRisk: 9,
    lowRisk: 8,
    date: '16 Aug 2026',
    rawDate: '2026-08-16',
    status: 'Completed',
    vessel: 'BTV Sagar Sampada',
    sector: 'Bay of Bengal — Sector 02',
    sensor: 'High-Res SSS (900 kHz)',
    operator: 'MoES Hydrographer #02',
    executiveSummary: '19 debris targets isolated. 2 high-risk nylon net agglomerations identified on coral margin.',
    breakdown: [
      { objectType: 'Ghost Net', count: 5, highestRisk: 'HIGH' },
      { objectType: 'Other Debris', count: 6, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 8, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0374',
        objectType: 'Ghost Net',
        confidence: '91.8%',
        coordinates: '13.1010° N, 80.2850° E',
        depth: '33.0 m',
        priority: 'HIGH',
        dimensions: '18m tangled trawl line',
        hazard: 'Coral smothering hazard.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.1010, lon: 80.2850, label: 'Ghost Net', risk: 'HIGH', x: 55, y: 38 }
    ]
  },
  {
    id: 'DS-2026-00116',
    survey: 'Coastal Survey Sector A',
    type: 'Anomaly Detection',
    detections: 8,
    highRisk: 1,
    mediumRisk: 3,
    lowRisk: 4,
    date: '14 Aug 2026',
    rawDate: '2026-08-14',
    status: 'Processing',
    vessel: 'ORV Sagar Nidhi',
    sector: 'North Coastal Zone A',
    sensor: 'Side-Scan Sonar Dual-Band',
    operator: 'MoES Operator #04',
    executiveSummary: 'Acoustic swath ingestion in progress (82% processed). 8 prelim anomalies identified with 1 high-priority target.',
    breakdown: [
      { objectType: 'Ghost Net', count: 2, highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: 2, highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: 4, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0312',
        objectType: 'Ghost Net',
        confidence: '89.2%',
        coordinates: '13.0690° N, 80.2580° E',
        depth: '24.5 m',
        priority: 'HIGH',
        dimensions: '12m net fragment',
        hazard: 'Nearshore navigation risk.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.0690, lon: 80.2580, label: 'Ghost Net', risk: 'HIGH', x: 34, y: 65 }
    ]
  },
  {
    id: 'DS-2026-00115',
    survey: 'Eastern Survey Zone',
    type: 'High-Risk Assessment',
    detections: 5,
    highRisk: 2,
    mediumRisk: 2,
    lowRisk: 1,
    date: '12 Aug 2026',
    rawDate: '2026-08-12',
    status: 'Draft',
    vessel: 'ORV Sagar Kanya',
    sector: 'Eastern Survey Zone B',
    sensor: 'Bathymetric Swath',
    operator: 'MoES Lead Scientist #01',
    executiveSummary: 'Draft assessment compiling acoustic sonar records and magnetic anomaly detections for operator verification.',
    breakdown: [
      { objectType: 'Shipwreck', count: 1, highestRisk: 'HIGH' },
      { objectType: 'Synthetic Container', count: 1, highestRisk: 'HIGH' },
      { objectType: 'Natural Formation', count: 3, highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: 'DET-2026-0280',
        objectType: 'Shipwreck',
        confidence: '95.0%',
        coordinates: '13.1310° N, 80.3200° E',
        depth: '62.0 m',
        priority: 'HIGH',
        dimensions: '45m unchartered wooden hull',
        hazard: 'Submerged navigational hazard in deep draft route.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.1310, lon: 80.3200, label: 'Shipwreck', risk: 'HIGH', x: 80, y: 15 }
    ]
  }
];

// Helper to generate dynamic mock report when operator submits report generation form
export const createMockReport = (formData) => {
  const reportNumber = 125 + Math.floor(Math.random() * 800);
  const id = `DS-2026-00${reportNumber}`;
  const totalDet = Math.floor(Math.random() * 20) + 8;
  const highR = formData.type === 'High-Risk Assessment' 
    ? Math.floor(Math.random() * 4) + 3 
    : Math.floor(Math.random() * 3) + 1;
  const medR = Math.floor(Math.random() * 6) + 3;
  const lowR = Math.max(1, totalDet - highR - medR);

  return {
    id,
    survey: formData.survey || 'Chennai Coastal Survey',
    type: formData.type || 'Anomaly Detection',
    detections: totalDet,
    highRisk: highR,
    mediumRisk: medR,
    lowRisk: lowR,
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    rawDate: new Date().toISOString().split('T')[0],
    status: 'Completed',
    vessel: 'ORV Sagar Nidhi',
    sector: `${formData.survey} — Primary Transect Corridor`,
    sensor: 'Side-Scan Sonar 455 kHz Dual-Band',
    operator: 'MoES Hydrographic Survey Lead',
    executiveSummary: `${totalDet} underwater objects and sonar anomalies were documented during this survey period (${formData.startDate || 'Recent'} to ${formData.endDate || 'Present'}). ${highR} detections were classified as high-priority environmental/navigational hazards.`,
    breakdown: [
      { objectType: 'Ghost Net', count: Math.ceil(totalDet * 0.35), highestRisk: 'HIGH' },
      { objectType: 'Pipe / Cylinder', count: Math.ceil(totalDet * 0.2), highestRisk: 'MEDIUM' },
      { objectType: 'Synthetic Container', count: Math.ceil(totalDet * 0.15), highestRisk: 'HIGH' },
      { objectType: 'Shipwreck', count: Math.ceil(totalDet * 0.1), highestRisk: 'MEDIUM' },
      { objectType: 'Natural Formation', count: Math.max(2, totalDet - Math.ceil(totalDet * 0.8)), highestRisk: 'LOW' }
    ],
    highRiskFindings: [
      {
        id: `DET-2026-${Math.floor(Math.random() * 800) + 100}`,
        objectType: 'Ghost Net',
        confidence: '95.2%',
        coordinates: '13.0845° N, 80.2730° E',
        depth: '28.4 m',
        priority: 'HIGH',
        dimensions: '22m × 8m synthetic polymer net',
        hazard: 'Critical entanglement risk for marine fauna.'
      },
      {
        id: `DET-2026-${Math.floor(Math.random() * 800) + 100}`,
        objectType: 'Synthetic Container',
        confidence: '91.8%',
        coordinates: '13.0890° N, 80.2790° E',
        depth: '32.1 m',
        priority: 'HIGH',
        dimensions: '6.1m ISO freight box',
        hazard: 'Submerged physical barrier in active shipping corridor.'
      }
    ],
    mapCoordinates: [
      { id: 'M1', lat: 13.0845, lon: 80.2730, label: 'Ghost Net', risk: 'HIGH', x: 58, y: 40 },
      { id: 'M2', lat: 13.0890, lon: 80.2790, label: 'Synthetic Container', risk: 'HIGH', x: 74, y: 28 },
      { id: 'M3', lat: 13.0760, lon: 80.2650, label: 'Pipe / Cylinder', risk: 'MEDIUM', x: 36, y: 62 }
    ],
    generatedOptions: formData.includes || {}
  };
};
