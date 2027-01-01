export type Lang = 'en' | 'ar' | 'es';

export const LANG_OPTIONS: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ar', short: 'ع', label: 'العربية' },
  { code: 'es', short: 'ES', label: 'Español' },
];

export interface LocalizedProduct {
  name: string;
  badge: string;
  description: string;
  availabilityText: string;
  grade: string;
  shelfLife?: string;
}

export interface Translations {
  metaTitle: string;
  brandTagline: string;
  nav: {
    about: string;
    products: string;
    calendar: string;
    facilities: string;
    exportMap: string;
    faq: string;
    whatsapp: string;
    requestQuote: string;
    requestQuoteMobile: string;
    whatsappMobilePrefix: string;
  };
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    ctaQuote: string;
    ctaCatalog: string;
    ctaWhatsapp: string;
    stats: {
      value: string;
      label: string;
      sub: string;
    }[];
  };
  about: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    bodyStart: string;
    bodyQuote: string;
    bodyEnd: string;
    origin1Tag: string;
    origin1Title: string;
    origin1Sub: string;
    origin2Tag: string;
    origin2Title: string;
    origin2Sub: string;
    tabs: {
      mission: {
        label: string;
        heading: string;
        body: string;
        points: string[];
      };
      csr: {
        label: string;
        heading: string;
        body: string;
        points: string[];
      };
    };
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  catalog: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    originLabel: string;
    categories: {
      all: string;
      garlic: string;
      fresh: string;
      frozen: string;
    };
    origins: {
      all: string;
      Egypt: string;
      Chile: string;
    };
    noMatch: string;
    resetFilters: string;
    season: string;
    calibers: string;
    shelfLifeLabel: string;
    packagingLabel: string;
    exportOptions: (count: number) => string;
    requestQuote: string;
    specs: string;
    close: string;
    availabilityWindow: string;
    gradeProcessing: string;
    sizesHeading: string;
    cultivarsHeading: string;
    packagingHeading: string;
    requestQuoteProduct: string;
    whatsappSales: string;
    whatsappCardMsg: (name: string, origin: string) => string;
    whatsappSpecMsg: (name: string, origin: string) => string;
    products: Record<string, LocalizedProduct>;
  };
  calendar: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    filters: {
      all: string;
      garlic: string;
      fresh: string;
      frozen: string;
    };
    legendEgypt: string;
    legendChile: string;
    legendFrozen: string;
    legendCurrent: string;
    colProduct: string;
    months: string[];
    availableTooltip: (label: string, origin: string, month: string) => string;
    rows: { label: string; note: string }[];
  };
  facilities: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    cards: {
      tag: string;
      title: string;
      desc: string;
    }[];
    certsEyebrow: string;
    certsTitle: string;
    certsSubtitle: string;
    downloadPdf: string;
    registeredMember: string;
    certs: {
      title: string;
      code: string;
      description: string;
    }[];
  };
  map: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    regions: Record<string, string>;
    defaultHint: string;
    primaryOrigin: string;
    activeDestinations: string;
    egyptHubLabel: string;
    egyptHubDesc: string;
    chileHubLabel: string;
    chileHubDesc: string;
    egyptOriginName: string;
    egyptOriginNote: string;
    chileOriginName: string;
    chileOriginNote: string;
    ctaPort: string;
    ctaProductValue: string;
    countryNames: Record<string, string>;
  };
  faqContact: {
    faqEyebrow: string;
    faqTitlePrefix: string;
    faqTitleHighlight: string;
    faqSubtitle: string;
    faqs: { q: string; a: string }[];
    deskEyebrow: string;
    deskTitle: string;
    deskSubtitle: string;
    salesRole: string;
    whatsappBtn: string;
    callBtn: string;
    officeLabel: string;
    egyptHqLabel: string;
    chileOfficeLabel: string;
    openRfqBtn: string;
  };
  footer: {
    description: string;
    explore: string;
    offices: string;
    sales: string;
    egyptHq: string;
    chileOps: string;
    rights: (year: number) => string;
    certLine: string;
    links: {
      about: string;
      products: string;
      calendar: string;
      facilities: string;
      exportMap: string;
      faq: string;
    };
  };
  floatingWhatsapp: {
    title: string;
    defaultMsg: string;
  };
  rfq: {
    eyebrow: string;
    title: string;
    handledBy: string;
    readyTitle: string;
    readyDescStart: string;
    readyDescEnd: string;
    sendWhatsapp: string;
    sendEmail: string;
    editDetails: string;
    productLabel: string;
    mixedOption: string;
    newDestOption: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    volumeLabel: string;
    volumes: string[];
    packagingLabel: string;
    packagingOptions: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    directWhatsapp: string;
    messageHeader: string;
    msgFields: {
      product: string;
      company: string;
      name: string;
      email: string;
      destination: string;
      volume: string;
      packaging: string;
      notes: string;
    };
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    metaTitle: 'Tomna for Agricultural Investment | Global Garlic & Produce Exporter',
    brandTagline: 'Agricultural Investment',
    nav: {
      about: 'About',
      products: 'Products',
      calendar: 'Seasonal Calendar',
      facilities: 'Packhouse & Quality',
      exportMap: 'Export Map',
      faq: 'FAQ',
      whatsapp: 'WhatsApp',
      requestQuote: 'Request Quote',
      requestQuoteMobile: 'Request Export Quote (RFQ)',
      whatsappMobilePrefix: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Egypt & Chile Dual-Origin Exporter',
      titlePrefix: 'Leading Grower & Producer of',
      titleHighlight: 'Year-Round Garlic',
      subtitle:
        'Vertically integrated farming, Spanish-engineered optical grading, and cold-chain export logistics. Delivering fresh & cured garlic, premium produce, and IQF frozen goods to 12 global markets.',
      ctaQuote: 'Request Export Quote',
      ctaCatalog: 'Browse Product Catalog',
      ctaWhatsapp: 'Chat with Mariam Edward',
      stats: [
        {
          value: '12 Months',
          label: 'Continuous Garlic Supply',
          sub: 'Egypt (Feb–Nov) + Chile (Nov–Mar)',
        },
        {
          value: '12 Countries',
          label: 'Active Export Markets',
          sub: 'Americas, Europe, MENA & Asia',
        },
        {
          value: '4 Standards',
          label: 'Global Certifications',
          sub: 'GlobalG.A.P., GRASP, ISO 9001',
        },
        {
          value: '100% Traceable',
          label: 'GS1 Farm-to-Container',
          sub: 'Lab-tested & cold-chain ready',
        },
      ],
    },
    about: {
      eyebrow: 'Our Brand Story',
      titlePrefix: 'From Egyptian & Chilean soil to',
      titleHighlight: 'global shelves',
      bodyStart: 'Named after the Egyptian Arabic phrase for',
      bodyQuote: '“our garlic”',
      bodyEnd:
        ', Tomna is a vertically integrated grower and agri-food exporter controlling every stage — farming, harvesting, grading, sorting, retail packaging, and international cold-chain logistics.',
      origin1Tag: 'Origin 01 · North Africa',
      origin1Title: 'Central Egypt',
      origin1Sub: 'Feb – Nov Harvest Window',
      origin2Tag: 'Origin 02 · South America',
      origin2Title: 'Chile (Counter-Season)',
      origin2Sub: 'Nov – Mar Harvest Window',
      tabs: {
        mission: {
          label: 'Mission & Vision',
          heading: 'Connecting fertile lands with global tables reliably.',
          body: 'Tomna for Agricultural Investment is an Egyptian joint-stock company built around vertical integration — from seed selection and in-house cultivation to grading, sorting, retail packaging, and international export logistics.',
          points: [
            'Uncompromising commitment to food safety and GS1 traceability',
            'Long-term partnerships with international wholesalers and supermarket chains',
            'Continuous investment in Spanish sorting machinery and cold-chain efficiency',
          ],
        },
        csr: {
          label: 'Sustainability & CSR',
          heading: 'Responsible agriculture that strengthens rural communities.',
          body: 'Every harvest season supports local farming families while safeguarding soil fertility and clean groundwater across our cultivation zones.',
          points: [
            'Education: Ongoing agricultural training, hygiene workshops, and food-safety certification for staff',
            'Environment: Optimized drip irrigation, reservoir water testing, and strict crop-rotation histories',
            'Livelihood: Fair employment standards verified under GRASP social practice assessment',
          ],
        },
      },
      pillars: [
        {
          title: 'Global Cold-Chain Reach',
          desc: 'Direct sea and air freight lanes delivering fresh garlic and produce to 12 countries across four continents.',
        },
        {
          title: 'Year-Round Continuity',
          desc: 'Counter-seasonal programs in Egypt (Feb–Nov) and Chile (Nov–Mar) eliminate off-season supply gaps.',
        },
        {
          title: 'Ethical & Sustainable',
          desc: 'Minimal fertilizer protocols, monitored water reservoirs, crop rotation, and GRASP-certified worker welfare.',
        },
        {
          title: 'Export-Grade Precision',
          desc: 'Spanish optical grading, hand or machine-brushed cleaning, and pre-/post-harvest lab testing.',
        },
      ],
    },
    catalog: {
      eyebrow: 'Export Catalog & Specifications',
      titlePrefix: 'Curated Produce Ready for',
      titleHighlight: 'Global Shipping',
      subtitle:
        'Filter by category or origin to review exact calibers, packaging formats, and harvest windows — then request a tailored B2B quote in one click.',
      originLabel: 'Origin',
      categories: {
        all: 'All Products',
        garlic: 'Garlic',
        fresh: 'Fresh Produce',
        frozen: 'Frozen IQF',
      },
      origins: {
        all: 'All Origins',
        Egypt: 'Egypt',
        Chile: 'Chile',
      },
      noMatch: 'No products match the selected filter combination.',
      resetFilters: 'Reset Filters',
      season: 'Season',
      calibers: 'Calibers',
      shelfLifeLabel: 'Shelf Life',
      packagingLabel: 'Packaging',
      exportOptions: (count) => `${count} export options`,
      requestQuote: 'Request Quote',
      specs: 'Specs',
      close: 'Close',
      availabilityWindow: 'Availability Window',
      gradeProcessing: 'Grade & Processing',
      sizesHeading: 'Available Sizes / Calibers',
      cultivarsHeading: 'Cultivars / Items Included',
      packagingHeading: 'Export Packaging Options',
      requestQuoteProduct: 'Request Quote for This Product',
      whatsappSales: 'WhatsApp Sales',
      whatsappCardMsg: (name, origin) =>
        `Hello Mariam, I would like a quote and current availability for ${name} (${origin}).`,
      whatsappSpecMsg: (name, origin) =>
        `Hello Mariam, please send the current price list and spec sheet for ${name} (${origin}).`,
      products: {
        'green-red-garlic': {
          name: 'Green Red Garlic',
          badge: 'Fresh Season',
          description:
            'Early-season fresh green garlic with mild pungency, crisp stalks, and vibrant reddish-purple outer skins — harvested and trimmed by hand.',
          availabilityText: 'Feb – Apr',
          grade: 'Cleaned & packed by hand',
        },
        'cured-red-garlic': {
          name: 'Cured Red Garlic',
          badge: 'Top Export',
          description:
            'Naturally cured Egyptian red garlic offering bold aroma, tight purple-striped skins, and extended export shelf life for global retail & wholesale.',
          availabilityText: 'Apr – Sep',
          grade: 'Hand cleaned or machine brushed',
        },
        'green-white-garlic': {
          name: 'Green White Garlic',
          badge: 'Fresh Season',
          description:
            'Freshly lifted young white garlic with tender cloves and bright pearl outer layers, ideal for European and Mediterranean fresh markets.',
          availabilityText: 'Feb – Apr',
          grade: 'Cleaned & packed by hand',
        },
        'cured-white-garlic': {
          name: 'Cured White Garlic',
          badge: 'Extended Window',
          description:
            'Long-storage Egyptian cured white garlic, machine-graded across five precise calibers with retail-ready barcoded sleeves or bulk export cartons.',
          availabilityText: 'Apr – Nov',
          grade: 'Hand cleaned or machine brushed',
        },
        'chile-violet-garlic': {
          name: 'Violet Garlic',
          badge: 'Counter-Season',
          description:
            'Premium Chilean violet garlic harvested during the southern hemisphere counter-season — completing Tomna’s uninterrupted 12-month global supply.',
          availabilityText: 'Nov – Mar',
          grade: 'Cleaned & packed by hand',
        },
        'fresh-strawberry': {
          name: 'Fresh Strawberries',
          badge: 'Air & Sea Freight',
          description:
            'Export-grade Egyptian strawberries grown for firm texture, glossy color, and high Brix sweetness, packed into chilled retail punnets.',
          availabilityText: 'Dec – Mar',
          grade: 'Class I export selection',
        },
        'fresh-grapes': {
          name: 'Fresh Table Grapes',
          badge: 'Seedless Varieties',
          description:
            'Crisp, sweet Egyptian seedless table grapes cooled rapidly after harvest to preserve bloom, crunch, and long transit stability.',
          availabilityText: 'May – Sep',
          grade: 'Pre-cooled Class I clusters',
        },
        'chile-blueberries': {
          name: 'Fresh Blueberries',
          badge: 'Counter-Season',
          description:
            'High-altitude Chilean blueberries spanning eight commercial cultivars for firm bite and steady winter supply to North America, Europe, and Asia.',
          availabilityText: 'Nov – Feb',
          grade: 'Optical-sorted export grade',
        },
        'fresh-onions': {
          name: 'Fresh Onions (Yellow & Red)',
          badge: 'Bulk & Retail',
          description:
            'Firm, golden Spanish yellow and deep Italian red onions cured for dry outer skins and dependable sea-freight performance.',
          availabilityText: 'Feb – Dec',
          grade: 'Cured export grade',
        },
        'fresh-snow-peas': {
          name: 'Fresh Snow Peas & Sugar Snap',
          badge: 'Hand-Picked',
          description:
            'Tender, bright green Egyptian snow peas and sugar snap pods harvested during peak winter season and packed directly into retail punnets.',
          availabilityText: 'Mid-Nov – Apr',
          grade: 'Hand-trimmed pod selection',
        },
        'frozen-fruits-pulps': {
          name: 'IQF Frozen Fruits & Pulps',
          badge: '36 Months Shelf Life',
          description:
            'Individually quick-frozen fruits and smooth aseptic/frozen fruit pulps locking in peak-season flavor, color, and nutrients for foodservice & industry.',
          availabilityText: 'Year-Round',
          grade: 'IQF Food-Service & Industrial',
          shelfLife: 'Up to 36 months at -18°C',
        },
        'frozen-vegetables': {
          name: 'IQF Frozen Vegetables',
          badge: '36 Months Shelf Life',
          description:
            'Clean-sorted, blanched, and flash-frozen Egyptian vegetables available in bulk foodservice cartons or private-label retail packs.',
          availabilityText: 'Year-Round',
          grade: 'IQF Export Grade',
          shelfLife: 'Up to 36 months at -18°C',
        },
      },
    },
    calendar: {
      eyebrow: 'Harvest & Export Planning',
      titlePrefix: 'Annual Seasonal',
      titleHighlight: 'Availability',
      subtitle:
        'Plan your import programs across Egypt and Chile seamlessly — with uninterrupted 12-month garlic supply and year-round IQF inventory.',
      filters: {
        all: 'All Lines',
        garlic: 'Garlic',
        fresh: 'Fresh Produce',
        frozen: 'Frozen IQF',
      },
      legendEgypt: 'Egypt Origin',
      legendChile: 'Chile Origin (Counter-Season)',
      legendFrozen: 'Frozen IQF (Year-Round)',
      legendCurrent: 'Current Month',
      colProduct: 'Product / Program',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      availableTooltip: (label, origin, month) => `${label} (${origin}) — Available in ${month}`,
      rows: [
        { label: 'Green Red & White Garlic', note: 'Fresh early harvest' },
        { label: 'Cured Red Garlic', note: '40–70 mm+ grades' },
        { label: 'Cured White Garlic', note: 'Extended storage window' },
        { label: 'Violet Garlic', note: 'Counter-season supply' },
        { label: 'Fresh Strawberries', note: 'Florida & Festival' },
        { label: 'Table Grapes (Seedless)', note: 'Superior, Flame, Globe, Crimson' },
        { label: 'Blueberries', note: '8 export cultivars' },
        { label: 'Yellow & Red Onions', note: 'Spanish Yellow & Italian Red' },
        { label: 'Snow Peas & Sugar Snap', note: 'Retail punnets 12×250g' },
        { label: 'IQF Fruits & Vegetables', note: '36 months shelf life' },
      ],
    },
    facilities: {
      eyebrow: 'Infrastructure & Food Safety',
      titlePrefix: 'Built for International',
      titleHighlight: 'Compliance & Scale',
      subtitle:
        'From Spanish packhouse lines to laboratory verification and reefer loading docks, every step meets demanding supermarket and importer audits.',
      cards: [
        {
          tag: 'Spanish Engineering',
          title: 'Optical Sorting & Brushing Lines',
          desc: 'Specialized garlic cleaning, brushing, grading, and sizing machinery imported directly from Spain for consistent caliber accuracy and clean export presentation.',
        },
        {
          tag: 'Microbiological QA',
          title: 'Field-to-Lab Safety Testing',
          desc: 'Pre- and post-harvest crop analyses, monitored irrigation reservoirs, minimal fertilizer regimes, and strict GS1 lot traceability across every shipment.',
        },
        {
          tag: 'Reefer Ready',
          title: 'Cold Storage & Container Loading',
          desc: 'Temperature-controlled staging and palletized loading directly into clean reefer containers — preserving crunch, skin integrity, and shelf life.',
        },
      ],
      certsEyebrow: 'Verified Standards',
      certsTitle: 'Food Safety & Quality Certifications',
      certsSubtitle: 'Direct PDF certificates available for buyer compliance files.',
      downloadPdf: 'Download Certificate PDF',
      registeredMember: 'Registered Member',
      certs: [
        {
          title: 'Global G.A.P.',
          code: 'Good Agricultural Practice',
          description:
            'Internationally recognized farm assurance verifying sustainable cultivation, crop rotation, and food traceability from field to packhouse.',
        },
        {
          title: 'GRASP',
          code: 'Social Practice Assessment',
          description:
            'Global G.A.P. Risk Assessment on Social Practice confirming fair worker welfare, safety, and ethical labor standards across operations.',
        },
        {
          title: 'ISO 9001:2015',
          code: 'Quality Management System',
          description:
            'Certified quality management processes governing grading, sorting, documentation, logistics coordination, and continuous improvement.',
        },
        {
          title: 'Arab-Brazilian Chamber',
          code: 'Registered Export Member',
          description:
            'Verified member facilitating smooth bilateral agro-food trade and compliance documentation across South American import corridors.',
        },
      ],
    },
    map: {
      eyebrow: 'Global Export Footprint',
      titlePrefix: 'Shipping from Egypt & Chile to',
      titleHighlight: '12 Global Markets',
      subtitle:
        'Accurate origin hubs and active destination corridors across North America, South America, Europe, the Middle East, Asia, and Australia.',
      regions: {
        'All Regions': 'All Regions',
        Americas: 'Americas',
        Europe: 'Europe',
        'Middle East & Eurasia': 'Middle East & Eurasia',
        'Asia-Pacific': 'Asia-Pacific',
      },
      defaultHint:
        'Hover or tap any destination pin or select a country from the list to inspect shipping lanes.',
      primaryOrigin: 'Primary Origin',
      activeDestinations: 'Active Destinations',
      egyptHubLabel: 'Egypt Hub:',
      egyptHubDesc: 'Cairo · EU, MENA, Eurasia, Asia',
      chileHubLabel: 'Chile Hub:',
      chileHubDesc: 'Santiago · Americas Counter-Season',
      egyptOriginName: 'Egypt (Origin Hub)',
      egyptOriginNote: 'HQ in Garden City, Cairo · Garlic, Fresh & IQF Produce (Feb–Nov)',
      chileOriginName: 'Chile (Origin Hub)',
      chileOriginNote: 'Las Condes, Santiago · Violet Garlic & Blueberries (Nov–Mar)',
      ctaPort: 'Ship to Your Port',
      ctaProductValue: 'New Destination / Export Inquiry',
      countryNames: {
        Canada: 'Canada',
        'United States': 'United States',
        'Dominican Republic': 'Dominican Republic',
        Brazil: 'Brazil',
        Netherlands: 'Netherlands',
        Poland: 'Poland',
        Italy: 'Italy',
        Jordan: 'Jordan',
        Russia: 'Russia',
        Taiwan: 'Taiwan',
        Malaysia: 'Malaysia',
        Australia: 'Australia',
      },
    },
    faqContact: {
      faqEyebrow: 'Buyer Information',
      faqTitlePrefix: 'Frequently Asked',
      faqTitleHighlight: 'Questions',
      faqSubtitle:
        'Quick answers on seasonality, packaging, grading machinery, and international shipping terms.',
      faqs: [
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
      ],
      deskEyebrow: 'Direct Export Desk',
      deskTitle: 'Ready to Start Your Next Shipment?',
      deskSubtitle:
        'Get current harvest pricing, FOB/CIF quotes, container loading schedules, or custom retail packaging options.',
      salesRole: 'Export Sales & Inquiries',
      whatsappBtn: 'WhatsApp',
      callBtn: 'Call',
      officeLabel: 'Office',
      egyptHqLabel: 'Egypt HQ:',
      chileOfficeLabel: 'Chile Office:',
      openRfqBtn: 'Open B2B Request for Quote (RFQ)',
    },
    footer: {
      description:
        'Vertically integrated grower and exporter of fresh & cured garlic, seasonal produce, and IQF frozen goods from Egypt and Chile to 12 global markets.',
      explore: 'Explore',
      offices: 'Global Offices',
      sales: 'Export Sales',
      egyptHq: 'Egypt HQ',
      chileOps: 'Chile Operations',
      rights: (year) => `© ${year} Tomna for Agricultural Investment. All rights reserved.`,
      certLine: 'GlobalG.A.P. · GRASP · ISO 9001:2015 Certified Exporter',
      links: {
        about: 'About Tomna',
        products: 'Product Catalog',
        calendar: 'Seasonal Calendar',
        facilities: 'Packhouse & Certifications',
        exportMap: 'Export Map',
        faq: 'FAQ',
      },
    },
    floatingWhatsapp: {
      title: 'WhatsApp Sales',
      defaultMsg:
        "Hello Mariam, I'm reaching out from the Tomna website regarding an export inquiry.",
    },
    rfq: {
      eyebrow: 'B2B Request for Quote',
      title: 'Get Export Pricing & Availability',
      handledBy: 'Handled directly by',
      readyTitle: 'Your RFQ is Ready to Send!',
      readyDescStart:
        'For the fastest response, send your structured inquiry directly to',
      readyDescEnd: 'on WhatsApp or via email:',
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      editDetails: 'Edit inquiry details',
      productLabel: 'Product / Variety *',
      mixedOption: 'Mixed Produce / Custom Program',
      newDestOption: 'New Destination / Export Inquiry',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Your name',
      companyLabel: 'Company Name',
      companyPlaceholder: 'Importer / Retailer',
      emailLabel: 'Business Email *',
      emailPlaceholder: 'buyer@company.com',
      destinationLabel: 'Destination Country / Port *',
      destinationPlaceholder: 'e.g., Rotterdam, NL',
      volumeLabel: 'Estimated Volume',
      volumes: [
        'Trial Shipment / LCL',
        '1 × 40ft Reefer FCL',
        '2–5 Containers',
        'Annual Supply Contract',
      ],
      packagingLabel: 'Preferred Packaging',
      packagingOptions: [
        'Telescopic Cartons (10 / 13.6 kg)',
        'Mesh Bags (5 / 10 / 20 kg)',
        'Retail Barcoded Mesh Sleeves',
        'Open-Top Wooden / Plastic / Carton',
        'Punnets / IQF Bulk (10 / 25 kg)',
      ],
      notesLabel: 'Caliber, Target Delivery & Notes',
      notesPlaceholder: 'Preferred size (e.g., 50–60 mm), Incoterms (FOB/CIF), target ETD...',
      submitBtn: 'Prepare Quote Inquiry',
      directWhatsapp: 'Direct WhatsApp',
      messageHeader: "Hello Mariam, I'd like an export quote from Tomna:",
      msgFields: {
        product: 'Product',
        company: 'Company',
        name: 'Name',
        email: 'Email',
        destination: 'Destination Port / Country',
        volume: 'Estimated Volume',
        packaging: 'Packaging',
        notes: 'Notes',
      },
    },
  },

  ar: {
    metaTitle: 'تومنا للاستثمار الزراعي | مُصدّر الثوم والمحاصيل الزراعية عالمياً',
    brandTagline: 'للاستثمار الزراعي',
    nav: {
      about: 'عن الشركة',
      products: 'المنتجات',
      calendar: 'التقويم الموسمي',
      facilities: 'المحطة والجودة',
      exportMap: 'خريطة التصدير',
      faq: 'الأسئلة الشائعة',
      whatsapp: 'واتساب',
      requestQuote: 'اطلب عرض سعر',
      requestQuoteMobile: 'اطلب عرض سعر تصدير (RFQ)',
      whatsappMobilePrefix: 'واتساب',
    },
    hero: {
      eyebrow: 'مُصدّر من منشأين: مصر وتشيلي',
      titlePrefix: 'المنتج والمُصدّر الرائد لـ',
      titleHighlight: 'الثوم طوال العام',
      subtitle:
        'زراعة متكاملة رأسياً، خطوط فرز وتدريج إسبانية متطورة، وسلسلة تبريد للتصدير العالمي. نوفر الثوم الطازج والمجفف، المحاصيل الموسمية، والمنتجات المجمدة IQF إلى 12 سوقاً دولياً.',
      ctaQuote: 'اطلب عرض سعر تصدير',
      ctaCatalog: 'تصفح كتالوج المنتجات',
      ctaWhatsapp: 'تواصل مع Mariam Edward',
      stats: [
        {
          value: '12 شهراً',
          label: 'توريد مستمر للثوم',
          sub: 'مصر (فبراير–نوفمبر) + تشيلي (نوفمبر–مارس)',
        },
        {
          value: '12 دولة',
          label: 'أسواق تصدير نشطة',
          sub: 'الأمريكتان وأوروبا والشرق الأوسط وآسيا',
        },
        {
          value: '4 معايير',
          label: 'شهادات جودة عالمية',
          sub: 'GlobalG.A.P. و GRASP و ISO 9001',
        },
        {
          value: 'تتبع 100%',
          label: 'نظام GS1 من الحقل للحاوية',
          sub: 'تحاليل معملية وسلسلة تبريد متكاملة',
        },
      ],
    },
    about: {
      eyebrow: 'قصة علامتنا التجارية',
      titlePrefix: 'من أرض مصر وتشيلي إلى',
      titleHighlight: 'الأسواق العالمية',
      bodyStart: 'استُلهم اسمنا من التعبير المصري',
      bodyQuote: '«تومنا»',
      bodyEnd:
        '، وتُعد شركة تومنا للاستثمار الزراعي شركة متكاملة رأسياً تتحكم في جميع المراحل — الزراعة، الحصاد، الفرز، التدريج، التعبئة للتجزئة، ولوجستيات التصدير وسلسلة التبريد الدولية.',
      origin1Tag: 'المنشأ 01 · شمال أفريقيا',
      origin1Title: 'وسط مصر',
      origin1Sub: 'موسم الحصاد: فبراير – نوفمبر',
      origin2Tag: 'المنشأ 02 · أمريكا الجنوبية',
      origin2Title: 'تشيلي (موسم معاكس)',
      origin2Sub: 'موسم الحصاد: نوفمبر – مارس',
      tabs: {
        mission: {
          label: 'الرسالة والرؤية',
          heading: 'نربط أخصب الأراضي الزراعية بالمائدة العالمية بثقة.',
          body: 'تومنا للاستثمار الزراعي شركة مساهمة مصرية قائمة على التكامل الرأسي — بدءاً من اختيار البذور والزراعة المباشرة وحتى الفرز والتدريج والتعبئة للتجزئة وإدارة التصدير الدولي.',
          points: [
            'التزام صارم بسلامة الغذاء ونظام التتبع الدولي GS1',
            'شراكات طويلة الأمد مع المستوردين وسلاسل السوبر ماركت العالمية',
            'استثمار مستمر في ماكينات الفرز الإسبانية وكفاءة سلسلة التبريد',
          ],
        },
        csr: {
          label: 'الاستدامة والمسؤولية المجتمعية',
          heading: 'زراعة مسؤولة تدعم المجتمعات الريفية والبيئة.',
          body: 'يدعم كل موسم حصاد الأسر الريفية المحلية مع الحفاظ على خصوبة التربة وجودة المياه الجوفية في مناطق زراعتنا.',
          points: [
            'التعليم: تدريب زراعي مستمر وورش عمل للنظافة وسلامة الغذاء للعاملين',
            'البيئة: ري بالتنقيط عالي الكفاءة، تحليل دوري لمياه الخزانات، وسجلات دقيقة للدورة الزراعية',
            'سبل العيش: معايير عمل عادلة ومعتمدة وفق تقييم GRASP للممارسات الاجتماعية',
          ],
        },
      },
      pillars: [
        {
          title: 'وصول عالمي مبرد',
          desc: 'خطوط شحن بحري وجوي مباشرة لتوصيل الثوم والمحاصيل الطازجة إلى 12 دولة عبر 4 قارات.',
        },
        {
          title: 'استمرارية طوال العام',
          desc: 'برامج المواسم المتبادلة بين مصر (فبراير–نوفمبر) وتشيلي (نوفمبر–مارس) تنهي فجوات التوريد.',
        },
        {
          title: 'زراعة أخلاقية ومستدامة',
          desc: 'تقليل الأسمدة، مراقبة مصادر المياه، تطبيق الدورة الزراعية، ورعاية العمال وفق GRASP.',
        },
        {
          title: 'دقة فرز بمعايير التصدير',
          desc: 'تدريج بصري بماكينات إسبانية، تنظيف يدوي أو بالفرشاة الآلية، وتحاليل قبل وبعد الحصاد.',
        },
      ],
    },
    catalog: {
      eyebrow: 'كتالوج التصدير والمواصفات',
      titlePrefix: 'محاصيل منتقاة جاهزة لـ',
      titleHighlight: 'الشحن العالمي',
      subtitle:
        'صفِّ المنتجات حسب الفئة أو المنشأ للاطلاع على المقاسات الدقيقة وخيارات التعبئة ومواسم التوفر — ثم اطلب عرض سعر مخصص بنقرة واحدة.',
      originLabel: 'المنشأ',
      categories: {
        all: 'كل المنتجات',
        garlic: 'الثوم',
        fresh: 'محاصيل طازجة',
        frozen: 'مجمدات IQF',
      },
      origins: {
        all: 'كل المناشئ',
        Egypt: 'مصر',
        Chile: 'تشيلي',
      },
      noMatch: 'لا توجد منتجات تطابق معايير التصفية المختارة.',
      resetFilters: 'إعادة ضبط الفلاتر',
      season: 'الموسم',
      calibers: 'المقاسات',
      shelfLifeLabel: 'الصلاحية',
      packagingLabel: 'التعبئة',
      exportOptions: (count) => `${count} خيارات تعبئة`,
      requestQuote: 'اطلب عرض سعر',
      specs: 'المواصفات',
      close: 'إغلاق',
      availabilityWindow: 'فترة التوفر',
      gradeProcessing: 'الدرجة والتجهيز',
      sizesHeading: 'المقاسات المتاحة',
      cultivarsHeading: 'الأصناف / المنتجات المتضمنة',
      packagingHeading: 'خيارات تعبئة التصدير',
      requestQuoteProduct: 'اطلب عرض سعر لهذا المنتج',
      whatsappSales: 'مبيعات واتساب',
      whatsappCardMsg: (name, origin) =>
        `مرحباً أستاذة مريم، أرغب في الاستفسار عن السعر والتوفر الحالي لصنف: ${name} (${origin}).`,
      whatsappSpecMsg: (name, origin) =>
        `مرحباً أستاذة مريم، من فضلك أرسلي قائمة الأسعار والمواصفات الفنية لصنف: ${name} (${origin}).`,
      products: {
        'green-red-garlic': {
          name: 'ثوم أحمر أخضر (طازج)',
          badge: 'موسم طازج',
          description:
            'ثوم أخضر مبكر بنكهة معتدلة وسيقان طازجة وقشرة حمراء-بنفسجية زاهية، يتم حصاده وتنظيفه يدوياً.',
          availabilityText: 'فبراير – أبريل',
          grade: 'تنظيف وتعبئة يدوية',
        },
        'cured-red-garlic': {
          name: 'ثوم أحمر مجفف',
          badge: 'الأكثر تصديراً',
          description:
            'ثوم مصري أحمر مجفف طبيعياً برائحة قوية وقشرة بنفسجية متماسكة وعمر تخزيني طويل للتصدير والجملة والتجزئة.',
          availabilityText: 'أبريل – سبتمبر',
          grade: 'تنظيف يدوي أو بالفرشاة الآلية',
        },
        'green-white-garlic': {
          name: 'ثوم أبيض أخضر (طازج)',
          badge: 'موسم طازج',
          description:
            'ثوم أبيض صغير طازج بفصوص ناعمة وطبقات خارجية لؤلؤية، مثالي للأسواق الأوروبية والمتوسطية الطازجة.',
          availabilityText: 'فبراير – أبريل',
          grade: 'تنظيف وتعبئة يدوية',
        },
        'cured-white-garlic': {
          name: 'ثوم أبيض مجفف',
          badge: 'فترة توفر طويلة',
          description:
            'ثوم مصري أبيض مجفف طويل التخزين، مُدرّج آلياً في خمسة مقاسات دقيقة مع خيارات عبوات باركود للتجزئة أو كراتين تصدير.',
          availabilityText: 'أبريل – نوفمبر',
          grade: 'تنظيف يدوي أو بالفرشاة الآلية',
        },
        'chile-violet-garlic': {
          name: 'ثوم بنفسجي (تشيلي)',
          badge: 'موسم معاكس',
          description:
            'ثوم تشيلي بنفسجي فاخر يُحصد في موسم نصف الكرة الجنوبي المعاكس — ليكمل توريد تومنا المستمر طوال 12 شهراً.',
          availabilityText: 'نوفمبر – مارس',
          grade: 'تنظيف وتعبئة يدوية',
        },
        'fresh-strawberry': {
          name: 'فراولة طازجة',
          badge: 'شحن جوي وبحري',
          description:
            'فراولة مصرية بدرجة تصدير ممتازة بقوام متماسك ولون لامع ونسبة سكر عالية، معبأة في عبوات تبريد جاهزة للتجزئة.',
          availabilityText: 'ديسمبر – مارس',
          grade: 'درجة أولى للتصدير',
        },
        'fresh-grapes': {
          name: 'عنب مائدة طازج',
          badge: 'أصناف بدون بذور',
          description:
            'عنب مصري مقرمش وحلو بدون بذور يتم تبريده سريعاً بعد الحصاد للحفاظ على النضارة والجودة طوال رحلة الشحن.',
          availabilityText: 'مايو – سبتمبر',
          grade: 'عناقيد درجة أولى مبردة مسبقاً',
        },
        'chile-blueberries': {
          name: 'توت أزرق طازج (تشيلي)',
          badge: 'موسم معاكس',
          description:
            'توت أزرق تشيلي فاخر يشمل 8 أصناف تجارية لتوريد شتوي مستقر إلى أمريكا الشمالية وأوروبا وآسيا.',
          availabilityText: 'نوفمبر – فبراير',
          grade: 'فرز بصري بدرجة تصدير',
        },
        'fresh-onions': {
          name: 'بصل طازج (أصفر وأحمر)',
          badge: 'جملة وتجزئة',
          description:
            'بصل إسباني أصفر ذهبي وإيطالي أحمر غامق بقشرة جافة متماسكة وأداء ممتاز في الشحن البحري.',
          availabilityText: 'فبراير – ديسمبر',
          grade: 'بصل مجفف بدرجة تصدير',
        },
        'fresh-snow-peas': {
          name: 'بازلاء ثلجية وسكر سناب',
          badge: 'قطف يدوي',
          description:
            'قرون خضراء طرية تُحصد في ذروة الموسم الشتوي المصري وتُعبأ مباشرة في عبوات تجزئة جاهزة.',
          availabilityText: 'منتصف نوفمبر – أبريل',
          grade: 'فرز وتنظيف يدوي للقرون',
        },
        'frozen-fruits-pulps': {
          name: 'فواكه ولبّ فواكه مجمدة IQF',
          badge: 'صلاحية 36 شهراً',
          description:
            'فواكه مجمدة بالتجميد السريع الفردي ولبّ فواكه طبيعي يحتفظ بالنكهة واللون والقيمة الغذائية لقطاع الأغذية والمصانع.',
          availabilityText: 'طوال العام',
          grade: 'IQF للمطاعم والصناعة',
          shelfLife: 'حتى 36 شهراً عند -18°C',
        },
        'frozen-vegetables': {
          name: 'خضروات مجمدة IQF',
          badge: 'صلاحية 36 شهراً',
          description:
            'خضروات مصرية نظيفة ومُفرزة ومجمدة سريعاً، متاحة في كراتين جملة أو عبوات خاصة بعلامتك التجارية.',
          availabilityText: 'طوال العام',
          grade: 'IQF درجة تصدير',
          shelfLife: 'حتى 36 شهراً عند -18°C',
        },
      },
    },
    calendar: {
      eyebrow: 'تخطيط الحصاد والتصدير',
      titlePrefix: 'التقويم الموسمي',
      titleHighlight: 'لتوفر المحاصيل',
      subtitle:
        'خطط برامج الاستيراد بين مصر وتشيلي بسلاسة — مع توفر مستمر للثوم على مدار 12 شهراً ومخزون دائم من المجمدات.',
      filters: {
        all: 'كل الخطوط',
        garlic: 'الثوم',
        fresh: 'طازج',
        frozen: 'مجمد IQF',
      },
      legendEgypt: 'منشأ مصر',
      legendChile: 'منشأ تشيلي (موسم معاكس)',
      legendFrozen: 'مجمدات IQF (طوال العام)',
      legendCurrent: 'الشهر الحالي',
      colProduct: 'المنتج / البرنامج',
      months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
      availableTooltip: (label, origin, month) => `${label} (${origin}) — متاح في ${month}`,
      rows: [
        { label: 'ثوم أخضر أحمر وأبيض', note: 'حصاد مبكر طازج' },
        { label: 'ثوم أحمر مجفف', note: 'مقاسات 40–70 مم+' },
        { label: 'ثوم أبيض مجفف', note: 'فترة تخزين ممتدة' },
        { label: 'ثوم بنفسجي', note: 'توريد موسم معاكس' },
        { label: 'فراولة طازجة', note: 'فلوريدا وفيستيفال' },
        { label: 'عنب مائدة بدون بذور', note: 'سوبيريور، فليم، جلوب، كريمسون' },
        { label: 'توت أزرق', note: '8 أصناف تصديرية' },
        { label: 'بصل أصفر وأحمر', note: 'إسباني أصفر وإيطالي أحمر' },
        { label: 'بازلاء ثلجية وسكر سناب', note: 'عبوات 12×250 جم' },
        { label: 'فواكه وخضروات IQF', note: 'صلاحية 36 شهراً' },
      ],
    },
    facilities: {
      eyebrow: 'البنية التحتية وسلامة الغذاء',
      titlePrefix: 'جاهزية كاملة لـ',
      titleHighlight: 'الامتثال الدولي والتوسع',
      subtitle:
        'من خطوط التعبئة الإسبانية إلى التحاليل المخبرية وأرصفة التحميل المبرد، تلتزم كل مرحلة بأعلى معايير التدقيق العالمية.',
      cards: [
        {
          tag: 'هندسة إسبانية',
          title: 'خطوط الفرز البصري والتنظيف',
          desc: 'ماكينات متخصصة لتنظيف وتلميع وتدريج الثوم مستوردة مباشرة من إسبانيا لضمان دقة المقاسات وجودة العرض التصديري.',
        },
        {
          tag: 'رقابة ميكروبيولوجية',
          title: 'تحاليل سلامة من الحقل للمختبر',
          desc: 'فحوصات ما قبل وبعد الحصاد، مراقبة خزانات الري، ترشيد الأسمدة، وتتبع دقيق للدفعات بنظام GS1 في كل شحنة.',
        },
        {
          tag: 'جاهز للحاويات المبردة',
          title: 'التبريد والتحميل المباشر',
          desc: 'تخزين مبرد وتحميل على بالتات مباشرة داخل حاويات مبردة نظيفة للحفاظ على القرمشة وسلامة القشرة وعمر المنتج.',
        },
      ],
      certsEyebrow: 'معايير موثقة',
      certsTitle: 'شهادات الجودة وسلامة الغذاء',
      certsSubtitle: 'نسخ PDF مباشرة متاحة لملفات اعتماد المستوردين.',
      downloadPdf: 'تحميل الشهادة PDF',
      registeredMember: 'عضو مسجل',
      certs: [
        {
          title: 'Global G.A.P.',
          code: 'الممارسات الزراعية الجيدة',
          description:
            'شهادة دولية موثوقة تتحقق من الزراعة المستدامة والدورة الزراعية وتتبع الغذاء من الحقل حتى المحطة.',
        },
        {
          title: 'GRASP',
          code: 'تقييم الممارسات الاجتماعية',
          description:
            'تقييم رسمي يؤكد رعاية العمال والسلامة المهنية ومعايير العمل الأخلاقية عبر جميع عملياتنا.',
        },
        {
          title: 'ISO 9001:2015',
          code: 'نظام إدارة الجودة',
          description:
            'إجراءات معتمدة تحكم عمليات الفرز والتدريج والتوثيق وتنسيق اللوجستيات والتحسين المستمر.',
        },
        {
          title: 'الغرفة العربية البرازيلية',
          code: 'عضو تصدير مسجل',
          description:
            'عضوية موثقة تسهل حركة التجارة الغذائية الثنائية ومستندات التصدير إلى أسواق أمريكا الجنوبية.',
        },
      ],
    },
    map: {
      eyebrow: 'خريطة التصدير العالمية',
      titlePrefix: 'نشحن من مصر وتشيلي إلى',
      titleHighlight: '12 سوقاً عالمياً',
      subtitle:
        'مراكز انطلاق دقيقة ومسارات تصدير نشطة عبر أمريكا الشمالية والجنوبية وأوروبا والشرق الأوسط وآسيا وأستراليا.',
      regions: {
        'All Regions': 'كل المناطق',
        Americas: 'الأمريكتان',
        Europe: 'أوروبا',
        'Middle East & Eurasia': 'الشرق الأوسط وأوراسيا',
        'Asia-Pacific': 'آسيا والمحيط الهادئ',
      },
      defaultHint: 'مرر أو اضغط على أي نقطة أو اختر دولة من القائمة لعرض مسار الشحن.',
      primaryOrigin: 'المنشأ الرئيسي',
      activeDestinations: 'الأسواق النشطة',
      egyptHubLabel: 'مركز مصر:',
      egyptHubDesc: 'القاهرة · أوروبا والشرق الأوسط وأوراسيا وآسيا',
      chileHubLabel: 'مركز تشيلي:',
      chileHubDesc: 'سانتياغو · الموسم المعاكس للأمريكتين',
      egyptOriginName: 'مصر (مركز المنشأ)',
      egyptOriginNote: 'المقر الرئيسي: جاردن سيتي، القاهرة · ثوم ومنتجات طازجة ومجمدة (فبراير–نوفمبر)',
      chileOriginName: 'تشيلي (مركز المنشأ)',
      chileOriginNote: 'لاس كونديس، سانتياغو · ثوم بنفسجي وتوت أزرق (نوفمبر–مارس)',
      ctaPort: 'اشحن إلى مينائك',
      ctaProductValue: 'وجهة جديدة / استفسار تصدير',
      countryNames: {
        Canada: 'كندا',
        'United States': 'الولايات المتحدة',
        'Dominican Republic': 'الدومينيكان',
        Brazil: 'البرازيل',
        Netherlands: 'هولندا',
        Poland: 'بولندا',
        Italy: 'إيطاليا',
        Jordan: 'الأردن',
        Russia: 'روسيا',
        Taiwan: 'تايوان',
        Malaysia: 'ماليزيا',
        Australia: 'أستراليا',
      },
    },
    faqContact: {
      faqEyebrow: 'معلومات للمستوردين',
      faqTitlePrefix: 'الأسئلة',
      faqTitleHighlight: 'الشائعة',
      faqSubtitle:
        'إجابات سريعة حول المواسم، التعبئة، ماكينات الفرز، وشروط الشحن الدولي.',
      faqs: [
        {
          q: 'ماذا يعني اسم «تومنا» (Tomna)؟',
          a: 'كلمة «تومنا» تعني «ثومنا» باللهجة المصرية — وتعبر عن هويتنا كمُنتِج ومُصدّر متكامل للثوم قائم على الجودة والفخر والتتبع الكامل.',
        },
        {
          q: 'كيف توفر تومنا الثوم الطازج طوال 12 شهراً في السنة؟',
          a: 'ندير برامج زراعة وتوريد متبادلة المواسم في وسط مصر (فبراير–نوفمبر للثوم الأخضر والمجفف الأحمر والأبيض) وفي تشيلي (نوفمبر–مارس للثوم البنفسجي)، مما يمنع أي انقطاع في التوريد.',
        },
        {
          q: 'ما الماكينات ومعايير الفرز المستخدمة لديكم؟',
          a: 'تستخدم محطاتنا خطوط تنظيف وتلميع وتدريج بصري متخصصة مستوردة مباشرة من إسبانيا، بالإضافة إلى تحاليل ميكروبيولوجية قبل وبعد الحصاد ونظام التتبع العالمي GS1.',
        },
        {
          q: 'ما هي مدد التجهيز وشروط الشحن التصديري؟',
          a: 'تُشحن الطلبات بشروط FOB أو CFR أو CIF حسب ميناء الوصول. عادةً يتم تحميل الثوم المجفف الجاهز خلال 7–14 يوماً من التأكيد، بينما تتراوح مدة الشحن حسب الخط (5–10 أيام لأوروبا والشرق الأوسط، 18–30 يوماً للأمريكتين وآسيا).',
        },
        {
          q: 'هل تتوفر تعبئة مخصصة أو عبوات تجزئة بباركود؟',
          a: 'نعم، نوفر الكراتين التلسكوبية، الصناديق الخشبية والبلاستيكية والكرتونية، الشكائر الشبكية (5–20 كجم)، وعبوات التجزئة الشبكية بباركود (3 أو 4 أو 5 رؤوس) وفق مواصفات السوبر ماركت.',
        },
        {
          q: 'كيف يمكنني طلب عرض سعر أو ورقة مواصفات؟',
          a: 'اضغط على «اطلب عرض سعر» في أي منتج لتعبئة نموذج RFQ مباشرة، أو تواصل مع مسؤولة مبيعات التصدير Mariam Edward على واتساب (+20 105 066 7262) للحصول على الأسعار الفورية وتوفر الحاويات.',
        },
      ],
      deskEyebrow: 'مكتب التصدير المباشر',
      deskTitle: 'جاهز لبدء شحنتك القادمة؟',
      deskSubtitle:
        'احصل على أسعار الحصاد الحالية وعروض FOB/CIF وجداول تحميل الحاويات أو خيارات التعبئة الخاصة.',
      salesRole: 'مبيعات التصدير والاستفسارات',
      whatsappBtn: 'واتساب',
      callBtn: 'اتصال',
      officeLabel: 'المكتب',
      egyptHqLabel: 'مقر مصر:',
      chileOfficeLabel: 'مكتب تشيلي:',
      openRfqBtn: 'افتح نموذج طلب عرض السعر (RFQ)',
    },
    footer: {
      description:
        'مُنتِج ومُصدّر متكامل للثوم الطازج والمجفف والمحاصيل الموسمية ومنتجات IQF المجمدة من مصر وتشيلي إلى 12 سوقاً عالمياً.',
      explore: 'روابط سريعة',
      offices: 'مكاتبنا العالمية',
      sales: 'مبيعات التصدير',
      egyptHq: 'مقر مصر',
      chileOps: 'عمليات تشيلي',
      rights: (year) => `© ${year} تومنا للاستثمار الزراعي. جميع الحقوق محفوظة.`,
      certLine: 'مُصدّر معتمد: GlobalG.A.P. · GRASP · ISO 9001:2015',
      links: {
        about: 'عن تومنا',
        products: 'كتالوج المنتجات',
        calendar: 'التقويم الموسمي',
        facilities: 'المحطة والشهادات',
        exportMap: 'خريطة التصدير',
        faq: 'الأسئلة الشائعة',
      },
    },
    floatingWhatsapp: {
      title: 'مبيعات واتساب',
      defaultMsg: 'مرحباً أستاذة مريم، أتواصل معك من موقع تومنا بخصوص استفسار تصدير.',
    },
    rfq: {
      eyebrow: 'طلب عرض سعر للشركات (RFQ)',
      title: 'احصل على أسعار التصدير والتوفر',
      handledBy: 'بمتابعة مباشرة من',
      readyTitle: 'طلب عرض السعر جاهز للإرسال!',
      readyDescStart: 'لأسرع استجابة، أرسل تفاصيل طلبك مباشرة إلى',
      readyDescEnd: 'عبر واتساب أو البريد الإلكتروني:',
      sendWhatsapp: 'إرسال عبر واتساب',
      sendEmail: 'إرسال عبر الإيميل',
      editDetails: 'تعديل تفاصيل الطلب',
      productLabel: 'المنتج / الصنف *',
      mixedOption: 'منتجات متنوعة / برنامج مخصص',
      newDestOption: 'وجهة جديدة / استفسار تصدير',
      fullNameLabel: 'الاسم الكامل *',
      fullNamePlaceholder: 'اسمك',
      companyLabel: 'اسم الشركة',
      companyPlaceholder: 'مستورد / سلسلة تجزئة',
      emailLabel: 'البريد الإلكتروني للعمل *',
      emailPlaceholder: 'buyer@company.com',
      destinationLabel: 'دولة / ميناء الوصول *',
      destinationPlaceholder: 'مثال: روتردام، هولندا',
      volumeLabel: 'الكمية التقديرية',
      volumes: [
        'شحنة تجريبية / LCL',
        'حاوية 40 قدم مبردة (FCL)',
        '2–5 حاويات',
        'عقد توريد سنوي',
      ],
      packagingLabel: 'التعبئة المفضلة',
      packagingOptions: [
        'كراتين تلسكوبية (10 / 13.6 كجم)',
        'شكائر شبكية (5 / 10 / 20 كجم)',
        'عبوات شبكية للتجزئة بباركود',
        'صناديق مفتوحة (خشب / بلاستيك / كرتون)',
        'عبوات تجزئة / مجمدات جملة (10 / 25 كجم)',
      ],
      notesLabel: 'المقاس وموعد الشحن والملاحظات',
      notesPlaceholder: 'المقاس المطلوب (مثلاً 50–60 مم)، شرط الشحن (FOB/CIF)، موعد الشحن...',
      submitBtn: 'تجهيز طلب عرض السعر',
      directWhatsapp: 'واتساب مباشر',
      messageHeader: 'مرحباً أستاذة مريم، أرغب في الحصول على عرض سعر تصدير من تومنا:',
      msgFields: {
        product: 'المنتج',
        company: 'الشركة',
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        destination: 'ميناء / دولة الوصول',
        volume: 'الكمية التقديرية',
        packaging: 'التعبئة',
        notes: 'ملاحظات',
      },
    },
  },

  es: {
    metaTitle: 'Tomna for Agricultural Investment | Exportador Global de Ajo y Productos Agrícolas',
    brandTagline: 'Inversión Agrícola',
    nav: {
      about: 'Nosotros',
      products: 'Productos',
      calendar: 'Calendario',
      facilities: 'Planta y Calidad',
      exportMap: 'Mapa Exportador',
      faq: 'Preguntas',
      whatsapp: 'WhatsApp',
      requestQuote: 'Cotizar',
      requestQuoteMobile: 'Solicitar Cotización (RFQ)',
      whatsappMobilePrefix: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Exportador de Doble Origen: Egipto y Chile',
      titlePrefix: 'Productor y Exportador Líder de',
      titleHighlight: 'Ajo Todo el Año',
      subtitle:
        'Agricultura verticalmente integrada, calibrado óptico con maquinaria española y logística refrigerada de exportación. Entregamos ajo fresco y curado, frutas y verduras frescas y productos congelados IQF a 12 mercados globales.',
      ctaQuote: 'Solicitar Cotización',
      ctaCatalog: 'Ver Catálogo',
      ctaWhatsapp: 'Hablar con Mariam Edward',
      stats: [
        {
          value: '12 Meses',
          label: 'Suministro Continuo de Ajo',
          sub: 'Egipto (Feb–Nov) + Chile (Nov–Mar)',
        },
        {
          value: '12 Países',
          label: 'Mercados Activos',
          sub: 'América, Europa, MENA y Asia',
        },
        {
          value: '4 Estándares',
          label: 'Certificaciones Globales',
          sub: 'GlobalG.A.P., GRASP, ISO 9001',
        },
        {
          value: '100% Trazable',
          label: 'GS1 del Campo al Contenedor',
          sub: 'Análisis de laboratorio y cadena fría',
        },
      ],
    },
    about: {
      eyebrow: 'Nuestra Historia',
      titlePrefix: 'Desde la tierra de Egipto y Chile hasta',
      titleHighlight: 'mercados globales',
      bodyStart: 'Nombrada por la expresión egipcia para',
      bodyQuote: '«nuestro ajo»',
      bodyEnd:
        ', Tomna es una empresa agrícola verticalmente integrada que controla cada etapa: cultivo, cosecha, clasificación, empaque minorista y logística internacional de cadena de frío.',
      origin1Tag: 'Origen 01 · Norte de África',
      origin1Title: 'Egipto Central',
      origin1Sub: 'Ventana de Cosecha: Feb – Nov',
      origin2Tag: 'Origen 02 · Sudamérica',
      origin2Title: 'Chile (Contraestación)',
      origin2Sub: 'Ventana de Cosecha: Nov – Mar',
      tabs: {
        mission: {
          label: 'Misión y Visión',
          heading: 'Conectando tierras fértiles con mesas de todo el mundo.',
          body: 'Tomna for Agricultural Investment es una sociedad anónima egipcia basada en la integración vertical: desde la selección de semillas y cultivo propio hasta la clasificación, empaque minorista y exportación global.',
          points: [
            'Compromiso absoluto con la inocuidad alimentaria y trazabilidad GS1',
            'Alianzas a largo plazo con importadores mayoristas y supermercados',
            'Inversión continua en maquinaria española y eficiencia de cadena fría',
          ],
        },
        csr: {
          label: 'Sostenibilidad y RSE',
          heading: 'Agricultura responsable que fortalece comunidades rurales.',
          body: 'Cada temporada de cosecha apoya a familias agrícolas locales mientras protege la fertilidad del suelo y el agua limpia en nuestras zonas de cultivo.',
          points: [
            'Educación: Capacitación agrícola continua, higiene y seguridad alimentaria para el personal',
            'Medio ambiente: Riego por goteo optimizado, análisis de reservorios y rotación estricta de cultivos',
            'Bienestar laboral: Estándares de empleo justo verificados bajo la evaluación GRASP',
          ],
        },
      },
      pillars: [
        {
          title: 'Alcance Global Refrigerado',
          desc: 'Rutas marítimas y aéreas directas que entregan ajo y productos frescos en 12 países de cuatro continentes.',
        },
        {
          title: 'Continuidad Todo el Año',
          desc: 'Programas de contraestación en Egipto (Feb–Nov) y Chile (Nov–Mar) que eliminan vacíos de oferta.',
        },
        {
          title: 'Ético y Sostenible',
          desc: 'Uso mínimo de fertilizantes, reservorios monitoreados, rotación de cultivos y bienestar laboral GRASP.',
        },
        {
          title: 'Precisión de Exportación',
          desc: 'Calibrado óptico español, limpieza manual o cepillada a máquina y pruebas de laboratorio pre y poscosecha.',
        },
      ],
    },
    catalog: {
      eyebrow: 'Catálogo de Exportación y Especificaciones',
      titlePrefix: 'Productos Seleccionados Listos para',
      titleHighlight: 'Envío Global',
      subtitle:
        'Filtra por categoría u origen para revisar calibres exactos, empaques y ventanas de cosecha — y solicita una cotización B2B en un clic.',
      originLabel: 'Origen',
      categories: {
        all: 'Todos',
        garlic: 'Ajo',
        fresh: 'Frescos',
        frozen: 'Congelados IQF',
      },
      origins: {
        all: 'Todos',
        Egypt: 'Egipto',
        Chile: 'Chile',
      },
      noMatch: 'Ningún producto coincide con los filtros seleccionados.',
      resetFilters: 'Restablecer Filtros',
      season: 'Temporada',
      calibers: 'Calibres',
      shelfLifeLabel: 'Vida Útil',
      packagingLabel: 'Empaque',
      exportOptions: (count) => `${count} opciones de empaque`,
      requestQuote: 'Cotizar',
      specs: 'Ficha',
      close: 'Cerrar',
      availabilityWindow: 'Ventana de Disponibilidad',
      gradeProcessing: 'Grado y Procesamiento',
      sizesHeading: 'Tamaños / Calibres Disponibles',
      cultivarsHeading: 'Variedades / Artículos Incluidos',
      packagingHeading: 'Opciones de Empaque de Exportación',
      requestQuoteProduct: 'Solicitar Cotización de Este Producto',
      whatsappSales: 'WhatsApp Ventas',
      whatsappCardMsg: (name, origin) =>
        `Hola Mariam, me gustaría solicitar cotización y disponibilidad actual para ${name} (${origin}).`,
      whatsappSpecMsg: (name, origin) =>
        `Hola Mariam, por favor envíame la lista de precios y ficha técnica de ${name} (${origin}).`,
      products: {
        'green-red-garlic': {
          name: 'Ajo Rojo Verde (Fresco)',
          badge: 'Temporada Fresca',
          description:
            'Ajo verde temprano de sabor suave, tallos crujientes y piel rojiza-púrpura vibrante — cosechado y limpiado a mano.',
          availabilityText: 'Feb – Abr',
          grade: 'Limpieza y empaque manual',
        },
        'cured-red-garlic': {
          name: 'Ajo Rojo Curado',
          badge: 'Top Exportación',
          description:
            'Ajo rojo egipcio curado naturalmente con aroma intenso, piel firme con vetas púrpuras y larga vida útil de exportación.',
          availabilityText: 'Abr – Sep',
          grade: 'Limpieza manual o cepillado mecánico',
        },
        'green-white-garlic': {
          name: 'Ajo Blanco Verde (Fresco)',
          badge: 'Temporada Fresca',
          description:
            'Ajo blanco joven recién cosechado con dientes tiernos y capas nacaradas, ideal para mercados frescos europeos y mediterráneos.',
          availabilityText: 'Feb – Abr',
          grade: 'Limpieza y empaque manual',
        },
        'cured-white-garlic': {
          name: 'Ajo Blanco Curado',
          badge: 'Ventana Extendida',
          description:
            'Ajo blanco curado egipcio de larga guarda, calibrado en cinco tamaños precisos con mallas minoristas con código de barras o cajas de exportación.',
          availabilityText: 'Abr – Nov',
          grade: 'Limpieza manual o cepillado mecánico',
        },
        'chile-violet-garlic': {
          name: 'Ajo Violeta (Chile)',
          badge: 'Contraestación',
          description:
            'Ajo violeta chileno premium cosechado durante la contraestación del hemisferio sur, completando el suministro anual de Tomna.',
          availabilityText: 'Nov – Mar',
          grade: 'Limpieza y empaque manual',
        },
        'fresh-strawberry': {
          name: 'Fresas Frescas',
          badge: 'Flete Aéreo y Marítimo',
          description:
            'Fresas egipcias de exportación cultivadas para textura firme, color brillante y alto dulzor Brix, empacadas en cestas minoristas refrigeradas.',
          availabilityText: 'Dic – Mar',
          grade: 'Selección de exportación Clase I',
        },
        'fresh-grapes': {
          name: 'Uvas de Mesa Frescas',
          badge: 'Sin Semillas',
          description:
            'Uvas egipcias sin semillas, dulces y crujientes, enfriadas rápidamente tras la cosecha para mantener su estabilidad en tránsito.',
          availabilityText: 'May – Sep',
          grade: 'Racimos Clase I preenfriados',
        },
        'chile-blueberries': {
          name: 'Arándanos Frescos (Chile)',
          badge: 'Contraestación',
          description:
            'Arándanos chilenos de altura en ocho variedades comerciales para suministro invernal constante hacia Norteamérica, Europa y Asia.',
          availabilityText: 'Nov – Feb',
          grade: 'Grado exportación calibrado ópticamente',
        },
        'fresh-onions': {
          name: 'Cebollas Frescas (Amarilla y Roja)',
          badge: 'Granel y Retail',
          description:
            'Cebollas españolas amarillas y rojas italianas firmes, curadas para piel seca y excelente rendimiento en flete marítimo.',
          availabilityText: 'Feb – Dic',
          grade: 'Grado exportación curado',
        },
        'fresh-snow-peas': {
          name: 'Arveja China y Sugar Snap',
          badge: 'Cosecha Manual',
          description:
            'Vainas verdes tiernas cosechadas en la temporada invernal egipcia y empacadas directamente en cestas para supermercados.',
          availabilityText: 'Mediados Nov – Abr',
          grade: 'Selección manual de vainas',
        },
        'frozen-fruits-pulps': {
          name: 'Frutas y Pulpas Congeladas IQF',
          badge: '36 Meses de Vida Útil',
          description:
            'Frutas congeladas individualmente y pulpas que conservan el sabor, color y nutrientes de temporada para foodservice e industria.',
          availabilityText: 'Todo el Año',
          grade: 'IQF Foodservice e Industrial',
          shelfLife: 'Hasta 36 meses a -18°C',
        },
        'frozen-vegetables': {
          name: 'Vegetales Congelados IQF',
          badge: '36 Meses de Vida Útil',
          description:
            'Vegetales egipcios seleccionados, escaldados y congelados rápidamente en cajas a granel o marca blanca minorista.',
          availabilityText: 'Todo el Año',
          grade: 'IQF Grado Exportación',
          shelfLife: 'Hasta 36 meses a -18°C',
        },
      },
    },
    calendar: {
      eyebrow: 'Planificación de Cosecha y Exportación',
      titlePrefix: 'Disponibilidad Estacional',
      titleHighlight: 'Anual',
      subtitle:
        'Planifica tus programas de importación entre Egipto y Chile sin interrupciones: 12 meses de ajo y stock IQF todo el año.',
      filters: {
        all: 'Todas las Líneas',
        garlic: 'Ajo',
        fresh: 'Frescos',
        frozen: 'Congelados IQF',
      },
      legendEgypt: 'Origen Egipto',
      legendChile: 'Origen Chile (Contraestación)',
      legendFrozen: 'Congelados IQF (Todo el Año)',
      legendCurrent: 'Mes Actual',
      colProduct: 'Producto / Programa',
      months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      availableTooltip: (label, origin, month) => `${label} (${origin}) — Disponible en ${month}`,
      rows: [
        { label: 'Ajo Verde Rojo y Blanco', note: 'Cosecha temprana fresca' },
        { label: 'Ajo Rojo Curado', note: 'Calibres 40–70 mm+' },
        { label: 'Ajo Blanco Curado', note: 'Ventana de guarda extendida' },
        { label: 'Ajo Violeta', note: 'Suministro de contraestación' },
        { label: 'Fresas Frescas', note: 'Florida y Festival' },
        { label: 'Uvas de Mesa (Sin Semillas)', note: 'Superior, Flame, Globe, Crimson' },
        { label: 'Arándanos', note: '8 variedades de exportación' },
        { label: 'Cebollas Amarilla y Roja', note: 'Española Amarilla e Italiana Roja' },
        { label: 'Arveja China y Sugar Snap', note: 'Cestas retail 12×250g' },
        { label: 'Frutas y Vegetales IQF', note: '36 meses de vida útil' },
      ],
    },
    facilities: {
      eyebrow: 'Infraestructura e Inocuidad Alimentaria',
      titlePrefix: 'Diseñado para',
      titleHighlight: 'Cumplimiento y Escala Global',
      subtitle:
        'Desde líneas de empaque españolas hasta pruebas de laboratorio y muelles refrigerados, cada etapa cumple auditorías internacionales.',
      cards: [
        {
          tag: 'Ingeniería Española',
          title: 'Líneas de Calibrado Óptico y Cepillado',
          desc: 'Maquinaria especializada de limpieza, cepillado y calibrado de ajo importada directamente de España para máxima precisión de tamaño.',
        },
        {
          tag: 'Control Microbiológico',
          title: 'Pruebas de Seguridad del Campo al Laboratorio',
          desc: 'Análisis pre y poscosecha, reservorios de riego monitoreados, fertilización mínima y trazabilidad GS1 estricta en cada embarque.',
        },
        {
          tag: 'Listo para Reefer',
          title: 'Cadena de Frío y Carga de Contenedores',
          desc: 'Almacenamiento con temperatura controlada y carga paletizada directamente en contenedores refrigerados para preservar frescura y vida útil.',
        },
      ],
      certsEyebrow: 'Estándares Verificados',
      certsTitle: 'Certificaciones de Calidad e Inocuidad',
      certsSubtitle: 'Certificados PDF directos disponibles para cumplimiento de importadores.',
      downloadPdf: 'Descargar Certificado PDF',
      registeredMember: 'Miembro Registrado',
      certs: [
        {
          title: 'Global G.A.P.',
          code: 'Buenas Prácticas Agrícolas',
          description:
            'Aseguramiento agrícola internacional que verifica cultivo sostenible, rotación y trazabilidad del campo a la planta.',
        },
        {
          title: 'GRASP',
          code: 'Evaluación de Prácticas Sociales',
          description:
            'Evaluación de riesgos sociales que confirma bienestar laboral, seguridad y estándares éticos en todas las operaciones.',
        },
        {
          title: 'ISO 9001:2015',
          code: 'Sistema de Gestión de Calidad',
          description:
            'Procesos certificados que rigen la clasificación, documentación, coordinación logística y mejora continua.',
        },
        {
          title: 'Cámara Árabe-Brasileña',
          code: 'Miembro Exportador Registrado',
          description:
            'Membresía verificada que facilita el comercio agroalimentario bilateral y documentación hacia Sudamérica.',
        },
      ],
    },
    map: {
      eyebrow: 'Presencia Exportadora Global',
      titlePrefix: 'Exportando desde Egipto y Chile a',
      titleHighlight: '12 Mercados Globales',
      subtitle:
        'Centros de origen precisos y corredores activos hacia América, Europa, Medio Oriente, Asia y Australia.',
      regions: {
        'All Regions': 'Todas',
        Americas: 'Américas',
        Europe: 'Europa',
        'Middle East & Eurasia': 'Medio Oriente y Eurasia',
        'Asia-Pacific': 'Asia-Pacífico',
      },
      defaultHint:
        'Pasa el cursor o selecciona un país de la lista para inspeccionar las rutas de envío.',
      primaryOrigin: 'Origen Principal',
      activeDestinations: 'Destinos Activos',
      egyptHubLabel: 'Hub Egipto:',
      egyptHubDesc: 'El Cairo · UE, MENA, Eurasia y Asia',
      chileHubLabel: 'Hub Chile:',
      chileHubDesc: 'Santiago · Contraestación Américas',
      egyptOriginName: 'Egipto (Origen)',
      egyptOriginNote: 'Sede en Garden City, El Cairo · Ajo, Frescos e IQF (Feb–Nov)',
      chileOriginName: 'Chile (Origen)',
      chileOriginNote: 'Las Condes, Santiago · Ajo Violeta y Arándanos (Nov–Mar)',
      ctaPort: 'Enviar a tu Puerto',
      ctaProductValue: 'Nuevo Destino / Consulta de Exportación',
      countryNames: {
        Canada: 'Canadá',
        'United States': 'Estados Unidos',
        'Dominican Republic': 'Rep. Dominicana',
        Brazil: 'Brasil',
        Netherlands: 'Países Bajos',
        Poland: 'Polonia',
        Italy: 'Italia',
        Jordan: 'Jordania',
        Russia: 'Rusia',
        Taiwan: 'Taiwán',
        Malaysia: 'Malasia',
        Australia: 'Australia',
      },
    },
    faqContact: {
      faqEyebrow: 'Información para Compradores',
      faqTitlePrefix: 'Preguntas',
      faqTitleHighlight: 'Frecuentes',
      faqSubtitle:
        'Respuestas rápidas sobre estacionalidad, empaques, maquinaria y términos de exportación.',
      faqs: [
        {
          q: '¿Qué significa el nombre «Tomna»?',
          a: '«Tomna» significa «nuestro ajo» en árabe egipcio, reflejando nuestra herencia como productor y exportador verticalmente integrado basado en calidad y trazabilidad.',
        },
        {
          q: '¿Cómo suministra Tomna ajo fresco los 12 meses del año?',
          a: 'Operamos programas de contraestación en Egipto Central (febrero–noviembre para ajo verde y curado rojo/blanco) y en Chile (noviembre–marzo para ajo violeta), eliminando vacíos de suministro.',
        },
        {
          q: '¿Qué maquinaria y estándares de calibrado utilizan?',
          a: 'Nuestras plantas emplean maquinaria especializada de limpieza, cepillado y calibrado óptico importada directamente de España, junto con análisis microbiológicos y trazabilidad GS1.',
        },
        {
          q: '¿Cuáles son los tiempos de entrega e Incoterms habituales?',
          a: 'Enviamos bajo términos FOB, CFR o CIF según el puerto de destino. El ajo curado en stock suele cargarse en 7–14 días desde confirmación; los tránsitos varían por ruta (5–10 días Europa/MENA, 18–30 días América/Asia).',
        },
        {
          q: '¿Ofrecen empaques personalizados o con código de barras para retail?',
          a: 'Sí. Ofrecemos cajas telescópicas, cajas abiertas de madera/plástico/cartón, sacos de malla (5–20 kg) y mallas minoristas con código de barras de 3, 4 o 5 cabezas.',
        },
        {
          q: '¿Cómo puedo solicitar una cotización o ficha técnica?',
          a: 'Haz clic en «Cotizar» en cualquier producto para prellenar el formulario RFQ, o escribe directamente a Mariam Edward por WhatsApp al +20 105 066 7262.',
        },
      ],
      deskEyebrow: 'Mesa Directa de Exportación',
      deskTitle: '¿Listo para tu Próximo Embarque?',
      deskSubtitle:
        'Obtén precios actuales de cosecha, cotizaciones FOB/CIF, cronogramas de carga o empaques personalizados.',
      salesRole: 'Ventas de Exportación y Consultas',
      whatsappBtn: 'WhatsApp',
      callBtn: 'Llamar',
      officeLabel: 'Oficina',
      egyptHqLabel: 'Sede Egipto:',
      chileOfficeLabel: 'Oficina Chile:',
      openRfqBtn: 'Abrir Solicitud de Cotización (RFQ)',
    },
    footer: {
      description:
        'Productor y exportador verticalmente integrado de ajo fresco y curado, frutas y verduras frescas y congelados IQF desde Egipto y Chile hacia 12 mercados globales.',
      explore: 'Explorar',
      offices: 'Oficinas Globales',
      sales: 'Ventas de Exportación',
      egyptHq: 'Sede Egipto',
      chileOps: 'Operaciones Chile',
      rights: (year) => `© ${year} Tomna for Agricultural Investment. Todos los derechos reservados.`,
      certLine: 'Exportador Certificado: GlobalG.A.P. · GRASP · ISO 9001:2015',
      links: {
        about: 'Sobre Tomna',
        products: 'Catálogo',
        calendar: 'Calendario',
        facilities: 'Planta y Certificados',
        exportMap: 'Mapa Exportador',
        faq: 'Preguntas',
      },
    },
    floatingWhatsapp: {
      title: 'WhatsApp Ventas',
      defaultMsg:
        'Hola Mariam, me comunico desde el sitio web de Tomna por una consulta de exportación.',
    },
    rfq: {
      eyebrow: 'Solicitud de Cotización B2B',
      title: 'Obtén Precios y Disponibilidad',
      handledBy: 'Atendido directamente por',
      readyTitle: '¡Tu Solicitud Está Lista para Enviar!',
      readyDescStart: 'Para una respuesta más rápida, envía tu consulta directamente a',
      readyDescEnd: 'por WhatsApp o correo electrónico:',
      sendWhatsapp: 'Enviar por WhatsApp',
      sendEmail: 'Enviar por Correo',
      editDetails: 'Editar detalles',
      productLabel: 'Producto / Variedad *',
      mixedOption: 'Productos Mixtos / Programa Personalizado',
      newDestOption: 'Nuevo Destino / Consulta de Exportación',
      fullNameLabel: 'Nombre Completo *',
      fullNamePlaceholder: 'Tu nombre',
      companyLabel: 'Empresa',
      companyPlaceholder: 'Importador / Minorista',
      emailLabel: 'Correo Corporativo *',
      emailPlaceholder: 'compras@empresa.com',
      destinationLabel: 'País / Puerto de Destino *',
      destinationPlaceholder: 'ej., Róterdam, NL',
      volumeLabel: 'Volumen Estimado',
      volumes: [
        'Embarque de Prueba / LCL',
        '1 × Contenedor Reefer 40ft FCL',
        '2–5 Contenedores',
        'Contrato de Suministro Anual',
      ],
      packagingLabel: 'Empaque Preferido',
      packagingOptions: [
        'Cajas Telescópicas (10 / 13.6 kg)',
        'Sacos de Malla (5 / 10 / 20 kg)',
        'Mallas Retail con Código de Barras',
        'Cajas Abiertas (Madera / Plástico / Cartón)',
        'Cestas / Granel IQF (10 / 25 kg)',
      ],
      notesLabel: 'Calibre, Fecha Objetivo y Notas',
      notesPlaceholder: 'Tamaño preferido (ej., 50–60 mm), Incoterms (FOB/CIF), ETD...',
      submitBtn: 'Preparar Solicitud de Cotización',
      directWhatsapp: 'WhatsApp Directo',
      messageHeader: 'Hola Mariam, me gustaría recibir una cotización de exportación de Tomna:',
      msgFields: {
        product: 'Producto',
        company: 'Empresa',
        name: 'Nombre',
        email: 'Correo',
        destination: 'Puerto / País de Destino',
        volume: 'Volumen Estimado',
        packaging: 'Empaque',
        notes: 'Notas',
      },
    },
  },
};
