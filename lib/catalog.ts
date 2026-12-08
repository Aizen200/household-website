export type CategorySlug =
  | "seating-benches"
  | "tables-storage"
  | "cookware-pots"
  | "dining-serveware"
  | "tea-prep"
  | "lighting-accents";

export interface Category {
  slug: CategorySlug;
  name: string;
  subtitle: string;
  countLabel: string;
  image: string;
}

export interface ProductItem {
  slug: string;
  sku: string;
  name: string;
  categorySlug: CategorySlug;
  categoryLabel: string;
  priceDisplay: string;
  availability: "In Stock" | "Ready to Ship" | "Made to Order";
  material: string;
  dimensions: string;
  city: string;
  image: string;
  hoverImage: string;
  description: string;
  careNote: string;
  highlights: string[];
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  buyer: string;
  itemBought: string;
  city: string;
}

export interface JournalPost {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "seating-benches",
    name: "Seating & Benches",
    subtitle: "Dining chairs, cane seats & entryway benches",
    countLabel: "2 pieces",
    image: "/images/chair-nordic.jpg",
  },
  {
    slug: "tables-storage",
    name: "Tables & Storage",
    subtitle: "Solid teak side tables, consoles & low shelves",
    countLabel: "2 pieces",
    image: "/images/side-table.jpg",
  },
  {
    slug: "cookware-pots",
    name: "Cookware & Pots",
    subtitle: "Hammered brass kadais, handis & cast iron",
    countLabel: "2 pieces",
    image: "/images/cookware-brass.jpg",
  },
  {
    slug: "dining-serveware",
    name: "Dining & Serveware",
    subtitle: "Stoneware dinner sets, walnut platters & bowls",
    countLabel: "2 pieces",
    image: "/images/stoneware-table.jpg",
  },
  {
    slug: "tea-prep",
    name: "Tea, Coffee & Prep",
    subtitle: "Cast-iron kettles, granite mortars & spice jars",
    countLabel: "2 pieces",
    image: "/images/tea-kettle.jpg",
  },
  {
    slug: "lighting-accents",
    name: "Lighting & Accents",
    subtitle: "Brushed brass lamps, trays & quiet table objects",
    countLabel: "2 pieces",
    image: "/images/lamp-brass.jpg",
  },
];

export const ITEMS: ProductItem[] = [
  {
    slug: "turned-teak-side-table",
    sku: "AH-FUR-05",
    name: "Turned Teak Dining & Side Table",
    categorySlug: "tables-storage",
    categoryLabel: "Tables & Storage",
    priceDisplay: "₹7,600",
    availability: "In Stock",
    material: "Reclaimed Burma Teak",
    dimensions: "50 cm diameter × 54 cm height",
    city: "Jaipur Showroom",
    image: "/images/side-table.jpg",
    hoverImage: "/images/journal-workshop.jpg",
    featured: true,
    description:
      "Sculptural bedside or sofa-side table turned from reclaimed architectural teak. Generous lip around the tabletop keeps tea cups and water carafes steady.",
    careNote:
      "Use coasters for steaming hot metal vessels; wipe spills promptly with a damp cloth.",
    highlights: [
      "Each tabletop displays unique natural grain",
      "Smooth satin beeswax oil finish",
      "Share room photos on WhatsApp for pairing advice",
    ],
  },
  {
    slug: "moradabad-brass-kadai",
    sku: "AH-UTN-04",
    name: "Hammered Brass & Cast-Iron Kadai",
    categorySlug: "cookware-pots",
    categoryLabel: "Cookware & Pots",
    priceDisplay: "₹3,450",
    availability: "Ready to Ship",
    material: "Heavy-gauge Brass & Virgin Cast Iron",
    dimensions: "26 cm diameter · 11 cm depth · 1.9 kg",
    city: "Jaipur & Mumbai",
    image: "/images/cast-iron-skillet.jpg",
    hoverImage: "/images/cookware-brass.jpg",
    description:
      "Thick-walled hammered kadai and skillet cookware built for steady heat retention during slow-simmered dals, sabzis, and everyday kitchen prep.",
    careNote:
      "Wash with mild liquid soap and soft sponge. Avoid abrasive steel scrubbers on lined interiors.",
    highlights: [
      "Includes turned neem-wood serving ladle",
      "Gas-stove and open-flame compatible",
      "Care guide shared with every enquiry",
    ],
  },
  {
    slug: "pleated-brass-table-lamp",
    sku: "AH-ACC-03",
    name: "Brushed Brass & Walnut Table Lamp",
    categorySlug: "lighting-accents",
    categoryLabel: "Lighting & Accents",
    priceDisplay: "₹4,400",
    availability: "Ready to Ship",
    material: "Solid Brushed Brass & Spun Shade",
    dimensions: "32 cm shade diameter × 46 cm total height",
    city: "Bengaluru Studio",
    image: "/images/lamp-brass.jpg",
    hoverImage: "/images/serving-tray.jpg",
    description:
      "Weighted brushed brass column lamp with an angled architectural shade. Casts a calm, glare-free pool of warm light across reading tables and consoles.",
    careNote:
      "Wipe with a soft dry cloth; brass naturally develops a soft patina over time.",
    highlights: [
      "Includes warm 2700K E27 LED bulb & braided cord",
      "Inline brass toggle switch",
      "Packed in custom-fitted foam crate for safe transit",
    ],
  },
  {
    slug: "aarav-cane-dining-chair",
    sku: "AH-FUR-01",
    name: "Aarav Oak & Cane Dining Chair",
    categorySlug: "seating-benches",
    categoryLabel: "Seating & Benches",
    priceDisplay: "₹6,800",
    availability: "In Stock",
    material: "Kiln-dried Oak & Natural Timber",
    dimensions: "51 × 53 × 80 cm · Seat height 45 cm",
    city: "Jaipur Showroom",
    image: "/images/chair-nordic.jpg",
    hoverImage: "/images/journal-workshop.jpg",
    description:
      "Hand-joined solid oak dining chair with mortise-and-tenon joints and a contoured timber seat for daily family dining.",
    careNote:
      "Wipe wood with a dry cotton cloth; keep away from standing moisture.",
    highlights: [
      "Available singly or as a matched set of 4 or 6",
      "Natural linseed wax finish with zero synthetic lacquer",
      "Live video inspection of joints available on WhatsApp",
    ],
  },
  {
    slug: "oatmeal-stoneware-dinner-set",
    sku: "AH-DIN-07",
    name: "Speckled Stoneware 12-Piece Set",
    categorySlug: "dining-serveware",
    categoryLabel: "Dining & Serveware",
    priceDisplay: "₹4,900",
    availability: "In Stock",
    material: "High-fired Matte Glazed Stoneware",
    dimensions: "4 dinner plates (27 cm), 4 quarter plates, 4 katori bowls",
    city: "Bengaluru Studio",
    image: "/images/stoneware-table.jpg",
    hoverImage: "/images/serving-tray.jpg",
    description:
      "Wheel-thrown stoneware tableware fired at 1240°C for everyday chipping resistance. Finished in a quiet raw glaze that lets food take center stage.",
    careNote:
      "Dishwasher and microwave safe; stack with felt or linen sheets if tight on cabinet space.",
    highlights: [
      "Lead-free, food-safe mineral glaze",
      "Additional matching carafe or serving bowls available on request",
      "Double-boxed cushioned dispatch or local pickup",
    ],
  },
  {
    slug: "slatted-sheesham-entry-bench",
    sku: "AH-FUR-02",
    name: "Slatted Sheesham Entryway Bench",
    categorySlug: "seating-benches",
    categoryLabel: "Seating & Benches",
    priceDisplay: "₹9,200",
    availability: "Made to Order",
    material: "Seasoned Sheesham (Indian Rosewood)",
    dimensions: "130 × 38 × 44 cm",
    city: "Jaipur Workshop",
    image: "/images/bench-wood.jpg",
    hoverImage: "/images/journal-workshop.jpg",
    description:
      "Low-profile slatted bench sized for hallways, foot-of-bed placement, or pairing with one side of a dining table. Clean tapered legs keep smaller rooms feeling open.",
    careNote:
      "Condition twice a year with beeswax balm to deepen the natural rosewood grain.",
    highlights: [
      "Custom lengths (110 cm – 160 cm) quoted over WhatsApp",
      "Delivered assembled in local cities; flat-bolt legs elsewhere",
      "7–10 day workshop lead time for custom widths",
    ],
  },
  {
    slug: "pre-seasoned-cast-iron-skillet",
    sku: "AH-UTN-09",
    name: "Copper & Brass Cookware Trio",
    categorySlug: "cookware-pots",
    categoryLabel: "Cookware & Pots",
    priceDisplay: "₹2,850",
    availability: "Ready to Ship",
    material: "Heavy-gauge Copper & Brass",
    dimensions: "Skillet 25 cm (2.3 kg) · Saucepan 18 cm",
    city: "Mumbai Warehouse",
    image: "/images/cookware-brass.jpg",
    hoverImage: "/images/kitchen-shelf.jpg",
    description:
      "Heavy hand-finished copper and brass cooking vessels paired for daily sautéing, tempering, and slow-simmered sauces.",
    careNote:
      "Rinse with warm water, dry immediately, and polish exterior with lemon and salt as needed.",
    highlights: [
      "Gas and open-flame compatible",
      "Zero synthetic non-stick coatings",
      "Available separately or as a kitchen starter duo",
    ],
  },
  {
    slug: "cast-iron-tetsubin-kettle",
    sku: "AH-TEA-02",
    name: "Cast-Iron Kettle & Oak Tray Set",
    categorySlug: "tea-prep",
    categoryLabel: "Tea, Coffee & Prep",
    priceDisplay: "₹3,600",
    availability: "In Stock",
    material: "Enameled Cast Iron, Stainless Infuser & Solid Oak",
    dimensions: "900 ml kettle · 36 × 24 cm serving tray",
    city: "Mumbai Warehouse",
    image: "/images/tea-kettle.jpg",
    hoverImage: "/images/stoneware-table.jpg",
    description:
      "Matte-black cast iron teapot with removable fine-mesh infuser and two stoneware cups, grounded on an oiled oak serving tray for slow morning tea rituals.",
    careNote:
      "Hand-wash kettle with warm water only; oil the oak tray once a season.",
    highlights: [
      "Retains tea warmth for up to 45 minutes",
      "Drip-free spout tested before dispatch",
      "Ideal housewarming bundle, gift note included free",
    ],
  },
  {
    slug: "carved-walnut-serving-platter",
    sku: "AH-DIN-11",
    name: "Carved Walnut Platter & Brass Spoons",
    categorySlug: "dining-serveware",
    categoryLabel: "Dining & Serveware",
    priceDisplay: "₹2,400",
    availability: "Ready to Ship",
    material: "Kashmiri Walnut Wood & Forged Brass",
    dimensions: "42 × 22 × 2.5 cm",
    city: "Jaipur Showroom",
    image: "/images/serving-tray.jpg",
    hoverImage: "/images/stoneware-table.jpg",
    description:
      "Single-plank walnut serving board hand-carved with gentle raised rims, accompanied by a pair of hammered brass salad and rice servers.",
    careNote:
      "Never soak wooden platters; wipe clean and condition with food-grade mineral oil.",
    highlights: [
      "Carved from single-piece seasoned walnut",
      "Includes two forged brass serving spoons",
      "Bulk hospitality pricing available via WhatsApp",
    ],
  },
  {
    slug: "consoles-joinery-coffee-table",
    sku: "AH-FUR-08",
    name: "Tenon-Joinery Low Coffee Table",
    categorySlug: "tables-storage",
    categoryLabel: "Tables & Storage",
    priceDisplay: "₹14,500",
    availability: "Made to Order",
    material: "Solid White Oak",
    dimensions: "110 × 60 × 36 cm",
    city: "Jaipur Workshop",
    image: "/images/journal-workshop.jpg",
    hoverImage: "/images/side-table.jpg",
    description:
      "Generously proportioned living-room coffee table showcasing exposed wedged tenon joinery and chamfered undersides. Built to anchor a room for decades.",
    careNote:
      "Keep away from direct AC vents or harsh afternoon sun; clean with barely damp cloth.",
    highlights: [
      "Custom oak or walnut stain samples sent via photo/video",
      "Delivered with felt floor glides installed",
      "2-week build schedule with mid-build WhatsApp photos",
    ],
  },
  {
    slug: "granite-spice-mortar-jars",
    sku: "AH-TEA-06",
    name: "Granite Mortar & Brass Spice Box",
    categorySlug: "tea-prep",
    categoryLabel: "Tea, Coffee & Prep",
    priceDisplay: "₹2,950",
    availability: "In Stock",
    material: "Hand-chiseled Granite & Heavy Brass",
    dimensions: "Mortar 15 cm · Masala Dabba 20 cm (7 cups)",
    city: "Bengaluru Studio",
    image: "/images/kitchen-shelf.jpg",
    hoverImage: "/images/serving-tray.jpg",
    description:
      "Kitchen prep pairing built for daily cooking: a textured granite mortar that crushes whole spices cleanly alongside a heavy-lidded 7-cup brass spice box.",
    careNote:
      "Season new granite mortar by grinding soaked rice once before first spice batch.",
    highlights: [
      "Includes matching brass measuring spoon",
      "Airtight inner lid keeps whole spices crisp",
      "Fast dispatch within 24 hours of confirmation",
    ],
  },
  {
    slug: "minimal-oak-wall-shelf-lamp",
    sku: "AH-ACC-09",
    name: "Brass Wall Sconce & Oak Catchall",
    categorySlug: "lighting-accents",
    categoryLabel: "Lighting & Accents",
    priceDisplay: "₹3,800",
    availability: "Ready to Ship",
    material: "Spun Brass & Oiled Oak",
    dimensions: "Sconce projection 22 cm · Tray 24 × 12 cm",
    city: "Mumbai Warehouse",
    image: "/images/lamp-brass.jpg",
    hoverImage: "/images/serving-tray.jpg",
    description:
      "Warm spun-brass bedside wall sconce paired with a milled oak catchall tray for keys, glasses, and watches.",
    careNote:
      "Requires standard wall point or plug-in cord option (specify on WhatsApp).",
    highlights: [
      "Plug-in braided fabric cord option available",
      "Soft warm diffused downlight",
      "Mounting hardware included in box",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I asked for close-up photos of the dining chair joints and cane tension on WhatsApp. Got a 20-second video in eight minutes and confirmed four chairs the same evening.",
    buyer: "Ananya Sharma",
    itemBought: "Aarav Oak & Cane Dining Chair (Set of 4)",
    city: "Jaipur",
  },
  {
    quote:
      "No endless cart or shipping surprises. They weighed the brass kadai on camera, explained kalai care in plain words, and arranged next-day delivery in Bengaluru.",
    buyer: "Rohan Deshmukh",
    itemBought: "Hammered Brass Kadai & Cast-Iron Skillet",
    city: "Bengaluru",
  },
  {
    quote:
      "The stoneware plates looked identical to the daylight photos they shared on chat. Paying on handover made furnishing our new apartment feel completely stress-free.",
    buyer: "Priya Menon",
    itemBought: "Speckled Stoneware 12-Piece Set",
    city: "Mumbai",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "how-to-spot-a-well-made-wooden-chair",
    category: "Furniture",
    date: "November 18, 2026",
    readTime: "4 min read",
    title: "Five things to check in a chair photo before you enquire",
    excerpt:
      "Joints, wood grain continuity, stretcher height, and seat weave: what actually tells you a dining chair will stay sturdy for twenty years.",
    image: "/images/journal-workshop.jpg",
    body: [
      "When you browse furniture online, polished angles hide the places where everyday wear actually happens. Before you message a seller or place an order, zoom in on where the legs meet the seat rails.",
      "Look for tight, flush joinery with minimal putty filler. Mortise-and-tenon or dowelled joints hold up far better under sideways rocking than single-screw brackets.",
      "On cane or rattan seats, check that the outer spline sits evenly inside its groove and that the weave has slight drum-like tension without brittle fray along the front edge.",
      "Whenever you enquire with us on WhatsApp, feel free to ask for an underside photo or a quick push-test video in daylight. It is the fastest way to buy wood furniture with confidence.",
    ],
  },
  {
    slug: "caring-for-brass-and-cast-iron-utensils",
    category: "Utensils",
    date: "November 6, 2026",
    readTime: "5 min read",
    title: "Cooking with brass and cast iron: simple routines that last",
    excerpt:
      "Why traditional kalai-lined brass and virgin cast iron cook more evenly than coated pans, and the two-minute habit that keeps them spotless.",
    image: "/images/cookware-brass.jpg",
    body: [
      "Heavy-gauge brass (pital) and sand-cast iron heat evenly and hold warmth long after you lower the flame. Unlike thin coated pans that peel after two years, both materials improve with use.",
      "For tin-lined brass kadais and handis, always cook on low-to-medium heat with oil or liquid already in the vessel, and wash with a soft sponge rather than steel wool.",
      "For cast iron, skip soaking in the sink. Rinse while warm, wipe dry over a low burner for thirty seconds, and smooth in two drops of neutral cooking oil.",
      "Not sure which pot size fits a 2-person or 6-person kitchen? Message us on WhatsApp with what you cook most often and we will hold two sizes side by side for comparison.",
    ],
  },
  {
    slug: "sizing-dining-and-entryway-pieces",
    category: "Living",
    date: "October 24, 2026",
    readTime: "4 min read",
    title: "Measuring a compact dining room or hallway before you pick a bench",
    excerpt:
      "Clearance rules of thumb for pairing benches, round side tables, and stoneware without crowding the room.",
    image: "/images/bench-wood.jpg",
    body: [
      "Benches work remarkably well in tighter urban apartments because they tuck cleanly underneath the table apron when nobody is seated, freeing visual floor space.",
      "Aim for at least 75 cm of clearance behind dining chairs and 55 cm behind a bench. For entryway benches, a 36–38 cm depth lets people sit comfortably to lace shoes without blocking the door swing.",
      "If you send us a quick phone photo of your corner or dining wall on WhatsApp along with rough tape measurements, our team can suggest the exact piece width that fits.",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How do I enquire or buy an item?",
    answer:
      "There is no cart or account checkout. Tap 'Enquire on WhatsApp' on any furniture piece or utensil and a message with the item name and SKU opens directly in WhatsApp so you can confirm availability, request extra photos, and book delivery or pickup.",
  },
  {
    question: "Can I see real daylight photos or a video before confirming?",
    answer:
      "Yes. Because wood grain, hand-hammered brass, and stoneware glazes vary slightly from piece to piece, we happily send fresh daylight photos or a short walkaround video of the exact unit before we pack or reserve it.",
  },
  {
    question: "How do payments work?",
    answer:
      "For in-stock items in showroom cities (Jaipur, Mumbai, Bengaluru), you can pay via UPI, bank transfer, or cash on handover after inspecting the piece. Made-to-order wood furniture requires a small confirmation deposit once dimensions are agreed on WhatsApp.",
  },
  {
    question: "Do you handle full kitchen or home-set enquiries?",
    answer:
      "Yes, many clients furnish an entire dining nook or kitchen shelf in one WhatsApp thread. Message us your list of chairs, tables, cookware, and tableware and we will share a combined quote and bundle delivery plan.",
  },
  {
    question: "How does delivery work for heavy furniture vs. utensils?",
    answer:
      "Utensils, stoneware, and lamps ship pan-India in cushioned double-walled boxes within 2–5 days. Solid wood furniture is delivered assembled in our local hub cities within 1–2 days, or crated for intercity transport.",
  },
  {
    question: "What if a piece doesn't fit my space or arrives damaged?",
    answer:
      "If anything arrives damaged in transit, share an unboxing photo on WhatsApp within 24 hours for an immediate replacement or full refund. For local deliveries, you can inspect the finish on handover before settling the balance.",
  },
];
