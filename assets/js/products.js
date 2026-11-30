/* =====================================================================
   SHREE SHYAM JEWELLERS — PRODUCT CATALOGUE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to add, change or remove
   products. The design reads everything from here.

   HOW TO ADD A PRODUCT (full guide in SETUP-GUIDE.md):
   1. Upload the photo to your Google Drive folder and copy its share link.
   2. Copy one { ... } block below, paste it at the TOP of the list,
      and change the details. Keep the commas between blocks!
   3. "id" must be unique, lowercase, with dashes instead of spaces.

   FIELD GUIDE
   id          unique web name, e.g. "kundan-choker-red"
   name        product name shown on the site
   category    one of the keys in CATEGORIES below
   colours     any of: white, ruby, emerald, sapphire, multicolour, pastel, pearl
   occasions   any of: bridal, festive, party, daily, gifting
   badges      any of: "Bestseller", "New Arrival", "Bridal Pick"  (or leave [])
   limited     true  = part of the small LIMITED EDITION collection for individual
               buyers (shown on limited-edition.html, with an "Order" button).
               Leave it out (or false) for normal WHOLESALE catalogue products.
   price       a number like 1299  — or null to show "Wholesale Price on Request"
               (for limited-edition pieces: "Price on request")
   mrp         optional "was" price (number) to show a strike-through, or null
   images      list of photo links: Google Drive share links (first one is the main photo)
   includes    what comes in the set
   added       date added "YYYY-MM-DD" (used for "Newest" sorting)
   description 1–3 sentences
   details     optional overrides for material / plating / size
   ===================================================================== */

const CATEGORIES = {
  "statement":   { label: "Statement Pendant Sets", hi: "शाही",   image: "jali-medallion-set",    blurb: "Bold medallion pendants that become the centre of every look." },
  "floral":      { label: "Floral Sets",            hi: "फूल",    image: "rose-flower-set",       blurb: "Blossom-shaped stones set in delicate gold-tone vines." },
  "leaf":        { label: "Leaf & Vine Sets",       hi: "बेल",    image: "ruby-leaf-flower-set",  blurb: "Graceful leaf patterns that sit beautifully on the neckline." },
  "classic":     { label: "Classic & Minimal Sets", hi: "सादगी",  image: "ivory-fringe-set",      blurb: "Everyday sparkle — light, elegant and easy to style." },
  "bridal-long": { label: "Bridal & Layered Sets",  hi: "दुल्हन", image: "sapphire-tikka-set",    blurb: "Long haars, chokers and tikka sets for the big day." },
};

const OCCASIONS = {
  bridal:  { label: "Bridal",     hi: "शादी",     image: "sapphire-lotus-choker-set" },
  festive: { label: "Festive",    hi: "त्योहार",  image: "ruby-emerald-medallion-set" },
  party:   { label: "Party",      hi: "पार्टी",   image: "ivory-fringe-set#2" },
  daily:   { label: "Daily Wear", hi: "रोज़ाना",  image: "emerald-leaf-set" },
  gifting: { label: "Gifting",    hi: "उपहार",    image: "blush-medallion-set" },
};

const COLOURS = {
  white:       { label: "White / Diamond-look", swatch: "#f4f1ea" },
  ruby:        { label: "Ruby / Pink",          swatch: "#b0123f" },
  emerald:     { label: "Emerald / Green",      swatch: "#13704f" },
  sapphire:    { label: "Sapphire / Blue",      swatch: "#1d3f9a" },
  multicolour: { label: "Multicolour",          swatch: "conic-gradient(#b0123f 0 33%, #13704f 0 66%, #f4f1ea 0)" },
  pastel:      { label: "Pastel",               swatch: "linear-gradient(135deg,#f3c6cf,#a9dcd2)" },
  pearl:       { label: "With Pearls",          swatch: "radial-gradient(circle at 35% 35%,#fff,#e6dccb)" },
};

/* Default details shown on every product page unless a product overrides them. */
const PRODUCT_DEFAULTS = {
  material: "American Diamond (AD) / CZ stones on alloy base",
  plating:  "Micro gold plated",
  size:     "100 gm",
  closure:  "Adjustable chain (dori/chain extension) — as seen in photos",
  care: [
    "Keep away from water, perfume, sweat and hairspray.",
    "Wear it last, remove it first — after make-up and before washing up.",
    "Wipe gently with a soft dry cloth after each use.",
    "Store each piece separately in an air-tight zip pouch or its box.",
  ],
};

const PRODUCTS = [
  {
    id: "mint-medallion-set",
    limited: true,   // Limited Edition (individual buyers)
    name: "Mint Medallion Necklace Set",
    category: "statement",
    colours: ["pastel", "white"],
    occasions: ["party", "gifting"],
    badges: ["New Arrival"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1CLRS6d3g98N_Z9ncMx3D6XO9AXV1nKrv/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    variantGroup: "medallion",
    description: "Soft mint stones ringed with sparkling AD stones, finished with a flower medallion pendant and matching round drop earrings. A fresh pastel look for day functions and parties.",
  },
  {
    id: "blush-medallion-set",
    limited: true,   // Limited Edition (individual buyers)
    name: "Blush Pink Medallion Necklace Set",
    category: "statement",
    colours: ["pastel", "white"],
    occasions: ["party", "gifting", "festive"],
    badges: ["New Arrival"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1_mpju--b5sv2chxASxprgHTqET15dY2y/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    variantGroup: "medallion",
    description: "Blush-pink stones in a halo of AD stones, with a blossom medallion pendant and matching earrings. Pretty with pastel lehengas and Indo-western outfits.",
  },
  {
    id: "ivory-flower-vine-set",
    limited: true,   // Limited Edition (individual buyers)
    name: "Chandni Flower Vine Necklace Set",
    category: "floral",
    colours: ["white"],
    occasions: ["party", "bridal", "gifting"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1yK8ZuZuDOjluHOmy2oKKPipBTVcBCHKg/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    variantGroup: "flower-vine",
    description: "A vine of marquise-cut white stones that opens into a starburst flower pendant with a pear drop. Matching flower earrings complete the set.",
  },
  {
    id: "emerald-flower-vine-set",
    name: "Panna Flower Vine Necklace Set",
    category: "floral",
    colours: ["emerald", "white"],
    occasions: ["festive", "party"],
    badges: ["New Arrival"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1EsNsoKuV6HW4pcmc3JWMttQb8G_Vu5Gk/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    variantGroup: "flower-vine",
    description: "Emerald-green marquise stones form a leafy vine with a sparkling flower pendant and clear pear drop. Lovely against red, maroon and gold outfits.",
  },
  {
    id: "ruby-leaf-flower-set",
    name: "Ruby Leaf & Flower Pendant Set",
    category: "leaf",
    colours: ["ruby", "pearl"],
    occasions: ["festive", "party"],
    badges: ["New Arrival"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1ReCG7wjHO7dA-FWf15LPRDGyntd8YCnV/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    variantGroup: "leaf-flower",
    description: "Rows of ruby-pink leaf stones lead to a flower pendant with a teardrop, finished with pearl accents at the chain. Paired with star-flower drop earrings.",
  },
  {
    id: "ivory-leaf-flower-set",
    name: "Ivory Leaf & Flower Pendant Set",
    category: "leaf",
    colours: ["white"],
    occasions: ["party", "daily", "gifting"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1yK8ZuZuDOjluHOmy2oKKPipBTVcBCHKg/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    variantGroup: "leaf-flower",
    description: "The same graceful leaf design in white, diamond-look stones — a flower pendant with pear drop and matching earrings. Elegant with sarees and gowns alike.",
  },
  {
    id: "jali-medallion-set",
    name: "Jaali Medallion Pendant Set",
    category: "statement",
    colours: ["multicolour", "white"],
    occasions: ["bridal", "festive"],
    badges: ["Bridal Pick"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1cFNSa_oZXHCbYJGuZmt1XPHyWQW2nA9W/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    description: "A grand paisley-shaped pendant with a jaali (lattice) of sparkling stones, framed in ruby and emerald. Matching paisley earrings with ruby drops.",
  },
  {
    id: "ruby-leaf-garland-set",
    name: "Ruby Leaf Garland Necklace Set",
    category: "leaf",
    colours: ["ruby"],
    occasions: ["party", "festive", "gifting"],
    badges: ["New Arrival"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1e8uGZI0BbM3T6rTCEIzU2GNysx-OHa0i/view?usp=sharing", "https://drive.google.com/file/d/1c9MooArcslcOXVP4WVSSHl_29wjdPhWc/view?usp=sharing", "https://drive.google.com/file/d/1J32ocoOUvbpLc7Wa37yQnmOAumSeu7pL/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    description: "An all-ruby leaf garland ending in a star-flower pendant with a pink pear drop, with matching flower earrings. Rich colour that glows on festive evenings.",
  },
  {
    id: "ruby-emerald-medallion-set",
    name: "Shahi Ruby–Emerald Medallion Set",
    category: "statement",
    colours: ["multicolour"],
    occasions: ["bridal", "festive"],
    badges: ["Bridal Pick"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1IQJVFb0mGWgucAlL1ZAQlln5BuAAW_sS/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-04",
    description: "Ruby-pink pavé fills a large pear-shaped medallion bordered with emerald stones, on a matching ruby-and-emerald chain. Big statement earrings complete this royal set.",
  },
  {
    id: "rose-flower-set",
    name: "Gulaab Phool Necklace Set",
    category: "floral",
    colours: ["ruby", "emerald"],
    occasions: ["festive", "party", "gifting"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1BY7o5aXAmb8RAGN4bRTanmKPLpbs0X9k/view?usp=sharing", "https://drive.google.com/file/d/1Mf30J_NGTyrxrUBVrbdjUeOwSpXRoK1z/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-03",
    description: "A chain of pink five-petal flowers, each with a tiny green centre, and matching two-flower drop earrings. Sweet, feminine and festive.",
  },
  {
    id: "pink-green-floral-set",
    name: "Phoolon Ki Bel Floral Set",
    category: "floral",
    colours: ["multicolour", "ruby", "emerald"],
    occasions: ["daily", "festive", "gifting"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1cSnxxnK2BTxTboxOxoAwRWYVu3nRlW87/view?usp=sharing", "https://drive.google.com/file/d/1aCRAHNJNcVkNEFbrtE7CdxP_A6uU0qFB/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-03",
    description: "Pink flowers and green leaves alternate along a delicate vine — light to wear and full of colour. With matching flower-drop earrings.",
  },
  {
    id: "ruby-emerald-drop-set",
    name: "Ruby–Emerald Drop Necklace Set",
    category: "classic",
    colours: ["multicolour", "ruby", "emerald"],
    occasions: ["festive", "party", "gifting"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1N40fHK8VSL027R4kRgcXXG8sxFrbr1yS/view?usp=sharing", "https://drive.google.com/file/d/10GmiAVXRcyMzajmiOgqD40KFj_obKYR7/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-03",
    description: "A double row of emerald and ruby pear-shaped stones in a classic collar shape, with matching drop earrings. A timeless festive favourite.",
  },
  {
    id: "sapphire-lotus-choker-set",
    name: "Kamal Sapphire Long Set with Pearl Choker",
    category: "bridal-long",
    colours: ["sapphire", "pearl"],
    occasions: ["bridal", "festive"],
    badges: ["Bridal Pick"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/14wiofvq8vBgrf4CBWXR-yxmeX1SG42Qu/view?usp=sharing"],
    includes: ["Long necklace", "Choker", "Pair of earrings"],
    added: "2026-07-02",
    description: "Lotus-shaped sapphire-blue stones form a long necklace with a drop pendant, styled with a filigree pearl choker and long lotus earrings. A layered bridal look.",
  },
  {
    id: "emerald-leaf-set",
    name: "Hari Patti Emerald Leaf Set",
    category: "leaf",
    colours: ["emerald"],
    occasions: ["daily", "party", "gifting"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1txLTj6XIb64mWlYzeDw4WMU94bkVm4q6/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-02",
    description: "Slim emerald leaf vine with a single pear drop and matching leaf earrings. Light enough for everyday wear, special enough for gifting.",
  },
  {
    id: "emerald-geometric-set",
    name: "Panna Geometric Pendant Set",
    category: "statement",
    colours: ["emerald", "white"],
    occasions: ["festive", "party"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1qQz54XaL9fI-sdqTG4ZXBQd44JPhxiYl/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-02",
    description: "Square-cut emeralds in a diamond-shaped geometric pendant, on a zig-zag stone chain, with matching geometric earrings. Modern and striking.",
  },
  {
    id: "ruby-pearl-wave-set",
    name: "Moti Lehar Ruby & Pearl Set",
    category: "classic",
    colours: ["ruby", "pearl"],
    occasions: ["festive", "gifting", "party"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1F00YebU3Pk8ROd3hloUqndpaQ-eUYLS7/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-02",
    description: "A wave of ruby-pink stones and pearls in a collar shape with a pink teardrop centre, and matching wave earrings.",
  },
  {
    id: "ivory-fringe-set",
    name: "Chandni Fringe Necklace Set",
    category: "classic",
    colours: ["white"],
    occasions: ["party", "festive", "bridal"],
    badges: ["Bestseller"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1zatGl54ZzdPQn2vbYz5fG1KYKOuILxpy/view?usp=sharing", "https://drive.google.com/file/d/1YQ7s-6NsQ_B2mYpS2CEN4wOoMs7eLi4v/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-01",
    description: "A fringe of pear-shaped white stones that sits like a shining collar, with matching tiered earrings. Goes with every colour in your wardrobe.",
  },
  {
    id: "heart-tennis-set",
    limited: true,   // Limited Edition (individual buyers)
    name: "Dil Heart-Cut Tennis Necklace Set",
    category: "classic",
    colours: ["white"],
    occasions: ["party", "daily", "gifting"],
    badges: ["Bestseller"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1RanZmd_YtZQHv46TtbhPLYGSgZLhZJe1/view?usp=sharing"],
    includes: ["Necklace", "Pair of long earrings"],
    added: "2026-07-01",
    description: "A row of heart-cut white stones in gold-tone settings with matching long line earrings. Minimal, modern and perfect as a gift.",
  },
  {
    id: "ruby-vine-drop-set",
    name: "Gulabi Bel Necklace Set",
    category: "leaf",
    colours: ["ruby", "white"],
    occasions: ["party", "festive", "gifting"],
    badges: ["Bestseller"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1tY2ba6aYADTq6lTcK7EKgKFkfgpp01oJ/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-01",
    description: "Pink pear stones with tiny white stones form a V-shaped vine ending in a drop, with matching cascade earrings.",
  },
  {
    id: "ruby-blossom-set",
    name: "Ruby Blossom Drop Necklace Set",
    category: "floral",
    colours: ["ruby", "white"],
    occasions: ["festive", "party"],
    badges: [],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1vRALkxcZV2ES3SGbhBlJijYAYdcXaUOf/view?usp=sharing", "https://drive.google.com/file/d/1EGJRTJ2kt9O-ZQ4YJ6Rjq9rG3Qpn3Gjt/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings"],
    added: "2026-07-01",
    description: "Sparkling white blossoms with ruby teardrops swinging below, and matching chandelier earrings. Heirloom-style beauty at a friendly price.",
  },
  {
    id: "sapphire-tikka-set",
    name: "Neelam Necklace Set with Maang Tikka",
    category: "bridal-long",
    colours: ["sapphire", "white"],
    occasions: ["bridal", "festive"],
    badges: ["Bridal Pick"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/1bkU2WtZuIOhSCTsDeiZObExJ70H8YEaf/view?usp=sharing"],
    includes: ["Necklace", "Pair of earrings", "Maang tikka"],
    added: "2026-07-01",
    description: "Sapphire-blue marquise stones and a pear pendant, with matching leaf earrings and maang tikka — a complete blue set for the wedding season.",
  },
  {
    id: "pearl-square-rani-haar",
    name: "Rani Haar Pearl & Stone Long Set",
    category: "bridal-long",
    colours: ["white", "pearl"],
    occasions: ["bridal", "festive"],
    badges: ["Bridal Pick", "Bestseller"],
    price: null, mrp: null,
    images: ["https://drive.google.com/file/d/18aJD0raJeUb6hPjH7zmjmyiG5pjwATMB/view?usp=sharing"],
    includes: ["Long necklace (rani haar)", "Pair of earrings"],
    added: "2026-07-01",
    description: "A long rani haar of square white stones edged with pearl drops, with matching tiered square earrings. Regal and classic for weddings and pujas.",
  },
];

/* ---------------------------------------------------------------------
   REELS / VIDEO SHOWCASES (home page "Reels" section)
   Each card shows an animated photo story. To use a REAL video instead:
   put the MP4 in assets/videos/ and write its path in "video",
   e.g. video: "assets/videos/reel-bridal.mp4"  (vertical 9:16, under 10 MB).
   "instagramUrl" can link to the matching post/reel on Instagram.
   --------------------------------------------------------------------- */
const REELS = [
  { title: "Bridal Wholesale 2026", hi: "दुल्हन का शृंगार", video: "", instagramUrl: "",
    slides: ["sapphire-tikka-set", "sapphire-lotus-choker-set", "pearl-square-rani-haar", "jali-medallion-set"] },
  { title: "Custom Designs on 100+ Pieces", hi: "आपका डिज़ाइन", video: "", instagramUrl: "",
    slides: ["ruby-leaf-flower-set", "ivory-leaf-flower-set", "emerald-flower-vine-set", "ivory-flower-vine-set"] },
  { title: "Pastel Dreams", hi: "नए रंग", video: "", instagramUrl: "",
    slides: ["blush-medallion-set", "mint-medallion-set", "rose-flower-set"] },
  { title: "Ruby Romance", hi: "गुलाबी जादू", video: "", instagramUrl: "",
    slides: ["ruby-vine-drop-set", "ruby-pearl-wave-set", "ruby-blossom-set", "ruby-leaf-garland-set"] },
  { title: "Emerald Edit", hi: "हरियाली", video: "", instagramUrl: "",
    slides: ["emerald-geometric-set", "emerald-leaf-set", "ruby-emerald-drop-set", "pink-green-floral-set"] },
];
