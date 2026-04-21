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
      { id: 'wedding-akad', name: 'Akad Only', price: 2500000, features: ['4 Jam Liputan', '1 Photographer', 'Flashdisk All Files', '10 Edited Photos'] },
      { id: 'wedding-full', name: 'Full Day Wedding', price: 5500000, features: ['10 Jam Liputan', '2 Photographers', '1 Videographer', 'Album Kolase', 'Cinematic Highlight'] },
    ],
    addOns: [
      { id: 'sde', name: 'Same Day Edit Video', price: 1000000 },
      { id: 'drone', name: 'Drone Footage (4K)', price: 750000 },
      { id: 'photobooth', name: 'Photobooth 2 Jam', price: 1500000 },
      { id: 'extra-photo', name: 'Extra Photographer', price: 500000 },
    ]
  }
};

export type VendorId = keyof typeof VENDORS;