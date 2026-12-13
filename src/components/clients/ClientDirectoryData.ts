// Client logo catalogue published by Prem Industries.

export type ClientSectorId =
  | "fmcg"
  | "retail"
  | "appliances"
  | "industrial";

export interface ClientItem {
  id: string;
  name: string;
  logo: string;
  alt: string;
  sector: ClientSectorId;
}

export interface ClientSectorMeta {
  id: "all" | ClientSectorId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface SectorShowcaseItem {
  id: ClientSectorId;
  title: string;
  summary: string;
  highlightFact: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  featuredClientIds: string[];
}

export const SECTOR_SHOWCASES: SectorShowcaseItem[] = [
  {
    id: "fmcg",
    title: "FMCG & Food",
    summary:
      "Continuous packaging supply since our first client Dabur India in 1977.",
    highlightFact: "Since 1977",
    image: "/clients/PackagingSector.webp",
    imageAlt: "Prem Industries packaging manufacturing for FMCG and food brands",
    capabilities: [
      "Corrugated & Offset Cartons",
      "Flexible Laminates & Pouches",
      "Retort & Moisture-Barrier Packaging",
    ],
    featuredClientIds: ["dabur", "ds-group", "itc", "bikano", "pepsi", "reckitt"],
  },
  {
    id: "retail",
    title: "E-Commerce & Retail",
    summary:
      "Fulfilment mailers, transit cartons and seasonal scale for national marketplaces.",
    highlightFact: "Pan-India Retail",
    image: "/clients/RetailSector.webp",
    imageAlt: "Prem Industries packaging solutions for retail and e-commerce",
    capabilities: [
      "Corrugated & Paper Mailer Bags",
      "Tamper-Evident Security Packaging",
      "High-Volume Fulfilment Supply",
    ],
    featuredClientIds: ["amazon", "flipkart", "myntra", "ajio", "zepto", "adidas"],
  },
  {
    id: "appliances",
    title: "Appliances & Electronics",
    summary:
      "Injection-moulded components, sheet metal assemblies and protective cartons.",
    highlightFact: "OEM Programs",
    image: "/clients/SteelSector.webp",
    imageAlt: "Prem Industries steel and OEM manufacturing for appliance brands",
    capabilities: [
      "Precision Injection Moulding",
      "Appliance Sheet Metal Assemblies",
      "Heavy-Duty Protective Cartons",
    ],
    featuredClientIds: ["haier", "samsung", "panasonic", "havells", "whirlpool", "lg"],
  },
  {
    id: "industrial",
    title: "Industrial & Automotive",
    summary:
      "Coil processing, press-shop fabrication and heavy industrial component supply.",
    highlightFact: "Heavy Engineering",
    image: "/clients/ConstructionSector.webp",
    imageAlt: "Prem Industries industrial and automotive manufacturing sector",
    capabilities: [
      "Coil Slitting, CTL & Shearing",
      "Precision Sheet Metal Fabrication",
      "Industrial Contract Manufacturing",
    ],
    featuredClientIds: ["maruti-suzuki", "honda", "polycab", "adani", "hero-cycles", "okaya"],
  },
];

export const MARQUEE_CLIENT_IDS = [
  "dabur",
  "amazon",
  "flipkart",
  "haier",
  "samsung",
  "maruti-suzuki",
  "honda",
  "itc",
  "havells",
  "panasonic",
  "whirlpool",
  "godrej",
  "pepsi",
  "polycab",
  "ds-group",
  "lg",
];

export const CLIENT_SECTORS: ClientSectorMeta[] = [
  {
    id: "all",
    label: "All Sectors",
    shortLabel: "All",
    description:
      "Verified Indian and global brands partnering with Prem Industries across packaging, injection moulding, sheet metal and steel processing.",
  },
  {
    id: "fmcg",
    label: "FMCG & Food",
    shortLabel: "FMCG & Food",
    description:
      "High-volume repeat supply programs for leading food, beverage, personal care and consumer goods brands.",
  },
  {
    id: "retail",
    label: "E-Commerce & Retail",
    shortLabel: "E-Commerce & Retail",
    description:
      "Fulfilment packaging, protective logistics and retail supply partnerships for India's largest marketplaces and consumer brands.",
  },
  {
    id: "appliances",
    label: "Appliances & Electronics",
    shortLabel: "Appliances & Electronics",
    description:
      "Precision injection-moulded housings, sheet metal assemblies and protective packaging for OEM appliance and electronics leaders.",
  },
  {
    id: "industrial",
    label: "Industrial & Automotive",
    shortLabel: "Industrial & Auto",
    description:
      "Heavy-duty components, steel processing and industrial packaging for automotive, electrical and infrastructure manufacturers.",
  },
];

const logoPath = (fileName: string) => `/clients/logos/${fileName}`;

// ============ EXISTING CLIENTS (with existing logo files) ============
// Keep only clients whose logo files exist in public/clients/logos/
// The following 73 clients have verified logo files in the directory

export const CLIENTS_DATA: ClientItem[] = [
  { id: "bikano", name: "Bikano", logo: logoPath("5.webp"), alt: "Bikano logo", sector: "fmcg" },
  { id: "dabur", name: "Dabur", logo: logoPath("33.webp"), alt: "Dabur logo", sector: "fmcg" },
  { id: "ds-group", name: "DS Group", logo: logoPath("29.webp"), alt: "DS Group logo", sector: "fmcg" },
  { id: "okaya", name: "Okaya", logo: logoPath("42.webp"), alt: "Okaya logo", sector: "industrial" },
  { id: "flipkart", name: "Flipkart", logo: logoPath("2.webp"), alt: "Flipkart logo", sector: "retail" },
  { id: "amazon", name: "Amazon", logo: logoPath("1.webp"), alt: "Amazon logo", sector: "retail" },
  { id: "ajio", name: "AJIO", logo: logoPath("52.webp"), alt: "AJIO logo", sector: "retail" },
  { id: "myntra", name: "Myntra", logo: logoPath("6.webp"), alt: "Myntra logo", sector: "retail" },
  { id: "polycab", name: "Polycab", logo: logoPath("34.webp"), alt: "Polycab logo", sector: "industrial" },
  { id: "haier", name: "Haier", logo: logoPath("Haier.webp"), alt: "Haier logo", sector: "appliances" },
  { id: "itc", name: "ITC", logo: logoPath("11.webp"), alt: "ITC logo", sector: "fmcg" },
  { id: "adani", name: "Adani", logo: logoPath("12.webp"), alt: "Adani logo", sector: "industrial" },
  { id: "symphony", name: "Symphony", logo: logoPath("13.webp"), alt: "Symphony logo", sector: "appliances" },
  { id: "panasonic", name: "Panasonic", logo: logoPath("14.webp"), alt: "Panasonic logo", sector: "appliances" },
  { id: "hindware", name: "Hindware", logo: logoPath("10.webp"), alt: "Hindware logo", sector: "industrial" },
  { id: "airtel", name: "Airtel", logo: logoPath("16.webp"), alt: "Airtel logo", sector: "retail" },
  { id: "havells", name: "Havells", logo: logoPath("17.webp"), alt: "Havells logo", sector: "appliances" },
  { id: "carrier", name: "Carrier", logo: logoPath("18.webp"), alt: "Carrier logo", sector: "appliances" },
  { id: "pan-vilas", name: "Pan Vilas", logo: logoPath("19.webp"), alt: "Pan Vilas logo", sector: "fmcg" },
  { id: "superon", name: "Superon", logo: logoPath("20.webp"), alt: "Superon logo", sector: "industrial" },
  { id: "standard", name: "Standard", logo: logoPath("21.webp"), alt: "Standard logo", sector: "industrial" },
  { id: "videocon", name: "Videocon", logo: logoPath("22.webp"), alt: "Videocon logo", sector: "appliances" },
  { id: "samsung", name: "Samsung", logo: logoPath("23.webp"), alt: "Samsung logo", sector: "appliances" },
  { id: "paytm", name: "Paytm", logo: logoPath("24.webp"), alt: "Paytm logo", sector: "retail" },
  { id: "onida", name: "Onida", logo: logoPath("25.webp"), alt: "Onida logo", sector: "appliances" },
  { id: "crompton", name: "Crompton", logo: logoPath("26.webp"), alt: "Crompton logo", sector: "appliances" },
  { id: "luxor", name: "Luxor", logo: logoPath("27.webp"), alt: "Luxor logo", sector: "retail" },
  { id: "sylvania", name: "Sylvania", logo: logoPath("28.webp"), alt: "Sylvania logo", sector: "appliances" },
  { id: "wipro", name: "Wipro", logo: logoPath("4.webp"), alt: "Wipro logo", sector: "appliances" },
  { id: "whirlpool", name: "Whirlpool", logo: logoPath("30.webp"), alt: "Whirlpool logo", sector: "appliances" },
  { id: "oriflame", name: "Oriflame", logo: logoPath("31.webp"), alt: "Oriflame logo", sector: "fmcg" },
  { id: "philips", name: "Philips", logo: logoPath("32.webp"), alt: "Philips logo", sector: "appliances" },
  { id: "karbonn", name: "Karbonn", logo: logoPath("8.webp"), alt: "Karbonn logo", sector: "appliances" },
  { id: "pepsi", name: "Pepsi", logo: logoPath("35.webp"), alt: "Pepsi logo", sector: "fmcg" },
  { id: "micromax", name: "Micromax", logo: logoPath("36.webp"), alt: "Micromax logo", sector: "appliances" },
  { id: "lg", name: "LG", logo: logoPath("9.webp"), alt: "LG logo", sector: "appliances" },
  { id: "orient-electric", name: "Orient Electric", logo: logoPath("37.webp"), alt: "Orient Electric logo", sector: "appliances" },
  { id: "salora", name: "Salora", logo: logoPath("38.webp"), alt: "Salora logo", sector: "appliances" },
  { id: "johnson-and-johnson", name: "Johnson & Johnson", logo: logoPath("40.webp"), alt: "Johnson & Johnson logo", sector: "fmcg" },
  { id: "zen", name: "Zen", logo: logoPath("41.webp"), alt: "Zen logo", sector: "appliances" },
  { id: "vivo", name: "Vivo", logo: logoPath("3.webp"), alt: "Vivo logo", sector: "appliances" },
  { id: "tulsi", name: "Tulsi", logo: logoPath("44.webp"), alt: "Tulsi logo", sector: "fmcg" },
  { id: "vadilal", name: "Vadilal", logo: logoPath("45.webp"), alt: "Vadilal logo", sector: "fmcg" },
  { id: "future-group", name: "Future Group", logo: logoPath("46.webp"), alt: "Future Group logo", sector: "retail" },
  { id: "braun", name: "Braun", logo: logoPath("47.webp"), alt: "Braun logo", sector: "appliances" },
  { id: "saregama", name: "Saregama", logo: logoPath("48.webp"), alt: "Saregama logo", sector: "retail" },
  { id: "hero-cycles", name: "Hero Cycles", logo: logoPath("49.webp"), alt: "Hero Cycles logo", sector: "industrial" },
  { id: "campus", name: "Campus", logo: logoPath("50.webp"), alt: "Campus logo", sector: "retail" },
  { id: "krown-biscuits", name: "Krown Biscuits", logo: logoPath("Krown-Biscuits.webp"), alt: "Krown Biscuits logo", sector: "fmcg" },
  { id: "pizza-hut", name: "Pizza Hut", logo: logoPath("pizza-hut.webp"), alt: "Pizza Hut logo", sector: "fmcg" },
  { id: "fena", name: "Fena", logo: logoPath("Fena.webp"), alt: "Fena logo", sector: "fmcg" },
  { id: "del-monte", name: "Del Monte", logo: logoPath("del-monte.webp"), alt: "Del Monte logo", sector: "fmcg" },
  { id: "honda", name: "Honda", logo: logoPath("Honda.webp"), alt: "Honda logo", sector: "industrial" },
  { id: "maruti-suzuki", name: "Maruti Suzuki", logo: logoPath("Maruti-Suzuki.webp"), alt: "Maruti Suzuki logo", sector: "industrial" },
  { id: "india-gate", name: "India Gate", logo: logoPath("India-Gate.webp"), alt: "India Gate logo", sector: "fmcg" },
  { id: "catch", name: "Catch", logo: logoPath("catch.webp"), alt: "Catch logo", sector: "fmcg" },
  { id: "healthkart", name: "HealthKart", logo: logoPath("healthkart.webp"), alt: "HealthKart logo", sector: "fmcg" },
  { id: "godrej", name: "Godrej", logo: logoPath("godrej.webp"), alt: "Godrej logo", sector: "appliances" },
  { id: "adidas", name: "Adidas", logo: logoPath("adidas.webp"), alt: "Adidas logo", sector: "retail" },
  { id: "rajnigandha", name: "Rajnigandha", logo: logoPath("rajnigandha.webp"), alt: "Rajnigandha logo", sector: "fmcg" },
  { id: "sri-sri", name: "Sri Sri", logo: logoPath("sri-sri.webp"), alt: "Sri Sri logo", sector: "fmcg" },
  { id: "grofers", name: "Grofers", logo: logoPath("grofers.webp"), alt: "Grofers logo", sector: "retail" },
  { id: "kent", name: "Kent", logo: logoPath("kent.webp"), alt: "Kent logo", sector: "appliances" },
  { id: "lotte-choco-pie", name: "Lotte Choco Pie", logo: logoPath("lotte-choco-pie.webp"), alt: "Lotte Choco Pie logo", sector: "fmcg" },
  { id: "muscleblaze", name: "MuscleBlaze", logo: logoPath("muscle-blaze.webp"), alt: "MuscleBlaze logo", sector: "fmcg" },
  { id: "dabur-hommade", name: "Dabur Hommade", logo: logoPath("dabur-homemade-3.webp"), alt: "Dabur Hommade logo", sector: "fmcg" },
  { id: "zepto", name: "Zepto", logo: logoPath("zepto.webp"), alt: "Zepto logo", sector: "retail" },
  { id: "kakaji", name: "Kakaji", logo: logoPath("kakaji.webp"), alt: "Kakaji logo", sector: "fmcg" },
  { id: "snapdeal", name: "Snapdeal", logo: logoPath("snapdeal.webp"), alt: "Snapdeal logo", sector: "retail" },
  { id: "reckitt", name: "Reckitt", logo: logoPath("Reckitt.webp"), alt: "Reckitt logo", sector: "fmcg" },
  { id: "eastman", name: "Eastman", logo: logoPath("eastman.webp"), alt: "Eastman logo", sector: "industrial" },
  { id: "wingreens", name: "Wingreens", logo: logoPath("wingreen.webp"), alt: "Wingreens logo", sector: "fmcg" },
  { id: "masterchow", name: "MasterChow", logo: logoPath("masterchow.webp"), alt: "MasterChow logo", sector: "fmcg" },
];

export const CLIENT_COUNT = CLIENTS_DATA.length;

export interface PartnershipHighlight {
  id: string;
  label: string;
  detail: string;
}

export const PARTNERSHIP_HIGHLIGHTS: PartnershipHighlight[] = [
  {
    id: "consistent-quality",
    label: "Consistent Quality",
    detail:
      "Process-controlled inspection and batch traceability across packaging, plastics and metal lines.",
  },
  {
    id: "scalable-capacity",
    label: "Scalable Manufacturing Capacity",
    detail:
      "Multi-plant infrastructure in Delhi NCR engineered for sustained high-volume and seasonal OEM schedules.",
  },
  {
    id: "multi-material",
    label: "Multi-Material Expertise",
    detail:
      "Integrated capabilities spanning corrugated & flexible packaging, injection moulding and precision sheet metal.",
  },
  {
    id: "long-term",
    label: "Long-Term Partnerships",
    detail:
      "Decades-long supply relationships anchored since our first account with Dabur India in 1977.",
  },
];

export interface NetworkHighlight {
  id: string;
  label: string;
  detail: string;
}

export const NETWORK_HIGHLIGHTS: NetworkHighlight[] = [
  {
    id: "leading-brands",
    label: "Leading Indian & Global Brands",
    detail:
      "Trusted by enterprise procurement teams across FMCG, e-commerce, appliances and automotive.",
  },
  {
    id: "diverse-segments",
    label: "Diverse Industry Segments",
    detail:
      "Supporting multi-category OEM programs with dedicated tooling, packaging and component supply.",
  },
  {
    id: "long-term-relationships",
    label: "Long-Term Business Relationships",
    detail:
      "Built on on-time delivery, technical responsiveness and transparent manufacturing execution.",
  },
];
