export type ImportLineKey = "machinery" | "electrical" | "construction";

export interface ImportLine {
  key: ImportLineKey;
  anchor: string;
  title: string;
  kicker: string;
  summary: string;
  categories: { name: string; items: string[] }[];
  servedSectors: string[];
}

export const IMPORT_LINES: ImportLine[] = [
  {
    key: "machinery",
    anchor: "machinery",
    title: "Industrial, Agricultural & Construction Machinery",
    kicker: "Machinery Import",
    summary:
      "We source reliable machinery and related equipment from established international manufacturers for Ethiopian farms, agro-processors, contractors and factories, covering specification, ordering, shipping and customs clearance.",
    categories: [
      {
        name: "Agricultural Machinery",
        items: [
          "Tractors & farm implements",
          "Irrigation systems, sprinklers & drip lines",
          "Harvesting & threshing machines",
        ],
      },
      {
        name: "Agro-Processing Equipment",
        items: [
          "Seed cleaners, graders & color sorters",
          "Hullers, mills & oil expellers",
          "Bagging & weighing systems",
        ],
      },
      {
        name: "Construction Machinery",
        items: [
          "Concrete mixers & batching plants",
          "Compactors, loaders & lifting equipment",
          "Air compressors & site equipment",
        ],
      },
      {
        name: "Industrial Machinery",
        items: [
          "Production & packaging lines",
          "Workshop & fabrication tools",
          "Spare parts for all supplied machinery",
        ],
      },
    ],
    servedSectors: ["Commercial farms", "Agro-processors", "Contractors", "Factories"],
  },
  {
    key: "electrical",
    anchor: "electrical",
    title: "Electrical Equipment & Appliances",
    kicker: "Electrical Import",
    summary:
      "From solar power systems and water pumps to switchgear and appliances, we import quality-certified electrical equipment for energy, water and building projects across Ethiopia.",
    categories: [
      {
        name: "Solar & Energy",
        items: [
          "Solar PV modules & mounting",
          "Inverters, charge controllers & batteries",
          "Diesel & hybrid generators",
        ],
      },
      {
        name: "Pumps & Motors",
        items: [
          "Submersible & surface water pumps",
          "Solar pumping systems",
          "Electric motors & drives",
        ],
      },
      {
        name: "Power Distribution",
        items: [
          "Cables & wiring accessories",
          "Switchgear, breakers & panels",
          "Transformers & meters",
        ],
      },
      {
        name: "Lighting & Appliances",
        items: [
          "LED & solar street lighting",
          "Commercial & household appliances",
          "Electrical fittings & fixtures",
        ],
      },
    ],
    servedSectors: ["Solar & water projects", "Developers", "Distributors", "Facilities"],
  },
  {
    key: "construction",
    anchor: "construction-materials",
    title: "Construction Materials & Scrap",
    kicker: "Construction Materials Import",
    summary:
      "We supply metal and non-metal construction materials for building and infrastructure projects, and handle trade in metal and non-metal scrap.",
    categories: [
      {
        name: "Metal Materials",
        items: [
          "Reinforcement bars (rebar)",
          "Steel sections, beams & angles",
          "Sheets, coils, pipes & tubes",
        ],
      },
      {
        name: "Non-Metal Materials",
        items: [
          "Tiles, sanitary ware & finishing materials",
          "Glass, insulation & roofing",
          "PVC / HDPE pipes & fittings",
        ],
      },
      {
        name: "Scrap Trade",
        items: [
          "Ferrous & non-ferrous metal scrap",
          "Non-metal scrap materials",
        ],
      },
    ],
    servedSectors: ["Contractors", "Real-estate developers", "Steel & recycling", "Wholesalers"],
  },
];

export const ENGINEERING_SERVICES = [
  {
    title: "Solarization",
    desc: "Supply and installation of solar power systems for farms, facilities and off-grid sites.",
  },
  {
    title: "Pump Supply & Installation",
    desc: "Selection, supply and installation of submersible, surface and solar water pumps.",
  },
  {
    title: "Water Works",
    desc: "Water supply works for irrigation, community and commercial water systems.",
  },
];

export const IMPORT_PROCESS = [
  {
    title: "Requirement & Specification",
    desc: "We define the technical specification, quantities and budget with you.",
  },
  {
    title: "Supplier Sourcing & Quotation",
    desc: "Competitive quotations from vetted international manufacturers.",
  },
  {
    title: "Order & Pre-Shipment Check",
    desc: "Order placement, documentation and pre-shipment inspection where required.",
  },
  {
    title: "Shipping & Customs Clearance",
    desc: "Sea or air freight via Djibouti, with full Ethiopian customs clearance.",
  },
  {
    title: "Delivery & Support",
    desc: "Inland delivery to your site, plus installation support where applicable.",
  },
];
