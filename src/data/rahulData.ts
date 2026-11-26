export interface SubCategoryVisual {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specTag: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  kicker: string;
  headline: string;
  homeSummary: string;
  plainDescription: string;
  technicalSummary: string;
  specs: { label: string; value: string }[];
  deliverables: string[];
  subCategories: SubCategoryVisual[];
  primaryImage: string;
  secondaryImage: string;
  accentColor: 'sky' | 'red';
}

export interface MachineItem {
  srNo: string;
  name: string;
  pdfExactName: string;
  category: 'vmc-cnc' | 'wirecut-edm' | 'molding' | 'conventional';
  categoryLabel: string;
  make: string;
  capacity: string;
  qtyProfile2025: number;
  qtyPptFacility: number;
  workholdingAndNote: string;
  image: string;
}

export interface FacilitySummaryRow {
  srNo: number;
  machine: string;
  qty: number;
  makeAndSizes: string;
  image: string;
}

export interface MetrologyItem {
  srNo: string;
  instrument: string;
  type: string;
  application: string;
  precisionClass: string;
  image: string;
}

export interface IndustryComponentVisual {
  name: string;
  spec: string;
  image: string;
}

export interface IndustryItem {
  id: string;
  sector: string;
  referenceClients: string;
  overview: string;
  criticalComponents: string[];
  componentVisuals: IndustryComponentVisual[];
  typicalMaterials: string;
  image: string;
}

export interface CommitmentPillar {
  number: string;
  title: string;
  principle: string;
  proofInPractice: string;
}

export interface PartnerContact {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneRaw: string;
  department: string;
}

export const IMAGES = {
  logo: '/assets/aistudio/logo_614d21f2.webp',
  metrologyLab: '/src/assets/images/vmm_cmm_metrology_lab_1795671701902.jpg',
  cncTurningCenter: '/src/assets/images/cnc_turning_lathe_center_1795671701333.jpg',
  clevisBrackets: '/assets/rahul/extracted_01.jpg',
  turnedFlanges: '/assets/rahul/extracted_02.jpg',
  vmcAerospaceParts: '/assets/rahul/extracted_03.jpg',
  moldedConnectors: '/assets/rahul/extracted_04.jpg',
  moldedGears: '/assets/rahul/extracted_05.jpg',
  pressDieAssembly: '/assets/rahul/extracted_06.jpg',
  stampedSheetMetal: '/assets/rahul/extracted_07.jpg',
  wireCutYokeBlock: '/assets/rahul/extracted_08.jpg',
  wireCutSplitDie: '/assets/rahul/extracted_09.jpg',
  wireCutRatchetGear: '/assets/rahul/extracted_10.jpg',
  moldedNylonManifolds: '/assets/rahul/extracted_11.jpg',
  moldedHouseholdHelmet: '/assets/rahul/extracted_12.jpg',
  moldedBlackGuides: '/assets/rahul/extracted_13.jpg',
  vmcImpellerMachining: '/assets/rahul/extracted_14.jpg',
  aluminumManifoldBlock: '/assets/rahul/extracted_15.jpg',
  shopWireCutHall: '/assets/rahul/extracted_16.jpg',
  shopEdmSparkingHall: '/assets/rahul/extracted_17.jpg',
  shopVmcHall: '/assets/rahul/extracted_18.jpg',
  shopMoldingHall: '/assets/rahul/extracted_19.jpg',
  shopToolRoomOverview: '/assets/rahul/extracted_20.jpg',
  shopDroMilling: '/assets/rahul/extracted_21.jpg',
  shopSurfaceGrinding: '/assets/rahul/extracted_22.jpg',
};

export const COMPANY_INFO = {
  name: 'Rahul Industries',
  established: 1995,
  yearsActive: new Date().getFullYear() - 1995,
  logoUrl: IMAGES.logo,
  pdfSubtitle:
    'ALL KINDS OF ENGINEERING, PRECISION JOB WORKS, PLASTIC MOULD, DIE WORK, JIGS & FIXTURES AND VMC M/C JOB WORKS.',
  tagline:
    'One-Stop Solution for Precision Metal & Plastic Components, Moulds, Dies, Tools & Custom Engineering Since 1995',
  address: '336/35/1-A, G.I.D.C. Industrial Estate, Makarpura, Vadodara – 390010, Gujarat, India',
  shortLocation: '336/35/1-A, Makarpura GIDC, Vadodara · Est. 1995',
  email: 'rahulind336@yahoo.co.in',
  brochurePptUrl: '/assets/aistudio/RAHUL_INDUSTRIES_Profile-ppt_76999fec.pdf',
  brochureDocUrl: '/assets/aistudio/RAHUL_IND-PROFILE_2025_430f96e9.pdf',
  pdfProfileNarratives: {
    establishment: [
      'Rahul Industries was established in 1995 with the sole intention to provide the industries world class precision metal and plastic components.',
      'Over the years Rahul Industries has supplied products and services to various companies depending on their needs and requirements.',
      'In the last 5 years the world has seen many changes in business and technology; the need of the hour was understood by the pioneers of the business and we diversified in a unique fashion. Now, we not only make the moulds, dies and tools but also manufacture a variety of engineering products.',
    ],
    ourGoal: [
      'Our goal is to become a one stop solution to our clients.',
      'A combination of problem-solving skills, customised solutions, timely delivery and cost effectiveness helps us to serve our clients.',
      'At Rahul Industries we take pride in the variety of products and services we have to offer. We virtually produce and provide service for every product that is required for an Engineering business to function.',
      'We take pride in providing our clients high precision equipment and we go the extra mile by providing them unique customized solutions to their problems.',
    ],
    expertiseAndPromise: [
      'Our expertise is to produce any mould, die, components and products. Using our extensive experience and latest machines in the field we can manufacture critical components.',
      'Our products include a variety of jigs and fixtures required in industries, highly precise components used in space research centers, and heavy components used in auto and rail industries.',
      'To achieve almost everything under one roof a company needs two things — experts and machines. We take pride in both. With highly skilled manpower and the methods used to run our CNC equipment we have been able to achieve our goals in a timely manner.',
      'If you need a custom part, we can produce it. At Rahul Industries we provide you the right product, at the right price in your time frame. Because everyone at Rahul Industries understands that the world doesn’t stop and you don’t have time.',
    ],
  },
};

export const PARTNERS: PartnerContact[] = [
  {
    name: 'Atul T. Patel',
    role: 'Managing Partner · Tooling & Die Engineering',
    phoneDisplay: '+91 98244 28652',
    phoneRaw: '919824428652',
    department: 'Moulds, Press Tools & Strategic Accounts',
  },
  {
    name: 'Jetendra J. Patel',
    role: 'Managing Partner · Production & Operations',
    phoneDisplay: '+91 98982 93549',
    phoneRaw: '919898293549',
    department: 'VMC, CNC Turning & Shop-Floor Scheduling',
  },
  {
    name: 'Rahul J. Patel',
    role: 'Partner · Wire Cut, EDM & Precision Job Work',
    phoneDisplay: '+91 80008 55580',
    phoneRaw: '918000855580',
    department: 'CNC Wire Cut, Spark EDM & CAD/CAM Programming',
  },
  {
    name: 'Rohan J. Patel',
    role: 'Partner · Injection Molding & Quality Assurance',
    phoneDisplay: '+91 94293 11498',
    phoneRaw: '919429311498',
    department: 'Plastic Molding (100T–200T) & VMM-CMM Metrology',
  },
];

export const HERO_METRICS = [
  { value: '1995', label: 'Established in Makarpura GIDC', detail: '30+ Years of Tool Room Legacy' },
  { value: '23+', label: 'In-House Production Machines', detail: '4 VMC, 5 Wire Cut, 3 EDM, 3 Molding' },
  { value: '1050×600', label: 'Max VMC Travel Envelope (mm)', detail: 'Cosmos & BFW Agni V4 Centres' },
  { value: 'VMM-CMM', label: 'Optical & Tactile Metrology', detail: '9 Certified Measuring Instruments' },
];

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'plastic-rubber-moulds',
    index: '01',
    title: 'Plastic Injection Moulds & Rubber Moulds',
    shortTitle: 'Plastic & Rubber Moulds',
    kicker: 'Tooling Design · Multi-Cavity Core & Cavity · In-House Sampling',
    headline: 'Production-Ready Injection & Rubber Moulds Built for Million-Cycle Repeatability',
    homeSummary:
      'Complete design, CNC/EDM cavity machining, and in-house T0/T1 trial molding (100T–200T) for high-precision gears, electrical switchgear housings, automotive connectors, and rubber seals.',
    plainDescription:
      'We design, machine, and prove out complex plastic injection and rubber compression/transfer moulds entirely under one roof—eliminating multi-vendor delays between tool making and trial runs.',
    technicalSummary:
      'Constructed using pre-hardened P20, H13, Stavax, and DIN 1.2311/1.2344 tool steels. Core-cavity profiles are finished via 5 CNC Wire Cut units and 3 Die-Sinking EDM Sparking machines, followed by immediate T0/T1 trial validation on our in-house 100T–200T injection molding line.',
    specs: [
      { label: 'Mould Categories', value: 'Single/Multi-Cavity, Insert, Overmould & Rubber' },
      { label: 'Tool Steels Processed', value: 'P20, H13, D2, EN31, Bohler & Uddeholm Grades' },
      { label: 'In-House Trial Capacity', value: '100T (Gold Coin) to 200T (Yizumi HPM)' },
      { label: 'Dimensional Verification', value: 'First-Article Inspection via VMM-CMM' },
    ],
    deliverables: [
      'Precision Molded Spur, Helical & Worm Gears',
      'Switchgear Housings, Bobbins & Insulator Shells',
      'Automotive Fluid Connectors, Impellers & Seals',
      'Consumer Product Closures & Structural Brackets',
    ],
    subCategories: [
      {
        title: 'Precision Molded Spur, Helical & Worm Gears',
        subtitle: 'Acetal (POM / Delrin) & Glass-Filled Nylon Gear Moulds',
        description:
          'Wire-cut and spark-eroded tooth involute cavities ensuring zero-backlash concentricity for appliances, actuators, and industrial meters.',
        image: IMAGES.moldedGears,
        specTag: 'Involute Profile · VMM-CMM Verified',
      },
      {
        title: 'Plastic & Rubber Connectors, Elbows & Seals',
        subtitle: 'Multi-Cavity Injection & Elastomer Compression Moulds',
        description:
          'Complex core-pulling and split-cavity moulds for fluid T-joints, electrical bushings, rubber O-rings, and barbed hose fittings.',
        image: IMAGES.moldedConnectors,
        specTag: 'Multi-Slide Core · Flash-Free Parting',
      },
      {
        title: 'Automotive Cooling Manifolds & Ribbed Housings',
        subtitle: 'High-Strength PA66-GF30 & Engineering Polymer Tooling',
        description:
          'Deep-ribbed structural moulds tested on our 200T Yizumi machine for automotive radiator outlets and heavy electrical enclosures.',
        image: IMAGES.moldedNylonManifolds,
        specTag: 'Up to 200T Clamping Force',
      },
    ],
    primaryImage: IMAGES.moldedGears,
    secondaryImage: IMAGES.moldedConnectors,
    accentColor: 'sky',
  },
  {
    id: 'press-tools-die-work',
    index: '02',
    title: 'Die Work — Press Tools, Cutting, Bending, Piercing & Blanking Dies',
    shortTitle: 'Press Tools & Die Work',
    kicker: 'Sheet Metal Tooling · Progressive & Compound Dies · High-Life Punches',
    headline: 'Burr-Free Sheet Metal Dies Engineered for High-Stroke Stamping Lines',
    homeSummary:
      'Precision four-pillar press die assemblies, cutting, bending, piercing, and blanking tools with micron wire-cut punch-die clearance for electrical terminals and automotive brackets.',
    plainDescription:
      'From intricate electrical terminals to heavy automotive brackets, we manufacture durable press tools that hold tight bend angles and clean shear edges across high-volume production runs.',
    technicalSummary:
      'Complete fabrication of Progressive, Compound, Combination, Piercing, Blanking, and Forming dies. Die plates and punches are wire-cut to micron clearance tolerances on Electronica Sprintcut-Win systems to ensure uniform burr height control and extended punch life.',
    specs: [
      { label: 'Die Configurations', value: 'Cutting, Bending, Piercing, Blanking & Progressive' },
      { label: 'Wire Cut Clearance', value: '5× CNC Wire Cut (400 × 300 × 200 mm)' },
      { label: 'Die Shoe & Plate Grinding', value: '2× Surface Grinders (225 × 400 mm)' },
      { label: 'Hardened Steel Machining', value: 'Up to 60–62 HRC Post-Heat-Treatment Wire EDM' },
    ],
    deliverables: [
      'Four-Pillar Guided Press Die Tool Assemblies',
      'Electrical Switchgear Contacts & Terminal Stampings',
      'Precision L-Brackets, Retaining Clips & Washers',
      'Deep-Drawn & Multi-Bend Sheet Metal Hardware',
    ],
    subCategories: [
      {
        title: 'Four-Pillar Guided Press Die Tool Assemblies',
        subtitle: 'Bending, Piercing, Blanking & Compound Die Sets',
        description:
          'Heavy-duty spring-loaded stripper and pillar-guided die shoes precision-ground on our surface grinders for zero-deflection press strokes.',
        image: IMAGES.pressDieAssembly,
        specTag: 'D2 / H13 Tool Steel · 60 HRC',
      },
      {
        title: 'Stamped Sheet Metal Brackets, Clips & Terminals',
        subtitle: 'Progressive & Multi-Stage Forming Tool Output',
        description:
          'High-repeatability L-brackets, switchgear copper contacts, star washers, and spring clips produced with uniform bend radii.',
        image: IMAGES.stampedSheetMetal,
        specTag: 'Burr-Free Shear Edge',
      },
      {
        title: 'Wire-Cut Punches, Ratchet Plates & Die Inserts',
        subtitle: 'Micron-Clearance Replacement & Custom Die Elements',
        description:
          'Hardened punches, hex trimming dies, and serrated ratchet plates wire-cut to exact mating clearances on our 5 CNC Wire EDM units.',
        image: IMAGES.wireCutRatchetGear,
        specTag: '±0.005 mm Die Clearance',
      },
    ],
    primaryImage: IMAGES.pressDieAssembly,
    secondaryImage: IMAGES.stampedSheetMetal,
    accentColor: 'red',
  },
  {
    id: 'vmc-precision-machining',
    index: '03',
    title: 'VMC M/C Job Works & All Kinds of Engineering Products',
    shortTitle: 'VMC & CNC Machining',
    kicker: '4× BFW & Cosmos VMC Fleet · Up to 1050×600×600 mm · LMW CNC Turning',
    headline: 'Heavy-Duty & Intricate 3D Contoured VMC Milling Under Tight Deadlines',
    homeSummary:
      'Equipped with Cosmos (1050×600×600 mm) and BFW Agni V4 VMC centers plus LMW CNC Turning (200×500 mm) to machine aerospace impellers, hydraulic manifolds, flanges, and custom billet parts.',
    plainDescription:
      'Whether you need a single critical space-research/railway prototype or recurring batches of machined castings and billet components, our 4-machine VMC bay delivers consistent surface finish and positional accuracy.',
    technicalSummary:
      'Equipped with Cosmos (1050×600×600 mm) and BFW Agni V4 (800×500×500 mm & 600×500×500 mm) Vertical Machining Centers paired with LMW CNC Turning (200×500 mm). Capable of complex 3D surfacing, impellers, manifold blocks, and high-feed pocket milling.',
    specs: [
      { label: 'Max VMC Work Envelope', value: '1050 × 600 × 600 mm (Cosmos VMC)' },
      { label: 'Mid-Size VMC Fleet', value: 'BFW 800×500×500 mm & BFW 600×500×500 mm (4 Units)' },
      { label: 'CNC Turning Support', value: 'LMW CNC Turning Center (200 × 500 mm)' },
      { label: 'Materials Machined', value: 'Al 6061/7075, SS 304/316, EN8/EN24, Brass, Cast Iron' },
    ],
    deliverables: [
      '5-Axis / 3D Profiled Impellers & Turbine Rotors',
      'Hydraulic & Pneumatic Aluminum Manifold Blocks',
      'Precision Clevis Forks, Yokes & Actuator Housings',
      'Flanged Shafts, Valve Bodies & Bearing Seats',
    ],
    subCategories: [
      {
        title: '3D Contoured Impellers & Space Research Rotors',
        subtitle: 'Multi-Axis High-Speed VMC Surface Profiling',
        description:
          'Complex curved blade geometry and high-speed rotor hubs machined from solid aluminum and stainless billets with mirror surface finish.',
        image: IMAGES.vmcImpellerMachining,
        specTag: '3D CAD/CAM Toolpath',
      },
      {
        title: 'Hydraulic & Pneumatic Manifold Blocks',
        subtitle: 'Deep-Bore Intersecting Ports & Precision Threading',
        description:
          'Multi-face VMC pocket milling, reamed valve bores, and 6H thread-gauged ports on Al 6061/7075 and steel blocks.',
        image: IMAGES.aluminumManifoldBlock,
        specTag: 'Perpendicularity ±0.01 mm',
      },
      {
        title: 'Complex Aerospace & Industrial Machined Housings',
        subtitle: 'Prototype-to-Batch Precision Billet & Casting Work',
        description:
          'Thin-wall enclosures, optical sensor mounts, split bearing housings, and custom engineering products for OEM assembly lines.',
        image: IMAGES.vmcAerospaceParts,
        specTag: 'Cosmos 1050×600×600 Envelope',
      },
      {
        title: 'CNC Turned Flanges, Stepped Shafts & Valve Bodies',
        subtitle: 'LMW CNC Turning (200×500 mm) + VMC Mill-Turn Work',
        description:
          'High-concentricity turned hubs, threaded collars, spherical ball joints, and bolted flange couplings.',
        image: IMAGES.turnedFlanges,
        specTag: 'LMW CNC Turning Center',
      },
    ],
    primaryImage: IMAGES.vmcImpellerMachining,
    secondaryImage: IMAGES.aluminumManifoldBlock,
    accentColor: 'sky',
  },
  {
    id: 'wire-cut-edm-sparking',
    index: '04',
    title: 'CNC EDM Wire Cut & Die-Sinking EDM Sparking Job Works',
    shortTitle: 'CNC Wire Cut & Spark EDM',
    kicker: '5× CNC Wire Cut (Electronica & Hi-Tech) · 3× EDM Sparking',
    headline: 'Zero-Distortion Thermal Machining for Intricate Profiles & Blind Cavities',
    homeSummary:
      'One of Makarpura GIDC’s largest dedicated 8-machine EDM bays (5 CNC Wire Cut + 3 Spark EDM) executing taper cutting, hardened die inserts, split cavities, and blind-cavity erosion.',
    plainDescription:
      'With one of Makarpura GIDC’s dedicated 8-machine EDM bays (5 Wire Cut + 3 Spark EDM), we execute urgent tool-room job works on hardened steels, carbide inserts, and complex internal splines.',
    technicalSummary:
      'Our dedicated wire-cut hall houses 3 Electronica Sprintcut-Win and 2 Hi-Tech CNC Wire EDM machines (400×300×200 mm), complemented by 1 Electronica (500×300 mm) and 2 Joemars/Cosmos (650×400 mm) Die-Sinking EDM units for sharp internal corners and deep rib impressions.',
    specs: [
      { label: 'CNC Wire Cut Fleet', value: '5 Units (3× Electronica + 2× Hi-Tech, 400×300×200 mm)' },
      { label: 'EDM Sparking Fleet', value: '3 Units (Electronica 500×300 + 2× Joemars/Cosmos 650×400)' },
      { label: 'Profile Capabilities', value: 'Taper Cutting, Involute Gears, Extrusion Dies & Punches' },
      { label: 'Surface Integrity', value: 'Multi-Pass Skim Cuts for Mirror Cavity Finish' },
    ],
    deliverables: [
      'Wire-Cut Gear Blanks, Ratchets & Cam Profiles',
      'Split Cavity Inserts & Core Pins for Moulds',
      'Deep Blind-Cavity Sparking & Hex/Spline Broaching',
      'Carbide & Hardened D2/H13 Punch-Die Sets',
    ],
    subCategories: [
      {
        title: '5-Unit CNC EDM Wire Cut Production Hall',
        subtitle: '3× Electronica Sprintcut-Win + 2× Hi-Tech (400×300×200 mm)',
        description:
          'Parallel 5-machine capacity guarantees rapid turnaround on multi-plate progressive dies and urgent breakdown tooling job works.',
        image: IMAGES.shopWireCutHall,
        specTag: '5 Parallel Wire EDM Units',
      },
      {
        title: 'Split-Cavity & Tapered Extrusion Die Blocks',
        subtitle: '4-Axis Simultaneous Taper & Dovetail Wire Cutting',
        description:
          'Precision interlocking core segments, cruciform extrusion dies, and matched split mould inserts cut with zero burr.',
        image: IMAGES.wireCutSplitDie,
        specTag: 'Matched Dovetail Fit',
      },
      {
        title: 'Heavy Tool-Steel Blocks, Yokes & Forming Punches',
        subtitle: 'Thick-Section Hardened Steel Wire EDM',
        description:
          'Full-height 200 mm thick tool steel cutting for heavy railway yokes, forging trim dies, and fixture jaws.',
        image: IMAGES.wireCutYokeBlock,
        specTag: 'Up to 200 mm Z-Height',
      },
      {
        title: '3-Unit Die-Sinking EDM Sparking Bay',
        subtitle: 'Electronica (500×300) & 2× Joemars/Cosmos (650×400 mm)',
        description:
          'Copper and graphite electrode sparking for blind mould pockets, ribs, internal hex sockets, and textured surfaces.',
        image: IMAGES.shopEdmSparkingHall,
        specTag: 'Up to 650 × 400 mm Tank',
      },
    ],
    primaryImage: IMAGES.shopWireCutHall,
    secondaryImage: IMAGES.wireCutSplitDie,
    accentColor: 'red',
  },
  {
    id: 'jigs-fixtures-gauges',
    index: '05',
    title: 'Jigs, Fixtures & Precision Checking Systems',
    shortTitle: 'Jigs & Fixtures',
    kicker: 'Machining Fixtures · Welding & Assembly Jigs · VMM-CMM Inspection',
    headline: 'Foolproof Workholding & Inspection Fixtures That Eliminate Shop-Floor Setup Drift',
    homeSummary:
      'Custom hydraulic/pneumatic VMC clamping fixtures, railway & automotive welding jigs, clevis mounts, and Go/No-Go receiving inspection gauges calibrated on our VMM-CMM.',
    plainDescription:
      'We partner with OEM production engineers to build rugged machining fixtures, assembly jigs, and receiving inspection gauges that slash cycle time and enforce Poka-Yoke repeatability.',
    technicalSummary:
      'Custom-engineered hydraulic/pneumatic clamping fixtures, VMC indexing tombstones, welding jigs, and attribute checking fixtures. Every locating pin, bush, and datum pad is ground and verified on our Vision Measuring Machine (VMM-CMM) and slip-gauge standards.',
    specs: [
      { label: 'Fixture Types', value: 'VMC Milling, Drilling, Welding, Assembly & Inspection' },
      { label: 'Datum & Pin Accuracy', value: 'Case-Hardened & Ground Locators Verified on VMM-CMM' },
      { label: 'Supporting Tool Room', value: 'Electronica DRO Milling (250×1000) & Surface Grinders' },
      { label: 'Industry Deployment', value: 'Space Research Centers, Railways & Auto Tier-1 Lines' },
    ],
    deliverables: [
      'Multi-Component VMC Clamping & Indexing Fixtures',
      'Attribute & Receiving Inspection Checking Fixtures',
      'Robotic & Manual Welding Jigs with Quick-Toggle Clamps',
      'Custom Go/No-Go Plug, Ring & Profile Gauges',
    ],
    subCategories: [
      {
        title: 'Precision Machined Clevis Forks, Yokes & Clamps',
        subtitle: 'Hardened & Ground Workholding Linkage Components',
        description:
          'High-rigidity slotted clevis mounts, angled locator blocks, and threaded toggle linkages for automated assembly lines.',
        image: IMAGES.clevisBrackets,
        specTag: 'Ground Datum Surfaces',
      },
      {
        title: 'Custom Nesting Guides & Assembly Jigs',
        subtitle: 'Poka-Yoke Component Positioning & Guide Rails',
        description:
          'Machined and molded nesting blocks that hold irregular castings or switchgear sub-assemblies in exact orientation during assembly.',
        image: IMAGES.moldedBlackGuides,
        specTag: 'Zero-Play Component Nesting',
      },
      {
        title: 'VMM-CMM Calibrated Checking Fixtures & Gauges',
        subtitle: 'Certified against Slip, Pin, Thread & Radius Gauges',
        description:
          'Every checking fixture is certified in our metrology room using our Vision Measuring Machine (VMM-CMM) and digital height gauge.',
        image: IMAGES.metrologyLab,
        specTag: '100% Metrology Certified',
      },
    ],
    primaryImage: IMAGES.clevisBrackets,
    secondaryImage: IMAGES.moldedBlackGuides,
    accentColor: 'sky',
  },
  {
    id: 'injection-molding-production',
    index: '06',
    title: 'Plastic Injection Molding Job Work & Turnkey Component Supply',
    shortTitle: 'Injection Molding (100T–200T)',
    kicker: 'Yizumi 200T & 160T · Gold Coin 100T · Engineering Polymers',
    headline: 'From Mould Trial to High-Volume Molded Component Dispatch Under One Roof',
    homeSummary:
      'In-house 3-machine servo-hydraulic injection molding bay (Yizumi 200T, Yizumi 160T, Gold Coin 100T) delivering T0/T1 mould trials and batch production in Nylon, Delrin, ABS, PC, and PP.',
    plainDescription:
      'Unlike standalone tool rooms that hand off untested moulds, we run full batch production on our own Yizumi and Gold Coin injection molding machines—delivering finished, quality-inspected plastic parts ready for your assembly line.',
    technicalSummary:
      'Three servo-hydraulic injection molding machines spanning 100 Ton, 160 Ton, and 200 Ton clamping capacities with hopper dryers and automated temperature controllers. Experienced in processing glass-filled Nylon (PA6/PA66), Delrin (POM), Polycarbonate, ABS, PP, and custom elastomers.',
    specs: [
      { label: 'Molding Machine Fleet', value: 'Yizumi 200T (1), Yizumi 160T (1), Gold Coin 100T (1)' },
      { label: 'Polymers Processed', value: 'PA6/PA66 (GF), POM (Delrin), PC, ABS, PP, HDPE, PBT' },
      { label: 'Value-Add Capability', value: 'Brass/Steel Insert Molding & Overmolding' },
      { label: 'Batch Traceability', value: 'In-Process Digital Micrometer & VMM-CMM Lot Audits' },
    ],
    deliverables: [
      'High-Volume Molded Electrical Enclosures & Crates',
      'Glass-Filled Nylon Automotive Manifolds & Brackets',
      'Precision Acetal (POM) Gears & Consumer Mechanisms',
      'Turnkey Tooling + Molded Component Supply Contracts',
    ],
    subCategories: [
      {
        title: 'In-House 100T–200T Servo Injection Molding Hall',
        subtitle: 'Yizumi HPM 200T, Yizumi HPM 160T & Gold Coin 100T',
        description:
          'Dedicated molding bay equipped with automated hopper dryers for immediate mould prove-out and high-volume contract molding.',
        image: IMAGES.shopMoldingHall,
        specTag: '3 Molding Machines In-House',
      },
      {
        title: 'Consumer, Household & Safety Molded Products',
        subtitle: 'Production Supplier to Safari & Freudenberg Gala',
        description:
          'High-gloss and textured consumer durable components, cleaning mop mechanisms, safety helmets, and luggage structural hardware.',
        image: IMAGES.moldedHouseholdHelmet,
        specTag: 'High-Cycle Batch Production',
      },
      {
        title: 'Automotive & Electrical Engineering Polymer Parts',
        subtitle: 'Glass-Filled Nylon, Flame-Retardant PC/ABS & POM',
        description:
          'Structural under-bonnet manifolds, switchgear arc-chute housings, and precision bobbins molded to tight warpage tolerances.',
        image: IMAGES.moldedNylonManifolds,
        specTag: 'Engineering Thermoplastics',
      },
    ],
    primaryImage: IMAGES.shopMoldingHall,
    secondaryImage: IMAGES.moldedHouseholdHelmet,
    accentColor: 'red',
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'CAD/Drawing DFM & Process Review',
    subtitle: 'STEP / IGES / DWG / 2D Blueprint Analysis',
    description:
      'Our four managing partners directly review your part geometry, material callouts, shrinkage factors, and critical GD&T datums to optimize tool split lines and machining sequences before cutting metal.',
    metric: 'Same-Day Engineering Review',
    image: IMAGES.vmcAerospaceParts,
  },
  {
    step: '02',
    title: 'Rough & Finish CNC / VMC Machining',
    subtitle: 'BFW & Cosmos VMC Fleet (Up to 1050×600×600 mm)',
    description:
      'High-rigidity roughing and 3D high-speed contouring on our 4 VMC centers, LMW CNC Turning lathe, and Electronica DRO milling machine establish primary datums and cavity geometry.',
    metric: '4× VMC + CNC Turning Bay',
    image: IMAGES.shopVmcHall,
  },
  {
    step: '03',
    title: 'Micron Wire Cut & Spark EDM Finishing',
    subtitle: '5× CNC Wire Cut + 3× Die-Sinking EDM Sparking',
    description:
      'Post-heat-treatment hardened tool steels are precision wire-cut on our Electronica Sprintcut-Win fleet and spark-eroded on Joemars/Cosmos EDM units for zero-distortion sharp profiles.',
    metric: '8-Machine Dedicated EDM Hall',
    image: IMAGES.shopWireCutHall,
  },
  {
    step: '04',
    title: 'Tool Room Assembly & In-House T0/T1 Trials',
    subtitle: 'Surface Grinding, Spotting & 100T–200T Molding',
    description:
      'Precision spotting, guide-pillar fitting, and immediate mould trials on our Yizumi 200T, Yizumi 160T, and Gold Coin 100T molding machines eliminate external trial bottlenecks.',
    metric: '100T to 200T In-House Trials',
    image: IMAGES.shopMoldingHall,
  },
  {
    step: '05',
    title: 'VMM-CMM Optical Inspection & Dispatch',
    subtitle: 'Vision Measuring Machine & Calibrated Gauge Suite',
    description:
      'Every critical dimension, thread, radius, and hole position is validated on our Vision Measuring Machine (VMM-CMM) and 9 digital metrology instruments prior to dispatch.',
    metric: '100% First-Article Verification',
    image: IMAGES.metrologyLab,
  },
];

// Exact 9-row Summary Table from Page 8 of RAHUL_INDUSTRIES_Profile-ppt.pdf ("OUR FACILITIES")
export const PPT_FACILITIES_SUMMARY: FacilitySummaryRow[] = [
  {
    srNo: 1,
    machine: 'VMC (Vertical Machining Centers)',
    qty: 4,
    makeAndSizes: 'BFW (800×500×500), BFW (600×500×500), COSMOS (1050×600×600)',
    image: IMAGES.shopVmcHall,
  },
  {
    srNo: 2,
    machine: 'WIRE CUT (CNC EDM Wire Cut)',
    qty: 5,
    makeAndSizes: 'ELECTRONICA (400×300×200 ×3), HI TECH (400×300×200 ×2)',
    image: IMAGES.shopWireCutHall,
  },
  {
    srNo: 3,
    machine: 'EDM SPARKING (Die-Sinking EDM)',
    qty: 3,
    makeAndSizes: 'ELECTRONICA (500×300 ×1), JOEMARS / COSMOS (650×400 ×2)',
    image: IMAGES.shopEdmSparkingHall,
  },
  {
    srNo: 4,
    machine: 'SURFACE GRINDING',
    qty: 2,
    makeAndSizes: 'Size 225 × 400 mm (×2 Units)',
    image: IMAGES.shopSurfaceGrinding,
  },
  {
    srNo: 5,
    machine: 'DRO MILLING',
    qty: 1,
    makeAndSizes: 'ELECTRONICA / ARGO (Size 250 × 1000 mm)',
    image: IMAGES.shopDroMilling,
  },
  {
    srNo: 6,
    machine: 'MOULDING (Plastic Injection Molding)',
    qty: 3,
    makeAndSizes: 'YIZUMI 200T (×1), YIZUMI 160T (×1), GOLD COIN 100T (×1)',
    image: IMAGES.shopMoldingHall,
  },
  {
    srNo: 7,
    machine: 'SHAPING MACHINE',
    qty: 2,
    makeAndSizes: 'Heavy Duty Tool Room Shaping (Size 350 × 600 mm ×2)',
    image: IMAGES.shopToolRoomOverview,
  },
  {
    srNo: 8,
    machine: 'CNC TURNING & LATHE MACHINES',
    qty: 4,
    makeAndSizes: 'LMW CNC Turning (200×500 mm) + Conventional Lathes (Size 4.5’ ×2)',
    image: IMAGES.cncTurningCenter,
  },
  {
    srNo: 9,
    machine: 'DRILL MACHINE',
    qty: 1,
    makeAndSizes: 'Tool Room Pillar Drilling & Tapping Machine (×1)',
    image: IMAGES.shopDroMilling,
  },
];

// Exact 15-row Detailed Table from Page 2 of RAHUL_IND-PROFILE_2025.pdf ("NO of Machineries :") + Drill Machine
export const MACHINERY_LIST: MachineItem[] = [
  {
    srNo: '01',
    name: 'VMC (Vertical Machining Center)',
    pdfExactName: 'VMC (Size 800 X 500 X500 )',
    category: 'vmc-cnc',
    categoryLabel: 'VMC & CNC Machining',
    make: 'BFW',
    capacity: '800 × 500 × 500 mm',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'High-speed mould core/cavity surfacing, 3D impellers & precision production job works',
    image: IMAGES.shopVmcHall,
  },
  {
    srNo: '02',
    name: 'VMC (Vertical Machining Center)',
    pdfExactName: 'VMC (Size 600 X 500 X500 )',
    category: 'vmc-cnc',
    categoryLabel: 'VMC & CNC Machining',
    make: 'BFW',
    capacity: '600 × 500 × 500 mm',
    qtyProfile2025: 1,
    qtyPptFacility: 2,
    workholdingAndNote: 'Precision aluminium/steel manifolds, electrode milling & batch component machining (4 VMC total fleet in PPT)',
    image: IMAGES.shopVmcHall,
  },
  {
    srNo: '03',
    name: 'VMC (Large-Envelope Vertical Machining Center)',
    pdfExactName: 'VMC (Size 1050 X 600 X 600)',
    category: 'vmc-cnc',
    categoryLabel: 'VMC & CNC Machining',
    make: 'COSMOS',
    capacity: '1050 × 600 × 600 mm',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'Large-envelope 3-axis CNC milling for heavy die plates, aerospace fixtures & housings',
    image: IMAGES.vmcImpellerMachining,
  },
  {
    srNo: '04',
    name: 'CNC EDM Wire Cut Machine (Sprintcut-Win)',
    pdfExactName: 'Cnc Edm wirecut machine (400 X 300 X 200)',
    category: 'wirecut-edm',
    categoryLabel: 'Wire Cut & Spark EDM',
    make: 'ELECTRONICA',
    capacity: '400 × 300 × 200 mm',
    qtyProfile2025: 3,
    qtyPptFacility: 3,
    workholdingAndNote: 'Multi-pass taper & profile cutting for press dies, extrusion punches & involute gears',
    image: IMAGES.shopWireCutHall,
  },
  {
    srNo: '05',
    name: 'CNC EDM Wire Cut Machine',
    pdfExactName: 'Cnc Edm wirecut machine(400X300X200)',
    category: 'wirecut-edm',
    categoryLabel: 'Wire Cut & Spark EDM',
    make: 'HI TECH',
    capacity: '400 × 300 × 200 mm',
    qtyProfile2025: 2,
    qtyPptFacility: 2,
    workholdingAndNote: 'High-throughput hardened steel die-plate cutting & precision job work (5 Wire Cut total fleet)',
    image: IMAGES.shopWireCutHall,
  },
  {
    srNo: '06',
    name: 'CNC Turning Center',
    pdfExactName: 'CNC Turning (200 X 500)',
    category: 'vmc-cnc',
    categoryLabel: 'VMC & CNC Machining',
    make: 'LMW',
    capacity: '200 × 500 mm',
    qtyProfile2025: 1,
    qtyPptFacility: 2,
    workholdingAndNote: 'High-concentricity turned shafts, flanges, mould core pins, bushes & threaded sleeves',
    image: IMAGES.cncTurningCenter,
  },
  {
    srNo: '07',
    name: 'DRO Milling Machine',
    pdfExactName: 'DRO Milling (Size 250 X 1000 )',
    category: 'conventional',
    categoryLabel: 'Tool Room & Grinding',
    make: 'ELECTRONICA',
    capacity: '250 × 1000 mm',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'Digital Read-Out turret milling for fixture bases, electrodes & tool-room squaring',
    image: IMAGES.shopDroMilling,
  },
  {
    srNo: '08',
    name: 'EDM Sparking (Die-Sinking EDM)',
    pdfExactName: 'EDM Sparking (Size 500 X 300 )',
    category: 'wirecut-edm',
    categoryLabel: 'Wire Cut & Spark EDM',
    make: 'ELECTRONICA',
    capacity: '500 × 300 mm',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'Precision blind-cavity erosion, fine rib impressions & hardened mould inserts',
    image: IMAGES.shopEdmSparkingHall,
  },
  {
    srNo: '09',
    name: 'EDM Sparking (Large-Bed Die-Sinking EDM)',
    pdfExactName: 'EDM Sparking (Size 650 X 400)',
    category: 'wirecut-edm',
    categoryLabel: 'Wire Cut & Spark EDM',
    make: 'JOEMARS / COSMOS',
    capacity: '650 × 400 mm',
    qtyProfile2025: 2,
    qtyPptFacility: 2,
    workholdingAndNote: 'Large-bed die-sinking EDM for deep mould cavities & heavy forging/injection dies',
    image: IMAGES.shopEdmSparkingHall,
  },
  {
    srNo: '10',
    name: 'Precision Surface Grinding Machine',
    pdfExactName: 'Surface Grinding (Size 225 X 400 )',
    category: 'conventional',
    categoryLabel: 'Tool Room & Grinding',
    make: 'GMT / TOOL ROOM',
    capacity: '225 × 400 mm',
    qtyProfile2025: 2,
    qtyPptFacility: 2,
    workholdingAndNote: 'Micron-flatness grinding of die sets, stripper plates, punches & gauge blocks',
    image: IMAGES.shopSurfaceGrinding,
  },
  {
    srNo: '11',
    name: 'Shaping Machine',
    pdfExactName: 'Shaping Machine (Size 350 X 600 )',
    category: 'conventional',
    categoryLabel: 'Tool Room & Grinding',
    make: 'HEAVY DUTY',
    capacity: '350 × 600 mm',
    qtyProfile2025: 2,
    qtyPptFacility: 2,
    workholdingAndNote: 'Pre-machining of raw tool-steel blocks, keyways & heavy fixture plates',
    image: IMAGES.shopToolRoomOverview,
  },
  {
    srNo: '12',
    name: 'Conventional Lathe Machine',
    pdfExactName: 'Lathe Machine (Size (4)1/2’ )',
    category: 'conventional',
    categoryLabel: 'Tool Room & Grinding',
    make: 'TOOL ROOM SERIES',
    capacity: '4.5 Feet Bed ((4)1/2’)',
    qtyProfile2025: 2,
    qtyPptFacility: 2,
    workholdingAndNote: 'Auxiliary tool-room turning, guide-bush fitting, Facing & cylindrical sizing',
    image: IMAGES.cncTurningCenter,
  },
  {
    srNo: '13',
    name: 'Plastic Injection Molding Machine — 200T',
    pdfExactName: 'Injection Molding Machine -200T',
    category: 'molding',
    categoryLabel: 'Injection Molding',
    make: 'YIZUMI',
    capacity: '200 Ton Clamping Force',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'Large structural thermoplastics, multi-cavity industrial housings & T0/T1 mould trials',
    image: IMAGES.shopMoldingHall,
  },
  {
    srNo: '14',
    name: 'Plastic Injection Molding Machine — 160T',
    pdfExactName: 'Injection Molding Machine- 160 T',
    category: 'molding',
    categoryLabel: 'Injection Molding',
    make: 'YIZUMI',
    capacity: '160 Ton Clamping Force',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'Engineering polymer production (PA66-GF, POM, PC, ABS) for automotive & electrical OEMs',
    image: IMAGES.shopMoldingHall,
  },
  {
    srNo: '15',
    name: 'Plastic Injection Molding Machine — 100T',
    pdfExactName: 'Injection Molding Machine – 100 T',
    category: 'molding',
    categoryLabel: 'Injection Molding',
    make: 'GOLD COIN',
    capacity: '100 Ton Clamping Force',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'High-precision small gears, bobbins, connectors & insert-molded components',
    image: IMAGES.shopMoldingHall,
  },
  {
    srNo: '16',
    name: 'Pillar Drill Machine (Listed in PPT Facilities Table)',
    pdfExactName: 'DRILL MACHINE',
    category: 'conventional',
    categoryLabel: 'Tool Room & Grinding',
    make: 'TOOL ROOM SERIES',
    capacity: 'Heavy-Duty Pillar Drill',
    qtyProfile2025: 1,
    qtyPptFacility: 1,
    workholdingAndNote: 'Drilling, counter-boring, reaming & tapping operations for die shoes and fixtures',
    image: IMAGES.shopDroMilling,
  },
];

export const METROLOGY_INSTRUMENTS: MetrologyItem[] = [
  {
    srNo: '01',
    instrument: 'Vision Measuring Machine (VMM-CMM)',
    type: 'Optical & Non-Contact 2D/3D Coordinate Metrology',
    application: 'Micro-profile verification of wire-cut gears, stamped terminals, mould cavities & GD&T true position',
    precisionClass: 'Sub-Micron Optical Stage',
    image: IMAGES.metrologyLab,
  },
  {
    srNo: '02',
    instrument: 'Digital Height Gauge',
    type: 'Granite Surface Plate Vertical Linear Metrology',
    application: 'Step height, datum parallelism, scribing & fixture locator elevation checks',
    precisionClass: '0.001 mm Resolution',
    image: IMAGES.metrologyLab,
  },
  {
    srNo: '03',
    instrument: 'Digital Micrometer',
    type: 'External OD & Thickness Precision Measurement',
    application: 'Turned shaft journals, ground punch diameters & sheet-metal blank thickness audits',
    precisionClass: '0.001 mm Resolution',
    image: IMAGES.turnedFlanges,
  },
  {
    srNo: '04',
    instrument: 'Digital Vernier Caliper',
    type: 'In-Process Shop-Floor Dimensional Verification',
    application: 'Rapid OD/ID/depth checks across VMC, Wire Cut, and Injection Molding stations',
    precisionClass: '0.01 mm Resolution',
    image: IMAGES.aluminumManifoldBlock,
  },
  {
    srNo: '05',
    instrument: 'Filler Gauge (Feeler Gauge)',
    type: 'Die Clearance & Mould Parting-Line Spotting',
    application: 'Verifying die-set shut height parallelism, slide wear plates & mating gap tolerances',
    precisionClass: '0.02 – 1.00 mm Tempered Blades',
    image: IMAGES.pressDieAssembly,
  },
  {
    srNo: '06',
    instrument: 'Pin Gauge',
    type: 'Cylindrical Hole & Bore Go/No-Go Sizing',
    application: 'Dowel pin bores, ejector sleeve holes & EDM wire-start hole diameter verification',
    precisionClass: '±0.001 mm Class ZZ/X',
    image: IMAGES.wireCutRatchetGear,
  },
  {
    srNo: '07',
    instrument: 'Slip Gauge',
    type: 'Master Reference Length Standards',
    application: 'Zero-setting comparative gauges, sine-bar angle setups & ultra-tight slot validation',
    precisionClass: 'Grade 0 / Master Calibration',
    image: IMAGES.metrologyLab,
  },
  {
    srNo: '08',
    instrument: 'Thread Gauge',
    type: 'Metric & Imperial Pitch/Flank Verification',
    application: 'Tapped manifold ports, CNC turned threaded shafts & fastener boss validation',
    precisionClass: '6H / 6g ISO Standard',
    image: IMAGES.clevisBrackets,
  },
  {
    srNo: '09',
    instrument: 'Radius Gauge',
    type: 'Concave & Convex Corner Profile Verification',
    application: 'Bending die punch radii, corner relief validation & molded part fillet inspection',
    precisionClass: 'Laser-Etched Profile Leaves',
    image: IMAGES.stampedSheetMetal,
  },
];

export const SHOP_FLOOR_GALLERY = [
  {
    id: 'wire-cut-bay',
    title: '5-Unit CNC EDM Wire Cut Bay',
    caption: 'Electronica Sprintcut-Win (RI WC-1) & Eurocut Mark I line in epoxy-floored precision hall',
    tag: 'OUR MACHINE SHOP – WIRE CUT',
    image: IMAGES.shopWireCutHall,
    column: 1,
  },
  {
    id: 'vmc-bay',
    title: 'BFW Agni V4 & Cosmos VMC Division',
    caption: '4 High-speed vertical machining centers up to 1050×600×600 mm travel',
    tag: 'OUR MACHINE SHOP – VMC',
    image: IMAGES.shopVmcHall,
    column: 2,
  },
  {
    id: 'molding-bay',
    title: 'In-House Injection Molding Line (100T–200T)',
    caption: 'Yizumi HPM 200T/160T & Gold Coin 100T servo-hydraulic molding bay for trials & batch runs',
    tag: 'OUR MACHINE SHOP – MOLDING',
    image: IMAGES.shopMoldingHall,
    column: 3,
  },
  {
    id: 'edm-sparking-bay',
    title: '3-Unit Die-Sinking EDM Sparking Section',
    caption: 'Electronica (500×300 mm) & Joemars/Cosmos (650×400 mm) spark erosion machines',
    tag: 'OUR MACHINE SHOP – EDM SPARKING',
    image: IMAGES.shopEdmSparkingHall,
    column: 1,
  },
  {
    id: 'tool-room-milling',
    title: 'Tool Room DRO Milling (Electronica / Argo)',
    caption: 'Electronica DRO Milling (250×1000 mm) for fixture bases, electrodes & squaring',
    tag: 'OUR MACHINE SHOP – TOOL ROOM',
    image: IMAGES.shopDroMilling,
    column: 2,
  },
  {
    id: 'surface-grinding',
    title: 'Precision Surface Grinding (225×400 mm)',
    caption: 'Dedicated GMT surface grinding station for press tool die plates & punches',
    tag: 'OUR MACHINE SHOP – TOOL ROOM',
    image: IMAGES.shopSurfaceGrinding,
    column: 3,
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: 'automotive-railways',
    sector: 'Automotive & Rail Industries',
    referenceClients: 'Banco Products India Limited · Auto & Rail Tier-1 Suppliers',
    overview:
      'As highlighted in our official profile, we manufacture heavy components used in auto and rail industries—including radiator/gasket press dies, glass-filled nylon cooling manifolds, clevis brackets, and high-rigidity machining/welding fixtures.',
    criticalComponents: [
      'Radiator & Heat-Exchanger Press Tooling & End-Tank Moulds',
      'Heavy Clevis Brackets, Yokes & Machined Suspension Mounts',
      'Glass-Filled Nylon Intake/Cooling Manifolds & Fluid Connectors',
      'Locomotive Braking Linkage Pins, Bushes & Welding Fixtures',
    ],
    componentVisuals: [
      {
        name: 'Glass-Filled Nylon Automotive Cooling Manifolds',
        spec: 'Molded on 200T Yizumi · PA66-GF30',
        image: IMAGES.moldedNylonManifolds,
      },
      {
        name: 'Heavy Clevis Forks & Railway Linkage Mounts',
        spec: 'VMC Milled & Ground · EN24 / Alloy Steel',
        image: IMAGES.clevisBrackets,
      },
      {
        name: 'Thick-Section Wire-Cut Railway Yokes',
        spec: 'CNC Wire Cut · 200 mm Height Capacity',
        image: IMAGES.wireCutYokeBlock,
      },
    ],
    typicalMaterials: 'EN8, EN24, Al 6061-T6, PA66-GF30, EPDM/NBR Elastomers',
    image: IMAGES.moldedNylonManifolds,
  },
  {
    id: 'space-aerospace-research',
    sector: 'Space Research Centers & Defence Engineering',
    referenceClients: 'Space Research Centers · Precision Aerospace & Instrumentation Labs',
    overview:
      'Explicitly cited in our company profile: "highly precise components used in the space research centers." We machine 3D contoured impellers, zero-backlash gear trains, manifold blocks, and VMM-CMM certified alignment jigs.',
    criticalComponents: [
      '3D Profiled High-Speed Impellers, Blisks & Rotor Housings',
      'Sub-Micron Wire-Cut Flexures, Cam Profiles & Instrument Mounts',
      'Aerospace Grade Aluminum Manifold Blocks & Valve Bodies',
      'VMM-CMM Verified Optical & Mechanical Alignment Jigs',
    ],
    componentVisuals: [
      {
        name: 'Multi-Axis 3D Profiled Aerospace Impellers',
        spec: 'High-Speed VMC Contouring · Al 7075 / SS 316L',
        image: IMAGES.vmcImpellerMachining,
      },
      {
        name: 'Precision Sensor Housings & Rotor Assemblies',
        spec: 'Micron Positional Accuracy · VMM-CMM Certified',
        image: IMAGES.vmcAerospaceParts,
      },
      {
        name: 'High-Pressure Aluminum & Stainless Manifold Blocks',
        spec: 'Reamed Valve Bores & 6H Gauged Ports',
        image: IMAGES.aluminumManifoldBlock,
      },
    ],
    typicalMaterials: 'Aerospace Al 7075-T6, SS 316L, Titanium Grades, Invar, Stavax',
    image: IMAGES.vmcImpellerMachining,
  },
  {
    id: 'electrical-switchgear',
    sector: 'Electrical, Power & Switchgear',
    referenceClients: 'Schneider Electricals Pvt Ltd · Raychem RPG Pvt Ltd',
    overview:
      'High-dielectric plastic injection moulds, copper/brass terminal stamping dies, cable-jointing elastomer moulds, and precision insulator tooling built to multinational switchgear standards.',
    criticalComponents: [
      'Multi-Cavity Circuit Breaker Housings & Arc-Chute Moulds',
      'Progressive Piercing & Bending Dies for Copper/Brass Terminals',
      'Cable Termination Sleeves, Elastomer Seals & Insulator Bobbins',
      'Go/No-Go Receiving Inspection Fixtures for Switchgear Assemblies',
    ],
    componentVisuals: [
      {
        name: 'Stamped Switchgear Contacts, Terminals & Brackets',
        spec: 'Progressive & Compound Press Tool Output',
        image: IMAGES.stampedSheetMetal,
      },
      {
        name: 'Molded Insulator Bobbins, Connectors & Bushings',
        spec: 'Flame-Retardant PC/ABS, PBT & Elastomers',
        image: IMAGES.moldedConnectors,
      },
      {
        name: 'Four-Pillar Guided Stamping Die Assemblies',
        spec: 'Wire-Cut D2 Punches · Surface Ground Die Sets',
        image: IMAGES.pressDieAssembly,
      },
    ],
    typicalMaterials: 'Flame-Retardant PC/ABS, PBT-GF, Copper, Brass, H13/D2 Tool Steel',
    image: IMAGES.stampedSheetMetal,
  },
  {
    id: 'consumer-luggage-household',
    sector: 'Consumer, Luggage & Household Products',
    referenceClients: 'Safari Industries · Freudenberg Gala Household Product Pvt Ltd',
    overview:
      'High-cavitation, fast-cycle plastic injection moulds and durable moulded sub-assemblies for India’s leading luggage, spin-mop cleaning hardware, and consumer durable brands.',
    criticalComponents: [
      'Luggage Wheel Housings, Telescopic Handle Locks & Corner Guards',
      'Household Mop Mechanisms, Spin-Bucket Planetary Gears & Brush Moulds',
      'High-Volume Acetal (POM) & Nylon Gear Trains for Appliances',
      'Aesthetic Textured Cavity Moulds with Hot-Runner/Cold-Runner Balance',
    ],
    componentVisuals: [
      {
        name: 'Household Cleaning Hardware, Handles & Safety Helmets',
        spec: 'Molded on 100T–200T Line · PP / ABS / HDPE',
        image: IMAGES.moldedHouseholdHelmet,
      },
      {
        name: 'Planetary Spin-Mop & Appliance Molded Gears',
        spec: 'High-Wear Acetal (POM) & Nylon-6',
        image: IMAGES.moldedGears,
      },
      {
        name: 'Luggage & Consumer Structural Brackets & Guides',
        spec: 'Impact-Modified Polymers & Precision Moulds',
        image: IMAGES.moldedBlackGuides,
      },
    ],
    typicalMaterials: 'PP-Copolymer, Delrin (POM), ABS, Nylon-6, P20 Pre-Hardened Steel',
    image: IMAGES.moldedHouseholdHelmet,
  },
  {
    id: 'packaging-special-machinery',
    sector: 'Industrial Packaging & Special Purpose Machinery',
    referenceClients: 'Pakona Engineers · Aanjaney Micro Engi Pvt Ltd',
    overview:
      'Precision cams, sealing jaws, indexing ratchet wheels, and custom VMC/Wire-Cut job works that keep high-speed FMCG packaging machines running smoothly at hundreds of strokes per minute.',
    criticalComponents: [
      'Wire-Cut Sealing Jaws, Serrated Knives & Rotary Cutters',
      'CNC Turned & Milled Cam Followers, Flanges & Timing Pulleys',
      'Custom Jigs, Change-Part Fixtures & Pneumatic Clamping Blocks',
      'Small-Batch Replacement Spares & Reverse-Engineered Machine Parts',
    ],
    componentVisuals: [
      {
        name: 'CNC Turned & Milled Flanges, Shafts & Rollers',
        spec: 'LMW CNC Turning + VMC Indexing',
        image: IMAGES.turnedFlanges,
      },
      {
        name: 'Wire-Cut Indexing Ratchet Wheels & Cam Profiles',
        spec: 'Hardened Tool Steel · 5× CNC Wire Cut Bay',
        image: IMAGES.wireCutRatchetGear,
      },
      {
        name: 'Split Extrusion & Packaging Forming Dies',
        spec: 'Micron Surface Finish · SS 304 / D2 Steel',
        image: IMAGES.wireCutSplitDie,
      },
    ],
    typicalMaterials: 'SS 304/316 (Food Grade), D2, EN31, Bronze, UHMWPE/Delrin',
    image: IMAGES.turnedFlanges,
  },
];

export const MAJOR_CLIENTS = [
  {
    name: 'BANCO PRODUCTS INDIA LIMITED',
    sector: 'Automotive Cooling Systems & Engine Gaskets OEM',
    location: 'Vadodara, Gujarat',
    workScope: 'Press Tools, Radiator/Gasket Dies, Moulds, Jigs & Machined Components',
    image: IMAGES.moldedNylonManifolds,
  },
  {
    name: 'SCHNEIDER ELECTRICALS PVT LTD',
    sector: 'Global Energy Management & Industrial Switchgear',
    location: 'Vadodara, Gujarat',
    workScope: 'Precision Switchgear Tooling, Checking Fixtures, Wire Cut & Stamping Dies',
    image: IMAGES.stampedSheetMetal,
  },
  {
    name: 'RAYCHEM RPG PVT LTD',
    sector: 'Power Cable Accessories, Connectors & Grid Solutions',
    location: 'Halol / Vadodara, Gujarat',
    workScope: 'Plastic & Rubber Moulds, Insulator Dies & Custom Engineering Parts',
    image: IMAGES.moldedConnectors,
  },
  {
    name: 'SAFARI INDUSTRIES',
    sector: 'Leading Luggage & Travel Gear Manufacturer',
    location: 'Halol / Gujarat',
    workScope: 'Injection Moulds, Structural Plastic Parts & High-Volume Molding',
    image: IMAGES.moldedBlackGuides,
  },
  {
    name: 'FREDUNBREG GALA HOUSE HOLD PRODUCT PVT LTD',
    sector: 'Global Home Care & Spin-Mop Cleaning Systems Leader',
    location: 'Vadodara / Gujarat',
    workScope: 'High-Precision Planetary Gear Moulds, Mop Mechanisms & Molded Parts',
    image: IMAGES.moldedHouseholdHelmet,
  },
  {
    name: 'PAKONA ENGINEERS',
    sector: 'High-Speed Industrial Packaging Machinery OEM',
    location: 'Vadodara, Gujarat',
    workScope: 'VMC Job Works, Wire-Cut Cams, Ratchet Wheels, Sealing Jaws & Spares',
    image: IMAGES.turnedFlanges,
  },
  {
    name: 'AANJANEY MICRO ENGI PVT LTD',
    sector: 'Precision Micro-Engineering & Industrial Assemblies',
    location: 'Makarpura GIDC, Vadodara',
    workScope: 'Micron-Level Wire Cut, EDM Sparking & VMC Sub-Assemblies',
    image: IMAGES.vmcAerospaceParts,
  },
];

export const COMMITMENT_PILLARS: CommitmentPillar[] = [
  {
    number: '01',
    title: 'Your Engineering Bottleneck Is Our Own',
    principle: 'Ownership Over Excuses (Inspired by our 1995 GIDC Tool-Room Ethos)',
    proofInPractice:
      'When a line stops or a new product launch faces a tight deadline, our four partners take direct shop-floor ownership—from CAD correction to final VMM-CMM readout—treating your production schedule with the same urgency as our own.',
  },
  {
    number: '02',
    title: 'True One-Stop Accountability Under One Roof',
    principle: 'Zero Subcontracting Finger-Pointing Between Tooling & Molding',
    proofInPractice:
      'Because we house 4 VMCs, 5 CNC Wire Cuts, 3 Spark EDMs, conventional grinding, AND 3 Injection Molding machines (100T–200T) inside our Makarpura GIDC facility, we validate every mould we build before it ever leaves our gate.',
  },
  {
    number: '03',
    title: 'Continuous Investment in Modern CNC & Metrology',
    principle: 'Keeping Pace with Global Tooling & Inspection Standards',
    proofInPractice:
      'In the last 5 years we have continuously diversified and upgraded our fleet—pairing Cosmos 1050×600×600 mm VMC capacity, Electronica Sprintcut-Win Wire EDM, and Yizumi HPM molding with non-contact Vision Measuring Machine (VMM-CMM) inspection.',
  },
  {
    number: '04',
    title: 'Proactive DFM & Cost-Effective Engineering',
    principle: 'Solving Manufacturability Before Cutting Steel',
    proofInPractice:
      'We don’t blindly quote drawings that will fail in production. We suggest practical draft angles, steel grade optimizations, and multi-cavity layouts that lower your per-piece cost and extend tool life.',
  },
  {
    number: '05',
    title: 'Right Product, Right Price, In Your Time Frame',
    principle: 'Disciplined Delivery Because the World Doesn’t Stop',
    proofInPractice:
      'With 5 parallel CNC Wire Cut machines and 4 VMC centers running across shifts, we absorb urgent breakdown job works alongside long-lead turnkey tooling projects without compromising promised dispatch dates.',
  },
  {
    number: '06',
    title: 'Direct Partner Access & Ethical Transparency',
    principle: 'No Sales Middlemen — Speak Directly to the Engineers Building Your Tool',
    proofInPractice:
      'Every account is managed directly by Atul, Jetendra, Rahul, or Rohan Patel. You receive honest lead-time commitments, transparent steel/material traceability, and immediate WhatsApp or phone updates from the shop floor.',
  },
];

