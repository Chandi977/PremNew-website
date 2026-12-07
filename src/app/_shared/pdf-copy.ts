import pdf from "@/app/_shared/content/prem-pdf-content.json";

// Runtime-facing view of the canonical PDF extract. Generation scripts read the
// JSON directly; UI components import these values so marketing copy stays in
// one place.
export const pdfCopy = {
  name: pdf.company.name,
  established: pdf.company.established,
  disciplines: pdf.company.disciplines,
  intro: pdf.company.intro,
  about: pdf.company.about,
  history: pdf.company.history,
  mission: pdf.company.mission,
  vision: pdf.company.vision,
  values: pdf.company.values,
  usps: pdf.company.usps,
  qualityPolicies: pdf.company.qualityPolicies,
  timeline: pdf.company.timeline,
  divisions: pdf.divisions,
  equipment: pdf.equipment,
  products: pdf.products,
  // Additional product categories from prempackaging.com
  allProducts: [
    {
      slug: "corrugated-boxes",
      name: "Corrugated Boxes",
    },
    {
      slug: "offset-printed-cartons-folding-cartons",
      name: "Offset Printed Cartons / Folding Cartons",
    },
    {
      slug: "flexible-laminates-pouches",
      name: "Flexible Laminates & Pouches",
    },
    {
      slug: "retort-packaging",
      name: "Retort Packaging",
    },
    {
      slug: "rigid-boxes",
      name: "Luxury Rigid Boxes",
    },
    {
      slug: "paper-mailer-bags",
      name: "Paper Mailer Bags",
    },
    {
      slug: "2-ply-corrugated-mailer-bags",
      name: "2 Ply Corrugated Mailer Bags",
    },
    {
      slug: "packpro-tapes",
      name: "PackPro™ Tapes",
    },
    {
      slug: "wetboxtech",
      name: "WetBoxTech™",
    },
    {
      slug: "flexpand",
      name: "Flexpand™",
    },
    {
      slug: "rollabel-labels",
      name: "Rollabel™ Labels",
    },
    {
      slug: "packpro-honeycomb-wrapper",
      name: "PackPro™ HoneyComb Food Wrapping Papers",
    },
    {
      slug: "packpro-carry-handle-tapes",
      name: "PackPro™ Carry Handle Tapes",
    },
    {
      slug: "peel-and-seal-bags",
      name: "Peel and Seal Bags",
    },
    {
      slug: "void-tapes",
      name: "Void Tapes",
    },
    {
      slug: "security-bags",
      name: "Security Bags",
    },
    {
      slug: "returnable-poly-mailers",
      name: "Returnable Poly Mailers",
    },
    {
      slug: "m-folders",
      name: "M-Folders",
    },
    {
      slug: "paper-bubble-bags",
      name: "Paper Bubble Bags",
    },
    {
      slug: "bubble-pouch",
      name: "Bubble Pouch",
    },
    {
      slug: "heattech-box",
      name: "HeatTech Box",
    },
    {
      slug: "variable-depth-boxes",
      name: "Variable Depth Boxes",
    },
    {
      slug: "buy-back-boxes",
      name: "Buy Back Boxes",
    },
    {
      slug: "child-resistant-pouches",
      name: "Child Resistant Pouches",
    },
    {
      slug: "paper-cups-and-plates",
      name: "Paper Cups and Plates",
    },
  ],
  researchAndDevelopment: pdf.capabilities.researchAndDevelopment,
  flexiblePackagingApproach: pdf.capabilities.flexiblePackagingApproach,
  flexiblePackagingMaterials: pdf.capabilities.flexiblePackagingMaterials,
  flexibleFilmProperties: pdf.capabilities.flexibleFilmProperties,
  flexibleInHouseProcesses: pdf.capabilities.flexibleInHouseProcesses,
  cartonDesignApproach: pdf.capabilities.cartonDesignApproach,
  cartonDesignExpertise: pdf.capabilities.cartonDesignExpertise,
  cartonDesignCapabilities: pdf.capabilities.cartonDesignCapabilities,
  cartonPrepress: pdf.capabilities.cartonPrepress,
  cartonTestingCenters: pdf.capabilities.cartonTestingCenters,
  printEnhancementsIntro: pdf.capabilities.printEnhancementsIntro,
  printEnhancementOptions: pdf.capabilities.printEnhancementOptions,
  lithoLamination: pdf.capabilities.lithoLamination,
  eFluteBoxes: pdf.capabilities.eFluteBoxes,
  corrugatedSolutions: pdf.capabilities.corrugatedSolutions,
  rigidBoxConstruction: pdf.capabilities.rigidBoxConstruction,
  digitalSampleMaking: pdf.capabilities.digitalSampleMaking,
  quality: pdf.capabilities.quality,
  sustainability: pdf.capabilities.sustainability,
  greenInitiative: pdf.capabilities.greenInitiative,
  futurePlans: pdf.company.futurePlans,
  infrastructure: pdf.capabilities.infrastructure,
  trading: pdf.capabilities.trading,
  currentTradingProducts: pdf.capabilities.currentTradingProducts,
  coilProcessingMaterials: [
    "PPGI coil and colour-coated sheet",
    "Galvanized (GP) sheets and coils",
    "Galvanized corrugated (GC) sheets",
    "GPSP sheets",
    "CR sheets",
    "Hot rolled coil",
  ],
  coilProcessingServices: [
    "Coil Slitting",
    "Cut-to-Length",
    "Shearing",
    "Press Shop",
    "Welding & Fabrication",
    "Tool Room",
    "PVC Lamination",
  ],
  sheetMetalComponentTypes: [
    "Precision-engineered sheet metal components",
    "Press shop components",
    "Welded assemblies",
    "Tool room components",
  ],
  coilProcessingCapabilities: [
    "Belt Bridle System — controlled tension and surface-conscious material handling",
    "Automatic Scrap Winder — coordinates scrap winding with the slitting operation",
    "Recoiler with Build Tension — hydraulic control for tight, consistent rewinding",
    "Slitter Exchange Stand — motorised configuration for knife and spacer changes",
    "PVC Laminator — applies surface-protection film to both sides of the material",
    "Servo Motor Control — touch-controlled operation for repeatable machine setup",
  ],
  sheetMetalIntro: pdf.capabilities.sheetMetalIntro,
  sheetMetalInfrastructure: pdf.capabilities.sheetMetalInfrastructure,
  sheetMetalToolRoom: pdf.capabilities.sheetMetalToolRoom,
  sheetMetalPlantMachinery: pdf.capabilities.sheetMetalPlantMachinery,
  sheetMetalGreenfield: pdf.capabilities.sheetMetalGreenfield,
  sheetMetalInvestment: pdf.capabilities.sheetMetalInvestment,
  sheetMetalFacility: pdf.capabilities.sheetMetalFacility,
  pressShop: pdf.capabilities.pressShop,
  weldShop: pdf.capabilities.weldShop,
  futureExpansionHeading: pdf.capabilities.futureExpansionHeading,
  futureExpansion: pdf.capabilities.futureExpansion,
  roadmap: pdf.capabilities.roadmap,
  injectionExpansion:
    pdf.capabilities.futureExpansion.find((item) =>
      item.includes("Injection Moulding"),
    ) ??
    pdf.capabilities.futureExpansion.at(-1) ??
    "",
  sheetMetalUnit:
    pdf.contact.units.find((unit) => unit.name === "Unit 4") ??
    pdf.contact.units.at(-1),
  phone: pdf.contact.phone,
  website: pdf.contact.website,
  units: pdf.contact.units,
};
