export type CommodityCategory = "flagship" | "oilseed" | "specialty";

export interface CommoditySpec {
  label: string;
  value: string;
}

export interface Commodity {
  slug: string;
  name: string;
  shortName: string;
  botanicalName: string;
  category: CommodityCategory;
  priorityBadge: string;
  origin: string;
  harvestSeason: string;
  purity: string;
  moisture: string;
  oilOrProtein: string;
  packaging: string;
  containerLoad: string;
  /** Photo path. Omit to render a designed illustration cover instead. */
  image?: string;
  /** Zoom into a point of a shared photo, e.g. "33% 28%" (used as transform-origin). */
  imageFocus?: string;
  /** Optional override for the 4 key specs shown on cards. */
  keySpecs?: CommoditySpec[];
  tagline: string;
  description: string;
  applications: string[];
  specs: CommoditySpec[];
}

export const COMMODITIES: Commodity[] = [
  {
    slug: "red-kidney-beans",
    name: "Ethiopian Red Kidney Beans",
    shortName: "Red Kidney Beans",
    botanicalName: "Phaseolus vulgaris",
    category: "flagship",
    priorityBadge: "Flagship #1",
    origin: "Rift Valley & Southern Ethiopia",
    harvestSeason: "October – January",
    purity: "99.0% – 99.5% Min",
    moisture: "12.5% – 13.5% Max",
    oilOrProtein: "22% – 24% Protein",
    packaging: "25 kg / 50 kg PP Bags",
    containerLoad: "22 – 24 MT / 20ft FCL",
    image: "/images/kidney-beans.jpg",
    tagline:
      "Deep glossy crimson color, uniform bean calibration, and superior cooking texture for global canning and retail markets.",
    description:
      "Our flagship export commodity. Sourced from Ethiopia's fertile Rift Valley highlands, our Red Kidney Beans undergo multi-stage gravity separation, destoning, and color sorting to guarantee vibrant uniform appearance and minimal defective kernels for international food processors and wholesalers.",
    applications: [
      "Commercial canning & ready-meal manufacturing",
      "Wholesale retail packaging & dry grocery distribution",
      "Foodservice & institutional culinary supply",
    ],
    specs: [
      { label: "Varieties", value: "Dark Red Kidney / Light Red / Speckled" },
      { label: "Purity", value: "99.0% / 99.5% Machine Cleaned" },
      { label: "Moisture Content", value: "Max 13.0% – 13.5%" },
      { label: "Foreign Matter", value: "Max 0.5%" },
      { label: "Broken / Split Beans", value: "Max 1.0% – 2.0%" },
      { label: "Packaging", value: "25 kg or 50 kg New PP Woven Bags" },
      { label: "20ft FCL Capacity", value: "22 – 24 Metric Tons" },
      { label: "Origin & Inspection", value: "Ethiopia | SGS / Intertek Available" },
    ],
  },
  {
    slug: "soybeans",
    name: "Non-GMO Ethiopian Soybeans",
    shortName: "Soybeans",
    botanicalName: "Glycine max",
    category: "flagship",
    priorityBadge: "Flagship #2",
    origin: "Western & Northwestern Ethiopia (Wollega / Pawe)",
    harvestSeason: "November – February",
    purity: "99.0% Min",
    moisture: "11.0% – 12.0% Max",
    oilOrProtein: "38–40% Protein | 18–20% Oil",
    packaging: "50 kg PP Bags / Bulk in Container",
    containerLoad: "21 – 23 MT / 20ft FCL",
    image: "/images/soybeans.jpg",
    tagline:
      "100% Non-GMO high-protein yellow soybeans ideal for oil crushing, soymeal production, and food processing.",
    description:
      "Grown naturally without genetic modification in Ethiopia's rich western agricultural belt, our Soybeans deliver consistently high crude protein and oil yields. Carefully cleaned and graded to international feed and food-grade specifications for crushing plants and commodity buyers worldwide.",
    applications: [
      "Edible soybean oil extraction & refining",
      "High-protein soymeal & animal nutrition",
      "Soy flour, tofu, and plant-protein food manufacturing",
    ],
    specs: [
      { label: "Genetic Status", value: "100% Non-GMO (Certificate Available)" },
      { label: "Protein Content", value: "38% – 40% (Dry Basis)" },
      { label: "Oil Content", value: "18% – 20% Min" },
      { label: "Purity", value: "99.0% Machine Cleaned" },
      { label: "Moisture Content", value: "Max 12.0%" },
      { label: "Damaged / Splits", value: "Max 2.0%" },
      { label: "Packaging", value: "50 kg PP Bags or Container Liner" },
      { label: "20ft FCL Capacity", value: "21 – 23 Metric Tons" },
    ],
  },
  {
    slug: "white-sesame-seed",
    name: "Whitish Humera & Wollega Sesame Seed",
    shortName: "White Sesame Seed",
    botanicalName: "Sesamum indicum",
    category: "oilseed",
    priorityBadge: "Premium Oilseed",
    origin: "Humera & Wollega, Ethiopia",
    harvestSeason: "October – January",
    purity: "99.0% / 99.5% Min",
    moisture: "6.0% Max",
    oilOrProtein: "48% – 52% Oil Content",
    packaging: "25 kg / 50 kg PP Bags",
    containerLoad: "18 – 19 MT / 20ft FCL",
    image: "/images/sesame-white.jpg",
    tagline:
      "Globally prized for sweet nutty aroma, high oil yield, and bright pearly whiteness for tahini, bakery, and oil.",
    description:
      "Ethiopian Humera and Wollega White Sesame Seeds are recognized worldwide as the gold standard for confectionery, bakery toppings, and premium tahini paste. Machine-cleaned and Sortex-ready to deliver exceptional purity and low free fatty acid levels.",
    applications: [
      "Tahini & halva manufacturing",
      "Cold-pressed & refined sesame oil",
      "Artisan bakery & confectionery toppings",
    ],
    specs: [
      { label: "Grades", value: "Humera Type / Wollega Type (99% & 99.5%)" },
      { label: "Oil Content", value: "48% – 52% Min" },
      { label: "Moisture", value: "Max 6.0%" },
      { label: "Free Fatty Acid (FFA)", value: "Max 1.5% – 2.0%" },
      { label: "Admixture", value: "Max 0.5% – 1.0%" },
      { label: "Packaging", value: "25 kg / 50 kg Multi-layer PP Bags" },
    ],
  },
  {
    slug: "black-sesame-seed",
    name: "Ethiopian Black Sesame Seed",
    shortName: "Black Sesame Seed",
    botanicalName: "Sesamum indicum",
    category: "oilseed",
    priorityBadge: "Specialty Oilseed",
    origin: "Western & Northwestern Ethiopia",
    harvestSeason: "October – January",
    purity: "99.0% Min",
    moisture: "6.0% Max",
    oilOrProtein: "46% – 50% Oil Content",
    packaging: "25 kg / 50 kg PP Bags",
    containerLoad: "18 – 19 MT / 20ft FCL",
    image: "/images/sesame-black.jpg",
    tagline:
      "Rich jet-black kernels packed with antioxidants and deep roasted flavor for Asian culinary and specialty oil markets.",
    description:
      "Selected for deep uniform black coloration and concentrated aromatic oils, our Ethiopian Black Sesame Seeds are cleaned to export-grade tolerances for gourmet food manufacturers, paste producers, and nutraceutical buyers.",
    applications: [
      "Black sesame paste, desserts & Asian cuisine",
      "Specialty cold-pressed sesame oil",
      "Health food & bakery formulations",
    ],
    specs: [
      { label: "Purity", value: "99.0% Machine Cleaned" },
      { label: "Oil Content", value: "46% – 50%" },
      { label: "Moisture", value: "Max 6.0%" },
      { label: "Other Color Seeds", value: "Max 2.0%" },
      { label: "Packaging", value: "25 kg / 50 kg PP Bags" },
    ],
  },
  {
    slug: "niger-seed",
    name: "Ethiopian Niger Seed (Noug)",
    shortName: "Niger Seed (Noug)",
    botanicalName: "Guizotia abyssinica",
    category: "oilseed",
    priorityBadge: "Heritage Oilseed",
    origin: "Central & Northern Ethiopian Highlands",
    harvestSeason: "November – February",
    purity: "98.0% – 99.0% Min",
    moisture: "8.0% Max",
    oilOrProtein: "38% – 42% Oil Content",
    packaging: "50 kg PP Bags",
    containerLoad: "17 – 18 MT / 20ft FCL",
    image: "/images/niger-seed.jpg",
    tagline:
      "Native Ethiopian oilseed prized globally for premium birdfeed blends and high-oleic culinary oil extraction.",
    description:
      "Ethiopia is the native home of Niger Seed (Noug). Our export-grade Niger Seed is carefully screened, destoned, and heat-treated/sterilized upon buyer specification for North American and European specialty wild-bird feed distributors and oilseed crushers.",
    applications: [
      "Premium finch & wild bird feed exports",
      "Edible oil pressing & specialty culinary oil",
      "Industrial oleochemical applications",
    ],
    specs: [
      { label: "Purity", value: "98.0% / 99.0% Machine Cleaned" },
      { label: "Oil Content", value: "38% – 42%" },
      { label: "Moisture", value: "Max 8.0%" },
      { label: "Admixture", value: "Max 1.0% – 2.0%" },
      { label: "Packaging", value: "25 kg / 50 kg PP Woven Bags" },
    ],
  },
  {
    slug: "flaxseed",
    name: "Ethiopian Flaxseed (Linseed)",
    shortName: "Flaxseed (Linseed)",
    botanicalName: "Linum usitatissimum",
    category: "oilseed",
    priorityBadge: "Omega-3 Oilseed",
    origin: "Arsi & Bale Highlands, Ethiopia",
    harvestSeason: "November – January",
    purity: "99.0% Min",
    moisture: "8.0% Max",
    oilOrProtein: "38% – 42% Oil Content",
    packaging: "25 kg / 50 kg PP Bags",
    containerLoad: "20 – 21 MT / 20ft FCL",
    image: "/images/flaxseed.jpg",
    tagline:
      "Highland-grown brown & golden flaxseed rich in ALA Omega-3 fatty acids for bakery, health foods, and linseed oil.",
    description:
      "Cultivated in Ethiopia's cool high-altitude Arsi and Bale zones, our Flaxseed features plump glossy kernels with strong natural omega-3 oil profiles and clean, low-admixture grading.",
    applications: [
      "Cold-pressed flaxseed oil & nutraceuticals",
      "Whole-grain bakery & cereal fortification",
      "Milled flaxseed meal & industrial linseed oil",
    ],
    specs: [
      { label: "Type", value: "Brown / Golden Highland Flaxseed" },
      { label: "Purity", value: "99.0% Machine Cleaned" },
      { label: "Oil Content", value: "38% – 42%" },
      { label: "Moisture", value: "Max 8.0%" },
      { label: "Packaging", value: "25 kg / 50 kg PP Bags" },
    ],
  },
  {
    slug: "groundnuts",
    name: "Ethiopian Shelled Groundnuts (Peanuts)",
    shortName: "Groundnuts",
    botanicalName: "Arachis hypogaea",
    category: "oilseed",
    priorityBadge: "Export Oilseed",
    origin: "Eastern & Western Ethiopia (Hararghe / Gambella)",
    harvestSeason: "October – January",
    purity: "99.0% Min",
    moisture: "7.0% Max",
    oilOrProtein: "45% – 50% Oil Content",
    packaging: "25 kg / 50 kg Vacuum or Jute/PP Bags",
    containerLoad: "18 – 20 MT / 20ft FCL",
    image: "/images/groundnuts.jpg",
    tagline:
      "Sweet, crisp shelled kernels graded for confectionery roasting, peanut butter processing, and oil crushing.",
    description:
      "Hand-selected and machine-graded Ethiopian groundnuts with strict moisture control and third-party aflatoxin testing upon request, ready for food processors and edible oil mills.",
    applications: [
      "Peanut butter & confectionery roasting",
      "High-yield peanut oil extraction",
      "Snack packaging & culinary supply",
    ],
    specs: [
      { label: "Purity", value: "99.0% Hand & Machine Selected" },
      { label: "Moisture", value: "Max 7.0%" },
      { label: "Oil Content", value: "45% – 50%" },
      { label: "Split / Broken", value: "Max 2.0%" },
      { label: "Packaging", value: "25 kg / 50 kg Jute, PP or Vacuum Bags" },
    ],
  },
  {
    slug: "pulses-cereals",
    name: "Ethiopian Pulses & Cereals",
    shortName: "Pulses & Cereals",
    botanicalName: "Cicer, Vigna, Phaseolus & Sorghum spp.",
    category: "specialty",
    priorityBadge: "Pulses & Cereals",
    origin: "Central, Rift Valley & Northern Ethiopia",
    harvestSeason: "Seasonal by Crop",
    purity: "98.0% – 99.0% Min",
    moisture: "Max 13.0% – 14.0%",
    oilOrProtein: "Protein-Rich Pulses",
    packaging: "25 kg / 50 kg PP or Jute Bags",
    containerLoad: "20 – 25 MT / 20ft FCL",
    image: "/images/pulses-cereals.jpg",
    keySpecs: [
      { label: "Pulses", value: "Chickpeas, Mung, Haricot" },
      { label: "Cereals", value: "Sorghum & More" },
      { label: "Purity", value: "98.0% – 99.0%" },
      { label: "20ft FCL", value: "20 – 25 MT" },
    ],
    tagline:
      "Kabuli & Desi chickpeas, green mung beans, white & speckled haricot beans, lentils and cereals cleaned for export.",
    description:
      "Alongside our flagship Red Kidney Beans, Green Power exports a wider basket of Ethiopian pulses and cereals. Lots are machine cleaned, graded by size and color, and bagged to buyer specification, making them ideal for mixed-commodity containers with our oilseeds.",
    applications: [
      "Canning, flour milling & ready-meal production",
      "Wholesale dry-grocery & retail packing",
      "Institutional & foodservice supply",
    ],
    specs: [
      { label: "Chickpeas", value: "Kabuli & Desi types, size-graded" },
      { label: "Beans", value: "Green Mung, White Pea & Speckled Haricot Beans" },
      { label: "Lentils & Others", value: "Red / Green Lentils, Faba Beans (on request)" },
      { label: "Cereals", value: "Sorghum and other cereals, subject to export regulations" },
      { label: "Purity", value: "98.0% – 99.0% Machine Cleaned" },
      { label: "Packaging", value: "25 kg / 50 kg PP or Jute Bags" },
    ],
  },
  {
    slug: "pepper-spices",
    name: "Ethiopian Pepper & Spices",
    shortName: "Pepper & Spices",
    botanicalName: "Capsicum, Curcuma, Zingiber & more",
    category: "specialty",
    priorityBadge: "Pepper & Spices",
    origin: "Southern, Western & Central Ethiopia",
    harvestSeason: "Seasonal by Crop",
    purity: "Export Grade, Cleaned",
    moisture: "Max 10.0% – 12.0%",
    oilOrProtein: "Whole, Crushed or Ground",
    packaging: "PP / Kraft / Jute Bags",
    containerLoad: "Mixed or Full Container",
    image: "/images/pepper-spices.jpg",
    keySpecs: [
      { label: "Range", value: "Chili, Turmeric, Ginger" },
      { label: "Form", value: "Whole / Crushed / Ground" },
      { label: "Moisture", value: "Max 10% – 12%" },
      { label: "Load", value: "Mixed or Full FCL" },
    ],
    tagline:
      "Vibrant Ethiopian red chili (berbere), turmeric, ginger, coriander, black cumin and korarima for spice processors.",
    description:
      "Ethiopia's highland and lowland climates produce intensely aromatic spices. We source, sun-dry, clean and pack red pepper and a full range of Ethiopian spices for spice blenders, food manufacturers and ethnic-food importers worldwide.",
    applications: [
      "Spice blending, seasoning & sauce manufacturing",
      "Ethnic & specialty grocery distribution",
      "Food service & industrial food processing",
    ],
    specs: [
      { label: "Pepper", value: "Ethiopian Red Chili (Mitmita / Berbere types)" },
      { label: "Roots & Rhizomes", value: "Turmeric, Ginger" },
      { label: "Seeds", value: "Coriander, Black Cumin (Nigella), Fenugreek" },
      { label: "Aromatics", value: "Korarima (Ethiopian Cardamom), Long Pepper" },
      { label: "Form", value: "Whole, Crushed or Ground (per buyer spec)" },
      { label: "Packaging", value: "PP, Kraft Paper or Jute Bags" },
    ],
  },
  {
    slug: "green-coffee-tea",
    name: "Ethiopian Green Coffee & Tea",
    shortName: "Coffee & Tea",
    botanicalName: "Coffea arabica · Camellia sinensis",
    category: "specialty",
    priorityBadge: "Coffee & Tea",
    origin: "Sidama, Yirgacheffe, Guji, Jimma & Limu",
    harvestSeason: "October – February",
    purity: "Graded per Export Standard",
    moisture: "Max 12.0%",
    oilOrProtein: "Washed & Natural Arabica",
    packaging: "60 kg Jute + GrainPro Liners",
    containerLoad: "≈ 19.2 MT (320 Bags) / 20ft",
    image: "/images/agro-spices-coffee.jpg",
    imageFocus: "33% 28%",
    keySpecs: [
      { label: "Process", value: "Washed & Natural" },
      { label: "Moisture", value: "Max 12.0%" },
      { label: "Packing", value: "60 kg Jute + Liner" },
      { label: "20ft FCL", value: "≈ 320 Bags" },
    ],
    tagline:
      "Heirloom Arabica from the birthplace of coffee: floral washed lots and fruit-forward naturals, plus Ethiopian export tea.",
    description:
      "Ethiopia is the origin of Arabica coffee. Green Power exports green coffee from renowned growing regions in both washed and natural (sun-dried) processes, graded to Ethiopian export standards, alongside black tea for blenders and packers.",
    applications: [
      "Specialty & commercial coffee roasters",
      "Green coffee importers & traders",
      "Tea blenders & packers",
    ],
    specs: [
      { label: "Regions", value: "Sidama, Yirgacheffe, Guji, Jimma, Limu & more" },
      { label: "Processing", value: "Fully Washed & Natural (Sun-Dried)" },
      { label: "Grading", value: "Per Ethiopian export grade, confirmed per contract" },
      { label: "Moisture", value: "Max 12.0%" },
      { label: "Packaging", value: "60 kg Jute Bags with GrainPro / Hermetic Liners" },
      { label: "Tea", value: "Ethiopian Black Tea (bulk export)" },
    ],
  },
  {
    slug: "frankincense-natural-gums",
    name: "Ethiopian Frankincense & Natural Gums",
    shortName: "Incense & Gums",
    botanicalName: "Boswellia papyrifera · Commiphora · Acacia",
    category: "specialty",
    priorityBadge: "Incense & Gums",
    origin: "Northern, Northwestern & Southern Ethiopian Drylands",
    harvestSeason: "Dry-Season Tapping",
    purity: "Hand Sorted by Grade",
    moisture: "Naturally Dried",
    oilOrProtein: "Olibanum, Myrrh, Arabic",
    packaging: "25 kg / 50 kg PP or Jute Bags",
    containerLoad: "Mixed or Full Container",
    image: "/images/frankincense-gums.jpg",
    keySpecs: [
      { label: "Products", value: "Olibanum, Myrrh, Gum Arabic" },
      { label: "Grading", value: "Hand Sorted by Grade" },
      { label: "Form", value: "Tears, Pieces & Siftings" },
      { label: "Packing", value: "25 / 50 kg Bags" },
    ],
    tagline:
      "Wild-harvested Ethiopian frankincense (olibanum), myrrh and gum arabic, hand sorted by size and color.",
    description:
      "Tapped from wild Boswellia, Commiphora and Acacia trees in Ethiopia's drylands, our natural resins and gums are cleaned and hand sorted into export grades for incense makers, essential-oil distillers, and the food and pharmaceutical industries.",
    applications: [
      "Incense, church & aromatherapy markets",
      "Essential oil distillation & perfumery",
      "Food, beverage & pharmaceutical gum applications",
    ],
    specs: [
      { label: "Frankincense", value: "Olibanum (Boswellia papyrifera), graded" },
      { label: "Myrrh", value: "Commiphora myrrha, natural tears" },
      { label: "Gum Arabic", value: "Acacia senegal / seyal types" },
      { label: "Sorting", value: "Hand sorted by size & color (tears, pieces, siftings)" },
      { label: "Packaging", value: "25 kg / 50 kg PP or Jute Bags" },
    ],
  },
  {
    slug: "fruits-vegetables-flowers-seeds",
    name: "Fruits, Vegetables, Cut Flowers & Plant Seeds",
    shortName: "Produce, Flowers & Seeds",
    botanicalName: "Horticulture & Plant Products",
    category: "specialty",
    priorityBadge: "Horticulture",
    origin: "Central Highlands & Rift Valley",
    harvestSeason: "Year-Round Supply",
    purity: "Export Quality Graded",
    moisture: "Cold-Chain Handled",
    oilOrProtein: "Fresh & Dried Produce",
    packaging: "Cartons, Crates & Seed Bags",
    containerLoad: "Reefer, Air Freight or FCL",
    image: "/images/horticulture-produce.jpg",
    keySpecs: [
      { label: "Fresh", value: "Fruits & Vegetables" },
      { label: "Floral", value: "Cut Flowers" },
      { label: "Seeds", value: "Plant & Medicinal Seeds" },
      { label: "Shipping", value: "Reefer / Air Freight" },
    ],
    tagline:
      "Fresh fruits and vegetables, cut flowers, plant seeds and medicinal plant products from Ethiopia's fertile highlands.",
    description:
      "Ethiopia's altitude and year-round growing climate support a strong horticulture sector. Green Power is licensed to export fresh fruits and vegetables, cut flowers and other plant products, as well as plant seeds and medicinal plants, shipped by reefer container or air freight depending on the product.",
    applications: [
      "Fresh produce importers & supermarkets",
      "Floral wholesalers & auction buyers",
      "Seed companies & herbal / medicinal product makers",
    ],
    specs: [
      { label: "Fruits", value: "Avocado, Mango, Banana, Citrus (seasonal)" },
      { label: "Vegetables", value: "Green Beans, Onions, Peppers & more" },
      { label: "Cut Flowers", value: "Roses and other cut flowers & plant products" },
      { label: "Plant Seeds", value: "Plant seeds & medicinal plants" },
      { label: "Logistics", value: "Reefer container or air freight, by product" },
    ],
  },
];

export const FLAGSHIP_COMMODITIES = COMMODITIES.filter(
  (item) => item.category === "flagship"
);

export const OILSEED_COMMODITIES = COMMODITIES.filter(
  (item) => item.category === "oilseed"
);

export const SPECIALTY_COMMODITIES = COMMODITIES.filter(
  (item) => item.category === "specialty"
);

export function getCommodityBySlug(slug: string): Commodity | undefined {
  return COMMODITIES.find((item) => item.slug === slug);
}
