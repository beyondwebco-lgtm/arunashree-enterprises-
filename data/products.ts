export type ProductCategory = "plates" | "bowls";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  categoryLabel: string;
  sizeLabel: string;
  sizeInches: number;
  sizeSpec: string;
  image: string;
  imageAlt: string;
  description: string;
  longDescription: string;
  material: string;
  color: string;
  shape?: string;
  type: string;
  application: string;
  applications: string[];
  ecoFriendly: string;
  durability: string;
  businessType: string;
  countryOfOrigin: string;
  specs: ProductSpec[];
  metaTitle: string;
  metaDescription: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "5-inch-areca-leaf-bowl",
    name: "5 Inch Areca Leaf Bowl",
    shortName: "5″ Bowl",
    category: "bowls",
    categoryLabel: "Areca Leaf Bowls",
    sizeLabel: "5 Inches",
    sizeInches: 5,
    sizeSpec: "5 Inch Diameter",
    image: "/images/products/bowl-5-inch.webp",
    imageAlt:
      "5 Inch round natural brown areca leaf bowl crafted from fallen palm leaf",
    description:
      "Compact round 5-inch disposable areca leaf bowl suited for desserts, chutneys, accompaniments, snacks, and tasting portions.",
    longDescription:
      "Our 5 Inch Areca Leaf Bowl is molded from naturally fallen and dried areca palm leaves using heat and pressure without chemical treatment. Its compact round profile offers sturdy, heat- and water-resistant performance for serving hot gravies, warm desserts, condiments, and snacks at events, restaurants, cafés, and catering counters.",
    material: "Areca Leaf",
    color: "Natural Brown",
    shape: "Round",
    type: "Disposable",
    application: "Desserts, Sides, Snacks & Condiments",
    applications: [
      "Desserts and sweet servings",
      "Chutneys, pickles, and accompaniments",
      "Hot soups, sambar, and gravies",
      "Party snacks and tasting portions",
      "Cafés, food courts, and catering buffets",
    ],
    ecoFriendly: "100% Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Shape", value: "Round" },
      { label: "Size", value: "5 Inch Diameter" },
      { label: "Type", value: "Disposable" },
      { label: "Eco-Friendly", value: "100% Biodegradable & Compostable" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "5 Inch Areca Leaf Bowl | ArunaShree Enterprises Chennai",
    metaDescription:
      "5 inch round natural brown biodegradable areca leaf bowl manufactured and supplied by ArunaShree Enterprises, Chennai, Tamil Nadu. Sturdy, heat & water resistant.",
  },
  {
    slug: "6-inch-areca-leaf-bowl",
    name: "6 Inch Areca Leaf Bowl",
    shortName: "6″ Bowl",
    category: "bowls",
    categoryLabel: "Areca Leaf Bowls",
    sizeLabel: "6 Inches",
    sizeInches: 6,
    sizeSpec: "6 Inch Diameter",
    image: "/images/products/bowl-6-inch.webp",
    imageAlt:
      "6 Inch round natural brown areca leaf bowl for soups, curries and rice dishes",
    description:
      "Versatile round 6-inch disposable areca leaf bowl ideal for curries, rice bowls, noodles, salads, and generous snack portions.",
    longDescription:
      "Designed for everyday hospitality and high-volume catering, our 6 Inch Areca Leaf Bowl balances practical portion capacity with a firm, naturally textured structure. Molded strictly with heat and pressure from fallen areca palm leaves, it resists heat and moisture cleanly while offering a 100% biodegradable and compostable alternative to plastic bowls.",
    material: "Areca Leaf",
    color: "Natural Brown",
    shape: "Round",
    type: "Disposable",
    application: "Curries, Rice Bowls, Salads & Snacks",
    applications: [
      "Curries, rasam, and gravies",
      "Variety rice and single-bowl meals",
      "Salads, chaats, and starters",
      "Noodles and warm takeaway sides",
      "Weddings, corporate lunches, and catering",
    ],
    ecoFriendly: "100% Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Shape", value: "Round" },
      { label: "Size", value: "6 Inch Diameter" },
      { label: "Type", value: "Disposable" },
      { label: "Eco-Friendly", value: "100% Biodegradable & Compostable" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "6 Inch Areca Leaf Bowl | ArunaShree Enterprises Chennai",
    metaDescription:
      "6 inch round natural brown biodegradable areca leaf bowl manufactured and supplied by ArunaShree Enterprises, Chennai. Chemical-free, heat & water resistant.",
  },
  {
    slug: "8-inch-areca-leaf-bowl",
    name: "8 Inch Areca Leaf Bowl",
    shortName: "8″ Bowl",
    category: "bowls",
    categoryLabel: "Areca Leaf Bowls",
    sizeLabel: "8 Inches",
    sizeInches: 8,
    sizeSpec: "8 Inch Diameter",
    image: "/images/products/bowl-8-inch.webp",
    imageAlt:
      "8 Inch wide round natural brown areca leaf serving bowl",
    description:
      "Generous wide 8-inch round disposable areca leaf bowl suited for full meal bowls, biryanis, salads, and shared serving presentations.",
    longDescription:
      "Our largest bowl size, the 8 Inch Areca Leaf Bowl, delivers ample capacity and dependable rigidity for full meal bowls, rice specialties, shared buffet dishes, and crisp fresh salads. Every piece highlights the authentic organic grain of fallen areca palm leaf and is shaped purely through heat and pressure with zero chemical treatment.",
    material: "Areca Leaf",
    color: "Natural Brown",
    shape: "Round",
    type: "Disposable",
    application: "Meal Bowls, Shared Dishes & Salads",
    applications: [
      "Full meal bowls and biryani servings",
      "Shared buffet salads and side dishes",
      "Noodles, pastas, and combo meals",
      "Festive and catering serving stations",
      "Hotels, restaurants, and event venues",
    ],
    ecoFriendly: "100% Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Shape", value: "Round" },
      { label: "Size", value: "8 Inch Diameter" },
      { label: "Type", value: "Disposable" },
      { label: "Eco-Friendly", value: "100% Biodegradable & Compostable" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "8 Inch Areca Leaf Bowl | ArunaShree Enterprises Chennai",
    metaDescription:
      "8 inch round natural brown biodegradable areca leaf serving bowl from ArunaShree Enterprises, Chennai, India. Pan India wholesale and B2B supply.",
  },
  {
    slug: "6-inch-areca-leaf-plate",
    name: "6 Inch Areca Leaf Plate",
    shortName: "6″ Plate",
    category: "plates",
    categoryLabel: "Areca Leaf Plates",
    sizeLabel: "6 Inches",
    sizeInches: 6,
    sizeSpec: "6 Inches",
    image: "/images/products/plate-6-inch.webp",
    imageAlt:
      "6 Inch round natural brown areca leaf disposable food serving plate",
    description:
      "Compact 6-inch disposable areca leaf plate crafted for food serving—ideal for starters, snacks, pastries, and dessert portions.",
    longDescription:
      "The 6 Inch Areca Leaf Plate is crafted from naturally fallen, dried areca palm leaves and pressed under heat and pressure into a crisp, durable plate. Designed for light food serving, it lends a warm natural finish to appetizer rounds, café desserts, tea-time snacks, and cocktail-hour catering across India.",
    material: "Areca Leaf",
    color: "Natural Brown",
    type: "Disposable",
    application: "Food Serving",
    applications: [
      "Appetizers, starters, and finger foods",
      "Desserts, cakes, and traditional sweets",
      "Tea-time snacks and breakfast sides",
      "Cafés, bakeries, and tasting counters",
      "Weddings, receptions, and corporate breaks",
    ],
    ecoFriendly: "Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Size", value: "6 Inches" },
      { label: "Type", value: "Disposable" },
      { label: "Application", value: "Food Serving" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "6 Inch Areca Leaf Plate | ArunaShree Enterprises Chennai",
    metaDescription:
      "6 inch natural brown areca leaf disposable plate for food serving. Manufactured and supplied across India by ArunaShree Enterprises, Chennai.",
  },
  {
    slug: "8-inch-areca-leaf-plate",
    name: "8 Inch Areca Leaf Plate",
    shortName: "8″ Plate",
    category: "plates",
    categoryLabel: "Areca Leaf Plates",
    sizeLabel: "8 Inches",
    sizeInches: 8,
    sizeSpec: "8 Inches",
    image: "/images/products/plate-8-inch.webp",
    imageAlt:
      "8 Inch natural brown areca leaf disposable meal and food serving plate",
    description:
      "Well-proportioned 8-inch disposable areca leaf plate suited for everyday meals, breakfast tiffin, snacks, and food serving.",
    longDescription:
      "Our 8 Inch Areca Leaf Plate is an adaptable all-rounder for both casual and formal food service. Offering sturdy, heat- and water-resistant support without chemical treatment, it holds hot South Indian tiffin items, flatbreads, light meals, and buffet portions effortlessly while showcasing rich natural palm leaf grain.",
    material: "Areca Leaf",
    color: "Natural Brown",
    type: "Disposable",
    application: "Meals and Food Serving",
    applications: [
      "Breakfast tiffin, idli, dosa, and snacks",
      "Light meals and lunch combo servings",
      "Buffet side plates and starter spreads",
      "Food courts, restaurants, and takeaway events",
      "Outdoor gatherings and festive dining",
    ],
    ecoFriendly: "Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Size", value: "8 Inches" },
      { label: "Type", value: "Disposable" },
      { label: "Application", value: "Meals and Food Serving" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "8 Inch Areca Leaf Plate | ArunaShree Enterprises Chennai",
    metaDescription:
      "8 inch natural brown areca leaf plate for meals and food serving. Eco-friendly disposable tableware manufactured in Chennai by ArunaShree Enterprises.",
  },
  {
    slug: "10-inch-areca-leaf-plate",
    name: "10 Inch Areca Leaf Plate",
    shortName: "10″ Plate",
    category: "plates",
    categoryLabel: "Areca Leaf Plates",
    sizeLabel: "10 Inches",
    sizeInches: 10,
    sizeSpec: "10 Inches",
    image: "/images/products/plate-10-inch.webp",
    imageAlt:
      "10 Inch natural brown areca leaf disposable dinner and full meal plate",
    description:
      "Popular 10-inch dinner-size disposable areca leaf plate engineered for full meals, gravies, and reliable food serving.",
    longDescription:
      "A mainstay for caterers, hotels, and event organizers, our 10 Inch Areca Leaf Plate provides generous flat surface area and firm molded edges suited for full multi-item meals. Naturally fallen areca palm leaves are heat-pressed into sturdy, heat- and water-resistant plates with zero chemical coatings and an unmistakable organic aesthetic.",
    material: "Areca Leaf",
    color: "Natural Brown",
    type: "Disposable",
    application: "Full Meals and Food Serving",
    applications: [
      "Full lunch and dinner meal servings",
      "Wedding banquets and reception buffets",
      "Restaurants, hotels, and event catering",
      "Corporate dining and community feasts",
      "Wholesale and retail eco-tableware supply",
    ],
    ecoFriendly: "Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Size", value: "10 Inches" },
      { label: "Type", value: "Disposable" },
      { label: "Application", value: "Full Meals and Food Serving" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "10 Inch Areca Leaf Plate | ArunaShree Enterprises Chennai",
    metaDescription:
      "10 inch natural brown areca leaf dinner plate for full meals and catering. Biodegradable disposable plates from ArunaShree Enterprises, Chennai, India.",
  },
  {
    slug: "12-inch-areca-leaf-plate",
    name: "12 Inch Areca Leaf Plate",
    shortName: "12″ Plate",
    category: "plates",
    categoryLabel: "Areca Leaf Plates",
    sizeLabel: "12 Inches",
    sizeInches: 12,
    sizeSpec: "12 Inches",
    image: "/images/products/plate-12-inch.webp",
    imageAlt:
      "12 Inch large natural brown areca leaf disposable full-meal platter plate",
    description:
      "Expansive 12-inch disposable areca leaf plate crafted for traditional feasts, generous full meals, and grand event food serving.",
    longDescription:
      "Built for hearty traditional meals and large-scale hospitality spreads, our 12 Inch Areca Leaf Plate offers maximum serving space with dependable strength across hot gravies, rice, bread, and multiple side dishes. Each plate retains the natural earthy brown character of fallen areca palm leaves and is shaped purely by heat and pressure.",
    material: "Areca Leaf",
    color: "Natural Brown",
    type: "Disposable",
    application: "Full Meals and Food Serving",
    applications: [
      "Grand traditional meals and festive thalis",
      "Large wedding and banquet buffets",
      "Generous multi-course catering plates",
      "Shared platters and hospitality events",
      "Pan India bulk catering and dealer supply",
    ],
    ecoFriendly: "Biodegradable & Compostable",
    durability: "Sturdy, Heat & Water Resistant",
    businessType: "Manufacturer & Supplier",
    countryOfOrigin: "India",
    specs: [
      { label: "Business Type", value: "Manufacturer & Supplier" },
      { label: "Material", value: "Areca Leaf" },
      { label: "Color", value: "Natural Brown" },
      { label: "Size", value: "12 Inches" },
      { label: "Type", value: "Disposable" },
      { label: "Application", value: "Full Meals and Food Serving" },
      { label: "Durability", value: "Sturdy, Heat & Water Resistant" },
      { label: "Country of Origin", value: "India" },
    ],
    metaTitle: "12 Inch Areca Leaf Plate | ArunaShree Enterprises Chennai",
    metaDescription:
      "12 inch natural brown areca leaf platter plate for full meals and weddings. Sturdy biodegradable plates manufactured in Chennai by ArunaShree Enterprises.",
  },
];

export const PRODUCT_CATEGORIES = [
  {
    id: "plates" as const,
    name: "Areca Leaf Plates",
    href: "/products/plates",
    sizesText: "6, 8, 10 and 12 inches",
    description:
      "Sturdy, natural brown disposable plates suited for snacks, everyday meals, full dining spreads, and banquet food serving.",
    image: "/images/products/category-plates.webp",
    imageAlt:
      "Graduated stack of 6, 8, 10, and 12 inch natural brown areca leaf plates",
    count: PRODUCTS.filter((p) => p.category === "plates").length,
  },
  {
    id: "bowls" as const,
    name: "Areca Leaf Bowls",
    href: "/products/bowls",
    sizesText: "5, 6 and 8 inches",
    description:
      "Round, heat- and water-resistant biodegradable bowls ideal for desserts, gravies, salads, rice bowls, and event catering.",
    image: "/images/products/category-bowls.webp",
    imageAlt:
      "Graduated trio of 5, 6, and 8 inch round natural brown areca leaf bowls",
    count: PRODUCTS.filter((p) => p.category === "bowls").length,
  },
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const otherCategory = PRODUCTS.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  return [...sameCategory, ...otherCategory].slice(0, limit);
}

export const ALL_SIZES = Array.from(
  new Set(PRODUCTS.map((p) => p.sizeInches))
).sort((a, b) => a - b);
