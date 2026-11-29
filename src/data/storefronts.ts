export type BusinessCategory = 'Fashion' | 'Food & Pastries' | 'Solar & Care';

export type ItemKind = 'Product' | 'Service';

export interface BusinessProfile {
  id: string;
  name: string;
  ownerName: string;
  category: BusinessCategory;
  city: string;
  neighbourhood: string;
  whatsappNumber: string;
  tagline: string;
  pickupAddress: string;
  deliveryNote: string;
  replyTime: string;
}

export interface CatalogItem {
  id: string;
  businessId: string;
  kind: ItemKind;
  name: string;
  shortDescription: string;
  fullDescription: string;
  priceNaira: number | null; // null means "Price is not listed — ask owner on WhatsApp"
  unitLabel: string;
  available: boolean;
  unavailableReason?: string;
  restockEstimate?: string;
  imageUrl?: string;
  imageAlt: string;
  serviceIllustration?: 'tailoring' | 'pastry-box' | 'solar-audit';
  highlights: string[];
  leadTime: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_products_only_display_1795864641553.jpg',
  alt: 'Folded indigo and terracotta Adire garments, woven Aso-Oke leather tote bag, beaded leather palm sandals, and amber shea butter jar arranged on a sunlit oak table',
  caption: 'Everyday Elegance · Featured products, Oke-Fia, Osogbo',
};

export const BUSINESSES: BusinessProfile[] = [
  {
    id: 'adaora-atelier',
    name: 'Adaora Atelier',
    ownerName: 'Adaora Nwosu',
    category: 'Fashion',
    city: 'Osogbo',
    neighbourhood: 'Oke-Fia, Osogbo',
    whatsappNumber: '2348034129801',
    tagline: 'Hand-dyed Adire silks, Aso-Oke bags, and tailored group outfits.',
    pickupAddress: '24 Gbongan-Ibadan Road, Oke-Fia, Osogbo',
    deliveryNote: 'Same-day dispatch across Osogbo; 1–2 days to Ibadan, Lagos, and Abuja.',
    replyTime: 'Usually replies in 15 mins',
  },
  {
    id: 'manna-crust',
    name: 'Manna Crust Bakery',
    ownerName: 'Tunde Adebayo',
    category: 'Food & Pastries',
    city: 'Abuja',
    neighbourhood: 'Wuse II, Abuja',
    whatsappNumber: '2348097654321',
    tagline: 'Fresh morning meat pies, puff-puff boxes, and office catering trays.',
    pickupAddress: '82 Aminu Kano Crescent, Wuse II, Abuja',
    deliveryNote: 'Hot delivery within Abuja from 8:00 AM to 6:00 PM daily.',
    replyTime: 'Usually replies in 10 mins',
  },
  {
    id: 'zayd-solar',
    name: 'Zayd Solar & Care',
    ownerName: 'Zayd Bello',
    category: 'Solar & Care',
    city: 'Kano',
    neighbourhood: 'Sabon Gari, Kano',
    whatsappNumber: '2348021983412',
    tagline: 'Portable solar power stations, roof sizing visits, and pure northern shea care.',
    pickupAddress: '27 France Road, Sabon Gari, Kano',
    deliveryNote: 'Nationwide park waybill and doorstep dispatch across 36 states.',
    replyTime: 'Usually replies in 20 mins',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'adire-silk-boubou',
    businessId: 'adaora-atelier',
    kind: 'Product',
    name: 'Hand-dyed Adire Silk Boubou',
    shortDescription: 'Breathable Abeokuta indigo and terracotta silk kaftan, one relaxed fit.',
    fullDescription:
      'Wax-resisted by hand in Osogbo and finished in our Oke-Fia workshop. Cut with deep side pockets and soft French seams so it drapes cleanly in warm weather from morning errands to evening dinner.',
    priceNaira: 38500,
    unitLabel: 'per dress',
    available: true,
    imageUrl: '/src/assets/images/product_adire_boubou_1795863053742.jpg',
    imageAlt: 'Indigo and terracotta hand-dyed Adire silk boubou dress hanging on a wooden hanger against a warm cream wall',
    highlights: [
      '100% breathable crepe silk blend',
      'Fits UK 10 to UK 18 comfortably',
      'Includes matching headwrap scarf',
    ],
    leadTime: 'Ready for same-day Osogbo dispatch',
  },
  {
    id: 'asooke-leather-tote',
    businessId: 'adaora-atelier',
    kind: 'Product',
    name: 'Aso-Oke & Leather Structured Tote',
    shortDescription: 'Loom-woven indigo Aso-Oke paired with full-grain cognac leather handles.',
    fullDescription:
      'Built to carry a 14-inch laptop, charger, and notebook without sagging. Lined inside with thick cotton drill and fitted with a zipped pocket for phones and keys.',
    priceNaira: 52000,
    unitLabel: 'per bag',
    available: true,
    imageUrl: '/src/assets/images/product_asooke_tote_1795863054688.jpg',
    imageAlt: 'Structured handwoven Aso-Oke and cognac tan leather tote bag on a warm stone counter',
    highlights: [
      'Fits up to 14-inch laptops',
      'Brass zip closure and protective base studs',
      'Hand-stitched in Oke-Fia, Osogbo',
    ],
    leadTime: 'Dispatches within 24 hours',
  },
  {
    id: 'asoebi-group-tailoring',
    businessId: 'adaora-atelier',
    kind: 'Service',
    name: 'Bespoke Aso-Ebi Group Tailoring',
    shortDescription: 'Custom wedding and celebration outfits cut for 5 or more guests.',
    fullDescription:
      'Send your fabric or choose from our stocked Ankara and lace bolts. We take virtual measurements via video call or in-person fittings in Osogbo, with numbered garment bags delivered before your event date.',
    priceNaira: null,
    unitLabel: 'custom quote',
    available: true,
    imageAlt: 'Tailoring measurements and fabric swatch layout for custom Aso-Ebi group orders',
    serviceIllustration: 'tailoring',
    highlights: [
      'Group discounts start from 5 outfits',
      'Dedicated WhatsApp fitting tracker',
      'Guaranteed delivery 5 days before event',
    ],
    leadTime: '2 to 3 weeks depending on group size',
  },
  {
    id: 'small-chops-platter',
    businessId: 'manna-crust',
    kind: 'Product',
    name: 'Family Small Chops & Meat Pie Box',
    shortDescription: 'Four flaky beef meat pies, eight glazed puff-puff, and spiced chin-chin.',
    fullDescription:
      'Baked fresh every morning at 7:00 AM using minced brisket, Irish potatoes, and warm nutmeg. Packed in unbleached kraft boxes that keep pastry crisp on Abuja bike dispatch.',
    priceNaira: 18500,
    unitLabel: 'per box',
    available: true,
    imageUrl: '/src/assets/images/product_gourmet_smallchops_1795863054925.jpg',
    imageAlt: 'Freshly baked Nigerian meat pies, golden puff-puff, and chin-chin arranged in an open kraft bakery box',
    highlights: [
      'Zero preservatives, baked fresh daily',
      'Serves 4 to 6 people comfortably',
      'Custom note card included on request',
    ],
    leadTime: 'Delivered warm within 90 minutes in Abuja',
  },
  {
    id: 'zobo-shea-hamper',
    businessId: 'manna-crust',
    kind: 'Product',
    name: 'Weekend Brunch & Zobo Gift Hamper',
    shortDescription: 'Chilled hibiscus zobo bottles paired with spiced shortbread and samosas.',
    fullDescription:
      'Our weekend-only brunch crate with cold-pressed pineapple zobo, 12 crispy chicken samosas, and vanilla shortbread tins.',
    priceNaira: 24000,
    unitLabel: 'per hamper',
    available: false,
    unavailableReason: 'Today’s morning batch is sold out.',
    restockEstimate: 'Next batch opens Monday at 8:00 AM',
    imageUrl: '/src/assets/images/product_zobo_brunch_hamper_1795864558246.jpg',
    imageAlt: 'Kraft gift crate holding two glass bottles of chilled Nigerian hibiscus zobo, crispy samosas, and spiced shortbread',
    highlights: [
      'Freshly brewed pineapple & ginger zobo',
      'Gift-wrapped kraft hamper with ribbon',
      'Pre-orders open for Monday morning',
    ],
    leadTime: 'Pre-order for Monday delivery',
  },
  {
    id: 'office-breakfast-packs',
    businessId: 'manna-crust',
    kind: 'Service',
    name: 'Office Breakfast Catering (20 Packs)',
    shortDescription: 'Individual warm pastry and juice packs for Friday standups or client meetings.',
    fullDescription:
      'Each pack includes one beef or chicken pie, two puff-puff skewers, and a chilled fruit drink. Delivered labelled and ready to hand out at your reception desk.',
    priceNaira: 46000,
    unitLabel: 'for 20 packs',
    available: true,
    imageAlt: 'Illustrated menu sheet for 20-pack Nigerian office breakfast catering boxes',
    serviceIllustration: 'pastry-box',
    highlights: [
      'Individually sealed hygiene packs',
      'Invoice receipt provided for company accounts',
      'Order by 4:00 PM for next-morning drop-off',
    ],
    leadTime: 'Next-morning delivery at 8:30 AM',
  },
  {
    id: 'solar-backup-500wh',
    businessId: 'zayd-solar',
    kind: 'Product',
    name: '500Wh Portable Solar Backup Station',
    shortDescription: 'Quiet LiFePO4 power bank for laptops, Wi-Fi routers, POS terminals, and fans.',
    fullDescription:
      'Keeps a laptop and fibre router running for up to 9 hours without generator noise or fuel queues. Charges from NEPA wall socket or a folding solar panel, with clear digital wattage readout.',
    priceNaira: 195000,
    unitLabel: 'per unit',
    available: true,
    imageUrl: '/src/assets/images/product_solar_backup_kit_1795863055568.jpg',
    imageAlt: 'Matte charcoal 500Wh portable lithium solar power station beside a laptop on an oak desk',
    highlights: [
      '2,500+ cycle LiFePO4 battery cells',
      '12-month Kano & Lagos swap warranty',
      'Pure sine wave AC + fast USB-C PD ports',
    ],
    leadTime: 'Same-day pickup in Kano; 48h nationwide waybill',
  },
  {
    id: 'whipped-shea-butter',
    businessId: 'zayd-solar',
    kind: 'Product',
    name: 'Unrefined Whipped Shea Butter (250ml)',
    shortDescription: 'Cold-whipped Niger State Grade-A shea butter infused with hibiscus oil.',
    fullDescription:
      'Sourced from women’s cooperatives in Bida and whipped slowly without artificial fragrance. Melts on skin contact to calm dry harmattan skin and lock in moisture.',
    priceNaira: 8500,
    unitLabel: 'per 250ml jar',
    available: true,
    imageUrl: '/src/assets/images/product_shea_butter_jar_1795863055218.jpg',
    imageAlt: 'Amber glass jar of whipped Nigerian shea body butter on sandstone beside dried hibiscus petals',
    highlights: [
      '100% raw Grade-A northern shea butter',
      'Reusable amber glass jar, 250ml',
      'Safe for sensitive skin and children',
    ],
    leadTime: 'Ready for dispatch today',
  },
  {
    id: 'shop-solar-audit',
    businessId: 'zayd-solar',
    kind: 'Service',
    name: 'Shop & Home Solar Sizing Visit',
    shortDescription: 'On-site load check and Naira quotation for fridges, sewing machines, or POS desks.',
    fullDescription:
      'Stop guessing inverter sizes. Our technician measures your exact peak wattage on site and hands you a plain-English breakdown of battery hours, panel count, and total installation cost.',
    priceNaira: null,
    unitLabel: 'custom quote',
    available: true,
    imageAlt: 'Solar wattage load sizing checklist and roof panel diagram',
    serviceIllustration: 'solar-audit',
    highlights: [
      'Full wattage meter check included',
      'Written Naira quote valid for 14 days',
      'Available across Kano, Kaduna, and Abuja',
    ],
    leadTime: 'Inspection scheduled within 48 hours',
  },
  {
    id: 'adire-camp-collar-shirt',
    businessId: 'adaora-atelier',
    kind: 'Product',
    name: 'Adire Camp Collar Linen Shirt',
    shortDescription: 'Breathable hand-dyed terracotta and indigo linen shirt, relaxed weekend cut.',
    fullDescription:
      'Cut from washed cotton-linen and hand-dyed in Osogbo with geometric resist patterns. Finished with coconut-shell buttons and side vents for airy comfort in warm weather.',
    priceNaira: 29500,
    unitLabel: 'per shirt',
    available: true,
    imageUrl: '/src/assets/images/product_adire_linen_shirt_1795864400641.jpg',
    imageAlt: 'Folded terracotta and indigo Nigerian Adire linen camp collar shirt on a pale oak table',
    highlights: [
      'Pre-washed cotton-linen, colourfast dye',
      'Available in M, L, XL, and XXL',
      'Sewn in Oke-Fia, Osogbo',
    ],
    leadTime: 'Ready for same-day Osogbo dispatch',
  },
  {
    id: 'beaded-leather-palm-sandals',
    businessId: 'adaora-atelier',
    kind: 'Product',
    name: 'Hand-beaded Leather Palm Sandals',
    shortDescription: 'Full-grain cognac leather flat palms woven with terracotta and ivory glass beads.',
    fullDescription:
      'Hand-lasted with cushioned leather footbeds and textured rubber outsoles so they grip comfortably on tiled floors and outdoor paving alike.',
    priceNaira: 22000,
    unitLabel: 'per pair',
    available: true,
    imageUrl: '/src/assets/images/product_beaded_palm_sandals_1795864400937.jpg',
    imageAlt: 'Pair of cognac leather Nigerian flat palm sandals with terracotta and ivory beadwork on travertine stone',
    highlights: [
      'EU sizes 38 to 45 in stock',
      'Cushioned calfskin insole',
      'Includes drawstring cotton dust bag',
    ],
    leadTime: 'Dispatches within 24 hours from Osogbo',
  },
  {
    id: 'coconut-chinchin-jar',
    businessId: 'manna-crust',
    kind: 'Product',
    name: 'Crunchy Coconut Chin-Chin Tub (1kg)',
    shortDescription: 'Golden bite-sized chin-chin toasted with fresh coconut milk and nutmeg.',
    fullDescription:
      'Fried in small batches using pure vegetable oil and fresh grated coconut so every cube stays light and crisp without feeling oily. Sealed in a reusable airtight pantry jar.',
    priceNaira: 7500,
    unitLabel: 'per 1kg jar',
    available: true,
    imageUrl: '/src/assets/images/product_chinchin_glass_jar_1795864401976.jpg',
    imageAlt: 'Clear glass jar of golden crunchy Nigerian coconut chin-chin cubes on a wooden kitchen counter',
    highlights: [
      '1kg net weight in airtight glass jar',
      'Stays crisp for 6 weeks sealed',
      'Great for family tea breaks and gifting',
    ],
    leadTime: 'Same-day Abuja delivery; 48h nationwide',
  },
  {
    id: 'smoked-pepper-spice-trio',
    businessId: 'manna-crust',
    kind: 'Product',
    name: 'Smoked Pepper & Suya Spice Trio',
    shortDescription: 'Three pantry jars: Smoked Ata Rodo, Abuja Suya Yaji, and Turmeric Ginger.',
    fullDescription:
      'Stone-ground in small batches with zero artificial seasoning cubes or fillers. Adds deep smoky aroma to jollof rice, grilled fish, and weekend suya.',
    priceNaira: 11000,
    unitLabel: 'set of 3 jars',
    available: true,
    imageUrl: '/src/assets/images/product_nigerian_spice_trio_1795864402336.jpg',
    imageAlt: 'Three cork-topped glass jars of smoked Nigerian Ata Rodo, Suya Yaji, and golden turmeric ginger spice on sandstone',
    highlights: [
      '100% pure sun-dried Nigerian spices',
      'Zero MSG or artificial preservatives',
      'Refill pouches available on WhatsApp',
    ],
    leadTime: 'Ready for same-day dispatch',
  },
  {
    id: 'osun-honey-black-soap-set',
    businessId: 'zayd-solar',
    kind: 'Product',
    name: 'Osun Honey & Raw Black Soap Trio',
    shortDescription: 'Two cured Dudu Osun black soap bars paired with wildflower honey and cloth.',
    fullDescription:
      'Made with roasted cocoa pod ash, palm kernel oil, shea butter, and pure unfiltered honey for a gentle daily cleanse that leaves skin soft without tightness.',
    priceNaira: 12500,
    unitLabel: 'per gift set',
    available: true,
    imageUrl: '/src/assets/images/product_black_soap_trio_1795864402729.jpg',
    imageAlt: 'Two bars of raw Nigerian African black soap beside a corked jar of pure honey and folded cotton cloth',
    highlights: [
      'Includes 2 soap bars + 160g raw honey',
      'Unbleached cotton waffle face cloth',
      'Gentle for daily bath and facial care',
    ],
    leadTime: 'Ready for dispatch today',
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Pick your shop layout',
    description:
      'Start from a ready-made template for fashion, food, or services. Swap in your business name, city, and WhatsApp line in minutes.',
  },
  {
    number: '02',
    title: 'Add items and Naira prices',
    description:
      'Upload real photos, set clear Naira prices, mark out-of-stock items honestly, or invite buyers to ask for custom quotes.',
  },
  {
    number: '03',
    title: 'Receive neat WhatsApp orders',
    description:
      'Customers tap once to view full details and send a structured WhatsApp order message—so you know what sold today in one tap.',
  },
];

export const BENTO_BENEFITS = [
  {
    id: 'whatsapp-ready',
    span: 'lg:col-span-2',
    eyebrow: 'Direct to WhatsApp',
    title: 'Turn Instagram DMs into clear, one-tap order summaries',
    description:
      'No more scrolling past twenty "How much?" messages. Every customer message arrives with the exact product name, quantity, and Naira total already filled in.',
    highlight: 'Saves 2+ hours of back-and-forth daily',
  },
  {
    id: 'zero-commission',
    span: 'lg:col-span-1',
    eyebrow: 'Keep 100% of sales',
    title: 'Zero commission on every Naira you earn',
    description:
      'One flat affordable plan. You collect transfers directly into your business bank account.',
    highlight: '0% transaction cut',
  },
  {
    id: 'low-data',
    span: 'lg:col-span-1',
    eyebrow: 'Built for 3G & phones',
    title: 'Loads fast on 390px screens and tight data plans',
    description:
      'Clean paper pages with sharp photos and big 44px buttons—never heavy animations that freeze on mobile.',
    highlight: 'Under 400KB first load',
  },
  {
    id: 'honest-states',
    span: 'lg:col-span-2',
    eyebrow: 'No lost enquiries',
    title: 'Handles sold-out batches and custom pricing without losing the buyer',
    description:
      'When an item is sold out or priced on request, Everyday Elegance shows an honest notice and guides the customer straight to your WhatsApp or enquiry form.',
    highlight: 'Every edge case covered',
  },
];

export const SOCIAL_PROOF_NUMBERS = [
  { value: '1,420+', label: 'Nigerian small shops live' },
  { value: '₦0', label: 'Commission taken per order' },
  { value: '3 taps', label: 'From link click to WhatsApp' },
];

export const TESTIMONIALS = [
  {
    name: 'Chidinma Okafor',
    role: 'Founder, Kobo & Thread',
    location: 'Surulere, Lagos',
    quote:
      'Before Everyday Elegance, customers screenshotted clothes and asked prices one by one. Now I drop one link on my WhatsApp Status and orders come in with sizes and prices already listed.',
    outcome: '+38% faster order confirmation in 6 weeks',
  },
  {
    name: 'Sadiq Danjuma',
    role: 'Owner, Northern Roast Coffee',
    location: 'Barnawa, Kaduna',
    quote:
      'Even when our dark roast bags sell out mid-week, customers see the Monday restock note and message to reserve instead of disappearing.',
    outcome: '19 repeat weekly boxes saved from sold-out notices',
  },
  {
    name: 'Funke Adeyemi',
    role: 'Manager, GreenBowl Kitchen',
    location: 'Ikeja, Lagos',
    quote:
      'Our corporate tray clients hate filling long checkout portals. One tap opens WhatsApp with the 20-pack total ready for our dispatch rider.',
    outcome: '42 office lunch orders closed last month',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Do my customers need to download an app or create an account?',
    answer:
      'No. Your Everyday Elegance page opens straight inside Chrome or Safari from Instagram, TikTok, or WhatsApp Status. Customers browse, pick an item, and message you in three taps.',
  },
  {
    question: 'What happens if some of my services do not have fixed prices?',
    answer:
      'You can leave the price blank for bespoke tailoring, catering quotes, or repair visits. Everyday Elegance automatically displays "Price on request" and gives buyers a direct "Ask owner on WhatsApp" button.',
  },
  {
    question: 'Can I mark an item as sold out without deleting it?',
    answer:
      'Yes. Marking an item unavailable displays a clear notice with when it returns, while still letting interested buyers reach you on WhatsApp or via your Contact form.',
  },
  {
    question: 'What if a customer has a slow network or goes offline?',
    answer:
      'Pages stay light for 3G connections, and enquiry forms save drafts locally if signal drops so customers can send as soon as data returns.',
  },
];

export type OrderStatus = 'pending' | 'confirmed' | 'paid' | 'declined';

export interface WhatsAppOrder {
  id: string;
  orderNumber: string;
  businessId: string;
  businessName: string;
  ownerName: string;
  itemName: string;
  quantity: number;
  totalNaira: number | null;
  customerName: string;
  deliveryNote: string;
  createdAt: string;
  status: OrderStatus;
  kindLabel: string;
}

export const INITIAL_TODAY_ORDERS: WhatsAppOrder[] = [
  {
    id: 'ord-101',
    orderNumber: 'EE-101',
    businessId: 'adaora-atelier',
    businessName: 'Adaora Atelier',
    ownerName: 'Adaora Nwosu',
    itemName: 'Hand-dyed Adire Silk Boubou',
    quantity: 1,
    totalNaira: 38500,
    customerName: 'Ngozi Eze',
    deliveryNote: 'Oke-Fia, Osogbo dispatch',
    createdAt: '09:14 AM',
    status: 'paid',
    kindLabel: 'WhatsApp order',
  },
  {
    id: 'ord-102',
    orderNumber: 'EE-102',
    businessId: 'manna-crust',
    businessName: 'Manna Crust Bakery',
    ownerName: 'Tunde Adebayo',
    itemName: 'Office Breakfast Catering (20 Packs)',
    quantity: 1,
    totalNaira: 46000,
    customerName: 'Damilola Ogunleye',
    deliveryNote: 'Maitama reception desk',
    createdAt: '10:32 AM',
    status: 'confirmed',
    kindLabel: 'WhatsApp order',
  },
  {
    id: 'ord-103',
    orderNumber: 'EE-103',
    businessId: 'zayd-solar',
    businessName: 'Zayd Solar & Care',
    ownerName: 'Zayd Bello',
    itemName: 'Unrefined Whipped Shea Butter (250ml)',
    quantity: 2,
    totalNaira: 17000,
    customerName: 'Hauwa Musa',
    deliveryNote: 'Nassarawa GRA pickup',
    createdAt: '11:05 AM',
    status: 'pending',
    kindLabel: 'WhatsApp order',
  },
];

