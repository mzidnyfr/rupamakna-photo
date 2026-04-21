import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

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
  doc.text(`${booking.vendorName} | Photo & Video Service`, 20, 52);

  // --- Info Section ---
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Date:", 20, 65);
  doc.setFont("helvetica", "normal");
  doc.text(new Date().toLocaleDateString('id-ID'), 35, 65);

  doc.setFont("helvetica", "bold");
  doc.text("Prepared for:", 20, 70);
  doc.setFont("helvetica", "normal");
  const clientDisplayName = booking.groomName ? `${booking.groomName} & ${booking.brideName}` : booking.clientName;
  doc.text(clientDisplayName, 45, 70);

  // Venue Address
  doc.setFont("helvetica", "bold");
  doc.text("Location:", 120, 65);
  doc.setFont("helvetica", "normal");
  const splitVenue = doc.splitTextToSize(booking.venueAddress || "TBA", 60);
  doc.text(splitVenue, 140, 65);

  // --- Table ---
  const tableData = [
    [
      { content: `${booking.packageName}\nEvent Date: ${booking.eventDate} at ${booking.eventTime}`, styles: { cellPadding: 5 } },
      "1",
      `Rp ${booking.totalPrice.toLocaleString('id-ID')}`
    ]
  ];

  autoTable(doc, {
    startY: 85,
    head: [['DESCRIPTION', 'QTY', 'UNIT PRICE']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [30, 30, 30], textColor: [255, 255, 255], fontStyle: 'bold' },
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
  doc.text(`Rp ${booking.totalPrice.toLocaleString('id-ID')}`, pageWidth - 20, finalY + 10, { align: "right" });
  
  doc.setFont("helvetica", "bold");
  doc.text("DP PAID (30%)", summaryX, finalY + 17);
  doc.text(`Rp ${(booking.totalPrice * 0.3).toLocaleString('id-ID')}`, pageWidth - 20, finalY + 17, { align: "right" });
  
  doc.text("REMAINING", summaryX, finalY + 24);
  doc.text(`Rp ${(booking.totalPrice * 0.7).toLocaleString('id-ID')}`, pageWidth - 20, finalY + 24, { align: "right" });

  // --- Footer ---
  const footerY = 270;
  doc.setFillColor(245, 245, 245);
  doc.rect(0, footerY, pageWidth, 27, 'F');
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("Terima kasih telah mempercayakan momen Anda kepada Rupamakna Creative.", pageWidth / 2, footerY + 15, { align: "center" });

  return doc.output('blob');
};