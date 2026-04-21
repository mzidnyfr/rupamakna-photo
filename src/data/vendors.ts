export const VENDORS = {
  'rupamakna': {
    name: 'RUPAMAKNA CREATIVE',
    category: 'Creative Studio',
    description: 'Layanan fotografi dan videografi profesional untuk berbagai kebutuhan momen berharga Anda.',
    color: 'emerald',
    packages: [
      { id: 'grad-indiv', name: 'Outdoor Graduation (Indiv)', price: 350000, features: ['45 Menit Sesi', 'Unlimited Shoots', '5 Edited Photos'] },
      { id: 'grad-group', name: 'Outdoor Graduation (Group)', price: 750000, features: ['60 Menit Sesi', 'Unlimited Shoots', '10 Edited Photos'] },
      { id: 'portrait', name: 'Personal Portrait', price: 500000, features: ['60 Menit Sesi', 'Studio/Outdoor', '10 Edited Photos'] },
    ],
    addOns: []
  },
  'rm-capture': {
    name: 'RM CAPTURE',
    category: 'Wedding & Cinematic',
    description: 'Spesialis dokumentasi pernikahan dengan sentuhan sinematik dan bercerita.',
    color: 'indigo',
    packages: [
      // Akad Nikah
      { id: 'blush', name: 'Blush Package (Akad)', price: 1950000, features: ['Max 4 Jam', 'Unlimited Photo', '200+ Edited Photo', 'Magnetic Album', '2 Photographer'] },
      { id: 'ruby', name: 'Ruby Package (Akad)', price: 2850000, features: ['Max 4 Jam', 'Unlimited Photo', '200+ Edited Photo', 'Teaser 1 Min', '2 Photographer', '1 Videographer'] },
      // Wedding Story
      { id: 'rupa', name: 'Rupa Package (Wedding)', price: 3450000, features: ['Max 8 Jam', 'Unlimited Photo', '350+ Edited Photo', 'Wedding Book 20 Hal', '2 Photographer'] },
      { id: 'makna', name: 'Makna Package (Wedding)', price: 5450000, features: ['Max 8 Jam', 'Unlimited Photo', '350+ Edited Photo', 'Wedding Clip 4 Min', '2 Photographer', '2 Videographer'] },
      // Best Deals
      { id: 'luxe', name: 'Luxe Package (Best Seller)', price: 4550000, features: ['Max 8 Jam', 'Unlimited Photo', '300+ Edited Photo', 'Wedding Clip 3 Min', '2 Photographer', '1 Videographer'] },
      { id: 'special', name: 'Special Package', price: 3650000, features: ['Max 8 Jam', 'Unlimited Photo', '250+ Edited Photo', 'Wedding Clip 2 Min', '2 Photographer', '1 Videographer'] },
      // Wedding Basic
      { id: 'dove', name: 'Dove Package (Basic)', price: 1950000, features: ['Max 7 Jam', 'Unlimited Photo', '150+ Edited Photo', 'Magnetic Album', '1 Photographer', '1 Assistant'] },
      { id: 'ash', name: 'Ash Package (Basic)', price: 2850000, features: ['Max 7 Jam', 'Unlimited Photo', '150+ Edited Photo', 'Teaser 1 Min', '1 Photographer', '1 Videographer'] },
    ],
    addOns: [
      { id: 'extra-2h', name: 'Extra 2 Jam Kerja', price: 500000 },
      { id: 'sde', name: 'Same Day Edit Video', price: 1000000 },
      { id: 'drone', name: 'Drone Footage (4K)', price: 750000 },
      { id: 'photobooth', name: 'Photobooth 2 Jam', price: 1500000 },
    ]
  }
};

export type VendorId = keyof typeof VENDORS;