import { jsPDF } from 'jspdf';

/**
 * Generates a PDF invoice for the booking.
 * While Puppeteer is requested for server-side, jsPDF is used here for 
 * immediate client-side preview and functionality in the browser.
 */
export const generateInvoicePDF = (booking: any) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.text('INVOICE', 105, 20, { align: 'center' });
  
  // Business Info
  doc.setFontSize(12);
  doc.text(`Invoice #: INV-${booking.id.substring(0, 8).toUpperCase()}`, 20, 40);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 50);
  
  // Client Info
  doc.text('Bill To:', 20, 70);
  doc.text(booking.clientName, 20, 80);
  doc.text(booking.clientEmail, 20, 90);
  doc.text(booking.clientPhone, 20, 100);
  
  // Booking Details
  doc.line(20, 110, 190, 110);
  doc.text('Description', 20, 120);
  doc.text('Amount', 170, 120);
  doc.line(20, 125, 190, 125);
  
  doc.text(`${booking.eventType} on ${new Date(booking.eventDate).toLocaleDateString()}`, 20, 135);
  doc.text(`$${booking.amount.toFixed(2)}`, 170, 135);
  
  // Total
  doc.line(20, 150, 190, 150);
  doc.setFontSize(14);
  doc.text('Total:', 140, 160);
  doc.text(`$${booking.amount.toFixed(2)}`, 170, 160);
  
  // Footer
  doc.setFontSize(10);
  doc.text('Thank you for your business!', 105, 200, { align: 'center' });
  
  return doc.output('blob');
};