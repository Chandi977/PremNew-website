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
    image: "/clients/PackagingSector.jpg",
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
    image: "/clients/RetailSector.jpg",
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
    image: "/clients/SteelSector.jpg",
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
    image: "/clients/ConstructionSector.jpg",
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
  { id: "bikano", name: "Bikano", logo: logoPath("5.png"), alt: "Bikano logo", sector: "fmcg" },
  { id: "dabur", name: "Dabur", logo: logoPath("33.png"), alt: "Dabur logo", sector: "fmcg" },
  { id: "ds-group", name: "DS Group", logo: logoPath("29.png"), alt: "DS Group logo", sector: "fmcg" },
  { id: "okaya", name: "Okaya", logo: logoPath("42.png"), alt: "Okaya logo", sector: "industrial" },
  { id: "flipkart", name: "Flipkart", logo: logoPath("2.png"), alt: "Flipkart logo", sector: "retail" },
  { id: "amazon", name: "Amazon", logo: logoPath("1.png"), alt: "Amazon logo", sector: "retail" },
  { id: "ajio", name: "AJIO", logo: logoPath("52.png"), alt: "AJIO logo", sector: "retail" },
  { id: "myntra", name: "Myntra", logo: logoPath("6.png"), alt: "Myntra logo", sector: "retail" },
  { id: "polycab", name: "Polycab", logo: logoPath("34.png"), alt: "Polycab logo", sector: "industrial" },
  { id: "haier", name: "Haier", logo: logoPath("Haier.png"), alt: "Haier logo", sector: "appliances" },
  { id: "itc", name: "ITC", logo: logoPath("11.png"), alt: "ITC logo", sector: "fmcg" },
  { id: "adani", name: "Adani", logo: logoPath("12.png"), alt: "Adani logo", sector: "industrial" },
  { id: "symphony", name: "Symphony", logo: logoPath("13.png"), alt: "Symphony logo", sector: "appliances" },
  { id: "panasonic", name: "Panasonic", logo: logoPath("14.png"), alt: "Panasonic logo", sector: "appliances" },
  { id: "hindware", name: "Hindware", logo: logoPath("10.png"), alt: "Hindware logo", sector: "industrial" },
  { id: "airtel", name: "Airtel", logo: logoPath("16.png"), alt: "Airtel logo", sector: "retail" },
  { id: "havells", name: "Havells", logo: logoPath("17.png"), alt: "Havells logo", sector: "appliances" },
  { id: "carrier", name: "Carrier", logo: logoPath("18.png"), alt: "Carrier logo", sector: "appliances" },
  { id: "pan-vilas", name: "Pan Vilas", logo: logoPath("19.png"), alt: "Pan Vilas logo", sector: "fmcg" },
  { id: "superon", name: "Superon", logo: logoPath("20.png"), alt: "Superon logo", sector: "industrial" },
  { id: "standard", name: "Standard", logo: logoPath("21.png"), alt: "Standard logo", sector: "industrial" },
  { id: "videocon", name: "Videocon", logo: logoPath("22.png"), alt: "Videocon logo", sector: "appliances" },
  { id: "samsung", name: "Samsung", logo: logoPath("23.png"), alt: "Samsung logo", sector: "appliances" },
  { id: "paytm", name: "Paytm", logo: logoPath("24.png"), alt: "Paytm logo", sector: "retail" },
  { id: "onida", name: "Onida", logo: logoPath("25.png"), alt: "Onida logo", sector: "appliances" },
  { id: "crompton", name: "Crompton", logo: logoPath("26.png"), alt: "Crompton logo", sector: "appliances" },
  { id: "luxor", name: "Luxor", logo: logoPath("27.png"), alt: "Luxor logo", sector: "retail" },
  { id: "sylvania", name: "Sylvania", logo: logoPath("28.png"), alt: "Sylvania logo", sector: "appliances" },
  { id: "wipro", name: "Wipro", logo: logoPath("4.png"), alt: "Wipro logo", sector: "appliances" },
  { id: "whirlpool", name: "Whirlpool", logo: logoPath("30.png"), alt: "Whirlpool logo", sector: "appliances" },
  { id: "oriflame", name: "Oriflame", logo: logoPath("31.png"), alt: "Oriflame logo", sector: "fmcg" },
  { id: "philips", name: "Philips", logo: logoPath("32.png"), alt: "Philips logo", sector: "appliances" },
  { id: "karbonn", name: "Karbonn", logo: logoPath("8.png"), alt: "Karbonn logo", sector: "appliances" },
  { id: "pepsi", name: "Pepsi", logo: logoPath("35.png"), alt: "Pepsi logo", sector: "fmcg" },
  { id: "micromax", name: "Micromax", logo: logoPath("36.png"), alt: "Micromax logo", sector: "appliances" },
  { id: "lg", name: "LG", logo: logoPath("9.png"), alt: "LG logo", sector: "appliances" },
  { id: "orient-electric", name: "Orient Electric", logo: logoPath("37.png"), alt: "Orient Electric logo", sector: "appliances" },
  { id: "salora", name: "Salora", logo: logoPath("38.png"), alt: "Salora logo", sector: "appliances" },
  { id: "johnson-and-johnson", name: "Johnson & Johnson", logo: logoPath("40.png"), alt: "Johnson & Johnson logo", sector: "fmcg" },
  { id: "zen", name: "Zen", logo: logoPath("41.png"), alt: "Zen logo", sector: "appliances" },
  { id: "vivo", name: "Vivo", logo: logoPath("3.png"), alt: "Vivo logo", sector: "appliances" },
  { id: "tulsi", name: "Tulsi", logo: logoPath("44.png"), alt: "Tulsi logo", sector: "fmcg" },
  { id: "vadilal", name: "Vadilal", logo: logoPath("45.png"), alt: "Vadilal logo", sector: "fmcg" },
  { id: "future-group", name: "Future Group", logo: logoPath("46.png"), alt: "Future Group logo", sector: "retail" },
  { id: "braun", name: "Braun", logo: logoPath("47.png"), alt: "Braun logo", sector: "appliances" },
  { id: "saregama", name: "Saregama", logo: logoPath("48.png"), alt: "Saregama logo", sector: "retail" },
  { id: "hero-cycles", name: "Hero Cycles", logo: logoPath("49.png"), alt: "Hero Cycles logo", sector: "industrial" },
  { id: "campus", name: "Campus", logo: logoPath("50.png"), alt: "Campus logo", sector: "retail" },
  { id: "krown-biscuits", name: "Krown Biscuits", logo: logoPath("Krown-Biscuits.jpg"), alt: "Krown Biscuits logo", sector: "fmcg" },
  { id: "pizza-hut", name: "Pizza Hut", logo: logoPath("pizza-hut.png"), alt: "Pizza Hut logo", sector: "fmcg" },
  { id: "fena", name: "Fena", logo: logoPath("Fena.png"), alt: "Fena logo", sector: "fmcg" },
  { id: "del-monte", name: "Del Monte", logo: logoPath("del-monte.png"), alt: "Del Monte logo", sector: "fmcg" },
  { id: "honda", name: "Honda", logo: logoPath("Honda.png"), alt: "Honda logo", sector: "industrial" },
  { id: "maruti-suzuki", name: "Maruti Suzuki", logo: logoPath("Maruti-Suzuki.png"), alt: "Maruti Suzuki logo", sector: "industrial" },
  { id: "india-gate", name: "India Gate", logo: logoPath("India-Gate.png"), alt: "India Gate logo", sector: "fmcg" },
  { id: "catch", name: "Catch", logo: logoPath("catch.png"), alt: "Catch logo", sector: "fmcg" },
  { id: "healthkart", name: "HealthKart", logo: logoPath("healthkart.png"), alt: "HealthKart logo", sector: "fmcg" },
  { id: "godrej", name: "Godrej", logo: logoPath("godrej.png"), alt: "Godrej logo", sector: "appliances" },
  { id: "adidas", name: "Adidas", logo: logoPath("adidas.png"), alt: "Adidas logo", sector: "retail" },
  { id: "rajnigandha", name: "Rajnigandha", logo: logoPath("rajnigandha.png"), alt: "Rajnigandha logo", sector: "fmcg" },
  { id: "sri-sri", name: "Sri Sri", logo: logoPath("sri-sri.png"), alt: "Sri Sri logo", sector: "fmcg" },
  { id: "grofers", name: "Grofers", logo: logoPath("grofers.png"), alt: "Grofers logo", sector: "retail" },
  { id: "kent", name: "Kent", logo: logoPath("kent.png"), alt: "Kent logo", sector: "appliances" },
  { id: "lotte-choco-pie", name: "Lotte Choco Pie", logo: logoPath("lotte-choco-pie.png"), alt: "Lotte Choco Pie logo", sector: "fmcg" },
  { id: "muscleblaze", name: "MuscleBlaze", logo: logoPath("muscle-blaze.png"), alt: "MuscleBlaze logo", sector: "fmcg" },
  { id: "dabur-hommade", name: "Dabur Hommade", logo: logoPath("dabur-homemade-3.jpg"), alt: "Dabur Hommade logo", sector: "fmcg" },
  { id: "zepto", name: "Zepto", logo: logoPath("zepto.png"), alt: "Zepto logo", sector: "retail" },
  { id: "kakaji", name: "Kakaji", logo: logoPath("kakaji.png"), alt: "Kakaji logo", sector: "fmcg" },
  { id: "snapdeal", name: "Snapdeal", logo: logoPath("snapdeal.png"), alt: "Snapdeal logo", sector: "retail" },
  { id: "reckitt", name: "Reckitt", logo: logoPath("Reckitt.png"), alt: "Reckitt logo", sector: "fmcg" },
  { id: "eastman", name: "Eastman", logo: logoPath("eastman.png"), alt: "Eastman logo", sector: "industrial" },
  { id: "wingreens", name: "Wingreens", logo: logoPath("wingreen.png"), alt: "Wingreens logo", sector: "fmcg" },
  { id: "masterchow", name: "MasterChow", logo: logoPath("masterchow.png"), alt: "MasterChow logo", sector: "fmcg" },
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
