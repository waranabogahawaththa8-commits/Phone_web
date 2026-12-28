export const finishes = [
  { id: 'silver', name: 'Silver Gelatin', color: '#b9c0cc', note: 'Bead-blasted titanium.' },
  { id: 'cyan', name: 'Cyanotype', color: '#3d6fb6', note: 'Deep blue frosted glass.' },
  { id: 'safe', name: 'Safelight', color: '#b4473f', note: 'Darkroom red, limited run.' },
  { id: 'carbon', name: 'Carbon Print', color: '#3a3d45', note: 'Matte black ceramic.' },
] as const;
export type Finish = (typeof finishes)[number];

export const hotspots = [
  { name: 'Main camera', x: 33, y: 17, text: '50 MP, 1-inch sensor, f/1.6–f/4 variable aperture.' },
  { name: 'Telephoto', x: 62, y: 17, text: '64 MP periscope, 5× optical, stabilised to 6 stops.' },
  { name: 'Frame', x: 9, y: 50, text: 'Grade 5 titanium, 7.9 mm thin, IP68.' },
  { name: 'Battery', x: 50, y: 66, text: '5,600 mAh silicon-carbon, 90 W wired, 50 W wireless.' },
];

export const models = ['Halide One', 'Halide One Pro'] as const;
export const prices = ['$899', '$1,099'];
export const specs = [
  ['Display', '6.3″ OLED, 1–120 Hz', '6.8″ LTPO OLED, 1–144 Hz'],
  ['Chip', 'H2, 3 nm', 'H2 Pro, 3 nm'],
  ['Memory / storage', '12 GB / 256 GB', '16 GB / 512 GB'],
  ['Telephoto', '3× optical', '5× periscope'],
  ['Battery', '5,000 mAh', '5,600 mAh'],
  ['Weight', '189 g', '214 g'],
];
