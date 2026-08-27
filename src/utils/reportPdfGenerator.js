import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generates and downloads a client-side scientific/government PDF report for DeepScan.
 * 
 * @param {Object} report The selected report object
 * @returns {Promise<boolean>} Resolves to true when download initiates
 */
export const generateReportPdf = async (report) => {
  if (!report) {
    throw new Error('No report data provided');
  }

  // Create A4 portrait document
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  // Oceanographic theme color palette
  const colors = {
    primary: [10, 15, 29],         // Deep abyssal navy (#0A0F1D)
    secondary: [16, 25, 44],       // Panel navy (#10192C)
    accent: [6, 182, 212],         // Cyan (#06B6D4)
    accentDark: [8, 145, 178],     // Cyan dark (#0891B2)
    textDark: [15, 23, 42],        // Slate 900
    textMuted: [100, 116, 139],    // Slate 500
    textLight: [248, 250, 252],    // White / Off-white
    border: [203, 213, 225],       // Slate 300
    cardBg: [241, 245, 249],       // Slate 100
    riskHighBg: [254, 242, 242],   // Light Red
    riskHighText: [220, 38, 38],   // Red 600
    riskMedBg: [254, 243, 199],    // Light Amber
    riskMedText: [217, 119, 6],    // Amber 600
    riskLowBg: [236, 253, 245],    // Light Emerald
    riskLowText: [5, 150, 105]     // Emerald 600
  };

  // Helper: check page space & add page if needed
  const checkPageSpace = (neededHeight) => {
    if (y + neededHeight > pageHeight - 20) {
      doc.addPage();
      y = 16;
      drawSubHeader();
    }
  };

  // Subheader on subsequent pages
  const drawSubHeader = () => {
    doc.setFillColor(...colors.primary);
    doc.rect(0, 0, pageWidth, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...colors.textLight);
    doc.text(`DeepScan Marine Intelligence • ${report.id} • ${report.survey}`, margin, 5.5);
    doc.setTextColor(...colors.accent);
    doc.text('OFFICIAL SCIENTIFIC RECORD', pageWidth - margin, 5.5, { align: 'right' });
    y = 14;
  };

  // -------------------------------------------------------------
  // 1. TOP HEADER & BRANDING BANNER
  // -------------------------------------------------------------
  doc.setFillColor(...colors.primary);
  doc.rect(0, 0, pageWidth, 32, 'F');

  // Accent Line under header
  doc.setFillColor(...colors.accent);
  doc.rect(0, 32, pageWidth, 1.2, 'F');

  // DeepScan Title & Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...colors.textLight);
  doc.text('DeepScan', margin, 11);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...colors.accent);
  doc.text('UNDERWATER ANOMALY INTELLIGENCE & SSS ACOUSTIC PLATFORM', margin + 30, 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text('Ministry of Earth Sciences (MoES) • Hydrographic Survey & Anomaly Assessment', margin, 17);

  // Right Header Meta Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...colors.textLight);
  doc.text(`REPORT ID: ${report.id}`, pageWidth - margin, 11, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} IST`, pageWidth - margin, 17, { align: 'right' });

  // Status Pill in header
  const statusStr = (report.status || 'Completed').toUpperCase();
  doc.setFillColor(16, 185, 129);
  doc.roundedRect(pageWidth - margin - 26, 21, 26, 5, 1, 1, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(255, 255, 255);
  doc.text(statusStr, pageWidth - margin - 13, 24.5, { align: 'center' });

  y = 38;

  // -------------------------------------------------------------
  // 2. SURVEY & TECHNICAL SPECIFICATIONS CARD
  // -------------------------------------------------------------
  doc.setFillColor(...colors.cardBg);
  doc.setDrawColor(...colors.border);
  doc.roundedRect(margin, y, contentWidth, 24, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...colors.textDark);
  doc.text(report.survey, margin + 4, y + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...colors.accentDark);
  doc.text(`TYPE: ${report.type.toUpperCase()}`, margin + 4, y + 11);

  // Metadata items inside card
  const specCol1 = margin + 4;
  const specCol2 = margin + (contentWidth * 0.52);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...colors.textMuted);
  doc.text('Survey Vessel:', specCol1, y + 17);
  doc.text('Sensor Payload:', specCol1, y + 21);

  doc.text('Operational Sector:', specCol2, y + 17);
  doc.text('Authority / Lead:', specCol2, y + 21);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.textDark);
  doc.text(report.vessel || 'ORV Sagar Nidhi', specCol1 + 22, y + 17);
  doc.text(report.sensor || '455 kHz Side-Scan Sonar (SSS)', specCol1 + 22, y + 21);

  doc.text(report.sector || 'Sector 04B — Coastal Shelf', specCol2 + 25, y + 17);
  doc.text(report.operator || 'MoES Hydrographer #04', specCol2 + 25, y + 21);

  y += 28;

  // -------------------------------------------------------------
  // 3. EXECUTIVE SUMMARY
  // -------------------------------------------------------------
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...colors.textDark);
  doc.text('1. EXECUTIVE SUMMARY', margin, y);
  y += 3;

  doc.setDrawColor(...colors.accent);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + 45, y);
  y += 4;

  const execSummaryText = report.executiveSummary ||
    `${report.detections} potential underwater anomalies were identified during this survey. ${report.highRisk} detections were classified as high priority and require further inspection.`;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...colors.textDark);
  const splitExec = doc.splitTextToSize(execSummaryText, contentWidth - 4);
  doc.text(splitExec, margin + 2, y);
  y += (splitExec.length * 4.2) + 4;

  // -------------------------------------------------------------
  // 4. DETECTION SUMMARY METRICS
  // -------------------------------------------------------------
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...colors.textDark);
  doc.text('2. DETECTION SEVERITY SUMMARY', margin, y);
  y += 3;

  doc.setDrawColor(...colors.accent);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + 60, y);
  y += 4;

  const boxWidth = (contentWidth - 9) / 4;
  const boxHeight = 14;

  const metrics = [
    { label: 'TOTAL DETECTIONS', value: String(report.detections), color: colors.accentDark },
    { label: 'HIGH RISK', value: String(report.highRisk), color: colors.riskHighText },
    { label: 'MEDIUM RISK', value: String(report.mediumRisk || 0), color: colors.riskMedText },
    { label: 'LOW RISK', value: String(report.lowRisk || 0), color: colors.riskLowText }
  ];

  metrics.forEach((m, idx) => {
    const bx = margin + idx * (boxWidth + 3);
    doc.setFillColor(...colors.cardBg);
    doc.setDrawColor(...colors.border);
    doc.roundedRect(bx, y, boxWidth, boxHeight, 1, 1, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...colors.textMuted);
    doc.text(m.label, bx + boxWidth / 2, y + 4.5, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...m.color);
    doc.text(m.value, bx + boxWidth / 2, y + 11.5, { align: 'center' });
  });

  y += boxHeight + 8;

  // -------------------------------------------------------------
  // 5. DETECTION BREAKDOWN TABLE
  // -------------------------------------------------------------
  checkPageSpace(45);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...colors.textDark);
  doc.text('3. DETECTION BREAKDOWN', margin, y);
  y += 3;

  doc.setDrawColor(...colors.accent);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + 48, y);
  y += 4;

  const breakdownRows = (report.breakdown || [
    { objectType: 'Ghost Net', count: 6, highestRisk: 'HIGH' },
    { objectType: 'Pipe / Cylinder', count: 4, highestRisk: 'MEDIUM' },
    { objectType: 'Shipwreck', count: 2, highestRisk: 'MEDIUM' },
    { objectType: 'Other Debris', count: 3, highestRisk: 'HIGH' },
    { objectType: 'Natural Formation', count: 3, highestRisk: 'LOW' }
  ]).map((b) => [b.objectType, String(b.count), b.highestRisk]);

  autoTable(doc, {
    startY: y,
    head: [['OBJECT CLASSIFICATION', 'DETECTED COUNT', 'HIGHEST RISK TIER']],
    body: breakdownRows,
    theme: 'grid',
    margin: { left: margin, right: margin },
    headStyles: {
      fillColor: colors.primary,
      textColor: colors.textLight,
      fontSize: 7.5,
      fontStyle: 'bold',
      halign: 'left',
      cellPadding: 2.2
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: colors.textDark,
      cellPadding: 2.2
    },
    columnStyles: {
      0: { cellWidth: contentWidth * 0.5 },
      1: { cellWidth: contentWidth * 0.25, halign: 'center' },
      2: { cellWidth: contentWidth * 0.25, halign: 'right' }
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 2) {
        const val = String(data.cell.raw).toUpperCase();
        if (val === 'HIGH') {
          data.cell.styles.textColor = colors.riskHighText;
          data.cell.styles.fontStyle = 'bold';
        } else if (val === 'MEDIUM') {
          data.cell.styles.textColor = colors.riskMedText;
          data.cell.styles.fontStyle = 'bold';
        } else if (val === 'LOW') {
          data.cell.styles.textColor = colors.riskLowText;
          data.cell.styles.fontStyle = 'bold';
        }
      }
    }
  });

  y = doc.lastAutoTable.finalY + 8;

  // -------------------------------------------------------------
  // 6. HIGH-RISK FINDINGS & HAZARD ASSESSMENTS
  // -------------------------------------------------------------
  checkPageSpace(50);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...colors.textDark);
  doc.text('4. HIGH-PRIORITY HAZARDS & ANOMALIES', margin, y);
  y += 3;

  doc.setDrawColor(...colors.accent);
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + 68, y);
  y += 4;

  const findings = report.highRiskFindings || [];

  if (findings.length === 0) {
    doc.setFillColor(...colors.cardBg);
    doc.setDrawColor(...colors.border);
    doc.roundedRect(margin, y, contentWidth, 10, 1, 1, 'FD');
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(...colors.riskLowText);
    doc.text('No critical high-priority environmental or navigational hazards logged for this survey.', margin + 4, y + 6);
    y += 14;
  } else {
    findings.forEach((finding, fIdx) => {
      checkPageSpace(26);

      doc.setFillColor(254, 242, 242); // Light red alert background
      doc.setDrawColor(252, 165, 165); // Border red
      doc.roundedRect(margin, y, contentWidth, 22, 1, 1, 'FD');

      // Left Accent bar on finding card
      doc.setFillColor(...colors.riskHighText);
      doc.rect(margin, y, 2, 22, 'F');

      // Title & ID
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...colors.riskHighText);
      doc.text(`[${fIdx + 1}] ${finding.objectType} (${finding.id || 'PRIORITY TARGET'})`, margin + 5, y + 5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...colors.riskHighText);
      doc.text(`PRIORITY: ${finding.priority || 'HIGH'}`, pageWidth - margin - 4, y + 5, { align: 'right' });

      // Telemetry row
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...colors.textDark);
      doc.text(`Confidence: ${finding.confidence}`, margin + 5, y + 10);
      doc.text(`Coordinates: ${finding.coordinates}`, margin + 45, y + 10);
      doc.text(`Depth: ${finding.depth}`, margin + 100, y + 10);
      doc.text(`Dimensions: ${finding.dimensions || 'N/A'}`, margin + 135, y + 10);

      // Hazard description
      if (finding.hazard) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7);
        doc.setTextColor(185, 28, 28);
        const splitHazard = doc.splitTextToSize(`Hazard Note: ${finding.hazard}`, contentWidth - 10);
        doc.text(splitHazard, margin + 5, y + 15);
      }

      y += 24;
    });
  }

  y += 4;

  // -------------------------------------------------------------
  // 7. GEOSPATIAL & BATHYMETRIC CONTACT LOG
  // -------------------------------------------------------------
  if (report.mapCoordinates && report.mapCoordinates.length > 0) {
    checkPageSpace(40);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...colors.textDark);
    doc.text('5. GEOSPATIAL ANOMALY COORDINATES', margin, y);
    y += 3;

    doc.setDrawColor(...colors.accent);
    doc.setLineWidth(0.4);
    doc.line(margin, y, margin + 65, y);
    y += 4;

    const geoRows = report.mapCoordinates.map((c, idx) => [
      c.id || `LOC-0${idx + 1}`,
      c.label || 'Sonar Contact',
      c.risk || 'NORMAL',
      `${c.lat ? c.lat.toFixed(4) + '° N' : '13.0827° N'}`,
      `${c.lon ? c.lon.toFixed(4) + '° E' : '80.2707° E'}`
    ]);

    autoTable(doc, {
      startY: y,
      head: [['MARKER ID', 'CONTACT IDENTIFIER', 'SEVERITY TIER', 'LATITUDE', 'LONGITUDE']],
      body: geoRows,
      theme: 'grid',
      margin: { left: margin, right: margin },
      headStyles: {
        fillColor: colors.secondary,
        textColor: colors.textLight,
        fontSize: 7,
        fontStyle: 'bold',
        halign: 'left',
        cellPadding: 2
      },
      bodyStyles: {
        fontSize: 7,
        textColor: colors.textDark,
        cellPadding: 2
      }
    });

    y = doc.lastAutoTable.finalY + 6;
  }

  // -------------------------------------------------------------
  // 8. CERTIFICATION / SIGN-OFF FOOTER ON EACH PAGE
  // -------------------------------------------------------------
  const totalPages = doc.internal.getNumberOfPages();

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    // Footer background line
    doc.setDrawColor(...colors.border);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 10, pageWidth - margin, pageHeight - 10);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...colors.textMuted);
    doc.text(
      'DeepScan Marine Intelligence • Ministry of Earth Sciences (MoES) • Autonomous Hydrographic Survey Workstation',
      margin,
      pageHeight - 6
    );

    doc.setFont('helvetica', 'bold');
    doc.text(
      `Page ${i} of ${totalPages}`,
      pageWidth - margin,
      pageHeight - 6,
      { align: 'right' }
    );
  }

  // Save / trigger automatic client-side download
  const filename = `DeepScan_Report_${report.id}.pdf`;
  doc.save(filename);

  return true;
};
