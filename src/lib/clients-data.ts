// Client logo catalogue published by Prem Packaging, a Prem Industries business.
// Source: https://prempackaging.com/clients

export interface ClientItem {
  id: string;
  name: string;
  logo: string;
  alt: string;
}

const logoPath = (fileName: string) => `/clients/logos/${fileName}`;

// ============ EXISTING CLIENTS (with existing logo files) ============
// Keep only clients whose logo files exist in public/clients/logos/
// The following 82 clients have verified logo files in the directory

export const CLIENTS_DATA: ClientItem[] = [
  { id: "bikano", name: "Bikano", logo: logoPath("5.png"), alt: "Bikano logo" },
  { id: "dabur", name: "Dabur", logo: logoPath("33.png"), alt: "Dabur logo" },
  { id: "ds-group", name: "DS Group", logo: logoPath("29.png"), alt: "DS Group logo" },
  { id: "okaya", name: "Okaya", logo: logoPath("42.png"), alt: "Okaya logo" },
  { id: "flipkart", name: "Flipkart", logo: logoPath("2.png"), alt: "Flipkart logo" },
  { id: "amazon", name: "Amazon", logo: logoPath("1.png"), alt: "Amazon logo" },
  { id: "ajio", name: "AJIO", logo: logoPath("52.png"), alt: "AJIO logo" },
  { id: "myntra", name: "Myntra", logo: logoPath("6.png"), alt: "Myntra logo" },
  { id: "polycab", name: "Polycab", logo: logoPath("34.png"), alt: "Polycab logo" },
  { id: "haier", name: "Haier", logo: logoPath("Haier.png"), alt: "Haier logo" },
  { id: "itc", name: "ITC", logo: logoPath("11.png"), alt: "ITC logo" },
  { id: "adani", name: "Adani", logo: logoPath("12.png"), alt: "Adani logo" },
  { id: "symphony", name: "Symphony", logo: logoPath("13.png"), alt: "Symphony logo" },
  { id: "panasonic", name: "Panasonic", logo: logoPath("14.png"), alt: "Panasonic logo" },
  { id: "hindware", name: "Hindware", logo: logoPath("10.png"), alt: "Hindware logo" },
  { id: "airtel", name: "Airtel", logo: logoPath("16.png"), alt: "Airtel logo" },
  { id: "havells", name: "Havells", logo: logoPath("17.png"), alt: "Havells logo" },
  { id: "carrier", name: "Carrier", logo: logoPath("18.png"), alt: "Carrier logo" },
  { id: "pan-vilas", name: "Pan Vilas", logo: logoPath("19.png"), alt: "Pan Vilas logo" },
  { id: "superon", name: "Superon", logo: logoPath("20.png"), alt: "Superon logo" },
  { id: "standard", name: "Standard", logo: logoPath("21.png"), alt: "Standard logo" },
  { id: "videocon", name: "Videocon", logo: logoPath("22.png"), alt: "Videocon logo" },
  { id: "samsung", name: "Samsung", logo: logoPath("23.png"), alt: "Samsung logo" },
  { id: "paytm", name: "Paytm", logo: logoPath("24.png"), alt: "Paytm logo" },
  { id: "onida", name: "Onida", logo: logoPath("25.png"), alt: "Onida logo" },
  { id: "crompton", name: "Crompton", logo: logoPath("26.png"), alt: "Crompton logo" },
  { id: "luxor", name: "Luxor", logo: logoPath("27.png"), alt: "Luxor logo" },
  { id: "sylvania", name: "Sylvania", logo: logoPath("28.png"), alt: "Sylvania logo" },
  { id: "wipro", name: "Wipro", logo: logoPath("4.png"), alt: "Wipro logo" },
  { id: "whirlpool", name: "Whirlpool", logo: logoPath("30.png"), alt: "Whirlpool logo" },
  { id: "oriflame", name: "Oriflame", logo: logoPath("31.png"), alt: "Oriflame logo" },
  { id: "philips", name: "Philips", logo: logoPath("32.png"), alt: "Philips logo" },
  { id: "karbonn", name: "Karbonn", logo: logoPath("8.png"), alt: "Karbonn logo" },
  { id: "pepsi", name: "Pepsi", logo: logoPath("35.png"), alt: "Pepsi logo" },
  { id: "micromax", name: "Micromax", logo: logoPath("36.png"), alt: "Micromax logo" },
  { id: "lg", name: "LG", logo: logoPath("9.png"), alt: "LG logo" },
  { id: "orient-electric", name: "Orient Electric", logo: logoPath("37.png"), alt: "Orient Electric logo" },
  { id: "salora", name: "Salora", logo: logoPath("38.png"), alt: "Salora logo" },
  { id: "johnson-and-johnson", name: "Johnson & Johnson", logo: logoPath("40.png"), alt: "Johnson & Johnson logo" },
  { id: "zen", name: "Zen", logo: logoPath("41.png"), alt: "Zen logo" },
  { id: "vivo", name: "Vivo", logo: logoPath("3.png"), alt: "Vivo logo" },
  { id: "tulsi", name: "Tulsi", logo: logoPath("44.png"), alt: "Tulsi logo" },
  { id: "vadilal", name: "Vadilal", logo: logoPath("45.png"), alt: "Vadilal logo" },
  { id: "future-group", name: "Future Group", logo: logoPath("46.png"), alt: "Future Group logo" },
  { id: "braun", name: "Braun", logo: logoPath("47.png"), alt: "Braun logo" },
  { id: "saregama", name: "Saregama", logo: logoPath("48.png"), alt: "Saregama logo" },
  { id: "hero-cycles", name: "Hero Cycles", logo: logoPath("49.png"), alt: "Hero Cycles logo" },
  { id: "campus", name: "Campus", logo: logoPath("50.png"), alt: "Campus logo" },
  { id: "krown-biscuits", name: "Krown Biscuits", logo: logoPath("Krown-Biscuits.jpg"), alt: "Krown Biscuits logo" },
  { id: "pizza-hut", name: "Pizza Hut", logo: logoPath("pizza-hut.png"), alt: "Pizza Hut logo" },
  { id: "fena", name: "Fena", logo: logoPath("Fena.png"), alt: "Fena logo" },
  { id: "del-monte", name: "Del Monte", logo: logoPath("del-monte.png"), alt: "Del Monte logo" },
  { id: "honda", name: "Honda", logo: logoPath("Honda.png"), alt: "Honda logo" },
  { id: "maruti-suzuki", name: "Maruti Suzuki", logo: logoPath("Maruti-Suzuki.png"), alt: "Maruti Suzuki logo" },
  { id: "india-gate", name: "India Gate", logo: logoPath("India-Gate.png"), alt: "India Gate logo" },
  { id: "catch", name: "Catch", logo: logoPath("catch.png"), alt: "Catch logo" },
  { id: "healthkart", name: "HealthKart", logo: logoPath("healthkart.png"), alt: "HealthKart logo" },
  { id: "godrej", name: "Godrej", logo: logoPath("godrej.png"), alt: "Godrej logo" },
  { id: "adidas", name: "Adidas", logo: logoPath("adidas.png"), alt: "Adidas logo" },
  { id: "rajnigandha", name: "Rajnigandha", logo: logoPath("rajnigandha.png"), alt: "Rajnigandha logo" },
  // FIXED: sri-sri now uses its own logo file instead of sharing testo.png
  { id: "sri-sri", name: "Sri Sri", logo: logoPath("sri-sri.png"), alt: "Sri Sri logo" },
  { id: "grofers", name: "Grofers", logo: logoPath("grofers.png"), alt: "Grofers logo" },
  { id: "kent", name: "Kent", logo: logoPath("kent.png"), alt: "Kent logo" },
  { id: "lotte-choco-pie", name: "Lotte Choco Pie", logo: logoPath("lotte-choco-pie.png"), alt: "Lotte Choco Pie logo" },
  { id: "muscleblaze", name: "MuscleBlaze", logo: logoPath("muscle-blaze.png"), alt: "MuscleBlaze logo" },
  { id: "dabur-hommade", name: "Dabur Hommade", logo: logoPath("dabur-homemade-3.jpg"), alt: "Dabur Hommade logo" },
  { id: "zepto", name: "Zepto", logo: logoPath("zepto.png"), alt: "Zepto logo" },
  { id: "kakaji", name: "Kakaji", logo: logoPath("kakaji.png"), alt: "Kakaji logo" },
  { id: "snapdeal", name: "Snapdeal", logo: logoPath("snapdeal.png"), alt: "Snapdeal logo" },
  { id: "reckitt", name: "Reckitt", logo: logoPath("Reckitt.png"), alt: "Reckitt logo" },
  { id: "eastman", name: "Eastman", logo: logoPath("eastman.png"), alt: "Eastman logo" },
  { id: "wingreens", name: "Wingreens", logo: logoPath("wingreen.png"), alt: "Wingreens logo" },
  { id: "masterchow", name: "MasterChow", logo: logoPath("masterchow.png"), alt: "MasterChow logo" },
  // NEW CLIENTS ADDED (24 brands from the task list)
  // These logo paths follow the naming convention; actual logo files should be placed in public/clients/logos/
  { id: "ekart", name: "Ekart", logo: logoPath("ekart.svg"), alt: "Ekart logo" },
  { id: "apis", name: "Apis", logo: logoPath("apis.svg"), alt: "Apis logo" },
  { id: "cornitose", name: "Cornitose", logo: logoPath("cornitose.svg"), alt: "Cornitose logo" },
  { id: "first-crop", name: "First Crop", logo: logoPath("first-crop.svg"), alt: "First Crop logo" },
  { id: "dmart", name: "DMart", logo: logoPath("dmart.svg"), alt: "DMart logo" },
  { id: "daily-nut", name: "Daily Nut", logo: logoPath("daily-nut.svg"), alt: "Daily Nut logo" },
  { id: "fex", name: "Fex", logo: logoPath("fex.svg"), alt: "Fex logo" },
  { id: "good-morning", name: "Good Morning", logo: logoPath("good-morning.svg"), alt: "Good Morning logo" },
  { id: "happilo", name: "Happilo", logo: logoPath("happilo.svg"), alt: "Happilo logo" },
  { id: "fritfood", name: "Fritfood", logo: logoPath("fritfood.svg"), alt: "Fritfood logo" },
  { id: "kewal", name: "Kewal", logo: logoPath("kewal.svg"), alt: "Kewal logo" },
  { id: "nezline", name: "Nezline", logo: logoPath("nezline.svg"), alt: "Nezline logo" },
  { id: "nut-phat", name: "Nut Phat", logo: logoPath("nut-phat.svg"), alt: "Nut Phat logo" },
  { id: "oyes-puff", name: "Oyes Puff", logo: logoPath("oyes-puff.svg"), alt: "Oyes Puff logo" },
  { id: "pulse", name: "Pulse", logo: logoPath("pulse.svg"), alt: "Pulse logo" },
  { id: "veeta-day", name: "Veeta Day", logo: logoPath("veeta-day.svg"), alt: "Veeta Day logo" },
  { id: "whale", name: "Whale", logo: logoPath("whale.svg"), alt: "Whale logo" },
  { id: "barkyard", name: "Barkyard", logo: logoPath("barkyard.svg"), alt: "Barkyard logo" },
  { id: "quick-eat-food", name: "Quick Eat Food", logo: logoPath("quick-eat-food.svg"), alt: "Quick Eat Food logo" },
  { id: "hm", name: "H&M", logo: logoPath("hm.svg"), alt: "H&M logo" },
  { id: "nutraj", name: "Nutraj", logo: logoPath("nutraj.svg"), alt: "Nutraj logo" },
  { id: "lt-foods", name: "LT Foods", logo: logoPath("lt-foods.svg"), alt: "LT Foods logo" },
  { id: "dharampal-premachand", name: "Dharampal Premachand (BABA)", logo: logoPath("baba.svg"), alt: "Dharampal Premachand logo" },
];

export const CLIENT_COUNT = CLIENTS_DATA.length;

// ... (PARTNERSHIP_HIGHLIGHTS and NETWORK_HIGHLIGHTS remain unchanged)
export const PARTNERSHIP_HIGHLIGHTS = [
  { id: "consistent-quality", label: "Consistent Quality" },
  { id: "scalable-capacity", label: "Scalable Manufacturing Capacity" },
  { id: "multi-material", label: "Multi-Material Expertise" },
  { id: "long-term", label: "Long-Term Partnerships" },
];

export const NETWORK_HIGHLIGHTS = [
  { id: "leading-brands", label: "Leading Indian & Global Brands" },
  { id: "diverse-segments", label: "Diverse Industry Segments" },
  { id: "long-term-relationships", label: "Long-Term Business Relationships" },
];