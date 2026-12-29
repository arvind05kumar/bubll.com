export const SITE_CONFIG = {
  name: "Bubll Automation",
  shortName: "Bubll",
  legalName: "Bubll Automation Ltd",
  url: "https://www.bubllautomation.com",
  tagline: "Bubll Automation for Sustainable Building Operations",
  description:
    "Multi-award-winning smart building automation, real-time analytics, energy information systems, and IoT integration empowering sustainable building operations.",
  clientLoginUrl: "https://bubllautomation.co.uk:5601/bsm/main/login",
  brochurePath: "/documents/BSM-Brochure.pdf",
  brochureExternalUrl:
    "https://www.bubllautomation.com/wp-content/uploads/2025/06/BSM-Brochure.pdf.pdf",
  linkedinUrl: "https://www.linkedin.com/company/bubll/posts/?feedView=all",
  workmanPartnerUrl:
    "https://www.workman.co.uk/building-technology-services/",
  contact: {
    addressLine1: "Unit 9, Fairlawn Enterprise Park",
    addressLine2: "Bonehurst Road, Salfords",
    city: "Surrey",
    postcode: "RH1 5GH",
    country: "United Kingdom",
    fullAddress:
      "Unit 9, Fairlawn Enterprise Park, Bonehurst Road, Salfords, Surrey, RH1 5GH, United Kingdom",
    phoneDisplay: "+44 (0)1293 771397",
    phoneHref: "tel:+441293771397",
    email: "sales@bubllautomation.com",
    emailHref: "mailto:sales@bubllautomation.com",
    hours: "Monday – Friday, 09:00 AM to 06:00 PM (GMT)",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Unit+9,+Fairlawn+Enterprise+Park,+Bonehurst+Road,+Salfords,+RH1+5GH,+UK&output=embed",
  },
} as const;

export interface CompanyStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

// Verified metrics sourced directly from bubllautomation.com
export const COMPANY_STATS: CompanyStat[] = [
  {
    id: "experience",
    value: 100,
    suffix: "+",
    label: "Years of industry experience",
    sublabel: "Collective engineering, IT & energy expertise",
  },
  {
    id: "buildings",
    value: 300,
    suffix: "+",
    label: "Connected buildings",
    sublabel: "Actively monitored across portfolios",
  },
  {
    id: "area",
    value: 60,
    suffix: "M+",
    label: "Square metres of building stock",
    sublabel: "Monitored, analysed and optimised",
  },
  {
    id: "financial-savings",
    value: 148,
    prefix: "£",
    suffix: "M+",
    label: "Energy savings per year",
    sublabel: "Reported annual energy cost impact",
  },
  {
    id: "kwh-savings",
    value: 630,
    suffix: "M+",
    label: "kWh of energy saved per year",
    sublabel: "Measurable operational consumption reduction",
  },
  {
    id: "co2-savings",
    value: 142,
    suffix: "K+",
    label: "Tonnes of CO₂ saved per year",
    sublabel: "Verified carbon footprint reduction",
  },
];

export interface ConnectedSystem {
  id: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  capabilities: string[];
  protocol: string;
  iconName: string;
  // Coordinates on the 640x480 interactive building diagram
  nodeX: number;
  nodeY: number;
  buildingX: number;
  buildingY: number;
  side: "left" | "right";
}

export const CONNECTED_SYSTEMS: ConnectedSystem[] = [
  {
    id: "hvac",
    name: "Heating, Ventilation & Air Conditioning",
    shortName: "HVAC Systems",
    category: "Core Plant",
    description:
      "Optimise AHUs, chillers, boilers and FCUs through real-time diagnostics, automated plant performance testing and proactive control strategies.",
    capabilities: [
      "Automated plant performance testing",
      "Fault Detection & Diagnostics (FDD)",
      "Demand-led setpoint optimisation",
    ],
    protocol: "BACnet / Modbus / Open Protocol",
    iconName: "Wind",
    nodeX: 78,
    nodeY: 82,
    buildingX: 288,
    buildingY: 138,
    side: "left",
  },
  {
    id: "environment",
    name: "Environmental & Comfort Conditions",
    shortName: "Environmental Comfort",
    category: "Occupant Experience",
    description:
      "Continuously balance temperature, humidity, CO₂ and acoustic comfort while capturing occupant feedback to shape healthier spaces.",
    capabilities: [
      "Real-time comfort scoring",
      "Space-by-space thermal tracking",
      "Two-way wellbeing feedback",
    ],
    protocol: "LoRaWAN / LoWPAN / BACnet",
    iconName: "Thermometer",
    nodeX: 78,
    nodeY: 158,
    buildingX: 274,
    buildingY: 196,
    side: "left",
  },
  {
    id: "lighting",
    name: "Lighting & Shading Systems",
    shortName: "Lighting & Shading",
    category: "Smart Spaces",
    description:
      "Unify lighting schedules, daylight harvesting and automated shading control into intuitive dashboards and mobile occupant controls.",
    capabilities: [
      "Zone-level dimming & scenes",
      "Occupancy-driven schedules",
      "Direct mobile control via Command",
    ],
    protocol: "DALI / KNX / REST API",
    iconName: "Sun",
    nodeX: 78,
    nodeY: 234,
    buildingX: 282,
    buildingY: 248,
    side: "left",
  },
  {
    id: "fire",
    name: "Fire Alarm & Smoke Systems",
    shortName: "Fire & Smoke",
    category: "Life Safety",
    description:
      "Monitor critical fire alarm panels and smoke damper status across sites with immediate remote alarming and structured escalation logs.",
    capabilities: [
      "Live panel status visibility",
      "Remote alarm & event routing",
      "Automated compliance audit trails",
    ],
    protocol: "BACnet / OPC / Dry Contact",
    iconName: "Flame",
    nodeX: 78,
    nodeY: 310,
    buildingX: 278,
    buildingY: 298,
    side: "left",
  },
  {
    id: "security",
    name: "Security & Access Control Systems",
    shortName: "Security & Access",
    category: "Access & Safety",
    description:
      "Integrate access control, IP cameras and mobile digital credentials for streamlined hands-free entry and centralised operational oversight.",
    capabilities: [
      "Mobile digital wallet credentials",
      "IP camera status integration",
      "Unified security telemetry",
    ],
    protocol: "REST API / ONVIF / Secure IP",
    iconName: "ShieldCheck",
    nodeX: 78,
    nodeY: 386,
    buildingX: 294,
    buildingY: 354,
    side: "left",
  },
  {
    id: "leaks",
    name: "Water & Gas Leak Detection",
    shortName: "Water & Gas Detection",
    category: "Risk Prevention",
    description:
      "Detect anomalous flow, pressure drops and leaks early across risers and plant rooms before minor issues become costly incidents.",
    capabilities: [
      "Continuous flow anomaly alerts",
      "Encrypted wireless leak sensors",
      "Automated shut-off coordination",
    ],
    protocol: "LoRa / Modbus / Pulse",
    iconName: "Droplets",
    nodeX: 562,
    nodeY: 70,
    buildingX: 368,
    buildingY: 146,
    side: "right",
  },
  {
    id: "iaq",
    name: "Indoor Air Quality",
    shortName: "Indoor Air Quality",
    category: "Health & Wellbeing",
    description:
      "Measure CO₂, VOCs, particulate matter and humidity with plug-and-play wireless sensors mapped automatically as BACnet objects.",
    capabilities: [
      "Multi-parameter air quality tracking",
      "Adaptive ventilation triggers",
      "Occupant wellbeing transparency",
    ],
    protocol: "LoWPAN / LoRa / BACnet",
    iconName: "Leaf",
    nodeX: 562,
    nodeY: 138,
    buildingX: 378,
    buildingY: 194,
    side: "right",
  },
  {
    id: "energy",
    name: "Energy Monitoring Systems",
    shortName: "Energy Monitoring",
    category: "Sustainability",
    description:
      "Automated meter reading and Energy Information System analytics uncovering waste, benchmarking portfolios and supporting Net Zero targets.",
    capabilities: [
      "Automated meter reading (AMR)",
      "Adaptive Carbon Intensity Modelling",
      "Sub-meter anomaly diagnostics",
    ],
    protocol: "Modbus / M-Bus / REST API",
    iconName: "Zap",
    nodeX: 562,
    nodeY: 206,
    buildingX: 366,
    buildingY: 244,
    side: "right",
  },
  {
    id: "weather",
    name: "Weather Monitoring",
    shortName: "Weather Monitoring",
    category: "External Context",
    description:
      "Feed live local weather and solar intensity directly into building rules to optimise pre-conditioning, shading and carbon efficiency.",
    capabilities: [
      "Degree-day normalised reporting",
      "Dynamic weather compensation",
      "Predictive plant start/stop",
    ],
    protocol: "REST API / Weather Feeds",
    iconName: "CloudSun",
    nodeX: 562,
    nodeY: 274,
    buildingX: 356,
    buildingY: 102,
    side: "right",
  },
  {
    id: "cafm",
    name: "CAFM Systems",
    shortName: "CAFM Integration",
    category: "Operations",
    description:
      "Bridge building analytics directly with Computer-Aided Facility Management platforms to automate demand-led maintenance ticketing.",
    capabilities: [
      "Two-way API job ticket syncing",
      "Fault-to-work-order automation",
      "Asset performance history",
    ],
    protocol: "Two-Way REST API / Webhooks",
    iconName: "Wrench",
    nodeX: 562,
    nodeY: 342,
    buildingX: 374,
    buildingY: 312,
    side: "right",
  },
  {
    id: "iot",
    name: "IoT Devices & Systems",
    shortName: "IoT Devices",
    category: "Connected Edge",
    description:
      "Rapidly onboard battery-powered LoWPAN and LoRa devices alongside legacy BEMS through encrypted plug-and-play edge integration.",
    capabilities: [
      "Zero-disruption retrofit deployment",
      "Automatic BACnet object exposure",
      "Manufacturer-agnostic edge layer",
    ],
    protocol: "LoRa / LoWPAN / MQTT / REST",
    iconName: "Cpu",
    nodeX: 562,
    nodeY: 410,
    buildingX: 352,
    buildingY: 368,
    side: "right",
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    number: "01",
    title: "Easy Onboarding",
    description:
      "Create operational rules using a simple, user-friendly block diagram programming language powered by our patented contextualised engine.",
    iconName: "Blocks",
  },
  {
    number: "02",
    title: "A Smart Approach",
    description:
      "Transition seamlessly from reactive or preventative maintenance schedules to a proactive, data-based maintenance strategy.",
    iconName: "TrendingUp",
  },
  {
    number: "03",
    title: "Intelligent Product",
    description:
      "A platform capable of learning from operational data and guiding automated actions — from water and gas leak detection to weather monitoring.",
    iconName: "BrainCircuit",
  },
  {
    number: "04",
    title: "Security & Monitoring",
    description:
      "Continuous monitoring alerts teams to detected faults or underperformance, backed by our in-house security team and live support.",
    iconName: "ShieldCheck",
  },
  {
    number: "05",
    title: "Crowd-Sourced Library",
    description:
      "Access an extensive library of rules and reports where clients worldwide collaborate to create, refine and share proven strategies.",
    iconName: "Library",
  },
  {
    number: "06",
    title: "Customised Solutions",
    description:
      "Choose between a comprehensive turn-key managed service or a flexible self-serve option empowering teams to manage performance independently.",
    iconName: "Sliders",
  },
];

export interface ProductItem {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  highlights: string[];
  accent: string;
  darkSurface?: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "bsm",
    href: "/products/bsm",
    name: "Bubll Smart Matrix",
    shortName: "BSM",
    eyebrow: "Building Analytics & EIS",
    tagline: "Embrace sustainability with Bubll Smart Matrix.",
    summary:
      "A complete building analytics software suite combining an Energy Information System (EIS), Fault Detection & Diagnostics (FDD), automated performance auditing and user engagement.",
    highlights: [
      "Energy Information System (EIS)",
      "Fault Detection & Diagnostics (FDD)",
      "Automated performance auditing & reporting",
      "Cross-portfolio visibility & role-based dashboards",
    ],
    accent: "#0066FF",
  },
  {
    slug: "sentinll",
    href: "/products/sentinll",
    name: "Sentinll",
    shortName: "Sentinll",
    eyebrow: "Asset Visualisation & Optimisation",
    tagline: "Transcend real estate management convention.",
    summary:
      "Built on BSM's patented technology, Sentinll delivers system visualisation, Virtual Engineering Centre testing, Adaptive Carbon Intensity Modelling and automated optimisation across single spaces to portfolios.",
    highlights: [
      "Virtual Engineering Centre & automated testing",
      "Adaptive Carbon Intensity Modelling (ACIM)",
      "Plug-and-play LoWPAN & LoRa device integration",
      "Asset management & Net Zero target tracking",
    ],
    accent: "#06B6D4",
    darkSurface: true,
  },
  {
    slug: "bubll-command",
    href: "/products/bubll-command",
    name: "Bubll Command",
    shortName: "Command",
    eyebrow: "Workplace & Occupant App",
    tagline: "Deliver an outstanding customer experience.",
    summary:
      "A modular mobile and desktop platform giving occupants direct control over HVAC, lighting, shading, hands-free digital access, room & car park booking, and job ticketing.",
    highlights: [
      "HVAC, lighting & shading mobile control",
      "Hands-free digital wallet access credentials",
      "Room booking, car park booking & notice boards",
      "Modular job ticketing & wellbeing feedback",
    ],
    accent: "#0066FF",
  },
  {
    slug: "ibos",
    href: "/products/ibos",
    name: "IBOS",
    shortName: "IBOS",
    eyebrow: "Intelligent Building Operating System",
    tagline: "Smart buildings through an intelligent operating system.",
    summary:
      "Built on BSM's patented framework, IBOS automates building operations, remote engineering and IoT data analytics — delivered with enhanced occupier and maintenance mobile interfaces.",
    highlights: [
      "Automated building operations & remote engineering",
      "Easy installation & scalable architecture",
      "Dedicated occupier & maintenance mobile apps",
      "Delivered in collaboration with Workman LLP",
    ],
    accent: "#0C2240",
    darkSurface: true,
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  focusPoints: string[];
  image: string;
  fallbackTone: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "commercial",
    name: "Commercial & Industrial",
    shortLabel: "Commercial",
    description:
      "Drive portfolio-wide operational efficiency, reduce energy waste across Grade-A offices and industrial facilities, and transition to data-led maintenance.",
    focusPoints: [
      "Cross-portfolio energy benchmarking",
      "Automated plant performance testing",
      "Occupant comfort & ESG reporting",
    ],
    image: "/images/industry-commercial.jpg",
    fallbackTone: "from-slate-800 to-navy-900",
  },
  {
    id: "residential",
    name: "Residential",
    shortLabel: "Residential",
    description:
      "Deliver healthier living environments, district heating oversight, leak prevention and intuitive resident controls across multi-unit residential estates.",
    focusPoints: [
      "Water & gas leak detection alerts",
      "District heating network visibility",
      "Automated meter reading & billing support",
    ],
    image: "/images/industry-residential.jpg",
    fallbackTone: "from-navy-800 to-slate-900",
  },
  {
    id: "leisure",
    name: "Leisure",
    shortLabel: "Leisure",
    description:
      "Balance high-energy pools, gyms, hospitality suites and entertainment venues with occupancy-led ventilation, thermal comfort and real-time plant diagnostics.",
    focusPoints: [
      "High-load HVAC & plant optimisation",
      "Dynamic humidity & IAQ management",
      "Out-of-hours energy waste elimination",
    ],
    image: "/images/industry-leisure.jpg",
    fallbackTone: "from-slate-700 to-navy-950",
  },
  {
    id: "retail",
    name: "Retail",
    shortLabel: "Retail",
    description:
      "Standardise comfort, lighting and energy governance across multi-site retail stores and large shopping destinations from one unified platform.",
    focusPoints: [
      "Centralised multi-store visibility",
      "Scheduled lighting & HVAC orchestration",
      "Rapid remote fault triage",
    ],
    image: "/images/industry-retail.jpg",
    fallbackTone: "from-slate-600 to-navy-900",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    shortLabel: "Healthcare",
    description:
      "Safeguard critical environmental conditions, indoor air quality and asset resilience across hospitals, clinics and specialist care environments.",
    focusPoints: [
      "Continuous environmental compliance",
      "Remote alarming & escalation",
      "Indoor air quality assurance",
    ],
    image: "/images/industry-healthcare.jpg",
    fallbackTone: "from-sky-900 to-navy-950",
  },
  {
    id: "education",
    name: "Education",
    shortLabel: "Education",
    description:
      "Create optimal learning environments across schools and university campuses while meeting ambitious public-sector carbon reduction targets.",
    focusPoints: [
      "CO₂ & classroom comfort tracking",
      "Timetable-aligned heating & cooling",
      "Verified carbon reporting for estates",
    ],
    image: "/images/industry-education.jpg",
    fallbackTone: "from-navy-700 to-navy-950",
  },
  {
    id: "banking",
    name: "Banking",
    shortLabel: "Banking",
    description:
      "Support high-security financial headquarters and branch networks with cyber-secure connectivity, uptime monitoring and strict operational transparency.",
    focusPoints: [
      "Cyber-secure by design architecture",
      "Multi-role governance & audit trails",
      "Consistent branch energy oversight",
    ],
    image: "/images/industry-banking.jpg",
    fallbackTone: "from-slate-900 to-navy-950",
  },
  {
    id: "data-centres",
    name: "Data Centres",
    shortLabel: "Data Centres",
    description:
      "Maintain continuous visibility over cooling performance, power metering, thermal anomalies and resilience across mission-critical technical facilities.",
    focusPoints: [
      "24/7 environmental & cooling telemetry",
      "Sub-meter load & efficiency tracking",
      "Instant threshold & anomaly alerting",
    ],
    image: "/images/industry-datacentre.jpg",
    fallbackTone: "from-blue-950 to-navy-950",
  },
];

export interface ClientLogo {
  name: string;
  src: string;
}

// Verified authentic client & partner logos from bubllautomation.com
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Savills", src: "/logos/Savilis.png" },
  { name: "CBRE", src: "/logos/CBRE.png" },
  { name: "Cushman & Wakefield", src: "/logos/CW.png" },
  { name: "BNP Paribas", src: "/logos/BNP.png" },
  { name: "Apleona", src: "/logos/Apleona.png" },
  { name: "Workman LLP", src: "/logos/Workman.png" },
  { name: "Ashdown Phillips & Partners", src: "/logos/AP.png" },
  { name: "Jaguar Building Services", src: "/logos/Jaguar.png" },
  { name: "CTS – Combined Technical Solutions", src: "/logos/Cts.png" },
  { name: "JCA", src: "/logos/jca.png" },
  { name: "Smart Managed Solutions", src: "/logos/Smart.png" },
];

export interface Testimonial {
  id: string;
  quote: string;
  paragraphs: string[];
  author: string;
  role: string;
  company: string;
  metricHighlight?: string;
}

// Verbatim testimonials preserved directly from bubllautomation.com
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "savills",
    quote:
      "The deployment and evolution of the Sentinll platform across our central London portfolio has had a profound impact on our ability to drive building performance through data, not only have we seen a reduction in energy ranging from 20% - 40% but we have developed practices to implement an energy first culture and provide a path to a fully data led maintenance model.",
    paragraphs: [
      "The deployment and evolution of the Sentinll platform across our central London portfolio has had a profound impact on our ability to drive building performance through data, not only have we seen a reduction in energy ranging from 20% - 40% but we have developed practices to implement an energy first culture and provide a path to a fully data led maintenance model.",
      "Our colleagues, teams and clients are no longer reliant on out-of-date theoretical paper methods. Sentinll allows us to make informed data led decisions.",
    ],
    author: "Head of UK Engineering",
    role: "UK Engineering Leadership",
    company: "Savills",
    metricHighlight: "20% – 40% reported energy reduction across central London portfolio",
  },
  {
    id: "smart-managed",
    quote:
      "I truly believe that this product and its implementation is unique and currently has no rivals across the building management industry. Whilst I do consider this a milestone in the evolution of our industry, the interest and subsequent deployment of Bubll on other buildings under our management is testament to the simple fact that this is the future.",
    paragraphs: [
      "I truly believe that this product and its implementation is unique and currently has no rivals across the building management industry. Whilst I do consider this a milestone in the evolution of our industry, the interest and subsequent deployment of Bubll on other buildings under our management is testament to the simple fact that this is the future.",
      "We are able to offer this as a cost effective solution to our clients as it assists us in delivering and ensuring that our clients' assets are maintained to the highest standards that we constantly strive to achieve. I have absolutely no doubt that this will be another great year for Bubll and the hard work and many hours of R&D and testing that have gone into the system is now leading to the system getting the attention that it deserves by way of seeing some very exciting opportunities.",
    ],
    author: "Alex Wilkin",
    role: "Partner",
    company: "Smart Managed Solutions Ltd",
    metricHighlight: "Multi-building deployment across managed client portfolios",
  },
];

export interface FeatureCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: { name: string; detail: string }[];
}

// Complete verified BSM System Features from bubllautomation.com/system-features/
export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    id: "connectivity-security",
    title: "Connectivity & Cyber Security",
    description:
      "Enterprise-grade, encrypted open-protocol communications engineered for modern connected estates.",
    iconName: "ShieldCheck",
    features: [
      {
        name: "Cyber Secure Connectivity",
        detail: "Hardened communications built cyber secure by design for building networks.",
      },
      {
        name: "Open Protocol Communications",
        detail: "Native interoperability with BACnet, Modbus and open building standards.",
      },
      {
        name: "Securely Encrypted Wireless Sensor Integration",
        detail: "Plug-and-play LoWPAN and LoRa sensor and actuator integration with end-to-end encryption.",
      },
      {
        name: "API Integration to 3rd Party Systems",
        detail: "Two-way REST API communication connecting CAFM, access control and workplace apps.",
      },
      {
        name: "Edge Computing",
        detail: "Local edge processing ensures rapid data acquisition and resilient operation.",
      },
    ],
  },
  {
    id: "analytics-optimisation",
    title: "Analytics & Autonomous Optimisation",
    description:
      "Turn raw building telemetry into continuous commissioning, carbon insights and automated actions.",
    iconName: "Activity",
    features: [
      {
        name: "Adaptive Carbon Intensity Modelling (ACIM)",
        detail: "Model carbon impact dynamically against real-time grid intensity and plant loads.",
      },
      {
        name: "Autonomous System Write / Optimisation",
        detail: "Closed-loop write capabilities automatically tune setpoints and schedules safely.",
      },
      {
        name: "Automated Plant Performance Testing & Reporting",
        detail: "Continuously verify plant efficiency and generate structured diagnostic reports.",
      },
      {
        name: "Advanced User Configured Formula & Query Engines",
        detail: "Build custom KPIs, calculations and diagnostic queries without vendor lock-in.",
      },
      {
        name: "Hybrid Multi-Axis Charting",
        detail: "Overlay disparate telemetry streams on fully configurable multi-axis visualisations.",
      },
      {
        name: "Automated Mapping & Alias Tagging",
        detail: "Machine learning structures and tags disparate data points automatically.",
      },
    ],
  },
  {
    id: "platform-dashboards",
    title: "Platform Experience & Dashboards",
    description:
      "Intuitive cross-portfolio visibility tailored for owners, engineers, FM teams and occupants.",
    iconName: "LayoutDashboard",
    features: [
      {
        name: "Cross-Portfolio / Site Operation & Visibility",
        detail: "Manage single spaces through to global multi-site real estate portfolios.",
      },
      {
        name: "Multi-User / Multi-Role Capabilities",
        detail: "Granular permissions tailored to engineers, managers, owners and tenants.",
      },
      {
        name: "Widget-Based Dashboards",
        detail: "Modular drag-and-drop and dropdown configuration with no heavy on-site graphics.",
      },
      {
        name: "User Mobile Interface & Wellbeing Applications",
        detail: "Direct comfort controls and two-way wellbeing feedback through mobile apps.",
      },
      {
        name: "Fully Configurable Charting & Metering Interfaces",
        detail: "Custom views across electricity, gas, water, thermal and environmental meters.",
      },
      {
        name: "Alarm & Notification Generation & Management",
        detail: "Real-time alerting, prioritisation and escalation across engineering teams.",
      },
    ],
  },
  {
    id: "integrations-export",
    title: "Enterprise Integrations & Data Export",
    description:
      "Seamless data governance connecting existing BI ecosystems, lakes and facilities workflows.",
    iconName: "Database",
    features: [
      {
        name: "Asset Management & Energy / Cost Management",
        detail: "Unify asset condition, energy spend and lifecycle tracking in one hub.",
      },
      {
        name: "Power BI Integration",
        detail: "Feed clean, structured operational datasets directly into enterprise BI reporting.",
      },
      {
        name: "CAFM Integration",
        detail: "Automate reactive and demand-led maintenance ticketing straight from detected faults.",
      },
      {
        name: "DataLake Integration",
        detail: "Stream historical and live telemetry into cloud data lakes for portfolio analytics.",
      },
      {
        name: "Reporting Wizard & User Data Export Tool",
        detail: "Generate stakeholder-ready compliance, energy and operational reports effortlessly.",
      },
      {
        name: "FTP / SFTP, Excel & API Based Data Export",
        detail: "Flexible export formats ensuring open ownership of building operational data.",
      },
    ],
  },
  {
    id: "delivery-lifecycle",
    title: "Implementation & Continuous Commissioning",
    description:
      "A structured engineering methodology from initial engagement through measurable ESG outcomes.",
    iconName: "Workflow",
    features: [
      {
        name: "Initial System Analysis & Engagement",
        detail: "Audit existing BEMS infrastructure and align stakeholders around shared goals.",
      },
      {
        name: "Establishing Benchmarks, Rules & Criteria",
        detail: "Define operational baselines and clear performance targets across every asset.",
      },
      {
        name: "Continuous Commissioning",
        detail: "Maintain peak building efficiency year-round instead of one-off audits.",
      },
      {
        name: "Implementation of Revised Strategies",
        detail: "Deploy optimised control logic rapidly and measure real-world operational impact.",
      },
      {
        name: "Measuring Results & ESG Planning",
        detail: "Verify savings figures to underpin ongoing Net Zero and ESG strategy.",
      },
      {
        name: "Demand-Led Maintenance Strategies",
        detail: "Focus engineering hours where live data indicates genuine performance drift.",
      },
    ],
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "IoT Integration & Interoperability",
        href: "/solutions",
        description: "Open protocols, REST APIs and wireless retrofit sensors.",
      },
      {
        label: "System Features",
        href: "/features",
        description: "Explore all BSM analytics, security and export capabilities.",
      },
      {
        label: "Sustainability & Carbon",
        href: "/#sustainability",
        description: "Energy reduction, ACIM and Net Zero alignment.",
      },
    ],
  },
  {
    label: "Products",
    href: "/products/bsm",
    children: [
      {
        label: "Bubll Smart Matrix (BSM)",
        href: "/products/bsm",
        description: "Building analytics, EIS and fault detection suite.",
      },
      {
        label: "Sentinll",
        href: "/products/sentinll",
        description: "Asset visualisation, testing and portfolio optimisation.",
      },
      {
        label: "Bubll Command",
        href: "/products/bubll-command",
        description: "Workplace app, digital access and occupant control.",
      },
      {
        label: "IBOS",
        href: "/products/ibos",
        description: "Intelligent Building Operating System.",
      },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const COMPANY_TIMELINE = [
  {
    period: "The Beginning",
    title: "Concept & R&D Foundations",
    description:
      "Close to a decade ago, veterans across Building Automation, IT and Energy Management united around a bold vision: make intelligent building technology accessible to every building type and size.",
  },
  {
    period: "Platform Breakthrough",
    title: "Patented Contextualised Engine & BSM",
    description:
      "Bubll Smart Matrix (BSM) brought together Energy Information Systems, Fault Detection & Diagnostics and automated performance auditing in a single open-protocol platform.",
  },
  {
    period: "Ecosystem Expansion",
    title: "Sentinll, Bubll Command & IBOS",
    description:
      "Expanding from analytics into Virtual Engineering, plug-and-play LoWPAN/LoRa IoT, occupant workplace apps and the Intelligent Building Operating System delivered alongside leading industry partners.",
  },
  {
    period: "2024 & Beyond",
    title: "Scaling Sustainable Building Operations",
    description:
      "Now connecting 300+ buildings and over 60M m² of stock, Bubll continues advancing autonomous optimisation, Adaptive Carbon Intensity Modelling and API-first smart infrastructure.",
  },
];
