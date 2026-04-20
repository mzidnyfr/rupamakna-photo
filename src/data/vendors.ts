export const VENDORS = {
  'rm-capture': {
    name: 'RM CAPTURE',
    category: 'Wedding Service',
    description: 'Abadikan momen sakral pernikahan Anda dengan sentuhan sinematik.',
    services: ['Akad Only', 'Resepsi Only', 'Full Day Wedding', 'Pre-Wedding'],
    color: 'indigo'
  },
  'rupamakna': {
    name: 'RUPAMAKNA.CR',
    category: 'Outdoor Graduation',
    description: 'Rayakan kelulusan Anda dengan sesi foto outdoor yang estetik.',
    services: ['Individual Session', 'Group Session (3-5 pax)', 'Large Group (>10 pax)'],
    color: 'emerald'
  },
  'arutala': {
    name: 'ARUTALA PHOTOBOOTH',
    category: 'Photobooth On The Spot',
    description: 'Cetak keseruan acara Anda secara instan dengan photobooth kami.',
    services: ['2 Hours Unlimited', '3 Hours Unlimited', '4 Hours Unlimited'],
    color: 'amber'
  },
  'sehari-selamanya': {
    name: 'SEHARI SELAMANYA',
    category: 'Wedding Content Creator',
    description: 'Konten pernikahan instan untuk media sosial Anda di hari yang sama.',
    services: ['Basic Package (1 Creator)', 'Premium Package (2 Creators + SDE)', 'Social Media Takeover'],
    color: 'rose'
  }
};

export type VendorId = keyof typeof VENDORS;