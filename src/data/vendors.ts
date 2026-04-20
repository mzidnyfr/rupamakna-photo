export const VENDORS = {
  'rm-capture': {
    name: 'RM CAPTURE',
    category: 'Wedding Service',
    description: 'Abadikan momen sakral pernikahan Anda dengan sentuhan sinematik.',
    color: 'indigo',
    packages: [
      { id: 'akad', name: 'Akad Only', price: 2500000, features: ['4 Jam Liputan', '1 Photographer', 'Flashdisk All Files', '10 Edited Photos'] },
      { id: 'resepsi', name: 'Resepsi Only', price: 3500000, features: ['6 Jam Liputan', '2 Photographers', 'Flashdisk All Files', '20 Edited Photos'] },
      { id: 'full-day', name: 'Full Day Wedding', price: 5500000, features: ['10 Jam Liputan', '2 Photographers', '1 Videographer', 'Album Kolase', 'Cinematic Highlight'] },
    ]
  },
  'rupamakna': {
    name: 'RUPAMAKNA.CR',
    category: 'Outdoor Graduation',
    description: 'Rayakan kelulusan Anda dengan sesi foto outdoor yang estetik.',
    color: 'emerald',
    packages: [
      { id: 'indiv', name: 'Individual Session', price: 350000, features: ['45 Menit Sesi', 'Unlimited Shoots', '5 Edited Photos'] },
      { id: 'group-small', name: 'Group (3-5 pax)', price: 750000, features: ['60 Menit Sesi', 'Unlimited Shoots', '10 Edited Photos'] },
      { id: 'group-large', name: 'Large Group (>10 pax)', price: 1500000, features: ['90 Menit Sesi', 'Unlimited Shoots', '20 Edited Photos'] },
    ]
  },
  'arutala': {
    name: 'ARUTALA PHOTOBOOTH',
    category: 'Photobooth On The Spot',
    description: 'Cetak keseruan acara Anda secara instan dengan photobooth kami.',
    color: 'amber',
    packages: [
      { id: '2h', name: '2 Hours Unlimited', price: 2000000, features: ['Cetak Sepuasnya', 'Template Kustom', 'Fun Props', 'Softcopy via QR'] },
      { id: '3h', name: '3 Hours Unlimited', price: 2800000, features: ['Cetak Sepuasnya', 'Template Kustom', 'Fun Props', 'Softcopy via QR', '1 Assistant'] },
      { id: '4h', name: '4 Hours Unlimited', price: 3500000, features: ['Cetak Sepuasnya', 'Template Kustom', 'Fun Props', 'Softcopy via QR', '2 Assistants'] },
    ]
  },
  'sehari-selamanya': {
    name: 'SEHARI SELAMANYA',
    category: 'Wedding Content Creator',
    description: 'Konten pernikahan instan untuk media sosial Anda di hari yang sama.',
    color: 'rose',
    packages: [
      { id: 'basic', name: 'Basic (1 Creator)', price: 1800000, features: ['8 Jam Liputan', 'Raw Videos Only', '1 Edited Reel'] },
      { id: 'premium', name: 'Premium (2 Creators)', price: 3200000, features: ['12 Jam Liputan', 'Raw Videos', '3 Edited Reels', 'Same Day Edit'] },
      { id: 'takeover', name: 'Social Media Takeover', price: 4500000, features: ['Full Day Takeover', 'Live Stories', '5 Edited Reels', 'Same Day Edit'] },
    ]
  }
};

export type VendorId = keyof typeof VENDORS;