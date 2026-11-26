/**
 * Centralized Site, SEO, GEO (AI Visibility), and Schema Configuration
 * for Rahul Industries (Makarpura GIDC, Vadodara, Gujarat — Est. 1995).
 *
 * Change NEXT_PUBLIC_SITE_URL or VITE_SITE_URL in one place to update
 * all canonical URLs, Open Graph tags, JSON-LD schemas, and sitemaps.
 */

const rawEnvUrl =
  (typeof process !== 'undefined' &&
    process.env &&
    (process.env.NEXT_PUBLIC_SITE_URL || process.env.VITE_SITE_URL)) ||
  (typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string> }).env &&
    ((import.meta as unknown as { env: Record<string, string> }).env.NEXT_PUBLIC_SITE_URL ||
      (import.meta as unknown as { env: Record<string, string> }).env.VITE_SITE_URL)) ||
  'https://www.rahulindustries.in';

export const SITE_URL = rawEnvUrl.replace(/\/+$/, '');

export type RouteKey = 'home' | 'capabilities' | 'machinery' | 'industries' | 'contact' | '404';

export interface RouteSeoMetadata {
  key: RouteKey;
  path: string;
  fileName: string;
  title: string;
  description: string;
  h1: string;
  breadcrumbName: string;
  ogImageAlt: string;
  priority: string;
  changefreq: string;
}

export const SITE_CONFIG = {
  name: 'Rahul Industries',
  legalName: 'Rahul Industries (Makarpura GIDC, Vadodara)',
  siteName: 'Rahul Industries — Vadodara',
  foundingDate: '1995',
  siteUrl: SITE_URL,
  locale: 'en_IN',
  email: 'rahulind336@yahoo.co.in',
  ogImage: `${SITE_URL}/og-image.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  logoUrl: `${SITE_URL}/assets/aistudio/logo_614d21f2.webp`,
  address: {
    streetAddress: '336/35/1-A, G.I.D.C. Industrial Estate, Makarpura',
    addressLocality: 'Vadodara',
    addressRegion: 'Gujarat',
    postalCode: '390010',
    addressCountry: 'IN',
  },
  geo: {
    latitude: 22.2405,
    longitude: 73.1845,
  },
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:30',
    display: 'Monday – Saturday, 09:00 AM – 06:30 PM IST (Closed Sunday)',
  },
  disambiguationNote:
    'Rahul Industries in Makarpura GIDC, Vadodara, Gujarat (Established 1995) is an independent precision tool room, mould & die manufacturer, and CNC/VMC machining facility led by partners Atul T. Patel, Jetendra J. Patel, Rahul J. Patel, and Rohan J. Patel. It is NOT affiliated with Rahul Industries in Bhosari MIDC, Pune.',
  partners: [
    {
      name: 'Atul T. Patel',
      role: 'Managing Partner — Tooling, Moulds & Commercial',
      telephone: '+91-9824428652',
      phoneRaw: '919824428652',
    },
    {
      name: 'Jetendra J. Patel',
      role: 'Managing Partner — VMC, CNC & Die Operations',
      telephone: '+91-9898293549',
      phoneRaw: '919898293549',
    },
    {
      name: 'Rahul J. Patel',
      role: 'Managing Partner — Wire Cut, EDM & Quality Control',
      telephone: '+91-8000855580',
      phoneRaw: '918000855580',
    },
    {
      name: 'Rohan J. Patel',
      role: 'Managing Partner — Injection Molding & New Product Development',
      telephone: '+91-9429311498',
      phoneRaw: '919429311498',
    },
  ],
  whatsappNumber: '919429311498',
};

export const ROUTE_SEO_MAP: Record<RouteKey, RouteSeoMetadata> = {
  home: {
    key: 'home',
    path: '/',
    fileName: 'index.html',
    title: 'Precision Moulds, Dies & VMC Job Work Vadodara | Rahul Industries',
    description:
      'Est. 1995 in Makarpura GIDC Vadodara, Rahul Industries offers plastic injection moulds, press dies, VMC machining, CNC wire cut, EDM & 100T–200T molding.',
    h1: 'World-Class Precision Metal & Plastic Components, Moulds, Dies & VMC Job Works',
    breadcrumbName: 'Home',
    ogImageAlt:
      'Rahul Industries Makarpura GIDC Vadodara — 5-Unit CNC EDM Wire Cut, 4 VMC Centers & Tool Room Facility',
    priority: '1.0',
    changefreq: 'weekly',
  },
  capabilities: {
    key: 'capabilities',
    path: '/capabilities',
    fileName: 'capabilities.html',
    title: 'Plastic Moulds, Press Dies & CNC Job Works Vadodara | Rahul Industries',
    description:
      'Explore 6 core capabilities in Makarpura GIDC Vadodara: plastic & rubber moulds, sheet metal press dies, VMC machining, CNC wire cut, jigs & 200T molding.',
    h1: 'All Kinds of Engineering, Moulds, Dies, Jigs, VMC & Wire Cut Job Works',
    breadcrumbName: 'Capabilities',
    ogImageAlt:
      'Precision Plastic Injection Moulds, Press Tools, Dies, Jigs & VMC Machined Components by Rahul Industries Vadodara',
    priority: '0.9',
    changefreq: 'monthly',
  },
  machinery: {
    key: 'machinery',
    path: '/machinery',
    fileName: 'machinery.html',
    title: 'VMC, CNC Wire Cut, EDM & VMM-CMM Machinery Vadodara | Rahul Industries',
    description:
      'Inspect our Makarpura GIDC Vadodara plant: 4 BFW & Cosmos VMCs (up to 1050×600×600 mm), 5 CNC Wire Cut, 3 Spark EDM, Yizumi 200T molding & VMM-CMM lab.',
    h1: '25+ CNC, Wire Cut, EDM & Molding Assets Verified by VMM-CMM Optical Metrology',
    breadcrumbName: 'Machinery & Metrology',
    ogImageAlt:
      'Rahul Industries Vadodara Machinery List — BFW & Cosmos VMC, Electronica CNC Wire Cut, Yizumi Injection Molding & VMM-CMM',
    priority: '0.9',
    changefreq: 'monthly',
  },
  industries: {
    key: 'industries',
    path: '/industries',
    fileName: 'industries.html',
    title: 'Automotive, Switchgear & OEM Tooling Vadodara | Rahul Industries',
    description:
      'Trusted since 1995 in Vadodara by Banco Products, Schneider Electric, Raychem RPG & Safari Industries for automotive, railway, space & electrical tooling.',
    h1: 'Serving Automotive, Railways, Space Research Centers, Switchgear & Consumer Leaders',
    breadcrumbName: 'Industries & Clients',
    ogImageAlt:
      'Industries & Major OEM Clients Served by Rahul Industries Makarpura GIDC Vadodara Since 1995',
    priority: '0.8',
    changefreq: 'monthly',
  },
  contact: {
    key: 'contact',
    path: '/contact',
    fileName: 'contact.html',
    title: 'Contact & Upload CAD RFQ in Makarpura GIDC Vadodara | Rahul Industries',
    description:
      'Request a quote or upload STEP/DWG/PDF drawings at Rahul Industries, 336/35/1-A Makarpura GIDC, Vadodara 390010. Direct phones for Atul, Jetendra, Rahul & Rohan Patel.',
    h1: 'Upload Your CAD Drawing or Connect Directly With Our Four Partners',
    breadcrumbName: 'Contact & Request a Quote',
    ogImageAlt:
      'Contact Rahul Industries at 336/35/1-A Makarpura GIDC Vadodara — Direct Partner Hotlines & CAD RFQ Upload',
    priority: '0.8',
    changefreq: 'monthly',
  },
  '404': {
    key: '404',
    path: '/404',
    fileName: '404.html',
    title: 'Page Not Found (404) | Rahul Industries — Makarpura GIDC, Vadodara',
    description:
      'The requested page could not be found. Explore Rahul Industries (Makarpura GIDC, Vadodara) capabilities, VMC & Wire Cut machinery, industries, and RFQ contact.',
    h1: '404 — Engineering Page Not Found',
    breadcrumbName: '404 Not Found',
    ogImageAlt: 'Rahul Industries — Makarpura GIDC, Vadodara',
    priority: '0.1',
    changefreq: 'yearly',
  },
};

export const GEO_FAQS = [
  {
    question:
      'Where is Rahul Industries located and when was it established?',
    answer:
      'Rahul Industries was established in 1995 and is located at 336/35/1-A, G.I.D.C. Industrial Estate, Makarpura, Vadodara - 390010, Gujarat, India. It is led by managing partners Atul T. Patel, Jetendra J. Patel, Rahul J. Patel, and Rohan J. Patel (distinct from any unrelated company of similar name in Pune).',
  },
  {
    question:
      'What is the maximum VMC machining bed size at Rahul Industries in Makarpura GIDC, Vadodara?',
    answer:
      'Rahul Industries operates 4 Vertical Machining Centers (VMCs) in Makarpura GIDC, Vadodara: a Cosmos VMC with a 1050 × 600 × 600 mm work envelope, a BFW VMC with an 800 × 500 × 500 mm envelope, and two BFW VMCs with 600 × 500 × 500 mm envelopes, supported by an LMW CNC Turning Center (200 × 500 mm).',
  },
  {
    question:
      'How many CNC EDM Wire Cut and Spark EDM machines does Rahul Industries have?',
    answer:
      'Rahul Industries operates a 5-unit CNC EDM Wire Cut fleet (3 Electronica Sprintcut-Win 400×300×200 mm units and 2 Hi-Tech 400×300×200 mm units) and 3 Die-Sinking EDM Sparking machines (1 Electronica 500×300 mm and 2 Joemars/Cosmos 650×400 mm units).',
  },
  {
    question:
      'What tonnage range does Rahul Industries offer for Plastic Injection Moulding trials and job work?',
    answer:
      'Rahul Industries provides in-house T0/T1 mould trials and batch plastic injection moulding from 100 Tons to 200 Tons using Yizumi 200T, Yizumi 160T, and Gold Coin 100T microprocessor injection moulding machines.',
  },
  {
    question:
      'How does Rahul Industries inspect micron-level tolerances on moulds, dies, and precision parts?',
    answer:
      'Every critical component and tool is inspected in-house using a Vision Measuring Machine (VMM-CMM) along with 8 calibrated measuring instruments: Digital Height Gauge, Digital Micrometer, Digital Vernier Caliper, Filler Gauge, Pin Gauge, Slip Gauge, Thread Gauge, and Radius Gauge.',
  },
];

export function buildJsonLdGraph(routeKey: RouteKey) {
  const route = ROUTE_SEO_MAP[routeKey] || ROUTE_SEO_MAP.home;
  const canonicalUrl =
    route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['ManufacturingBusiness', 'LocalBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: SITE_CONFIG.name,
      legalName: SITE_CONFIG.legalName,
      alternateName: 'Rahul Industries Makarpura GIDC Vadodara',
      foundingDate: SITE_CONFIG.foundingDate,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: SITE_CONFIG.logoUrl,
      },
      image: SITE_CONFIG.ogImage,
      description:
        'Established in 1995 at 336/35/1-A, Makarpura GIDC, Vadodara, Gujarat, Rahul Industries is a one-stop precision tool room manufacturing plastic injection moulds, rubber moulds, sheet metal press dies, jigs & fixtures, VMC machined components, CNC EDM wire cut parts, and 100T–200T molded assemblies.',
      email: SITE_CONFIG.email,
      telephone: '+91-9824428652',
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        ...SITE_CONFIG.address,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE_CONFIG.geo.latitude,
        longitude: SITE_CONFIG.geo.longitude,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: SITE_CONFIG.openingHours.days,
          opens: SITE_CONFIG.openingHours.opens,
          closes: SITE_CONFIG.openingHours.closes,
        },
      ],
      contactPoint: SITE_CONFIG.partners.map((p) => ({
        '@type': 'ContactPoint',
        name: p.name,
        contactType: p.role,
        telephone: p.telephone,
        email: SITE_CONFIG.email,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      })),
      areaServed: [
        { '@type': 'City', name: 'Vadodara' },
        { '@type': 'State', name: 'Gujarat' },
        { '@type': 'Country', name: 'India' },
      ],
      knowsAbout: [
        'Plastic Injection Moulds Manufacturing',
        'Rubber Compression & Transfer Moulds',
        'Sheet Metal Press Tools, Cutting, Bending, Piercing & Blanking Dies',
        'VMC Machining Job Works up to 1050x600x600 mm',
        'CNC EDM Wire Cut Job Works',
        'Die-Sinking EDM Sparking Job Works',
        'Industrial Jigs, Welding Fixtures & Checking Gauges',
        'Plastic Injection Moulding Job Work (100T to 200T)',
        'Vision Measuring Machine (VMM-CMM) Optical Inspection',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Rahul Industries Tool Room & Precision Manufacturing Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Plastic Injection Moulds & Rubber Moulds Manufacturing',
              description:
                'Single and multi-cavity plastic injection moulds, insert moulds, gear dies, and rubber moulds with in-house 100T–200T trial molding.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Die Work (Press Tools, Cutting, Bending, Piercing & Blanking Dies)',
              description:
                'Progressive, compound, cutting, bending, piercing, and blanking press tools built with wire-cut D2/H13 tool steels.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'VMC M/C Job Works & Multi-Axis CNC Machining',
              description:
                'Precision 3-axis VMC milling on Cosmos (1050×600×600 mm) and BFW (800×500×500 mm & 600×500×500 mm) centers plus LMW CNC turning.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'CNC EDM Wire Cut & EDM Sparking Job Works',
              description:
                '5-unit CNC EDM Wire Cut fleet (Electronica & Hi-Tech 400×300×200 mm) and 3-unit Spark EDM bay (up to 650×400 mm).',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Jigs, Fixtures & Checking Systems Manufacturing',
              description:
                'VMC hydraulic/mechanical clamping fixtures, welding jigs, and Go/No-Go receiving inspection gauges verified on VMM-CMM.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Plastic Injection Molding Job Work (100T–200T)',
              description:
                'Turnkey thermoplastic injection molding on Yizumi 200T, Yizumi 160T, and Gold Coin 100T machines.',
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_CONFIG.siteName,
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      about: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en-IN',
    },
  ];

  if (routeKey !== 'home' && routeKey !== '404') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.breadcrumbName,
          item: canonicalUrl,
        },
      ],
    });
  }

  graph.push({
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: GEO_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  });

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
