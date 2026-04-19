export interface Booking {
  id: string;
  vendorId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventDate: string;
  eventType: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  amount: number;
  createdAt: string;
}

export interface VendorSettings {
  id: string;
  businessName: string;
  googleCalendarId?: string;
  whatsappToken?: string;
  whatsappDevice?: string;
}