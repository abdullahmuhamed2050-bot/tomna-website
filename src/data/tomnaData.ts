export interface ContactInfo {
  salesName: string;
  salesRole: string;
  whatsappDisplay: string;
  whatsappRaw: string;
  whatsappLink: string;
  officePhone: string;
  email: string;
  egyptAddress: string;
  egyptMapUrl: string;
  chileAddress: string;
  social: {
    linkedin: string;
    instagram: string;
    facebook: string;
  };
}

export const CONTACT: ContactInfo = {
  salesName: 'Mariam Edward',
  salesRole: 'Export Sales & Inquiries',
  whatsappDisplay: '+20 105 066 7262',
  whatsappRaw: '01050667262',
  whatsappLink: 'https://wa.me/201050667262',
  officePhone: '+20 100 27 17 275',
  email: 'Info@tomna.farm',
  egyptAddress: 'Garden City, Cairo, Egypt',
  egyptMapUrl: 'https://goo.gl/maps/okBNKZxWZb8tfQ4i7',
  chileAddress: 'Las Condes, Santiago, Chile',
  social: {
    linkedin: 'https://eg.linkedin.com/company/tomna',
    instagram: 'https://www.instagram.com/tomna.farm/',
    facebook: 'https://www.facebook.com/profile.php?id=100091557550522',
  },
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello Mariam, I'm reaching out from the Tomna website regarding an export inquiry.";
  return `${CONTACT.whatsappLink}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export type ProductCategory = 'garlic' | 'fresh' | 'frozen';
export type ProductOrigin = 'Egypt' | 'Chile';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  origin: ProductOrigin;
  badge: string;
  image: string;
  description: string;
  availabilityText: string;
  /** 1-indexed months (1=Jan ... 12=Dec) */
  months: number[];
  grade: string;
  sizes: string[];
  varieties?: string[];
  packaging: string[];
  shelfLife?: string;
}

export const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const PRODUCTS: ProductItem[] = [
  // GARLIC - EGYPT
  {
    id: 'green-red-garlic',
    name: 'Green Red Garlic',
    category: 'garlic',
    origin: 'Egypt',
    badge: 'Fresh Season',
    image: '/images/egypt-garlic-harvest.webp',
    description:
      'Early-season fresh green garlic with mild pungency, crisp stalks, and vibrant reddish-purple outer skins — harvested and trimmed by hand.',
    availabilityText: 'Feb – Apr',
    months: [2, 3, 4],
    grade: 'Cleaned & packed by hand',
    sizes: ['40 mm+', '50 mm+'],
    packaging: [
      'Cardboard Box Open-Top (5 kg)',
      'Mesh Bag Bamboo Basket (5 kg)',
      'Mesh Bag (5 kg, 10 kg)',
      'Plastic Box Open-Top (5 kg, 10 kg)',
    ],
  },
  {
    id: 'cured-red-garlic',
    name: 'Cured Red Garlic',
    category: 'garlic',
    origin: 'Egypt',
    badge: 'Top Export',
    image: '/images/egypt-garlic-harvest.webp',
    description:
      'Naturally cured Egyptian red garlic offering bold aroma, tight purple-striped skins, and extended export shelf life for global retail & wholesale.',
    availabilityText: 'Apr – Sep',
    months: [4, 5, 6, 7, 8, 9],
    grade: 'Hand cleaned or machine brushed',
    sizes: ['<40 mm', '40–50 mm', '50–60 mm', '60–70 mm', '70 mm+'],
    packaging: [
      'Cardboard Box Open-Top (5 kg)',
      'Barcoded Mesh Net Sleeves (3, 4, 5 bulbs; 10 & 13.6 kg)',
      'Cardboard Box Telescopic (10 & 13.6 kg / 30 lbs)',
      'Plastic Box Open-Top (5 kg, 10 kg)',
      'Mesh Bag (5 kg, 10 kg, 20 kg)',
      'Wooden Box Open-Top (5 kg, 10 kg, 13.6 kg)',
    ],
  },
  {
    id: 'green-white-garlic',
    name: 'Green White Garlic',
    category: 'garlic',
    origin: 'Egypt',
    badge: 'Fresh Season',
    image: '/images/egypt-garlic-harvest.webp',
    description:
      'Freshly lifted young white garlic with tender cloves and bright pearl outer layers, ideal for European and Mediterranean fresh markets.',
    availabilityText: 'Feb – Apr',
    months: [2, 3, 4],
    grade: 'Cleaned & packed by hand',
    sizes: ['40 mm+', '50 mm+'],
    packaging: [
      'Cardboard Box Open-Top (5 kg)',
      'Mesh Bag Bamboo Basket (5 kg)',
      'Mesh Bag (5 kg)',
      'Plastic Box Open-Top (5 kg, 10 kg)',
    ],
  },
  {
    id: 'cured-white-garlic',
    name: 'Cured White Garlic',
    category: 'garlic',
    origin: 'Egypt',
    badge: 'Extended Window',
    image: '/images/egypt-garlic-harvest.webp',
    description:
      'Long-storage Egyptian cured white garlic, machine-graded across five precise calibers with retail-ready barcoded sleeves or bulk export cartons.',
    availabilityText: 'Apr – Nov',
    months: [4, 5, 6, 7, 8, 9, 10, 11],
    grade: 'Hand cleaned or machine brushed',
    sizes: ['<40 mm', '40–50 mm', '50–60 mm', '60–70 mm', '70 mm+'],
    packaging: [
      'Cardboard Box Open-Top (5 kg, 10 kg, 13.6 kg)',
      'Barcoded Mesh Net Sleeves (3, 4, 5 bulbs; 10 & 13.6 kg)',
      'Cardboard Box Telescopic (10 & 13.6 kg / 30 lbs)',
      'Plastic Box Open-Top (5 kg, 10 kg)',
      'Mesh Bag (5 kg, 10 kg, 20 kg)',
      'Wooden Box Open-Top (5 kg, 10 kg, 13.6 kg)',
    ],
  },
  // GARLIC - CHILE
  {
    id: 'chile-violet-garlic',
    name: 'Violet Garlic',
    category: 'garlic',
    origin: 'Chile',
    badge: 'Counter-Season',
    image: '/images/chile-violet-garlic.webp',
    description:
      'Premium Chilean violet garlic harvested during the southern hemisphere counter-season — completing Tomna’s uninterrupted 12-month global supply.',
    availabilityText: 'Nov – Mar',
    months: [11, 12, 1, 2, 3],
    grade: 'Cleaned & packed by hand',
    sizes: ['<40 mm', '40–50 mm', '50–60 mm', '60–70 mm', '70 mm+'],
    packaging: [
      'Cardboard Telescopic Box (10 kg, 13.6 kg)',
      'Mesh Bag (5 kg, 10 kg)',
    ],
  },

  // FRESH PRODUCE
  {
    id: 'fresh-strawberry',
    name: 'Fresh Strawberries',
    category: 'fresh',
    origin: 'Egypt',
    badge: 'Air & Sea Freight',
    image: '/images/fresh-produce-export.webp',
    description:
      'Export-grade Egyptian strawberries grown for firm texture, glossy color, and high Brix sweetness, packed into chilled retail punnets.',
    availabilityText: 'Dec – Mar',
    months: [12, 1, 2, 3],
    grade: 'Class I export selection',
    sizes: ['40 mm+', '50 mm+'],
    varieties: ['Florida', 'Festival'],
    packaging: [
      'Carton 10 × 250g punnets (2.5 kg)',
      'Carton 8 punnets (2.0 kg)',
    ],
  },
  {
    id: 'fresh-grapes',
    name: 'Fresh Table Grapes',
    category: 'fresh',
    origin: 'Egypt',
    badge: 'Seedless Varieties',
    image: '/images/fresh-produce-export.webp',
    description:
      'Crisp, sweet Egyptian seedless table grapes cooled rapidly after harvest to preserve bloom, crunch, and long transit stability.',
    availabilityText: 'May – Sep',
    months: [5, 6, 7, 8, 9],
    grade: 'Pre-cooled Class I clusters',
    sizes: ['11 mm', '22 mm', '24 mm', '26 mm'],
    varieties: [
      'Superior / Sugarcane Seedless',
      'Red Flame Seedless',
      'Red Globe',
      'Crimson Seedless',
    ],
    packaging: [
      'Carton 9 × 500g bags (4.5 kg)',
      'Carton 10 × 500g punnets (5.0 kg)',
    ],
  },
  {
    id: 'chile-blueberries',
    name: 'Fresh Blueberries',
    category: 'fresh',
    origin: 'Chile',
    badge: 'Counter-Season',
    image: '/images/fresh-produce-export.webp',
    description:
      'High-altitude Chilean blueberries spanning eight commercial cultivars for firm bite and steady winter supply to North America, Europe, and Asia.',
    availabilityText: 'Nov – Feb',
    months: [11, 12, 1, 2],
    grade: 'Optical-sorted export grade',
    sizes: ['14 mm+', '15 mm+', '16 mm+'],
    varieties: [
      'Duke',
      'Susy Blu',
      'Ventura',
      'Star',
      'Legacy',
      'Brightwell',
      'Ochlocknee',
      'Tifblue',
    ],
    packaging: ['Box 12 × 125g punnets (1.5 kg)'],
  },
  {
    id: 'fresh-onions',
    name: 'Fresh Onions (Yellow & Red)',
    category: 'fresh',
    origin: 'Egypt',
    badge: 'Bulk & Retail',
    image: '/images/fresh-produce-export.webp',
    description:
      'Firm, golden Spanish yellow and deep Italian red onions cured for dry outer skins and dependable sea-freight performance.',
    availabilityText: 'Feb – Dec',
    months: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    grade: 'Cured export grade',
    sizes: ['40–100 mm'],
    varieties: ['Spanish Yellow Onion (Feb–Sep)', 'Italian Red Onion (May–Dec)'],
    packaging: [
      'Mesh Bag (5 kg, 10 kg, 20 kg, 25 kg, 50 kg)',
      'Jumbo Bag (1 Ton)',
    ],
  },
  {
    id: 'fresh-snow-peas',
    name: 'Fresh Snow Peas & Sugar Snap',
    category: 'fresh',
    origin: 'Egypt',
    badge: 'Hand-Picked',
    image: '/images/fresh-produce-export.webp',
    description:
      'Tender, bright green Egyptian snow peas and sugar snap pods harvested during peak winter season and packed directly into retail punnets.',
    availabilityText: 'Mid-Nov – Apr',
    months: [11, 12, 1, 2, 3, 4],
    grade: 'Hand-trimmed pod selection',
    sizes: ['13–18 cm pod length'],
    varieties: ['Egyptian Snow Peas', 'Sugar Snap'],
    packaging: ['Carton 12 × 250g punnets (3.0 kg)'],
  },

  // FROZEN IQF
  {
    id: 'frozen-fruits-pulps',
    name: 'IQF Frozen Fruits & Pulps',
    category: 'frozen',
    origin: 'Egypt',
    badge: '36 Months Shelf Life',
    image: '/images/frozen-iqf-produce.webp',
    description:
      'Individually quick-frozen fruits and smooth aseptic/frozen fruit pulps locking in peak-season flavor, color, and nutrients for foodservice & industry.',
    availabilityText: 'Year-Round',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    grade: 'IQF Food-Service & Industrial',
    sizes: ['Whole Strawberry 15–45 mm', 'Pulp / Arils'],
    varieties: [
      'Guava Pulp',
      'Mango Pulp',
      'Pomegranate Seeds (Arils)',
      'Strawberry Whole Uncalibrated (15–45 mm)',
    ],
    packaging: ['Carton Box (10 kg)', 'Mesh / Poly Bulk Bag (25 kg)'],
    shelfLife: 'Up to 36 months at -18°C',
  },
  {
    id: 'frozen-vegetables',
    name: 'IQF Frozen Vegetables',
    category: 'frozen',
    origin: 'Egypt',
    badge: '36 Months Shelf Life',
    image: '/images/frozen-iqf-produce.webp',
    description:
      'Clean-sorted, blanched, and flash-frozen Egyptian vegetables available in bulk foodservice cartons or private-label retail packs.',
    availabilityText: 'Year-Round',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    grade: 'IQF Export Grade',
    sizes: ['Artichoke Bottoms 30–70 mm', 'Okra: Super, Zero, Excellent, No. 1'],
    varieties: [
      'Artichokes Bottom Whole (30–70 mm)',
      'Green Beans (Cut / Peeled / Whole)',
      'Mixed Vegetables',
      'Molokhia',
      'Okra (Super / Zero / Excellent / No. 1)',
      'Green Peas',
      'Peas & Carrots',
      'Spinach',
    ],
    packaging: ['Carton Box (10 kg)', 'Bulk Bag (25 kg)'],
    shelfLife: 'Up to 36 months at -18°C',
  },
];

export const CALENDAR_ROWS: {
  label: string;
  origin: ProductOrigin;
  category: ProductCategory;
  months: number[];
  note: string;
}[] = [
  {
    label: 'Green Red & White Garlic',
    origin: 'Egypt',
    category: 'garlic',
    months: [2, 3, 4],
    note: 'Fresh early harvest',
  },
  {
    label: 'Cured Red Garlic',
    origin: 'Egypt',
    category: 'garlic',
    months: [4, 5, 6, 7, 8, 9],
    note: '40–70 mm+ grades',
  },
  {
    label: 'Cured White Garlic',
    origin: 'Egypt',
    category: 'garlic',
    months: [4, 5, 6, 7, 8, 9, 10, 11],
    note: 'Extended storage window',
  },
  {
    label: 'Violet Garlic',
    origin: 'Chile',
    category: 'garlic',
    months: [11, 12, 1, 2, 3],
    note: 'Counter-season supply',
  },
  {
    label: 'Fresh Strawberries',
    origin: 'Egypt',
    category: 'fresh',
    months: [12, 1, 2, 3],
    note: 'Florida & Festival',
  },
  {
    label: 'Table Grapes (Seedless)',
    origin: 'Egypt',
    category: 'fresh',
    months: [5, 6, 7, 8, 9],
    note: 'Superior, Flame, Globe, Crimson',
  },
  {
    label: 'Blueberries',
    origin: 'Chile',
    category: 'fresh',
    months: [11, 12, 1, 2],
    note: '8 export cultivars',
  },
  {
    label: 'Yellow & Red Onions',
    origin: 'Egypt',
    category: 'fresh',
    months: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    note: 'Spanish Yellow & Italian Red',
  },
  {
    label: 'Snow Peas & Sugar Snap',
    origin: 'Egypt',
    category: 'fresh',
    months: [11, 12, 1, 2, 3, 4],
    note: 'Retail punnets 12×250g',
  },
  {
    label: 'IQF Fruits & Vegetables',
    origin: 'Egypt',
    category: 'frozen',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    note: '36 months shelf life',
  },
];

export interface ExportMarket {
  name: string;
  region: 'Americas' | 'Europe' | 'Middle East & Eurasia' | 'Asia-Pacific';
  coordinates: [number, number]; // [lon, lat]
  hub?: boolean;
  originNote?: string;
}

export const EXPORT_HUBS: ExportMarket[] = [
  {
    name: 'Egypt (Origin Hub)',
    region: 'Middle East & Eurasia',
    coordinates: [31.2357, 30.0444],
    hub: true,
    originNote: 'HQ in Garden City, Cairo · Garlic, Fresh & IQF Produce (Feb–Nov)',
  },
  {
    name: 'Chile (Origin Hub)',
    region: 'Americas',
    coordinates: [-70.6693, -33.4489],
    hub: true,
    originNote: 'Las Condes, Santiago · Violet Garlic & Blueberries (Nov–Mar)',
  },
];

export const EXPORT_MARKETS: ExportMarket[] = [
  { name: 'Canada', region: 'Americas', coordinates: [-96.0, 56.13] },
  { name: 'United States', region: 'Americas', coordinates: [-98.5, 39.8] },
  { name: 'Dominican Republic', region: 'Americas', coordinates: [-70.16, 18.73] },
  { name: 'Brazil', region: 'Americas', coordinates: [-51.92, -14.23] },
  { name: 'Netherlands', region: 'Europe', coordinates: [5.29, 52.13] },
  { name: 'Poland', region: 'Europe', coordinates: [19.14, 51.91] },
  { name: 'Italy', region: 'Europe', coordinates: [12.56, 41.87] },
  { name: 'Jordan', region: 'Middle East & Eurasia', coordinates: [36.23, 31.24] },
  { name: 'Russia', region: 'Middle East & Eurasia', coordinates: [60.0, 58.0] },
  { name: 'Taiwan', region: 'Asia-Pacific', coordinates: [120.96, 23.69] },
  { name: 'Malaysia', region: 'Asia-Pacific', coordinates: [101.97, 4.21] },
  { name: 'Australia', region: 'Asia-Pacific', coordinates: [133.77, -25.27] },
];

export interface CertificationItem {
  title: string;
  code: string;
  description: string;
  pdfUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Global G.A.P.',
    code: 'Good Agricultural Practice',
    description:
      'Internationally recognized farm assurance verifying sustainable cultivation, crop rotation, and food traceability from field to packhouse.',
    pdfUrl: 'https://tomna.farm/wp-content/uploads/2023/04/eCertificate1.pdf',
  },
  {
    title: 'GRASP',
    code: 'Social Practice Assessment',
    description:
      'Global G.A.P. Risk Assessment on Social Practice confirming fair worker welfare, safety, and ethical labor standards across operations.',
    pdfUrl:
      'https://tomna.farm/wp-content/uploads/2023/04/Tomna-for-Agricultural-Investment-_-GRASP_CL230219.pdf',
  },
  {
    title: 'ISO 9001:2015',
    code: 'Quality Management System',
    description:
      'Certified quality management processes governing grading, sorting, documentation, logistics coordination, and continuous improvement.',
    pdfUrl:
      'https://tomna.farm/wp-content/uploads/2023/04/TOMNA-FOR-AGRICALTURAL-ISO-9001.pdf',
  },
  {
    title: 'Arab-Brazilian Chamber',
    code: 'Registered Export Member',
    description:
      'Verified member facilitating smooth bilateral agro-food trade and compliance documentation across South American import corridors.',
  },
];

export const FAQS = [
  {
    q: 'What does the name "Tomna" mean?',
    a: '"Tomna" means "our garlic" in Egyptian Arabic — reflecting our heritage as a vertically integrated garlic grower and exporter built around quality, pride, and traceability.',
  },
  {
    q: 'How does Tomna supply fresh garlic all 12 months of the year?',
    a: 'We operate counter-seasonal farming and sourcing programs across Central Egypt (February–November for green and cured red/white garlic) and Chile (November–March for violet garlic), eliminating off-season supply gaps for importers.',
  },
  {
    q: 'What machinery and grading standards do you use?',
    a: 'Our packing houses utilize specialized garlic cleaning, brushing, optical grading, and sizing machinery imported directly from Spain, alongside pre- and post-harvest microbiological testing and GS1 traceability.',
  },
  {
    q: 'What are typical export lead times and shipping terms?',
    a: 'Orders are shipped under FOB, CFR, or CIF terms depending on destination port. Ready-stock cured garlic typically loads within 7–14 days from confirmation, while transit times vary by sea/air lane (e.g., 5–10 days Europe/MENA, 18–30 days Americas/Asia).',
  },
  {
    q: 'Can you provide custom or retail-ready barcoded packaging?',
    a: 'Yes. We supply bulk telescopic cartons, open-top wooden/plastic/cardboard boxes, mesh bags (5–20 kg), and retail-ready barcoded mesh net sleeves in 3, 4, or 5 bulb formats tailored to supermarket specs.',
  },
  {
    q: 'How can I request a quote or product specification sheet?',
    a: 'Click "Request Quote" on any product card to pre-fill our B2B RFQ form, or message our Export Sales representative Mariam Edward directly on WhatsApp at +20 105 066 7262 for fast pricing and container availability.',
  },
];
