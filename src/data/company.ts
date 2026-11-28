export const COMPANY = {
  brandName: "Green Power",
  brandTagline: "Green Future",
  legalName: "Green Power Global Energy and Construction PLC",
  country: "Ethiopia",
  city: "Addis Ababa",
  address:
    "Addis Ababa, Kirkos Sub City, Woreda 08, Galaxy Finishing Mall, Office No. 310, Kazanchis, Zewditu Street",
  shortAddress:
    "Galaxy Finishing Mall, Office 310, Kazanchis, Zewditu Street, Addis Ababa",
  phones: [
    { display: "+251 90 923 0909", raw: "+251909230909", primary: true },
    { display: "+251 97 075 7477", raw: "+251970757477", primary: false },
  ],
  email: "info@greenpowerge.com",
  alternativeEmail: "gpg.energy2000@gmail.com",
  emails: [
    { display: "info@greenpowerge.com", primary: true },
    { display: "gpg.energy2000@gmail.com", primary: false },
  ],
  whatsapp: "251909230909",
  exportPort: "Port of Djibouti (FOB / CIF / CFR)",
  summary:
    "Green Power Global Energy and Construction PLC is an Addis Ababa-based Ethiopian trading enterprise exporting Kidney Beans, Non-GMO Soybeans, Oilseeds and specialty agro-commodities, and importing machinery, electrical equipment and construction materials for Ethiopian industry.",
  vision:
    "To stand as a globally trusted Ethiopian export and engineering partner—recognized internationally for export-grade Oilseeds, Kidney Beans, Soybeans, and specialty agro-commodities alongside sustainable solar and water infrastructure solutions.",
  mission:
    "To connect global buyers directly with Ethiopia's finest harvests through disciplined processing, transparent quality assurance, and dependable Port of Djibouti logistics, while supporting sustainable growth through reliable electro-mechanical, solarization, and water works execution.",
  coreValues: [
    {
      title: "Uncompromising Quality",
      description:
        "Multi-stage cleaning, gravity separation, and moisture verification to deliver 99.0%–99.5% export-grade purity on every lot.",
    },
    {
      title: "Trade Integrity & Transparency",
      description:
        "Honest grading, pre-shipment samples, SGS/Intertek inspection readiness, and clear contractual accountability.",
    },
    {
      title: "Long-Term Buyer Partnerships",
      description:
        "Built for repeat seasonal supply agreements, consistent container fulfillment, and responsive communication.",
    },
    {
      title: "Operational Discipline",
      description:
        "Structured procurement across Ethiopia's prime growing regions through customs clearance and Djibouti Port loading.",
    },
    {
      title: "Sustainable Green Future",
      description:
        "Supporting rural Ethiopian agricultural communities alongside clean solar energy and water access initiatives.",
    },
    {
      title: "Multi-Sector Technical Depth",
      description:
        "Uniting deep agricultural commodity export experience with electro-mechanical, pumping, and water works engineering.",
    },
  ],
  services: [
    {
      title: "Export of All Types of Oilseeds",
      description:
        "Cleaning, grading and exporting Non-GMO Soybeans, White & Black Sesame (Humera / Wollega), Niger Seed (Noug), Flaxseed and Groundnuts.",
    },
    {
      title: "Export of Pulses, Cereals, Pepper & Spices",
      description:
        "Flagship Red Kidney Beans alongside chickpeas, mung and haricot beans, cereals, Ethiopian red chili, turmeric, ginger and aromatic spices.",
    },
    {
      title: "Export of Coffee, Tea, Frankincense & Natural Gums",
      description:
        "Washed & natural Arabica green coffee, Ethiopian tea, frankincense (olibanum), myrrh and gum arabic.",
    },
    {
      title: "Export of Fruits, Vegetables, Cut Flowers & Plant Seeds",
      description:
        "Fresh produce, cut flowers and other plant products, plant seeds and medicinal plants from Ethiopia's highlands.",
    },
    {
      title: "Import of Industrial, Agricultural & Construction Machinery",
      description:
        "Sourcing tractors and farm implements, agro-processing lines, construction equipment and industrial machinery with spare parts.",
    },
    {
      title: "Import of Electrical Equipment & Appliances",
      description:
        "Solar PV systems, inverters and batteries, water pumps and motors, cables, switchgear, generators, lighting and appliances.",
    },
    {
      title: "Import of Construction Materials & Scrap",
      description:
        "Metal and non-metal construction materials, from steel rebar, sections and pipes to finishing materials, plus metal and non-metal scrap.",
    },
    {
      title: "Water Works, Pump Supply & Solarization",
      description:
        "Water works execution plus supply and installation of pumping stations and solarization systems.",
    },
  ],
  divisions: [
    {
      title: "Oilseeds, Pulses & Agro Exports",
      description:
        "Primary export division led by Red Kidney Beans and Soybeans, followed by sesame, niger seed, flaxseed, groundnuts, pulses and cereals.",
    },
    {
      title: "Specialty Ethiopian Agro & Botanicals",
      description:
        "Coffee & tea, pepper & spices, frankincense & natural gums, fruits & vegetables, cut flowers and plant seeds.",
    },
    {
      title: "Import & Industrial Supply",
      description:
        "Import of industrial, agricultural and construction machinery, electrical equipment and appliances, construction materials and scrap.",
    },
    {
      title: "Energy, Water Works & Solarization",
      description:
        "Solar and water-pump supply, water works projects, and pump & solarization installations.",
    },
  ],
  /**
   * Fields of business covered by the company's federal trade licenses.
   * Activity categories only. Never add license numbers, TIN, capital or names here.
   */
  licensedScope: [
    {
      group: "Agricultural Export",
      kind: "export",
      activities: [
        "Oilseeds",
        "Pulses",
        "Cereals",
        "Pepper & spices",
        "Plant seeds & medicinal plants",
        "Fruits & vegetables",
        "Cut flowers & other plant products",
      ],
    },
    {
      group: "Coffee, Tea & Natural Gums Export",
      kind: "export",
      activities: ["Coffee & tea", "Incense & natural gums"],
    },
    {
      group: "Machinery Import",
      kind: "import",
      activities: [
        "Industrial machinery",
        "Agricultural machinery",
        "Construction machinery & related equipment",
      ],
    },
    {
      group: "Electrical Import",
      kind: "import",
      activities: ["Electrical equipment", "Electrical appliances"],
    },
    {
      group: "Construction Materials Import",
      kind: "import",
      activities: [
        "Metal construction materials",
        "Non-metal construction materials",
        "Metal & non-metal scrap",
      ],
    },
  ],
} as const;
