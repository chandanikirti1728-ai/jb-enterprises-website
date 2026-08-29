import { Product, CategoryInfo, Review } from '../types';

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    id: 'earrings',
    name: 'Earrings',
    description: 'Statement Jhumkas, Polki drops, Kundan chandbalis & American Diamond studs',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    itemCount: 48,
    gender: 'women',
    badge: 'Popular'
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    description: 'Royal Chokers, layered chains, antique temple harams & elegant pendants',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    itemCount: 36,
    gender: 'women',
    badge: 'Trending'
  },
  {
    id: 'rings',
    name: 'Rings',
    description: 'Solitaire CZ rings, eternity bands, royal signet rings & adjustable fits',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    itemCount: 28,
    gender: 'unisex'
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    description: 'Tennis CZ bracelets, evil eye charms, Cuban link cuffs & sleek kada bracelets',
    image: 'https://images.unsplash.com/photo-1611591475825-98308f657519?auto=format&fit=crop&w=800&q=80',
    itemCount: 24,
    gender: 'unisex'
  },
  {
    id: 'bangles',
    name: 'Bangles',
    description: 'Traditional matte gold kadas, velvet finish sets & openable stone-studded bangles',
    image: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80',
    itemCount: 30,
    gender: 'women'
  },
  {
    id: 'jewellery-sets',
    name: 'Jewellery Sets',
    description: 'Complete bridal & festive sets including necklace, matching earrings & maang tikka',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    itemCount: 22,
    gender: 'women',
    badge: 'Bestseller'
  },
  {
    id: 'mens-jewellery',
    name: "Men's Jewellery",
    description: 'Heavy Cuban chains, royal signet rings, textured kada bracelets & kurta buttons',
    image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=800&q=80',
    itemCount: 32,
    gender: 'men',
    badge: 'Men Exclusive'
  },
  {
    id: 'new-arrivals',
    name: 'New Arrivals',
    description: 'Fresh 2026 runway-inspired designs crafted with anti-tarnish micro gold plating',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    itemCount: 18,
    gender: 'unisex',
    badge: 'Just In'
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'jb-01',
    name: 'Royal Heritage Kundan & Pearl Choker Set',
    slug: 'royal-heritage-kundan-pearl-choker-set',
    price: 1899,
    originalPrice: 3799,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 142,
    category: 'jewellery-sets',
    categoryName: 'Jewellery Sets',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Experience royal grandeur with this handcrafted Kundan choker set adorned with lustrous faux seed pearls and precision-faceted stones. Coated with premium 24K micron gold polish ensuring prolonged shine without discoloration. Includes matching jhumka earrings and adjustable dori back.',
    shortDescription: 'Handcrafted Kundan choker set with pearls & matching earrings.',
    highlights: [
      '24K Micro Gold Plated Brass Alloy',
      'Hand-set Kundan stones with natural freshwater pearl finish',
      'Hypoallergenic & Lead/Nickel Free',
      'Adjustable traditional drawstring closure fits all neck sizes',
      'Comes with luxury J&B Enterprises satin keepsake pouch'
    ],
    specifications: {
      material: 'High-Grade Brass Alloy',
      plating: '24K Micro Gold & Anti-Tarnish Lacquer',
      stoneType: 'Faux Kundan & Shell Pearls',
      closureType: 'Adjustable Silk Dori Drawstring',
      weight: '115 grams (Set total)',
      dimensions: 'Choker length 22cm, Drop 4.5cm, Earrings 5.2cm',
      careInstructions: 'Store in airtight box. Avoid direct perfumes, hairsprays, and moisture.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isBestseller: true,
    isTrending: true,
    tags: ['kundan', 'bridal', 'wedding', 'choker', 'pearl', 'festive', 'necklace set']
  },
  {
    id: 'jb-02',
    name: 'Regal Peacock Antique Temple Jhumkas',
    slug: 'regal-peacock-antique-temple-jhumkas',
    price: 849,
    originalPrice: 1699,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 98,
    category: 'earrings',
    categoryName: 'Earrings',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Captivating South-Indian inspired antique temple jhumkas featuring an ornate peacock motif crowned with ruby-tinted cubic zirconia and delicate tinkling bell drops. Light-weight hollow core structure designed for effortless all-day festive comfort.',
    shortDescription: 'Antique matte gold temple jhumkas with ruby CZ stones.',
    highlights: [
      'Antique 1-Gram Matte Gold Finish',
      'Detailed hand-carved peacock crest',
      'Push-back closure with secure comfort stoppers',
      'Sweat-resistant coating'
    ],
    specifications: {
      material: 'Copper-Brass Alloy',
      plating: 'Antique Matte Gold Polish',
      stoneType: 'Ruby Simulated CZ & Tiny Pearls',
      closureType: 'Push Back with Rubber Stoppage',
      weight: '34 grams',
      dimensions: 'Length 6.5cm x Width 3.0cm',
      careInstructions: 'Wipe gently with dry cotton cloth after wearing.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isBestseller: true,
    tags: ['jhumka', 'antique', 'temple', 'south indian', 'peacock', 'earrings']
  },
  {
    id: 'jb-03',
    name: "Men's 18K Gold Plated Heavy Cuban Link Chain (9mm)",
    slug: 'mens-18k-gold-plated-heavy-cuban-link-chain',
    price: 1299,
    originalPrice: 2599,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 184,
    category: 'mens-jewellery',
    categoryName: "Men's Jewellery",
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'A bold, masculine statement chain forged from solid surgical-grade stainless steel and double PVD coated with 18K yellow gold. Fully waterproof, sweat-resistant, and immune to tarnishing or green skin discoloration. Features an ultra-secure double-locking box clasp.',
    shortDescription: '9mm heavy Cuban curb chain with 18K waterproof gold PVD plating.',
    highlights: [
      '316L Surgical Stainless Steel Core',
      'Advanced 18K Gold PVD Vacuum Plating',
      '100% Waterproof & Sweatproof',
      'Heavyweight substantial feel without neck strain',
      'Custom reinforced double-safety clasp'
    ],
    specifications: {
      material: '316L Marine Grade Stainless Steel',
      plating: '18K Real Gold PVD Ion Plating',
      stoneType: 'None (Polished Solid Metal)',
      closureType: 'Custom Double-Lock Box Clasp',
      weight: '72 grams',
      dimensions: 'Length 22 inches (55cm), Width 9mm',
      careInstructions: 'Wear during gym, shower or swim. Simply rinse with clean water.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isBestseller: true,
    isTrending: true,
    tags: ['mens chain', 'cuban link', '18k gold', 'waterproof', 'men style', 'hip hop']
  },
  {
    id: 'jb-04',
    name: 'Dazzling Solitaire Diamond Halo Cocktail Ring',
    slug: 'dazzling-solitaire-diamond-halo-cocktail-ring',
    price: 799,
    originalPrice: 1599,
    discountPercentage: 50,
    rating: 4.7,
    reviewsCount: 86,
    category: 'rings',
    categoryName: 'Rings',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'An ethereal luxury statement ring featuring a 2.5 carat equivalent 5A Grade Swiss Cubic Zirconia centerpiece encircled by a double micro-pavé halo. Crafted with rhodium and 18K white-gold dip that rivals authentic diamond jewellery.',
    shortDescription: '5A CZ Solitaire with double micro-pavé halo and adjustable shank.',
    highlights: [
      '5A Hearts & Arrows Cut Swiss Cubic Zirconia',
      'Mirror-finish Rhodium and 18K White Gold Plating',
      'Comfort-fit adjustable band fits ring sizes 6 to 9',
      'Prong-set stones for maximum light reflection'
    ],
    specifications: {
      material: 'Fine Brass Alloy with Rhodium Finish',
      plating: '18K White Gold & Rhodium Dip',
      stoneType: '5A Grade Flawless Cubic Zirconia',
      closureType: 'Smooth Adjustable Comfort Shank',
      weight: '7.8 grams',
      dimensions: 'Center stone 8.5mm diameter',
      careInstructions: 'Clean with soft microfiber cloth to maintain sparkle.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isNew: true,
    tags: ['ring', 'solitaire', 'diamond look', 'cz', 'cocktail ring', 'engagement look']
  },
  {
    id: 'jb-05',
    name: 'Sparkling 4mm Eternity Tennis CZ Bracelet',
    slug: 'sparkling-4mm-eternity-tennis-cz-bracelet',
    price: 999,
    originalPrice: 1999,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 112,
    category: 'bracelets',
    categoryName: 'Bracelets',
    gender: 'unisex',
    images: [
      'https://images.unsplash.com/photo-1611591475825-98308f657519?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The quintessential emblem of effortless elegance. A continuous line of brilliant-cut 4mm simulated diamonds prong-set on flexible, fluid links with an integrated double safety clasp. Available in 18K Yellow Gold and Platinum Rhodium tones.',
    shortDescription: 'Classic 4mm tennis bracelet with brilliant cut CZ stones.',
    highlights: [
      'Individually hand-set 4mm brilliant CZ crystals',
      'Flexible articulated links move naturally with wrist',
      'Secure fold-over safety box clasp',
      'Anti-snag rounded prong construction'
    ],
    specifications: {
      material: 'Brass & Alloy',
      plating: '18K Micro Gold & Electro-Coat Protection',
      stoneType: 'AAA+ Round Brilliant Cut CZ',
      closureType: 'Fold-over Clasp with Twin Side Latches',
      weight: '18 grams',
      dimensions: 'Standard 7.0 inch length (18cm) + 1 inch extension link',
      careInstructions: 'Store flat in dry conditions.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isBestseller: true,
    tags: ['tennis bracelet', 'cz', 'bracelet', 'glamour', 'western', 'daily wear']
  },
  {
    id: 'jb-06',
    name: 'Traditional Polki & Ruby Openable Matte Bangles (Set of 2)',
    slug: 'traditional-polki-ruby-openable-matte-bangles',
    price: 1149,
    originalPrice: 2299,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 76,
    category: 'bangles',
    categoryName: 'Bangles',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Adorn your wrists with these regal openable kadas featuring uncut polki stones alternating with ruby red highlights and fine filigree wirework. Easy side-screw hinge mechanism allows effortless wear across standard sizes 2.4, 2.6, and 2.8.',
    shortDescription: 'Openable matte gold kada pair with uncut polki & ruby stones.',
    highlights: [
      'Set of 2 Openable Screw Kadas',
      'Micro antique yellow gold plating',
      'Detailed floral filigree carvings',
      'Smooth inner surface will not pull clothes or scratch skin'
    ],
    specifications: {
      material: 'Copper Brass Metal Base',
      plating: 'Matte Temple Gold Micro-Plating',
      stoneType: 'Simulated Polki & Ruby Glass Gems',
      closureType: 'Side Hinge with Locking Screw',
      weight: '68 grams (Pair)',
      dimensions: 'Inner Diameter fits 2.4 to 2.6 size wrists',
      careInstructions: 'Do not soak in water. Store in provided velvet roll.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    tags: ['bangles', 'kada', 'polki', 'wedding', 'traditional', 'jewellery']
  },
  {
    id: 'jb-07',
    name: "Men's Royal Lion Crest Signet Ring (18K Gold Plated)",
    slug: 'mens-royal-lion-crest-signet-ring',
    price: 699,
    originalPrice: 1399,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 163,
    category: 'mens-jewellery',
    categoryName: "Men's Jewellery",
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'An emblem of courage and authority. Sculpted in high relief with a roaring lion visage against a textured sunburst medallion. Solid stainless steel base ensures this ring never bends, discolors, or oxidizes.',
    shortDescription: 'Embossed 3D Lion signet ring in waterproof 18K gold stainless steel.',
    highlights: [
      'Sculpted 3D Relief Lion Crest',
      'Solid 316L Stainless Steel Base',
      'Resistant to sweat, water, and daily wear',
      'Ergonomic comfort-tapered inner band'
    ],
    specifications: {
      material: '316L Surgical Stainless Steel',
      plating: '18K Real Gold PVD Coating',
      stoneType: 'Engraved Relief Metal',
      closureType: 'Solid Band (Available Sizes 8, 9, 10, 11)',
      weight: '16.5 grams',
      dimensions: 'Front face 18mm x 16mm',
      careInstructions: 'Wipe clean as needed. Safe in water.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isBestseller: true,
    tags: ['men ring', 'lion ring', 'signet', 'gold ring', 'royal', 'men accessories']
  },
  {
    id: 'jb-08',
    name: 'Minimalist Layered Paperclip & Herringbone Gold Necklace',
    slug: 'minimalist-layered-paperclip-herringbone-gold-necklace',
    price: 899,
    originalPrice: 1799,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 94,
    category: 'necklaces',
    categoryName: 'Necklaces',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The viral modern trend duo. Combines a silky flat herringbone snake chain with a contemporary paperclip link chain on a single easy-fastening clasp. Perfect for office shirts, chic evening dresses, and daily layering.',
    shortDescription: 'Dual-layered snake & paperclip chain with anti-tarnish e-coating.',
    highlights: [
      'Dual Layer 2-in-1 Design on Single Clasp',
      '18K Yellow Gold Multi-Dip Finish',
      'Anti-tarnish waterproof protective shield',
      '2-inch extender chain for tailored collarbone fit'
    ],
    specifications: {
      material: 'Stainless Steel Core',
      plating: '18K Gold PVD Anti-Fade Plating',
      stoneType: 'None',
      closureType: 'Lobster Claw Clasp with 5cm Extender',
      weight: '14 grams',
      dimensions: 'Inner layer 40cm, Outer layer 45cm + 5cm extender',
      careInstructions: 'Waterproof. Safe for daily lifestyle wear.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isNew: true,
    isTrending: true,
    tags: ['layered chain', 'paperclip', 'herringbone', 'western necklace', 'modern gold', 'office wear']
  },
  {
    id: 'jb-09',
    name: 'Crescent Moon Polki Chandbali Earrings with Emerald Beads',
    slug: 'crescent-moon-polki-chandbali-earrings-emerald',
    price: 949,
    originalPrice: 1899,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 120,
    category: 'earrings',
    categoryName: 'Earrings',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Stunning crescent-shaped Chandbali statement earrings studded with sparkling polki crystals and cascading hydro emerald green drop beads. Brings majestic royal charm to any saree, lehenga, or anarkali suit.',
    shortDescription: 'Polki crescent chandbalis with emerald green drop bead accents.',
    highlights: [
      'High-grade Kundan Polki stones',
      'Vibrant emerald glass drops',
      'Lightweight filigree alloy prevents earlobe stretching',
      'Includes silicone comfort backing discs'
    ],
    specifications: {
      material: 'Brass & Alloy',
      plating: 'Micro Gold Plated',
      stoneType: 'Faux Polki Kundan & Emerald Hydro Beads',
      closureType: 'Post Back with Butterfly Nut',
      weight: '28 grams',
      dimensions: 'Length 7.5cm x Width 4.8cm',
      careInstructions: 'Keep away from moisture and cosmetic sprays.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isBestseller: true,
    tags: ['chandbali', 'emerald', 'kundan', 'earrings', 'wedding wear', 'festive']
  },
  {
    id: 'jb-10',
    name: "Men's Sleek Matte Gold Stainless Steel Kada / Bangle",
    slug: 'mens-sleek-matte-gold-stainless-steel-kada',
    price: 899,
    originalPrice: 1799,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 135,
    category: 'mens-jewellery',
    categoryName: "Men's Jewellery",
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1611591475825-98308f657519?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'A minimalist, masculine kada bracelet with a beveled brushed center and high-polish chamfered gold edges. Forged in solid stainless steel for lifetime durability, no fading, and zero maintenance.',
    shortDescription: 'Solid 8mm brushed gold kada in 316L waterproof stainless steel.',
    highlights: [
      'Dual-texture finish: Brushed satin & Mirror edges',
      'Solid non-bendable stainless steel construction',
      'Rust-proof, sweat-proof, pool-safe',
      'Available in 60mm and 65mm wrist diameters'
    ],
    specifications: {
      material: '316L Stainless Steel',
      plating: '18K Gold Vacuum Ion Plating',
      stoneType: 'None',
      closureType: 'Slip-on Openable Spring Latch',
      weight: '38 grams',
      dimensions: 'Width 8mm, Thickness 3mm, Circumference 19.5cm',
      careInstructions: 'Safe for daily bath and workout wear.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    tags: ['men kada', 'bracelet', 'gold kada', 'punjabi kada', 'stainless steel', 'men jewellery']
  },
  {
    id: 'jb-11',
    name: 'Western Emerald Green & American Diamond Statement Choker',
    slug: 'western-emerald-green-american-diamond-statement-choker',
    price: 1599,
    originalPrice: 3199,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 88,
    category: 'jewellery-sets',
    categoryName: 'Jewellery Sets',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'An enchanting red-carpet statement choker set featuring teardrop simulated Colombian emerald stones framed by brilliant micro-prong American Diamonds (Cubic Zirconia). Includes matching chandelier drop earrings.',
    shortDescription: 'American Diamond and teardrop emerald necklace set with earrings.',
    highlights: [
      '5A Diamond-cut Cubic Zirconia + Lab Emerald crystals',
      'Rhodium platinum-dip finish preventing oxidation',
      'Smooth articulable mesh back conforms flush against the collarbone',
      'Includes premium matching teardrop dangle earrings'
    ],
    specifications: {
      material: 'Alloy & Rhodium Plating',
      plating: 'High-Luster White Rhodium Dip',
      stoneType: 'Cubic Zirconia & Hydro Green Emerald',
      closureType: 'Lobster Lock with Extension Chain',
      weight: '78 grams',
      dimensions: 'Necklace drop 3.8cm, Earrings 4.5cm length',
      careInstructions: 'Store in soft velvet pouch provided.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isNew: true,
    tags: ['emerald', 'ad necklace', 'american diamond', 'choker', 'cocktail', 'reception']
  },
  {
    id: 'jb-12',
    name: 'Evil Eye Protection Mother-of-Pearl Charm Bracelet',
    slug: 'evil-eye-protection-mother-of-pearl-charm-bracelet',
    price: 649,
    originalPrice: 1299,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 104,
    category: 'bracelets',
    categoryName: 'Bracelets',
    gender: 'unisex',
    images: [
      'https://images.unsplash.com/photo-1611591475825-98308f657519?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Channel positive vibes and ward off negativity with this elegant Turkish evil eye charm bracelet, accented with natural iridescent mother-of-pearl disc and pavé cubic zirconia on a 18K gold paperclip link chain.',
    shortDescription: 'Protective evil eye & mother-of-pearl charm on 18K gold chain.',
    highlights: [
      'Natural Mother-of-Pearl & Sapphire CZ Center',
      '18K Yellow Gold Anti-Tarnish Finish',
      'Adjustable wrist fit with sliding bolo bead or extension',
      'Popular gifting bestseller'
    ],
    specifications: {
      material: 'Stainless Steel & Brass',
      plating: '18K Gold Plated',
      stoneType: 'Simulated Sapphire CZ & Mother of Pearl',
      closureType: 'Lobster Clasp + 4cm Extender',
      weight: '9 grams',
      dimensions: 'Chain 16cm + 4cm extender',
      careInstructions: 'Water resistant. Wipe dry after exposure.',
      skinFriendly: true,
      antiTarnish: true
    },
    inStock: true,
    isTrending: true,
    tags: ['evil eye', 'charm bracelet', 'nazar', 'gold bracelet', 'daily wear', 'gift']
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'Pooja Sharma',
    rating: 5,
    date: 'August 14, 2026',
    title: 'Looks 100% like real gold jewellery!',
    comment: 'I ordered the Royal Heritage Kundan Choker for my brother’s wedding. The polish and weight feel extremely luxurious. Multiple guests thought it was real 22K gold! Anti-tarnish quality is top notch.',
    verifiedBuyer: true,
    productName: 'Royal Heritage Kundan & Pearl Choker Set',
    avatarBg: 'bg-amber-100 text-amber-800'
  },
  {
    id: 'rev-2',
    author: 'Rohan Mehra',
    rating: 5,
    date: 'August 20, 2026',
    title: 'Best heavy Cuban chain for men online',
    comment: 'The 9mm Cuban link chain has substantial weight and the 18K gold color looks authentic without that cheap orange tint. I have worn it to the gym and showers, zero fading or discoloration.',
    verifiedBuyer: true,
    productName: "Men's 18K Gold Plated Heavy Cuban Link Chain",
    avatarBg: 'bg-stone-200 text-stone-800'
  },
  {
    id: 'rev-3',
    author: 'Ananya Deshmukh',
    rating: 5,
    date: 'August 22, 2026',
    title: 'Exquisite finishing & fast delivery',
    comment: 'Loved the peacock temple jhumkas! Very lightweight on ears and the antique gold color is pristine. J&B Enterprises packaging is premium with a velvet box. Truly value for money.',
    verifiedBuyer: true,
    productName: 'Regal Peacock Antique Temple Jhumkas',
    avatarBg: 'bg-rose-100 text-rose-800'
  },
  {
    id: 'rev-4',
    author: 'Vikramaditya Roy',
    rating: 5,
    date: 'August 25, 2026',
    title: 'Lion signet ring is magnificent',
    comment: 'The 3D detailing of the lion ring is sharp and sharp-looking. Great fit, heavyweight steel, and the gold shine is holding up perfectly.',
    verifiedBuyer: true,
    productName: "Men's Royal Lion Crest Signet Ring",
    avatarBg: 'bg-emerald-100 text-emerald-800'
  }
];

export const BRAND_INFO = {
  name: 'J&B Enterprises',
  tagline: 'Elegance That Completes Your Look',
  subtitle: 'Stylish imitation jewellery for every occasion.',
  description: 'J&B Enterprises is a premier fashion and imitation jewellery house dedicated to crafting timeless luxury designs for modern women and men. Founded with a vision to make breathtaking, runway-level adornments accessible to everyone, we blend heritage Indian artisan craftsmanship with contemporary waterproof anti-tarnish metallurgy.',
  phone: '+91 98200 12345',
  whatsapp: '+919820012345',
  email: 'support@jbenterprises.com',
  address: 'Shop No. 14, Heritage Jewels Arcade, Zaveri Bazaar, Mumbai, Maharashtra - 400002',
  marketplaces: {
    meesho: 'https://www.meesho.com',
    flipkart: 'https://www.flipkart.com'
  },
  social: {
    instagram: 'https://instagram.com',
    snapchat: 'https://snapchat.com'
  },
  highlights: [
    {
      title: 'Anti-Tarnish & Waterproof',
      description: 'Advanced micro-gold and PVD electro-coating ensures your jewellery remains radiant without fading or blackening.',
      icon: 'ShieldCheck'
    },
    {
      title: '100% Skin Friendly',
      description: 'Strictly lead-free, nickel-free and hypoallergenic materials safe for all sensitive skin types.',
      icon: 'Sparkles'
    },
    {
      title: 'Handcrafted Heritage Artistry',
      description: 'Every piece is intricately shaped, stone-set, and hand-polished by master artisans.',
      icon: 'Crown'
    },
    {
      title: 'Pan-India Fast Dispatch',
      description: 'Free express shipping on all orders above ₹999 with cash on delivery and real-time tracking.',
      icon: 'Truck'
    }
  ]
};
