// Single source of truth for all homepage text and product data.
// Copied from the live https://igdefence.com/ homepage (2026-12-12). Do not add specs or claims that are not on the live page.

export type IconName =
  | "crosshair"
  | "target"
  | "rocket"
  | "wifi"
  | "shield"
  | "eye"
  | "truck"
  | "layers"
  | "cpu"
  | "lock"
  | "building"
  | "award"
  | "zap"
  | "trending-up"
  | "star"
  | "globe"
  | "users"
  | "file-text";

export const site = {
  url: "https://igdefence.com",
  title: "IG Defence - Built in Bharat. Built for Bharat. Ready for the World.",
  description:
    "IG Defence builds indigenous defence technology including FPV strike drones, counter-UAS systems, ISR platforms, loitering munitions, and tactical robotics for Bharat and allied forces.",
  ogImage: "/images/home/hero-main-16x9.webp",
  brandLine: "Built in Bharat, Built for Bharat & Ready for the World",
};

export const nav = {
  links: [
    { label: "About Us", href: "/about-us" },
    { label: "Our Mission", href: "/our-mission" },
    { label: "Careers", href: "/careers" },
    { label: "Partners", href: "/partners" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  productMenu: [
    {
      title: "Drone Products",
      items: [
        { label: "FPV STRIKER", href: "/products/ig-fpv-striker" },
        { label: "FPV OFC", href: "/products/ig-fpv-ofc" },
        { label: "GAJA", href: "/products/ig-gaja" },
        { label: "JAGA MAX", href: "/products/ig-jaga-max" },
        { label: "SKYHAWK", href: "/products/ig-skyhawk" },
        { label: "ASTRA", href: "/products/ig-astra" },
      ],
    },
    {
      title: "Anti-Drone Products",
      items: [
        { label: "BAJ - MK1", href: "/products/ig-baj-mk1" },
        { label: "T-SHUL BEAM", href: "/products/ig-t-shul-beam" },
        { label: "T-SHUL GUARDIAN", href: "/products/ig-t-shul-guardian" },
        { label: "T-SHUL ARC", href: "/products/ig-t-shul-arc" },
      ],
    },
    {
      title: "Missiles & Loitering Munitions",
      items: [
        { label: "KAL", href: "/products/ig-kal" },
        { label: "JWALA - MK1", href: "/products/ig-jwala-mk1" },
      ],
    },
    {
      title: "UGV / Tactical Robotics",
      items: [{ label: "NANDI", href: "/products/ig-nandi" }],
    },
  ],
  insights: {
    title: "Insights",
    items: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blogs", href: "/blogs" },
      { label: "Press Room", href: "/press-room" },
    ],
    blurb: "Explore strategic updates, defence insights, and media coverage without crowding the main navigation.",
    blurbSub: "From case studies to press highlights, find the stories behind our technology and impact.",
  },
};

export const hero = {
  lines: ["Built in Bharat.", "Built for Bharat.", "Ready for the World."],
  intro: {
    lead: "Mission-ready",
    highlights: ["UAS", "ISR platforms", "counter-UAS systems", "loitering munitions"],
    last: "tactical robotics",
  },
  badges: [
    { icon: "target" as IconName, label: "Live Defence Ops" },
    { icon: "shield" as IconName, label: "Combat Validated" },
    { icon: "star" as IconName, label: "Operational" },
  ],
  primaryCta: { label: "EXPLORE GRID CHAIN", href: "#sense" },
  secondaryCta: { label: "DOWNLOAD PRODUCT PACK" },
  statCard: {
    value: "25+",
    unit: "Patents Pending",
    caption: "Indigenous autonomous defence portfolio",
    rows: [
      { icon: "dot" as const, label: "DEPLOYMENT", value: "READY" },
      { icon: "shield" as const, label: "RELIABILITY", value: "99.8%" },
      { icon: "zap" as const, label: "RESPONSE", value: "ULTRA" },
      { icon: "trending-up" as const, label: "PRECISION", value: "0.5 m" },
    ],
  },
  miniStats: [
    { value: "98.7%", label: "Success Rate" },
    { value: "500+", label: "Flight Hours" },
  ],
};

// GRID Chain copy and images come from https://ig-defence-website.vercel.app/grid3/#grid-chain.
// NOTE: that page labels this copy "draft copy · pending approval" and some of it differs from the rest of this
// homepage (KAL, JWALA) - see the report. Images reuse the existing product tiles.
export const gridChain = {
  id: "grid-chain",
  title: "GRID CHAIN",
  intro: "Sense. Strike. Defend. Sustain. Connected by GRID — designed and built in India.",
  skip: { label: "Skip GRID Chain", href: "#products" },
  indexLabel: "GRID Chain stages",
  stages: [
    {
      id: "sense",
      n: "01",
      verb: "Find",
      title: "Sense",
      caption: "Observation from the air.",
      body: "JAGA MAX gives persistent overwatch, so the picture is built before any decision is made.",
      points: [
        "Persistent overwatch from a tethered platform.",
        "SKYHAWK adds a VTOL fixed-wing UAV for long-range missions.",
        "Everything seen goes onto one shared picture: GRID.",
      ],
      image: "/images/products/ig-jaga-max/tile-3x2.webp",
      imageAlt: "JAGA MAX tethered observation drone hovering over open terrain",
      tab: "JAGA MAX",
      linkLabel: "See SENSE systems",
      product: "ig-jaga-max",
    },
    {
      id: "strike",
      n: "02",
      verb: "Act",
      title: "Strike",
      caption: "Reach deep. Act precisely.",
      body: "KAL, a fixed-wing delta UAV designed and built in India, carries the decision to where it is needed.",
      points: [
        "KAL: fixed-wing delta UAV, designed and built in India.",
        "Tasked from the same GRID picture the sensors build.",
        "Reach beyond the immediate fight.",
      ],
      image: "/images/products/ig-kal/tile-3x2.webp",
      imageAlt: "KAL fixed-wing delta UAV above clouds",
      tab: "KAL",
      linkLabel: "See STRIKE systems",
      product: "ig-kal",
    },
    {
      id: "defend",
      n: "03",
      verb: "Protect",
      title: "Defend",
      caption: "Protection from hostile drones.",
      body: "Counter-drone systems, from handheld T-SHUL to vehicle-mounted JWALA, shield the force on the ground.",
      points: [
        "T-SHUL: handheld counter-drone system.",
        "JWALA: vehicle-mounted counter-UAS system.",
        "Protection that moves with the force.",
      ],
      image: "/images/products/ig-t-shul-beam/tile-3x2.webp",
      imageAlt: "Soldier carrying the T-SHUL handheld counter-drone system",
      tab: "T-SHUL",
      linkLabel: "See DEFEND systems",
      product: "ig-t-shul-beam",
    },
    {
      id: "sustain",
      n: "04",
      verb: "Keep going",
      title: "Sustain",
      caption: "Moving supplies where they are needed.",
      body: "GAJA, a heavy-lift drone for high-altitude logistics, keeps forward positions supplied so the cycle can repeat.",
      points: [
        "GAJA: heavy-lift drone for high-altitude logistics.",
        "Resupplies forward positions.",
        "Keeps the mission moving so the cycle can repeat.",
      ],
      image: "/images/products/ig-gaja/tile-3x2.webp",
      imageAlt: "GAJA heavy-lift cargo drone flying over mountains",
      tab: "GAJA",
      linkLabel: "See SUSTAIN systems",
      product: "ig-gaja",
    },
  ],
};

export interface ProductSpec {
  label: string;
  value: string;
}
export interface Product {
  slug: string;
  name: string;
  tag: string;
  status: "OPERATIONAL" | "DEVELOPMENT";
  icon: IconName;
  description: string;
  specs: [ProductSpec, ProductSpec];
  image: string;
  /** Optional transparent cutout used on the product page hero. */
  cutout?: string;
  /** Optional full spec sheet shown in the 3D viewer. */
  details?: ProductSpec[];
  imageAlt: string;
}
export interface ProductGroup {
  title: string;
  description: string;
  columns: 1 | 2 | 3;
  products: Product[];
}

const tile = (slug: string) => `/images/products/${slug}/tile-3x2.webp`;

export const productsSection = {
  id: "products",
  title: "KEY PRODUCTS",
  intro: "Mission-ready systems spanning UAVs, counter-UAS, precision strike, and tactical robotics.",
  accessLabel: "ACCESS SYSTEM",
  // Faint background collage (sizes/positions copied from the live page).
  backdrop: [
    { image: tile("ig-kal"), width: "40%", left: "4%", top: "4%" },
    { image: tile("ig-jwala-mk1"), width: "42%", right: "0", top: "22%" },
    { image: tile("ig-fpv-striker"), width: "40%", left: "0", bottom: "4%" },
    { image: tile("ig-skyhawk"), width: "38%", right: "4%", bottom: "0" },
    { image: tile("ig-gaja"), width: "36%", left: "50%", top: "48%", center: true },
    { image: tile("ig-t-shul-beam"), width: "34%", left: "50%", bottom: "12%", center: true },
  ] as Array<{ image: string; width: string; left?: string; right?: string; top?: string; bottom?: string; center?: boolean }>,
  groups: [
    {
      title: "KAL",
      description: "Long-endurance loitering munition / one-way attack drone",
      columns: 1,
      products: [
        {
          slug: "ig-kal",
          name: "KAL",
          tag: "Long-endurance loitering munition",
          status: "OPERATIONAL",
          icon: "target",
          description:
            "Long-endurance loitering munition engineered for autonomous deep-penetration strikes and time-critical target engagement.",
          specs: [
            { label: "Platform Type", value: "Long-range one-way attack drone" },
            { label: "Range", value: "Up to 1,000 km" },
          ],
          image: tile("ig-kal"),
          cutout: "/images/products/ig-kal/cutout.png",
          details: [
            { label: "Platform Type", value: "Long-range one-way attack drone" },
            { label: "Range", value: "Up to 1,000 km" },
            { label: "Endurance", value: "7-8 hours" },
            { label: "MTOW", value: "200 kg" },
            { label: "Payload", value: "50 kg high-explosive warhead" },
            { label: "Speed", value: "Cruise 160 km/h, max 200 km/h" },
            { label: "Operational Altitude", value: "Up to 5,000 m AMSL" },
            { label: "Operating Temperature", value: "-20 C to +60 C" },
            { label: "Day Camera", value: "1920 x 1080" },
            { label: "Night Camera", value: "640 x 512 thermal" },
            { label: "Launch / Deployment", value: "Rocket-assisted takeoff / vehicle take off" },
            { label: "Data Link", value: "Encrypted RF datalink, SATCOM relay option for beyond line of sight" },
            { label: "Navigation", value: "CRPA antenna-based multi-band GNSS and INS integration" },
            { label: "IP Rating", value: "IP55" },
            { label: "EMI / EMC", value: "MIL-STD-461E, MIL-STD-810G" },
          ],
          imageAlt: "KAL",
        },
      ],
    },
    {
      title: "JWALA MK1",
      description: "Short-range surface-to-air missile system",
      columns: 1,
      products: [
        {
          slug: "ig-jwala-mk1",
          name: "JWALA MK1",
          tag: "Short-range surface-to-air missile system",
          status: "DEVELOPMENT",
          icon: "rocket",
          description:
            "An indigenous short-range missile system engineered for rapid response and battlefield precision, strengthening India's sovereign strike capability through indigenous design and manufacturing.",
          specs: [
            { label: "Engagement Range", value: "2-5 km extended short-range engagement envelope" },
            { label: "Engagement Altitude", value: "50 m to 5,000 m cruise to high-altitude targets" },
          ],
          image: tile("ig-jwala-mk1"),
          imageAlt: "JWALA MK1",
        },
      ],
    },
    {
      title: "FPV DRONE FAMILY",
      description:
        "A mission-ready FPV lineup for precision attack, RF-silent fibre-controlled operations, and counter-drone interception.",
      columns: 3,
      products: [
        {
          slug: "ig-fpv-striker",
          name: "FPV ATTACK DRONES",
          tag: "Precision strike FPV platform",
          status: "OPERATIONAL",
          icon: "crosshair",
          description:
            "An indigenous FPV combat drone engineered for precision strike missions, delivering rapid response, high-impact engagement, and battlefield dominance in contested environments.",
          specs: [
            { label: "Platform Type", value: "FPV Striker Drone" },
            { label: "Range", value: "20 km" },
          ],
          image: tile("ig-fpv-striker"),
          imageAlt: "FPV Attack Drones",
        },
        {
          slug: "ig-fpv-ofc",
          name: "FPV OFC DRONES",
          tag: "Optical fibre-controlled FPV drone",
          status: "OPERATIONAL",
          icon: "wifi",
          description:
            "Fiber-optic tethered FPV drone delivering jam-resistant, high-bandwidth real-time video transmission for precision strike and reconnaissance missions in EW-contested environments.",
          specs: [
            { label: "Platform Type", value: "Fiber-optic guided FPV" },
            { label: "Range", value: "Fiber length up to 10 km" },
          ],
          image: tile("ig-fpv-ofc"),
          imageAlt: "FPV OFC Drones",
        },
        {
          slug: "ig-baj-mk1",
          name: "FPV INTERCEPTOR DRONES",
          tag: "Counter-drone interceptor UAV",
          status: "OPERATIONAL",
          icon: "shield",
          description: "Counter Drone Interceptor UAV Technology for Mission-Critical Security.",
          specs: [
            { label: "Platform Type", value: "Counter Drone Interceptor UAV" },
            { label: "Configuration", value: "VTOL Interceptor" },
          ],
          image: tile("ig-baj-mk1"),
          imageAlt: "FPV Interceptor Drones",
        },
      ],
    },
    {
      title: "HYBRID VTOL",
      description: "VTOL hybrid ISR platform",
      columns: 1,
      products: [
        {
          slug: "ig-skyhawk",
          name: "SKYHAWK",
          tag: "VTOL hybrid ISR platform",
          status: "OPERATIONAL",
          icon: "eye",
          description:
            "An indigenous VTOL ISR platform delivering long-endurance intelligence, wide-area surveillance, and rapid situational awareness across complex and high-altitude terrains.",
          specs: [
            { label: "Platform Type", value: "VTOL hybrid ISR platform" },
            { label: "Range", value: "50 km" },
          ],
          image: tile("ig-skyhawk"),
          imageAlt: "SKYHAWK",
        },
      ],
    },
    {
      title: "JAGA MAX",
      description: "Persistent ISR quadcopter",
      columns: 1,
      products: [
        {
          slug: "ig-jaga-max",
          name: "JAGA MAX",
          tag: "Persistent ISR quadcopter",
          status: "OPERATIONAL",
          icon: "eye",
          description:
            "An ISR quadcopter platform delivering persistent, real-time intelligence, surveillance, and reconnaissance for mission-critical border security.",
          specs: [
            { label: "Platform Type", value: "ISR Quadcopter" },
            { label: "Range", value: "20 km" },
          ],
          image: tile("ig-jaga-max"),
          imageAlt: "JAGA MAX",
        },
      ],
    },
    {
      title: "GAJA",
      description: "Heavy-lift logistics UAV",
      columns: 1,
      products: [
        {
          slug: "ig-gaja",
          name: "GAJA",
          tag: "Heavy-lift logistics UAV",
          status: "OPERATIONAL",
          icon: "truck",
          description:
            "A heavy lift logistics drone designed for reliable aerial delivery in defence operations and humanitarian missions.",
          specs: [
            { label: "Platform Type", value: "Heavy-lift logistics UAV" },
            { label: "Range", value: "10 km" },
          ],
          image: tile("ig-gaja"),
          imageAlt: "GAJA",
        },
      ],
    },
    {
      title: "T-SHUL",
      description:
        "Unified T-SHUL counter-UAS capability for directional jamming, tactical signal disruption, and soft-kill drone neutralization.",
      columns: 1,
      products: [
        {
          slug: "ig-t-shul-beam",
          name: "T-SHUL",
          tag: "Counter-UAS electronic warfare system",
          status: "OPERATIONAL",
          icon: "shield",
          description:
            "Unified T-SHUL counter-UAS capability for directional jamming, tactical signal disruption, and soft-kill drone neutralization.",
          specs: [
            { label: "System Type", value: "Counter-UAS jammer" },
            { label: "Role", value: "Drone neutralization" },
          ],
          image: tile("ig-t-shul-beam"),
          imageAlt: "T-SHUL",
        },
      ],
    },
  ] satisfies ProductGroup[],
};

export const platform = {
  id: "platform",
  title: "IG COMMAND PLATFORM",
  tagline: "From sensor to strike in seconds.",
  integration: "Complete integration: ISR → Precision strike → Counter-UAS → Logistics",
  backgroundImage: "/images/home/bg-platform-integration-16x9.webp",
  features: [
    {
      icon: "layers" as IconName,
      tag: "AI/ML",
      title: "Multi-Sensor Fusion",
      description:
        "Advanced algorithms combine data from RF, radar, EO/IR, and acoustic sensors for comprehensive threat detection.",
      image: "/images/home/platform-feature-fusion-3x2.webp",
    },
    {
      icon: "cpu" as IconName,
      tag: "Edge AI",
      title: "Real-Time Processing",
      description:
        "Edge computing capabilities enable instant threat assessment and automated response coordination.",
      image: "/images/home/platform-feature-autonomy-3x2.webp",
    },
    {
      icon: "lock" as IconName,
      tag: "Quantum",
      title: "Secure Communications",
      description:
        "Military-grade encryption and secure protocols ensure operational security and data integrity.",
      image: "/images/home/platform-feature-comms-3x2.webp",
    },
  ],
  flowTitle: "INTEGRATION FLOW",
  flow: [
    { icon: "eye" as IconName, title: "SENSE", subtitle: "ISR Surveillance" },
    { icon: "target" as IconName, title: "STRIKE", subtitle: "Precision Strike" },
    { icon: "shield" as IconName, title: "DEFEND", subtitle: "Counter-UAS Shield" },
    { icon: "truck" as IconName, title: "SUSTAIN", subtitle: "Logistics Resupply" },
  ],
};

export const useCases = {
  id: "use-cases",
  title: "USE CASES",
  intro:
    "From active combat operations to critical infrastructure protection, our systems adapt to diverse mission requirements.",
  scenarioLabel: "SCENARIO",
  capabilitiesLabel: "CAPABILITIES",
  items: [
    {
      icon: "crosshair" as IconName,
      title: "Combat Operations",
      description: "Integrated defence solutions for active combat scenarios",
      image: "/images/home/usecase-combat-operations-16x9.webp",
      status: "ACTIVE",
      statusColor: "bg-red-600",
      statLeft: { label: "MISSION STATUS", value: "FIELD TESTED" },
      statRight: { label: "SUCCESS RATE", value: "98.7%" },
      scenario: "Enemy armor column advancing through contested territory requires immediate response",
      capabilities: [
        "Real-time ISR and threat assessment",
        "Coordinated swarm strike operations",
        "Counter-UAS protection for friendly forces",
      ],
    },
    {
      icon: "building" as IconName,
      title: "Critical Infrastructure",
      description: "Protection of vital installations and strategic assets",
      image: "/images/home/usecase-critical-infrastructure-protection-16x9.webp",
      status: "DEPLOYED",
      statusColor: "bg-emerald-500",
      statLeft: { label: "MISSION STATUS", value: "CONTINUOUS" },
      statRight: { label: "PROTECTION", value: "24/7" },
      scenario: "Suspicious drone activity detected near power generation facility",
      capabilities: ["Layered defence architecture", "Automated threat neutralization", "Minimal disruption protocols"],
    },
  ],
  // Positions of the faint background collage, copied from the live page.
  collage: [
    { image: "/images/home/usecase-combat-operations-16x9.webp", width: "34%", height: "34%", right: "5%", bottom: "6%" },
    { image: "/images/home/usecase-combat-operations-16x9.webp", width: "30%", height: "30%", left: "6%", bottom: "20%" },
    { image: "/images/home/usecase-critical-infrastructure-protection-16x9.webp", width: "32%", height: "32%", left: "30%", top: "10%" },
    { image: "/images/home/usecase-combat-operations-16x9.webp", width: "22%", height: "22%", right: "18%", bottom: "30%" },
    { image: "/images/home/usecase-critical-infrastructure-protection-16x9.webp", width: "20%", height: "20%", left: "20%", top: "28%" },
    { image: "/images/home/usecase-critical-infrastructure-protection-16x9.webp", width: "14%", height: "14%", left: "6%", top: "8%" },
    { image: "/images/home/usecase-combat-operations-16x9.webp", width: "16%", height: "16%", right: "2%", top: "40%" },
  ] as Array<{ image: string; width: string; height: string; left?: string; right?: string; top?: string; bottom?: string }>,
};

export const sindoor = {
  id: "mission",
  title: "OPERATION SINDOOR",
  intro:
    "When innovation became duty. In a moment of national need, IG Defence’s indigenous unmanned systems were deployed with purpose, precision, and unwavering commitment to the nation.",
  backgroundImage: "/images/home/case-operation-sindoor-16x9.webp",
  flagship: {
    title: "Flagship Mission",
    description:
      "Strategic deployment of unified command systems with ISR, counter-UAS, and precision strike technologies.",
    image: "/images/home/case-operation-sindoor-16x9.webp",
    alt: "Operation Sindoor",
  },
  press: {
    title: "Press Release Image",
    caption: "Authenticated Report",
    image: "/images/home/achievement-pmo-16x9.webp",
    alt: "Press Release Document",
  },
};

export const metrics = {
  id: "metrics",
  title: "PROVEN PERFORMANCE",
  intro: "Mission-critical metrics validated through extensive operational testing and live deployment scenarios.",
  backgroundImage: "/images/home/bg-metrics-16x9.webp",
  cardBackground: "/images/home/stats-background-16x9.webp",
  primary: [
    { icon: "award" as IconName, label: "Patents Filed", value: "25+", note: "India's 1st 5G drone technology" },
    { icon: "zap" as IconName, label: "Response Time", value: "<2s", note: "Sensor to strike coordination" },
    { icon: "rocket" as IconName, label: "Flight Hours", value: "500+", note: "Operational testing completed" },
  ],
  secondary: [
    { value: "100%", label: "SYSTEM READINESS" },
    { value: "24/7", label: "OPERATIONS CAPABLE" },
    { value: "0", label: "SECURITY BREACHES" },
    { value: "15+", label: "COUNTRIES INTERESTED" },
  ],
  badges: [
    { icon: "award" as IconName, label: "iDEX Winner" },
    { icon: "star" as IconName, label: "PMO Recognition" },
    { icon: "shield" as IconName, label: "SIDM Member" },
    { icon: "globe" as IconName, label: "Defence Expo Featured" },
    { icon: "wifi" as IconName, label: "Sovereign Systems" },
    { icon: "shield" as IconName, label: "Current Portfolio" },
  ],
};

export const engage = {
  id: "contact",
  title: "ENGAGE WITH IG DEFENCE",
  intro: "Ready to discuss mission requirements? Connect with us for comprehensive briefings and deployment planning.",
  backgroundImage: "/images/home/bg-engage-cta-16x9.webp",
  tiles: [
    { icon: "users" as IconName, title: "OPERATIONAL BRIEFINGS", description: "Direct access to technical documentation and support", image: "/images/home/usecase-combat-operations-16x9.webp" },
    { icon: "file-text" as IconName, title: "TECHNICAL DOCUMENTATION", description: "Comprehensive system specifications", image: "/images/home/usecase-critical-infrastructure-protection-16x9.webp" },
    { icon: "rocket" as IconName, title: "PILOT PROGRAMS", description: "Operational testing and validation", image: "/images/home/usecase-combat-operations-16x9.webp" },
  ],
  primaryCta: { label: "CONTACT US", href: "/contact-us" },
  secondaryCta: { label: "DOWNLOAD PRODUCT PACK" },
};

export const footer = {
  tagline: site.brandLine,
  descriptor: "Indigenous defence technology solutions for modern warfare challenges.",
  contacts: [
    { label: "General Queries", value: "info@igdefence.com", href: "mailto:info@igdefence.com" },
    { label: "Career Queries", value: "careers@igdefence.com", href: "mailto:careers@igdefence.com" },
    { label: "Background Verification Queries", value: "bgv@igdefence.com", href: "mailto:bgv@igdefence.com" },
  ],
  phone: { value: "+91 99905 00337", href: "tel:+919990500337" },
  address: ["First Floor, D-23, D Block, Sector 63,", "Noida, Uttar Pradesh 201309"],
  join: {
    title: "Join Our Team",
    text: "Be part of India's defence technology revolution. We're looking for passionate individuals to build indigenous solutions for Bharat.",
    cta: { label: "APPLY NOW", href: "https://igdefence.odoo.com/jobs" },
  },
  productColumns: [
    { title: "DRONE PRODUCTS / UAV SYSTEMS", items: nav.productMenu[0].items },
    { title: "ANTI-DRONE PRODUCTS / COUNTER-UAS SYSTEMS", items: nav.productMenu[1].items },
    { title: "MISSILES & LOITERING MUNITIONS", items: nav.productMenu[2].items },
    { title: "UNMANNED GROUND VEHICLE / TACTICAL ROBOTICS", items: nav.productMenu[3].items },
  ],
  company: {
    title: "COMPANY",
    items: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Mission", href: "/our-mission" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact-us" },
    ],
  },
  resources: {
    title: "RESOURCES",
    items: [
      { label: "Use Cases", href: "/use-cases" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blog", href: "/blogs" },
      { label: "Press Room", href: "/press-room" },
    ],
  },
  social: {
    title: "CONNECT",
    items: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/igdefence", icon: "linkedin" },
      { label: "Instagram", href: "https://www.instagram.com/igdefenceindia/", icon: "instagram" },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCq1bXy57UiiFCOEKAsPBd7g", icon: "youtube" },
    ],
  },
  legal: ["© 2026 IG DEFENCE", "MADE IN INDIA"],
  motto: "SECURE.SOVEREIGN.SUPREME",
};
