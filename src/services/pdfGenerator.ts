import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generates a professional PDF invoice based on the Rupamakna Creative template.
 */
export const generateInvoicePDF = (booking: any) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  
  // --- Header & Logo ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("RM", pageWidth / 2, 20, { align: "center" });
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("rupamakna.cr", pageWidth / 2, 25, { align: "center" });

  // --- Title ---
  doc.setFontSize(32);
  doc.setFont("helvetica", "bold");
  doc.text("INVOICE", 20, 45);
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Rupamakna Creative | Photo & Video Service", 20, 52);

  // --- Info Section ---
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Date:", 20, 65);
  doc.setFont("helvetica", "normal");
  doc.text(new Date(booking.eventDate).toLocaleDateString('id-ID'), 35, 65);

  doc.setFont("helvetica", "bold");
  doc.text("Prepared for:", 20, 70);
  doc.setFont("helvetica", "normal");
  doc.text(booking.clientName, 45, 70);

  // Venue Address (Right Side)
  const venueLabel = "Alamat Venue:";
  const venueValue = booking.venueAddress || "Lokasi belum ditentukan";
  doc.setFont("helvetica", "bold");
  doc.text(venueLabel, 120, 65);
  doc.setFont("helvetica", "normal");
  const splitVenue = doc.splitTextToSize(venueValue, 60);
  doc.text(splitVenue, 148, 65);

  // --- Table ---
  const tableData = [
    [
      { content: `${booking.eventType}\nPackage: ${booking.packageName || 'Standard'}`, styles: { cellPadding: 5 } },
      "1",
      `Rp ${booking.amount.toLocaleString('id-ID')}`
    ]
  ];

  autoTable(doc, {
    startY: 85,
    head: [['DESCRIPTION', 'QTY', 'UNIT PRICE']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
    columnStyles: {
      0: { cellWidth: 100 },
      1: { cellWidth: 20, halign: 'center' },
      2: { cellWidth: 50, halign: 'right' }
    }
  });

  const finalY = (doc as any).lastAutoTable.finalY;

  // --- Summary Section ---
  const summaryX = 130;
  doc.setFontSize(10);
  
  doc.text("TOTAL", summaryX, finalY + 10);
  doc.text(`Rp ${booking.amount.toLocaleString('id-ID')}`, pageWidth - 20, finalY + 10, { align: "right" });
  
  doc.setFont("helvetica", "bold");
  doc.text("DP", summaryX, finalY + 17);
  const dpAmount = booking.amount * 0.3;
  doc.text(`Rp ${dpAmount.toLocaleString('id-ID')}`, pageWidth - 20, finalY + 17, { align: "right" });
  
  doc.text("REMAINING", summaryX, finalY + 24);
  doc.text(`Rp ${(booking.amount - dpAmount).toLocaleString('id-ID')}`, pageWidth - 20, finalY + 24, { align: "right" });

  // --- Payment Terms & QRIS ---
  doc.setFont("helvetica", "bold");
  doc.text("PAYMENT TERMS", 20, finalY + 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const terms = [
    "Please complete bill payments before Due Date",
    "We accept payment via QRIS and Transfer Bank",
    "MANDIRI 1710015105664",
    "A/N Moh Zidny Firhan Rizaldi"
  ];
  doc.text(terms, 20, finalY + 48);

  // QRIS Placeholder (Simulated with a box)
  doc.setDrawColor(200);
  doc.rect(pageWidth - 50, finalY + 40, 30, 30);
  doc.setFontSize(7);
  doc.text("QRIS SCAN", pageWidth - 35, finalY + 57, { align: "center" });
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("RUPAMAKNA CREATIVE", pageWidth - 35, finalY + 38, { align: "center" });

  // --- Footer ---
  const footerY = 270;
  doc.setFillColor(245, 245, 245);
  doc.rect(0, footerY, pageWidth, 27, 'F');
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("rupamakna.cr", pageWidth / 2, footerY + 8, { align: "center" });
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("Jl. Indragiri, RT 01 / RW 01, Dukuh Masaran, Desa Nambak", pageWidth / 2, footerY + 14, { align: "center" });
  doc.text("Kec. Bungkal, Kab. Ponorogo, Jawa Timur", pageWidth / 2, footerY + 18, { align: "center" });
  doc.text("0852-3511-1741 | @rupamakna | @rm.capture", pageWidth / 2, footerY + 22, { align: "center" });

  return doc.output('blob');
};