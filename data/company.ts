export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.arunashreeenterprises.com";

/**
 * Paste your Google Search Console HTML tag verification token below
 * (or set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel / Cloudflare Pages).
 * Leave empty until you obtain the token from Google Search Console.
 */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "";

export const COMPANY = {
  name: "ArunaShree Enterprises",
  shortName: "ArunaShree",
  tagline: "Naturally Crafted. Sustainably Served.",
  natureOfBusiness: "Manufacturer and Supplier of Areca Leaf Products",
  natureOfBusinessShort: "Manufacturer & Supplier",
  established: "February 2026",
  establishedYear: 2026,
  founder: "Manju Goutham M",
  gstin: "33ACMFA8671P1ZN",
  marketCoverage: "Pan India",
  employees: "Below 10",
  countryOfOrigin: "India",
  productsSummary: "Areca Leaf Plates and Bowls",
  primaryPhone: "+91 90003 33097",
  primaryPhoneHref: "tel:+919000333097",
  secondaryPhone: "+91 99526 69468",
  secondaryPhoneHref: "tel:+919952669468",
  whatsappNumber: "919000333097",
  email: "arunashreeeco@gmail.com",
  emailHref: "mailto:arunashreeeco@gmail.com",
  address: {
    line1: "No. 7A, Perumal Nagar,",
    line2: "Thiruneermalai Main Road,",
    line3: "Vazhuthalambedu, Thirumudivakkam,",
    cityStatePin: "Chennai, Tamil Nadu – 600132, India.",
    city: "Chennai",
    locality: "Thirumudivakkam",
    state: "Tamil Nadu",
    postalCode: "600132",
    country: "IN",
    full: "No. 7A, Perumal Nagar, Thiruneermalai Main Road, Vazhuthalambedu, Thirumudivakkam, Chennai, Tamil Nadu – 600132, India.",
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.+7A,+Perumal+Nagar,+Thiruneermalai+Main+Road,+Vazhuthalambedu,+Thirumudivakkam,+Chennai,+Tamil+Nadu+600132,+India",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Thiruneermalai%20Main%20Road,%20Vazhuthalambedu,%20Thirumudivakkam,%20Chennai,%20Tamil%20Nadu%20600132,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed",
  mission:
    "To provide quality, naturally sourced tableware that supports sustainable living and responsible business practices.",
  vision:
    "To become a trusted manufacturer and supplier of sustainable areca leaf products across India.",
  coreValues: [
    {
      title: "Quality",
      description:
        "Careful selection, heat molding, trimming, and inspection help ensure every plate and bowl is sturdy, clean, and reliable.",
    },
    {
      title: "Sustainability",
      description:
        "We transform naturally fallen and dried areca palm leaves into practical biodegradable and compostable tableware.",
    },
    {
      title: "Customer Satisfaction",
      description:
        "Clear communication, responsive quotations, and attentive order coordination for businesses across India.",
    },
    {
      title: "Integrity",
      description:
        "Honest product details, transparent specifications, and straightforward B2B dealings without exaggerated claims.",
    },
    {
      title: "Reliability",
      description:
        "Consistent focus on product dependability and professional service for recurring and event-based requirements.",
    },
  ],
  highlights: [
    {
      label: "Established in 2026",
      detail: "Founded in February 2026 in Chennai",
    },
    {
      label: "Manufacturer & Supplier",
      detail: "Direct sourcing, molding & supply",
    },
    {
      label: "Pan India Market Coverage",
      detail: "Serving buyers across India",
    },
    {
      label: "Naturally Sourced Materials",
      detail: "Fallen & dried areca palm leaves",
    },
  ],
  catalogue: {
    pdfPath: "/catalogue/arunashree-enterprises-catalogue.pdf",
    isPubliclyAvailable: false,
    pendingMessage:
      "Our updated product brochure PDF with the revised Chennai address is currently being prepared for public download. In the meantime, you can request the latest specifications and pricing directly via WhatsApp.",
  },
} as const;

export const MANUFACTURING_STEPS = [
  {
    step: "01",
    title: "Naturally Fallen Leaf Collection",
    summary:
      "Mature, naturally fallen areca palm leaf sheaths are gathered from the ground without cutting trees.",
    detail:
      "Using fallen sheaths turns an agricultural by-product into the raw material for sturdy single-use tableware, preserving the natural grain and strength of each leaf.",
    image: "/images/sustainability/nature-compost.webp",
    imageAlt:
      "Illustrative view of naturally fallen dried areca palm leaves on fertile ground",
  },
  {
    step: "02",
    title: "Cleaning & Drying",
    summary:
      "Collected leaves are sorted, cleaned to remove dust and debris, and naturally dried to prepare them for molding.",
    detail:
      "Proper cleaning and controlled moisture preparation ensure clean surfaces and consistent flexibility when the leaves enter the heated molding stage.",
    image: "/images/manufacturing/cleaning-drying.webp",
    imageAlt:
      "Illustrative view of cleaned golden-brown areca palm leaves drying naturally in sunlight",
  },
  {
    step: "03",
    title: "Heat & Pressure Molding",
    summary:
      "Prepared leaves are pressed inside heated dies under controlled pressure to form round plates and bowls without chemical treatment.",
    detail:
      "Heat and pressure lock the natural fibers into rigid, heat- and water-resistant shapes while retaining the distinctive organic texture of each sheath.",
    image: "/images/products/plate-10-inch.webp",
    imageAlt:
      "Illustrative view of a heat-molded natural brown areca leaf plate highlighting organic grain",
  },
  {
    step: "04",
    title: "Product Trimming & Finishing",
    summary:
      "Each molded piece is neatly trimmed around the perimeter to create smooth, clean, and comfortable rims.",
    detail:
      "Finishing removes excess outer leaf edges and gives plates and bowls a neat silhouette suitable for dining tables, catering spreads, and food counters.",
    image: "/images/hero/about-craft.webp",
    imageAlt:
      "Illustrative view of finished molded areca leaf plates and bowls stacked beside raw leaf sheaths",
  },
  {
    step: "05",
    title: "Quality Inspection",
    summary:
      "Every finished batch is visually checked for structural firmness, clean appearance, shape consistency, and edge finish.",
    detail:
      "Only sturdy, neatly finished pieces move forward to packaging, helping maintain dependable performance when serving hot or moist food items.",
    image: "/images/products/category-plates.webp",
    imageAlt:
      "Curated stack of round natural brown areca leaf plates showing consistent finish and organic grain",
  },
  {
    step: "06",
    title: "Packaging & Dispatch",
    summary:
      "Approved plates and bowls are stacked cleanly and packed securely for safe storage and transport across India.",
    detail:
      "Thoughtful stacking protects molded rims in transit and makes products convenient to store and handle at restaurants, catering kitchens, and distribution hubs.",
    image: "/images/products/category-bowls.webp",
    imageAlt:
      "Illustrative view of finished areca leaf bowls prepared for neat stacking and dispatch",
  },
] as const;

export const INDUSTRIES_SERVED = [
  {
    title: "Hotels & Restaurants",
    description:
      "Natural-look disposable tableware for buffets, outdoor dining, takeaway sides, and signature eco-conscious service.",
    image: "/images/hero/hero-dining.webp",
  },
  {
    title: "Catering Companies",
    description:
      "Sturdy, heat- and water-resistant plates and bowls built to hold generous portions and full meals reliably.",
    image: "/images/products/category-plates.webp",
  },
  {
    title: "Wedding & Event Organizers",
    description:
      "Warm, organic grain that elevates traditional and contemporary wedding banquets and festive gatherings.",
    image: "/images/hero/about-craft.webp",
  },
  {
    title: "Food Delivery Businesses",
    description:
      "Rigid, natural disposable options for meal servings, snacks, gravies, and desserts across cloud kitchens.",
    image: "/images/products/category-bowls.webp",
  },
  {
    title: "Cafés & Food Courts",
    description:
      "Compact 5- and 6-inch bowls and plates tailored for quick-service counters, snacks, salads, and desserts.",
    image: "/images/products/bowl-6-inch.webp",
  },
  {
    title: "Wholesale Dealers",
    description:
      "Direct manufacturer and supplier coordination for consistent range coverage across seven core SKUs.",
    image: "/images/products/plate-8-inch.webp",
  },
  {
    title: "Retail Distributors",
    description:
      "Cleanly finished, naturally attractive biodegradable tableware suited for eco-conscious retail channels.",
    image: "/images/products/plate-10-inch.webp",
  },
  {
    title: "Corporate Events",
    description:
      "Dependable, presentable, and compostable dining ware for conferences, team lunches, and hospitality events.",
    image: "/images/products/plate-12-inch.webp",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    icon: "Leaf",
    title: "Natural Areca Leaf Material",
    description: "Crafted from naturally fallen and dried areca palm leaf sheaths.",
  },
  {
    icon: "Recycle",
    title: "Biodegradable & Compostable Products",
    description: "Natural disposable tableware that returns cleanly to the environment.",
  },
  {
    icon: "FlaskConicalOff",
    title: "Chemical-Free Manufacturing Process",
    description: "Shaped using heat and pressure with no chemical treatment during molding.",
  },
  {
    icon: "Flame",
    title: "Heat & Water Resistance",
    description: "Engineered to stay reliable with hot dishes, gravies, and moist foods.",
  },
  {
    icon: "ShieldCheck",
    title: "Sturdy and Durable Tableware",
    description: "Firm molded structure that resists bending during food serving.",
  },
  {
    icon: "MapPin",
    title: "Pan India Supply",
    description: "Dispatch and quotation support for customers across India from Chennai.",
  },
  {
    icon: "BadgePercent",
    title: "Competitive Pricing",
    description: "Direct manufacturer-and-supplier pricing shared transparently on enquiry.",
  },
  {
    icon: "Handshake",
    title: "Customer-Focused Service",
    description: "Responsive WhatsApp and phone assistance led by dedicated management.",
  },
] as const;
