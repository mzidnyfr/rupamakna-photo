export const VENDORS = {
  'rupamakna': {
    name: 'RUPAMAKNA CREATIVE',
    category: 'Creative Studio',
    description: 'Layanan fotografi dan videografi profesional untuk berbagai kebutuhan momen berharga Anda.',
    color: 'emerald',
    packages: [
      // Personal Session
      { id: 'rupa-personal', name: 'Rupa Personal', price: 250000, features: ['1 Photographer', '30 Minute Session', 'Family and Friend\'s Session', 'Unlimited Photo', '15 Edited Photos', '2 Edited Instant', 'All Files on Google Drive'] },
      { id: 'makna-personal', name: 'Makna Personal', price: 400000, features: ['1 Photographer', '1 Hours Session', 'Family and Friend\'s Session', 'Unlimited Photo', '25 Edited Photos', '2 Edited Instant', 'All Files on Google Drive'] },
      // Bestie Graduation
      { id: 'couple-session', name: 'Couple Session', price: 500000, features: ['2 Graduates', '1 Hours Unlimited Photo', 'Family & Personal Session', '35 Edited and 4 Fast Edited', 'All File on Google Drive'] },
      { id: 'bestie-session', name: 'Bestie Session', price: 700000, features: ['3-4 Graduates', '1,5 Hours Unlimited Photo', 'Bestie & Personal Session', '45 Edited and 8 Fast Edited', 'All File on Google Drive'] },
      { id: 'group-session', name: 'Group Session', price: 900000, features: ['5-6 Graduates', '2 Hours Unlimited Photo', 'Group & Personal Session', '65 Edited and 12 Fast Edited', 'All File on Google Drive'] },
      // Graduation Cinema
      { id: 'teaser-cinema', name: 'Teaser (Cinema)', price: 700000, features: ['1 Videographers', '1 Minutes Grad\'s Clip', 'Potrait/Landscape Mode', 'Max 14 Day File Ready'] },
      { id: 'grads-cinema', name: 'Grad\'s Cinema', price: 1200000, features: ['1 Videographers', '1 Minutes Teaser', '2-3 Minutes Grad\'s Clip', 'Potrait/Landscape Mode', 'Max 21 Day File Ready'] },
      { id: 'makna-cinema', name: 'Makna Cinema', price: 850000, features: ['1 VG and FG', 'Rupa Personal Photo', '1 Minutes Teaser', 'Potrait/Landscape Mode', 'Max 14 Day File Ready'] },
    ],
    addOns: [
      { id: 'extra-time-30', name: 'Extra Time /30min', price: 200000 },
      { id: 'extra-person', name: 'Extra Person (Group)', price: 150000 },
    ]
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