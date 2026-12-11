export type Category =
  | "Groceries"
  | "Food & Drinks"
  | "Dairy & Eggs"
  | "Beverages"
  | "Pet Food"
  | "Household"
  | "Personal Care"
  | "Baby & Kids"
  | "Electronics"
  | "Fashion"
  | "Beauty"
  | "Home & Living"
  | "Sports"
  | "Books"
  | "Perfumes"
  | "EBT-Eligible";

export const CATEGORIES: Category[] = [
  "Groceries",
  "Food & Drinks",
  "Dairy & Eggs",
  "Beverages",
  "Pet Food",
  "Household",
  "Personal Care",
  "Baby & Kids",
  "Electronics",
  "Fashion",
  "Beauty",
  "Home & Living",
  "Sports",
  "Books",
  "Perfumes",
  "EBT-Eligible",
];

export interface Product {
  slug: string;
  name: string;
  category: Category;
  /** USD price */
  price: number;
  unit: string;
  description: string;
  badge?: "Best Seller" | "New" | "Sale";
  rating: number;
  reviews: number;
  inStock: boolean;
}

/** Category gradient used by the placeholder product art (no external images). */
export const CATEGORY_GRADIENT: Record<Category, string> = {
  Groceries: "from-amber-500 to-orange-700",
  "Food & Drinks": "from-orange-500 to-red-700",
  "Dairy & Eggs": "from-sky-400 to-blue-700",
  Beverages: "from-teal-500 to-emerald-700",
  "Pet Food": "from-lime-500 to-yellow-600",
  Household: "from-violet-500 to-purple-700",
  "Personal Care": "from-rose-500 to-pink-700",
  "Baby & Kids": "from-cyan-400 to-sky-600",
  Electronics: "from-slate-600 to-slate-900",
  Fashion: "from-indigo-600 to-blue-800",
  Beauty: "from-fuchsia-500 to-purple-700",
  "Home & Living": "from-yellow-600 to-amber-800",
  Sports: "from-green-600 to-teal-800",
  Books: "from-stone-600 to-stone-900",
  Perfumes: "from-purple-600 to-fuchsia-800",
  "EBT-Eligible": "from-emerald-500 to-green-700",
};

export const PRODUCTS: Product[] = [
  // Groceries
  {
    slug: "basmati-rice-5lb",
    name: "Premium Basmati Rice",
    category: "Groceries",
    price: 12.99,
    unit: "5 lb bag",
    description:
      "Long-grain aged basmati rice with a light, fluffy texture and delicate aroma. Perfect for biryani, pilaf, and everyday meals.",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 312,
    inStock: true,
  },
  {
    slug: "whole-wheat-flour-10lb",
    name: "Whole Wheat Flour",
    category: "Groceries",
    price: 8.49,
    unit: "10 lb bag",
    description:
      "Stone-ground whole wheat flour, milled from hard red wheat. Ideal for soft rotis, breads, and baking.",
    rating: 4.8,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "extra-virgin-olive-oil-1l",
    name: "Extra Virgin Olive Oil",
    category: "Groceries",
    price: 9.99,
    unit: "1 L bottle",
    description:
      "Cold-pressed extra virgin olive oil with a smooth, fruity flavor. Great for cooking, dressings, and marinades.",
    rating: 4.7,
    reviews: 154,
    inStock: true,
  },
  {
    slug: "canned-black-beans-15oz",
    name: "Canned Black Beans",
    category: "Groceries",
    price: 1.29,
    unit: "15 oz can",
    description:
      "Ready-to-eat black beans, rinsed and packed in water. A quick source of protein and fiber for tacos, salads, and rice bowls.",
    rating: 4.6,
    reviews: 87,
    inStock: true,
  },
  {
    slug: "spaghetti-pasta-1lb",
    name: "Spaghetti Pasta",
    category: "Groceries",
    price: 1.49,
    unit: "1 lb box",
    description:
      "Classic durum wheat spaghetti that cooks al dente in 9 minutes. Pairs with any sauce, from marinara to garlic butter.",
    rating: 4.8,
    reviews: 143,
    inStock: true,
  },

  // Dairy & Eggs
  {
    slug: "whole-milk-1gal",
    name: "Whole Milk",
    category: "Dairy & Eggs",
    price: 3.89,
    unit: "1 gal",
    description:
      "Fresh whole milk, pasteurized and homogenized. Rich, creamy, and delivered cold from local dairy farms.",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 421,
    inStock: true,
  },
  {
    slug: "free-range-eggs-12ct",
    name: "Free-Range Eggs",
    category: "Dairy & Eggs",
    price: 4.29,
    unit: "12 ct",
    description:
      "Grade A large free-range eggs from pasture-raised hens. Bright yolks and firm whites, great for breakfast and baking.",
    rating: 4.8,
    reviews: 267,
    inStock: true,
  },
  {
    slug: "sharp-cheddar-cheese-8oz",
    name: "Sharp Cheddar Cheese Block",
    category: "Dairy & Eggs",
    price: 3.49,
    unit: "8 oz block",
    description:
      "Aged sharp cheddar with a bold, tangy flavor. Slice it, shred it, or melt it over burgers and mac and cheese.",
    rating: 4.7,
    reviews: 129,
    inStock: true,
  },
  {
    slug: "plain-greek-yogurt-32oz",
    name: "Plain Greek Yogurt",
    category: "Dairy & Eggs",
    price: 5.49,
    unit: "32 oz tub",
    description:
      "Thick, creamy plain Greek yogurt with live cultures and 17 g of protein per serving. No added sugar.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 203,
    inStock: true,
  },
  {
    slug: "salted-butter-4ct",
    name: "Salted Butter Sticks",
    category: "Dairy & Eggs",
    price: 4.99,
    unit: "4 ct",
    description:
      "Creamy salted butter made from sweet cream. Perfect for cooking, baking, and spreading on warm bread.",
    rating: 4.9,
    reviews: 176,
    inStock: true,
  },

  // Beverages
  {
    slug: "orange-juice-52oz",
    name: "100% Orange Juice",
    category: "Beverages",
    price: 3.99,
    unit: "52 oz",
    description:
      "Not from concentrate, 100% pure squeezed orange juice. No added sugar, packed with vitamin C.",
    rating: 4.7,
    reviews: 189,
    inStock: true,
  },
  {
    slug: "whole-bean-coffee-12oz",
    name: "Whole Bean Coffee",
    category: "Beverages",
    price: 8.99,
    unit: "12 oz bag",
    description:
      "Medium-roast Arabica whole bean coffee with notes of chocolate and caramel. Grind fresh for the best cup.",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 358,
    inStock: true,
  },
  {
    slug: "green-tea-100ct",
    name: "Green Tea Bags",
    category: "Beverages",
    price: 4.49,
    unit: "100 ct",
    description:
      "Smooth, lightly grassy green tea bags. Naturally rich in antioxidants, with a gentle lift and no jitters.",
    rating: 4.6,
    reviews: 98,
    inStock: true,
  },
  {
    slug: "sparkling-water-12pk",
    name: "Sparkling Water",
    category: "Beverages",
    price: 5.99,
    unit: "12 pk",
    description:
      "Crisp, lightly carbonated sparkling water with a hint of lime. Zero calories, zero sugar, all refreshment.",
    rating: 4.7,
    reviews: 141,
    inStock: true,
  },
  {
    slug: "chocolate-milk-64oz",
    name: "Chocolate Milk",
    category: "Beverages",
    price: 3.29,
    unit: "64 oz",
    description:
      "Rich, creamy chocolate milk made with real cocoa. A family favorite for breakfast, lunchboxes, and after-school snacks.",
    rating: 4.8,
    reviews: 167,
    inStock: true,
  },

  // Household
  {
    slug: "laundry-detergent-100oz",
    name: "Liquid Laundry Detergent",
    category: "Household",
    price: 11.99,
    unit: "100 oz",
    description:
      "High-efficiency liquid laundry detergent that powers through stains and keeps colors bright. Up to 64 loads per bottle.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 294,
    inStock: true,
  },
  {
    slug: "paper-towels-6rolls",
    name: "Paper Towels",
    category: "Household",
    price: 7.49,
    unit: "6 rolls",
    description:
      "Strong, absorbent 2-ply paper towels. Pick-a-size sheets for spills big and small, from the kitchen to the garage.",
    rating: 4.7,
    reviews: 156,
    inStock: true,
  },
  {
    slug: "dish-soap-19oz",
    name: "Dish Soap",
    category: "Household",
    price: 2.99,
    unit: "19 oz",
    description:
      "Grease-fighting dish soap that cuts through stuck-on food while staying gentle on hands. Fresh lemon scent.",
    rating: 4.6,
    reviews: 112,
    inStock: true,
  },
  {
    slug: "all-purpose-cleaner-28oz",
    name: "All-Purpose Cleaner",
    category: "Household",
    price: 3.79,
    unit: "28 oz",
    description:
      "One spray cleans countertops, stovetops, sinks, and more. Kills 99.9% of germs with a streak-free shine.",
    rating: 4.7,
    reviews: 134,
    inStock: true,
  },
  {
    slug: "trash-bags-45ct",
    name: "Tall Kitchen Trash Bags",
    category: "Household",
    price: 6.49,
    unit: "45 ct",
    description:
      "Strong 13-gallon tall kitchen bags with drawstring ties. Leak-resistant and stretchy, so they hold more without tearing.",
    rating: 4.8,
    reviews: 178,
    inStock: true,
  },

  // Personal Care
  {
    slug: "moisturizing-shampoo-25oz",
    name: "Moisturizing Shampoo",
    category: "Personal Care",
    price: 6.99,
    unit: "25 oz",
    description:
      "Everyday moisturizing shampoo with argan oil and vitamin E. Leaves hair soft, shiny, and easy to manage.",
    rating: 4.7,
    reviews: 145,
    inStock: true,
  },
  {
    slug: "fluoride-toothpaste-2pk",
    name: "Fluoride Toothpaste",
    category: "Personal Care",
    price: 4.79,
    unit: "2 pk",
    description:
      "Cavity-fighting fluoride toothpaste with a fresh mint flavor. Strengthens enamel and freshens breath all day.",
    rating: 4.8,
    reviews: 201,
    inStock: true,
  },
  {
    slug: "liquid-hand-soap-3pk",
    name: "Liquid Hand Soap",
    category: "Personal Care",
    price: 5.29,
    unit: "3 pk",
    description:
      "Gentle liquid hand soap with moisturizers and a clean linen scent. Kills germs without drying your skin.",
    rating: 4.6,
    reviews: 93,
    inStock: true,
  },
  {
    slug: "antiperspirant-deodorant",
    name: "Antiperspirant Deodorant",
    category: "Personal Care",
    price: 4.99,
    unit: "2.7 oz",
    description:
      "48-hour odor and wetness protection with a clean, fresh scent. Goes on smooth and dries fast, no white marks.",
    badge: "New",
    rating: 4.7,
    reviews: 76,
    inStock: true,
  },

  // Pet Food
  {
    slug: "premium-dog-food-15lb",
    name: "Premium Dog Food",
    category: "Pet Food",
    price: 24.99,
    unit: "15 lb bag",
    description:
      "Complete dry dog food with real chicken as the first ingredient, plus vegetables and grains for strong muscles and a shiny coat.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 342,
    inStock: true,
  },
  {
    slug: "cat-food-salmon-tuna-7lb",
    name: "Cat Food — Salmon & Tuna",
    category: "Pet Food",
    price: 16.99,
    unit: "7 lb bag",
    description:
      "Protein-rich dry cat food with salmon and tuna. Supports healthy weight, strong teeth, and a glossy coat.",
    rating: 4.7,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "dog-treat-biscuits-24oz",
    name: "Dog Treat Biscuits",
    category: "Pet Food",
    price: 5.49,
    unit: "24 oz box",
    description:
      "Crunchy oven-baked dog biscuits made with peanut butter and oats. Perfect for training rewards and everyday treating.",
    rating: 4.8,
    reviews: 156,
    inStock: true,
  },
  {
    slug: "cat-litter-clumping-20lb",
    name: "Cat Litter — Clumping",
    category: "Pet Food",
    price: 12.99,
    unit: "20 lb bag",
    description:
      "Fast-clumping clay litter with odor control and low dust. Easy to scoop, keeps the litter box fresh for days.",
    rating: 4.6,
    reviews: 221,
    inStock: true,
  },
  {
    slug: "bird-seed-mix-5lb",
    name: "Wild Bird Seed Mix",
    category: "Pet Food",
    price: 7.99,
    unit: "5 lb bag",
    description:
      "A tasty blend of sunflower, millet, and cracked corn that attracts cardinals, finches, and chickadees to your yard.",
    rating: 4.5,
    reviews: 87,
    inStock: true,
  },
  {
    slug: "puppy-training-pads-50ct",
    name: "Puppy Training Pads",
    category: "Pet Food",
    price: 14.99,
    unit: "50 ct",
    description:
      "Super-absorbent leak-proof training pads with a quick-dry top layer. Ideal for house-training puppies and senior dogs.",
    badge: "New",
    rating: 4.7,
    reviews: 64,
    inStock: true,
  },

  // Food & Drinks
  {
    slug: "potato-chips-classic-8oz",
    name: "Potato Chips — Classic",
    category: "Food & Drinks",
    price: 3.49,
    unit: "8 oz bag",
    description:
      "Crispy, golden potato chips with just the right amount of sea salt. The classic snack for parties, lunches, and movie nights.",
    badge: "Best Seller",
    rating: 4.7,
    reviews: 289,
    inStock: true,
  },
  {
    slug: "mixed-nuts-salted-16oz",
    name: "Mixed Nuts — Salted",
    category: "Food & Drinks",
    price: 8.99,
    unit: "16 oz jar",
    description:
      "A hearty mix of cashews, almonds, peanuts, and pecans, lightly salted. Protein-packed snacking, straight from the jar.",
    rating: 4.8,
    reviews: 176,
    inStock: true,
  },
  {
    slug: "canned-tomato-soup-19oz",
    name: "Canned Tomato Soup",
    category: "Food & Drinks",
    price: 1.99,
    unit: "19 oz can",
    description:
      "Rich, smooth tomato soup made with vine-ripened tomatoes and a touch of cream. Ready in minutes — just heat and serve.",
    rating: 4.6,
    reviews: 143,
    inStock: true,
  },
  {
    slug: "apple-juice-100-64oz",
    name: "Apple Juice — 100%",
    category: "Food & Drinks",
    price: 3.79,
    unit: "64 oz bottle",
    description:
      "100% pure pressed apple juice with no added sugar. Sweet, crisp, and packed in a family-size bottle.",
    rating: 4.7,
    reviews: 132,
    inStock: true,
  },
  {
    slug: "chocolate-chip-cookies-12ct",
    name: "Chocolate Chip Cookies",
    category: "Food & Drinks",
    price: 4.29,
    unit: "12 ct",
    description:
      "Soft-baked cookies loaded with real chocolate chips. A lunchbox favorite and an anytime treat.",
    rating: 4.8,
    reviews: 254,
    inStock: true,
  },
  {
    slug: "instant-noodles-chicken-5pk",
    name: "Instant Noodles — Chicken",
    category: "Food & Drinks",
    price: 2.49,
    unit: "5 pk",
    description:
      "Quick-cooking ramen noodles in savory chicken broth. Ready in 3 minutes — a fast, warm meal any time.",
    rating: 4.5,
    reviews: 198,
    inStock: true,
  },

  // Baby & Kids
  {
    slug: "baby-diapers-size3-68ct",
    name: "Baby Diapers Size 3",
    category: "Baby & Kids",
    price: 19.99,
    unit: "68 ct",
    description:
      "Soft, breathable diapers with up to 12 hours of leak protection and a wetness indicator. Gentle on sensitive skin.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 412,
    inStock: true,
  },
  {
    slug: "baby-wipes-sensitive-72ct",
    name: "Baby Wipes — Sensitive",
    category: "Baby & Kids",
    price: 3.99,
    unit: "72 ct",
    description:
      "Hypoallergenic, fragrance-free baby wipes with aloe and vitamin E. Thick, soft, and gentle for everyday cleanups.",
    rating: 4.7,
    reviews: 287,
    inStock: true,
  },
  {
    slug: "baby-formula-infant-20oz",
    name: "Baby Formula — Infant",
    category: "Baby & Kids",
    price: 24.99,
    unit: "20.7 oz can",
    description:
      "Iron-fortified infant formula with DHA and prebiotics, modeled on breast milk nutrition for babies 0–12 months.",
    rating: 4.8,
    reviews: 156,
    inStock: true,
  },
  {
    slug: "wooden-building-blocks-100pc",
    name: "Wooden Building Blocks",
    category: "Baby & Kids",
    price: 16.99,
    unit: "100 pc set",
    description:
      "Smooth, colorful wooden blocks in a handy storage bucket. Builds creativity, balance, and fine motor skills.",
    badge: "New",
    rating: 4.9,
    reviews: 98,
    inStock: true,
  },
  {
    slug: "kids-coloring-book-set",
    name: "Kids Coloring Book Set",
    category: "Baby & Kids",
    price: 6.99,
    unit: "4 books + crayons",
    description:
      "Four fun coloring books with 12 crayons included. Animals, dinosaurs, space, and fairy tales — hours of quiet fun.",
    rating: 4.7,
    reviews: 143,
    inStock: true,
  },
  {
    slug: "baby-shampoo-tearfree-15oz",
    name: "Baby Shampoo — Tear Free",
    category: "Baby & Kids",
    price: 4.49,
    unit: "15 oz",
    description:
      "Gentle tear-free baby shampoo with a mild, calming scent. Leaves fine baby hair soft, clean, and easy to comb.",
    rating: 4.6,
    reviews: 176,
    inStock: true,
  },

  // Electronics
  {
    slug: "wireless-earbuds-pro",
    name: "Wireless Earbuds Pro",
    category: "Electronics",
    price: 59.99,
    unit: "1 pair + case",
    description:
      "True wireless earbuds with active noise cancellation, deep bass, and 24 hours of total playtime with the charging case.",
    badge: "Best Seller",
    rating: 4.7,
    reviews: 1243,
    inStock: true,
  },
  {
    slug: "bluetooth-speaker",
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 39.99,
    unit: "1 pc",
    description:
      "Portable Bluetooth speaker with rich 360° sound, 12-hour battery, and splash-proof design. Take your music anywhere.",
    rating: 4.6,
    reviews: 876,
    inStock: true,
  },
  {
    slug: "smart-watch-series-8",
    name: "Smart Watch Series 8",
    category: "Electronics",
    price: 129.99,
    unit: "1 pc",
    description:
      "Fitness-tracking smartwatch with heart-rate monitoring, GPS, sleep tracking, and a bright always-on display.",
    rating: 4.8,
    reviews: 973,
    inStock: true,
  },
  {
    slug: "usb-c-fast-charger-20w",
    name: "USB-C Fast Charger 20W",
    category: "Electronics",
    price: 14.99,
    unit: "1 pc",
    description:
      "Compact 20W USB-C fast charger that powers a phone to 50% in about 30 minutes. Works with iPhone, Android, and more.",
    rating: 4.7,
    reviews: 654,
    inStock: true,
  },
  {
    slug: "wireless-mouse",
    name: "Wireless Mouse",
    category: "Electronics",
    price: 19.99,
    unit: "1 pc",
    description:
      "Ergonomic wireless mouse with silent clicks and a 12-month battery life. Smooth tracking on almost any surface.",
    rating: 4.6,
    reviews: 432,
    inStock: true,
  },
  {
    slug: "led-desk-lamp",
    name: "LED Desk Lamp",
    category: "Electronics",
    price: 24.99,
    unit: "1 pc",
    description:
      "Adjustable LED desk lamp with 3 color temperatures and touch dimming. Easy on the eyes for reading and late-night work.",
    badge: "New",
    rating: 4.7,
    reviews: 187,
    inStock: true,
  },

  // Home & Living
  {
    slug: "scented-candle-vanilla",
    name: "Scented Candle — Vanilla",
    category: "Home & Living",
    price: 18.99,
    unit: "14 oz",
    description:
      "Hand-poured soy wax candle with warm vanilla and a hint of sandalwood. Burns clean for up to 60 hours.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 532,
    inStock: true,
  },
  {
    slug: "coffee-maker-12cup",
    name: "Coffee Maker 12-Cup",
    category: "Home & Living",
    price: 49.99,
    unit: "1 pc",
    description:
      "Programmable 12-cup drip coffee maker with a reusable filter and auto shut-off. Wake up to fresh coffee every morning.",
    rating: 4.7,
    reviews: 689,
    inStock: true,
  },
  {
    slug: "cotton-bath-towel-set-4pc",
    name: "Cotton Bath Towel Set",
    category: "Home & Living",
    price: 29.99,
    unit: "4 pc",
    description:
      "Thick, plush 100% cotton bath towels that stay soft wash after wash. Includes 2 bath towels and 2 hand towels.",
    rating: 4.8,
    reviews: 345,
    inStock: true,
  },
  {
    slug: "throw-pillow-covers-2pk",
    name: "Throw Pillow Covers",
    category: "Home & Living",
    price: 16.99,
    unit: "2 pk",
    description:
      "Soft linen-blend pillow covers in a warm neutral tone. Hidden zipper, machine washable, fits 18x18 in pillows.",
    rating: 4.6,
    reviews: 211,
    inStock: true,
  },
  {
    slug: "ceramic-dinnerware-set-16pc",
    name: "Ceramic Dinnerware Set",
    category: "Home & Living",
    price: 59.99,
    unit: "16 pc",
    description:
      "Complete 16-piece ceramic dinnerware set for four — plates, bowls, and mugs in a classic speckled glaze. Dishwasher safe.",
    badge: "New",
    rating: 4.9,
    reviews: 98,
    inStock: true,
  },
  {
    slug: "led-string-lights-33ft",
    name: "LED String Lights",
    category: "Home & Living",
    price: 12.99,
    unit: "33 ft",
    description:
      "Warm-white LED string lights with 8 twinkle modes and a remote. Perfect for patios, bedrooms, and parties.",
    rating: 4.7,
    reviews: 276,
    inStock: true,
  },

  // Beauty
  {
    slug: "skincare-set-glow",
    name: "Skincare Set — Glow",
    category: "Beauty",
    price: 24.99,
    unit: "3 pc",
    description:
      "A gentle 3-step glow routine: cleanser, toner, and moisturizer with vitamin C and hyaluronic acid. For all skin types.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 1140,
    inStock: true,
  },
  {
    slug: "makeup-kit-12-shades",
    name: "Makeup Kit — 12 Shades",
    category: "Beauty",
    price: 19.99,
    unit: "1 kit",
    description:
      "Everyday eyeshadow palette with 12 blendable matte and shimmer shades, from soft neutrals to warm smoky tones.",
    rating: 4.7,
    reviews: 876,
    inStock: true,
  },
  {
    slug: "vitamin-c-face-serum",
    name: "Vitamin C Face Serum",
    category: "Beauty",
    price: 16.99,
    unit: "1 oz",
    description:
      "Brightening vitamin C serum that evens skin tone and softens fine lines. Lightweight, fast-absorbing, and fragrance-free.",
    rating: 4.8,
    reviews: 543,
    inStock: true,
  },
  {
    slug: "lipstick-matte-red",
    name: "Lipstick — Matte Red",
    category: "Beauty",
    price: 9.99,
    unit: "0.14 oz",
    description:
      "Rich matte red lipstick with a creamy, non-drying formula. Long-lasting color that stays put for hours.",
    rating: 4.7,
    reviews: 432,
    inStock: true,
  },
  {
    slug: "face-moisturizer-spf30",
    name: "Face Moisturizer SPF 30",
    category: "Beauty",
    price: 12.99,
    unit: "3.4 oz",
    description:
      "Daily face moisturizer with SPF 30 sun protection. Hydrates without grease and layers well under makeup.",
    rating: 4.6,
    reviews: 321,
    inStock: true,
  },
  {
    slug: "nail-polish-set-6pc",
    name: "Nail Polish Set",
    category: "Beauty",
    price: 11.99,
    unit: "6 pc",
    description:
      "Six quick-dry nail polishes in trendy nude and pastel shades. Chip-resistant shine with a smooth, even finish.",
    badge: "New",
    rating: 4.7,
    reviews: 154,
    inStock: true,
  },

  // Fashion
  {
    slug: "minimalist-backpack",
    name: "Minimalist Backpack",
    category: "Fashion",
    price: 34.99,
    unit: "1 pc",
    description:
      "Sleek water-resistant backpack with a padded 15-inch laptop sleeve and hidden pocket. Made for work, school, and travel.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 843,
    inStock: true,
  },
  {
    slug: "oversized-hoodie",
    name: "Oversized Hoodie",
    category: "Fashion",
    price: 29.99,
    unit: "1 pc",
    description:
      "Cozy oversized fleece hoodie with a kangaroo pocket and drawstring hood. Soft inside, relaxed fit, everyday comfort.",
    rating: 4.7,
    reviews: 567,
    inStock: true,
  },
  {
    slug: "classic-white-sneakers",
    name: "Classic White Sneakers",
    category: "Fashion",
    price: 49.99,
    unit: "1 pair",
    description:
      "Clean, classic white sneakers with cushioned insoles and durable rubber soles. Goes with everything in your closet.",
    rating: 4.8,
    reviews: 721,
    inStock: true,
  },
  {
    slug: "denim-jacket",
    name: "Denim Jacket",
    category: "Fashion",
    price: 44.99,
    unit: "1 pc",
    description:
      "Timeless medium-wash denim jacket with button front and chest pockets. A layer that never goes out of style.",
    rating: 4.6,
    reviews: 289,
    inStock: true,
  },
  {
    slug: "cotton-tshirt-3pack",
    name: "Cotton T-Shirt 3-Pack",
    category: "Fashion",
    price: 19.99,
    unit: "3 pc",
    description:
      "Three soft 100% cotton crew-neck tees in black, white, and gray. Pre-shrunk, breathable, and built to last.",
    rating: 4.7,
    reviews: 654,
    inStock: true,
  },
  {
    slug: "leather-wallet",
    name: "Leather Wallet",
    category: "Fashion",
    price: 24.99,
    unit: "1 pc",
    description:
      "Slim genuine leather bifold wallet with 8 card slots and RFID blocking. Ages beautifully with everyday use.",
    badge: "New",
    rating: 4.8,
    reviews: 198,
    inStock: true,
  },

  // Sports
  {
    slug: "yoga-mat-nonslip",
    name: "Yoga Mat — Non-Slip",
    category: "Sports",
    price: 22.99,
    unit: "1 pc",
    description:
      "Extra-thick 6mm non-slip yoga mat with a carry strap. Cushioned support for knees and joints, easy to clean.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 456,
    inStock: true,
  },
  {
    slug: "dumbbell-set-20lb",
    name: "Dumbbell Set 20 lb",
    category: "Sports",
    price: 39.99,
    unit: "2 pc",
    description:
      "Pair of 10 lb neoprene-coated dumbbells with a comfortable, sweat-resistant grip. Perfect for home workouts.",
    rating: 4.7,
    reviews: 321,
    inStock: true,
  },
  {
    slug: "soccer-ball-size5",
    name: "Soccer Ball Size 5",
    category: "Sports",
    price: 19.99,
    unit: "1 pc",
    description:
      "Durable machine-stitched soccer ball in official size 5. Great bounce and control for practice and weekend games.",
    rating: 4.7,
    reviews: 287,
    inStock: true,
  },
  {
    slug: "water-bottle-insulated-32oz",
    name: "Water Bottle — Insulated 32 oz",
    category: "Sports",
    price: 16.99,
    unit: "1 pc",
    description:
      "Double-wall insulated steel bottle that keeps drinks cold for 24 hours or hot for 12. Fits most cup holders.",
    rating: 4.8,
    reviews: 543,
    inStock: true,
  },
  {
    slug: "resistance-bands-set",
    name: "Resistance Bands Set",
    category: "Sports",
    price: 14.99,
    unit: "5 pc",
    description:
      "Set of 5 loop resistance bands from light to extra heavy. Tone, stretch, and strengthen anywhere — no gym needed.",
    rating: 4.6,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "running-shoes",
    name: "Running Shoes",
    category: "Sports",
    price: 59.99,
    unit: "1 pair",
    description:
      "Lightweight breathable running shoes with responsive foam cushioning and grippy soles. Built for daily miles.",
    badge: "New",
    rating: 4.8,
    reviews: 234,
    inStock: true,
  },

  // Books
  {
    slug: "the-great-gatsby-paperback",
    name: "The Great Gatsby — Paperback",
    category: "Books",
    price: 9.99,
    unit: "paperback",
    description:
      "F. Scott Fitzgerald's classic tale of Jay Gatsby and the Jazz Age — ambition, love, and the American Dream.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 1204,
    inStock: true,
  },
  {
    slug: "atomic-habits-hardcover",
    name: "Atomic Habits — Hardcover",
    category: "Books",
    price: 16.99,
    unit: "hardcover",
    description:
      "James Clear's bestselling guide to building good habits and breaking bad ones, one small change at a time.",
    rating: 4.9,
    reviews: 2341,
    inStock: true,
  },
  {
    slug: "kids-bedtime-stories",
    name: "Kids Bedtime Stories",
    category: "Books",
    price: 12.99,
    unit: "hardcover",
    description:
      "A collection of 20 gentle bedtime stories with colorful illustrations — perfect for winding down little ones.",
    rating: 4.8,
    reviews: 432,
    inStock: true,
  },
  {
    slug: "cookbook-100-easy-recipes",
    name: "Cookbook — 100 Easy Recipes",
    category: "Books",
    price: 19.99,
    unit: "paperback",
    description:
      "100 simple, family-friendly recipes with step-by-step photos. Weeknight dinners, snacks, and desserts made easy.",
    rating: 4.7,
    reviews: 321,
    inStock: true,
  },
  {
    slug: "mystery-thriller-novel",
    name: "Mystery Thriller Novel",
    category: "Books",
    price: 11.99,
    unit: "paperback",
    description:
      "A gripping page-turner: a detective returns to her hometown to solve a disappearance nobody wants to talk about.",
    rating: 4.6,
    reviews: 287,
    inStock: true,
  },
  {
    slug: "learn-python-beginner-guide",
    name: "Learn Python — Beginner Guide",
    category: "Books",
    price: 24.99,
    unit: "paperback",
    description:
      "A friendly, hands-on introduction to Python programming — no experience needed. Build real projects from chapter one.",
    badge: "New",
    rating: 4.7,
    reviews: 156,
    inStock: true,
  },

  // Perfumes
  {
    slug: "eau-de-parfum-floral-50ml",
    name: "Eau de Parfum — Floral",
    category: "Perfumes",
    price: 34.99,
    unit: "50 ml",
    description:
      "An elegant floral eau de parfum with jasmine, rose, and a soft musk base. Long-lasting and never overpowering.",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 342,
    inStock: true,
  },
  {
    slug: "mens-cologne-fresh-100ml",
    name: "Men's Cologne — Fresh",
    category: "Perfumes",
    price: 29.99,
    unit: "100 ml",
    description:
      "A crisp, clean men's cologne with citrus, cedarwood, and a hint of spice. Fresh from morning meetings to dinner.",
    rating: 4.7,
    reviews: 287,
    inStock: true,
  },
  {
    slug: "oud-perfume-oil-12ml",
    name: "Oud Perfume Oil",
    category: "Perfumes",
    price: 19.99,
    unit: "12 ml",
    description:
      "Rich, warm oud perfume oil with amber and sandalwood. A little goes a long way — deep, luxurious, and long-lasting.",
    rating: 4.8,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "body-mist-vanilla-236ml",
    name: "Body Mist — Vanilla",
    category: "Perfumes",
    price: 9.99,
    unit: "236 ml",
    description:
      "Light, sweet vanilla body mist for an all-day fresh feeling. Spray on after a shower or whenever you need a lift.",
    rating: 4.6,
    reviews: 154,
    inStock: true,
  },
  {
    slug: "unisex-eau-de-toilette-75ml",
    name: "Unisex Eau de Toilette",
    category: "Perfumes",
    price: 27.99,
    unit: "75 ml",
    description:
      "A modern unisex scent with bergamot, green tea, and white musk. Clean, bright, and easy to wear every day.",
    badge: "New",
    rating: 4.7,
    reviews: 89,
    inStock: true,
  },
  {
    slug: "perfume-gift-set-3pc",
    name: "Perfume Gift Set",
    category: "Perfumes",
    price: 39.99,
    unit: "3 pc",
    description:
      "Three mini eau de parfums — floral, fresh, and warm — in a beautiful gift box. Perfect for birthdays and holidays.",
    rating: 4.9,
    reviews: 176,
    inStock: true,
  },

  // EBT-Eligible
  {
    slug: "whole-wheat-bread-loaf",
    name: "Whole Wheat Bread",
    category: "EBT-Eligible",
    price: 2.99,
    unit: "20 oz loaf",
    description:
      "Soft, hearty whole wheat sandwich bread baked fresh. A staple for lunches, toast, and sandwiches.",
    rating: 4.7,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "canned-tuna-water-5oz",
    name: "Canned Tuna in Water",
    category: "EBT-Eligible",
    price: 1.48,
    unit: "5 oz can",
    description:
      "Flaky white tuna packed in water — high in protein and ready for sandwiches, salads, and casseroles.",
    rating: 4.6,
    reviews: 176,
    inStock: true,
  },
  {
    slug: "fresh-gala-apples-3lb",
    name: "Fresh Gala Apples",
    category: "EBT-Eligible",
    price: 3.98,
    unit: "3 lb bag",
    description:
      "Sweet, crisp Gala apples, picked ripe and packed fresh. Great for snacking, lunchboxes, and baking.",
    rating: 4.8,
    reviews: 234,
    inStock: true,
  },
  {
    slug: "brown-rice-2lb",
    name: "Brown Rice",
    category: "EBT-Eligible",
    price: 2.49,
    unit: "2 lb bag",
    description:
      "Wholesome whole-grain brown rice with a nutty flavor. A filling, fiber-rich base for any meal.",
    rating: 4.7,
    reviews: 143,
    inStock: true,
  },
  {
    slug: "creamy-peanut-butter-16oz",
    name: "Creamy Peanut Butter",
    category: "EBT-Eligible",
    price: 3.49,
    unit: "16 oz jar",
    description:
      "Smooth, creamy peanut butter made with roasted peanuts and a pinch of salt. No stirring needed.",
    rating: 4.8,
    reviews: 267,
    inStock: true,
  },
  {
    slug: "fresh-carrots-2lb",
    name: "Fresh Carrots",
    category: "EBT-Eligible",
    price: 1.99,
    unit: "2 lb bag",
    description:
      "Sweet, crunchy whole carrots, washed and ready to eat. Perfect for snacking, roasting, and soups.",
    rating: 4.7,
    reviews: 121,
    inStock: true,
  },

  // EBT-Eligible — Dairy & Eggs (Walmart-style staples)
  {
    slug: "ebt-whole-milk-gallon",
    name: "Whole Milk — Gallon",
    category: "EBT-Eligible",
    price: 3.69,
    unit: "1 gal",
    description:
      "Fresh whole milk, pasteurized and homogenized. Rich and creamy, kept cold from dairy to shelf.",
    rating: 4.8,
    reviews: 512,
    inStock: true,
  },
  {
    slug: "ebt-2pct-milk-gallon",
    name: "2% Reduced-Fat Milk — Gallon",
    category: "EBT-Eligible",
    price: 3.54,
    unit: "1 gal",
    description:
      "Reduced-fat milk with 37% less fat than whole milk and the same calcium and vitamin D.",
    rating: 4.7,
    reviews: 388,
    inStock: true,
  },
  {
    slug: "ebt-large-white-eggs-12ct",
    name: "Large White Eggs",
    category: "EBT-Eligible",
    price: 2.47,
    unit: "12 ct",
    description:
      "Grade A large white eggs, perfect for breakfast, baking, and everyday cooking.",
    rating: 4.8,
    reviews: 643,
    inStock: true,
  },
  {
    slug: "ebt-large-white-eggs-18ct",
    name: "Large White Eggs",
    category: "EBT-Eligible",
    price: 2.92,
    unit: "18 ct",
    description:
      "Grade A large white eggs in a family-size 18-count pack. Fresh and versatile for any recipe.",
    rating: 4.8,
    reviews: 521,
    inStock: true,
  },
  {
    slug: "ebt-large-white-eggs-60ct",
    name: "Large White Eggs",
    category: "EBT-Eligible",
    price: 9.56,
    unit: "60 ct",
    description:
      "Grade A large white eggs in a bulk 60-count pack — great value for big families and weekly meal prep.",
    rating: 4.7,
    reviews: 298,
    inStock: true,
  },
  {
    slug: "ebt-shredded-cheddar-8oz",
    name: "Shredded Cheddar Cheese",
    category: "EBT-Eligible",
    price: 1.97,
    unit: "8 oz",
    description:
      "Finely shredded sharp cheddar that melts smoothly over tacos, pasta, and baked potatoes.",
    rating: 4.7,
    reviews: 245,
    inStock: true,
  },
  {
    slug: "ebt-salted-butter-4ct",
    name: "Salted Butter Sticks",
    category: "EBT-Eligible",
    price: 4.49,
    unit: "4 ct",
    description:
      "Creamy salted butter made from sweet cream. Ideal for cooking, baking, and spreading.",
    rating: 4.8,
    reviews: 312,
    inStock: true,
  },
  {
    slug: "ebt-plain-yogurt-32oz",
    name: "Plain Yogurt",
    category: "EBT-Eligible",
    price: 3.48,
    unit: "32 oz tub",
    description:
      "Smooth, creamy plain yogurt with live cultures. Great on its own or with fruit and granola.",
    rating: 4.6,
    reviews: 187,
    inStock: true,
  },

  // EBT-Eligible — Bread & Grains (Walmart-style staples)
  {
    slug: "ebt-white-sandwich-bread-20oz",
    name: "White Sandwich Bread",
    category: "EBT-Eligible",
    price: 1.52,
    unit: "20 oz loaf",
    description:
      "Soft, classic white sandwich bread. A lunchbox staple for sandwiches and toast.",
    rating: 4.7,
    reviews: 421,
    inStock: true,
  },
  {
    slug: "ebt-wheat-bread-20oz",
    name: "Wheat Bread",
    category: "EBT-Eligible",
    price: 1.52,
    unit: "20 oz loaf",
    description:
      "Hearty wheat sandwich bread with whole grains. Soft slices that hold up to any filling.",
    rating: 4.7,
    reviews: 356,
    inStock: true,
  },
  {
    slug: "ebt-long-grain-white-rice-5lb",
    name: "Long Grain White Rice",
    category: "EBT-Eligible",
    price: 3.52,
    unit: "5 lb bag",
    description:
      "Fluffy long-grain white rice that cooks up light and separate. A pantry essential for any meal.",
    rating: 4.8,
    reviews: 478,
    inStock: true,
  },
  {
    slug: "ebt-spaghetti-16oz",
    name: "Spaghetti",
    category: "EBT-Eligible",
    price: 1.0,
    unit: "16 oz box",
    description:
      "Classic spaghetti that cooks al dente in minutes. Pairs with any sauce for a quick family dinner.",
    rating: 4.7,
    reviews: 389,
    inStock: true,
  },
  {
    slug: "ebt-flour-tortillas-10ct",
    name: "Flour Tortillas",
    category: "EBT-Eligible",
    price: 1.98,
    unit: "10 ct",
    description:
      "Soft, flexible flour tortillas for wraps, tacos, and quesadillas. Warm them for the best flavor.",
    rating: 4.6,
    reviews: 234,
    inStock: true,
  },
  {
    slug: "ebt-rolled-oats-42oz",
    name: "Rolled Oats",
    category: "EBT-Eligible",
    price: 3.98,
    unit: "42 oz canister",
    description:
      "Old-fashioned rolled oats for hearty oatmeal, baking, and overnight oats. High in fiber.",
    rating: 4.8,
    reviews: 312,
    inStock: true,
  },
  {
    slug: "ebt-all-purpose-flour-5lb",
    name: "All-Purpose Flour",
    category: "EBT-Eligible",
    price: 2.98,
    unit: "5 lb bag",
    description:
      "Everyday all-purpose flour for breads, cakes, cookies, and gravies. Milled for consistent results.",
    rating: 4.7,
    reviews: 289,
    inStock: true,
  },
  {
    slug: "ebt-corn-tortillas-30ct",
    name: "Corn Tortillas",
    category: "EBT-Eligible",
    price: 2.48,
    unit: "30 ct",
    description:
      "Authentic corn tortillas made with stone-ground corn. Perfect for tacos, enchiladas, and tostadas.",
    rating: 4.6,
    reviews: 198,
    inStock: true,
  },

  // EBT-Eligible — Meat, Poultry & Fish (Walmart-style staples)
  {
    slug: "ebt-boneless-chicken-breasts",
    name: "Boneless Chicken Breasts",
    category: "EBT-Eligible",
    price: 9.45,
    unit: "1 tray",
    description:
      "Lean boneless, skinless chicken breasts. Grill, bake, or stir-fry — a versatile protein for any dinner.",
    rating: 4.8,
    reviews: 567,
    inStock: true,
  },
  {
    slug: "ebt-chicken-drumsticks-5lb",
    name: "Chicken Drumsticks",
    category: "EBT-Eligible",
    price: 5.94,
    unit: "5 lb bag",
    description:
      "Meaty chicken drumsticks, great for baking, frying, or grilling. A budget-friendly family favorite.",
    rating: 4.7,
    reviews: 423,
    inStock: true,
  },
  {
    slug: "ebt-ground-beef-80-20-225lb",
    name: "Ground Beef 80/20",
    category: "EBT-Eligible",
    price: 14.93,
    unit: "2.25 lb",
    description:
      "80% lean ground beef, ideal for burgers, meatballs, and tacos. Freshly ground and full of flavor.",
    rating: 4.7,
    reviews: 389,
    inStock: true,
  },
  {
    slug: "ebt-ground-beef-73-27-3lb",
    name: "Ground Beef 73/27",
    category: "EBT-Eligible",
    price: 14.44,
    unit: "3 lb",
    description:
      "Value-pack 73% lean ground beef, perfect for slow-cooked chili, casseroles, and hearty family meals.",
    rating: 4.6,
    reviews: 342,
    inStock: true,
  },
  {
    slug: "ebt-pork-chops-2lb",
    name: "Pork Chops — Bone-In",
    category: "EBT-Eligible",
    price: 7.98,
    unit: "2 lb",
    description:
      "Juicy bone-in pork chops, great pan-fried, baked, or grilled. A classic center-of-plate cut.",
    rating: 4.7,
    reviews: 276,
    inStock: true,
  },
  {
    slug: "ebt-bacon-16oz",
    name: "Bacon",
    category: "EBT-Eligible",
    price: 5.98,
    unit: "16 oz",
    description:
      "Smoky, thick-cut bacon that crisps up beautifully. Perfect for breakfast, BLTs, and wrapping.",
    rating: 4.8,
    reviews: 445,
    inStock: true,
  },
  {
    slug: "ebt-frozen-breaded-fish-fillets-19oz",
    name: "Frozen Breaded Fish Fillets",
    category: "EBT-Eligible",
    price: 5.48,
    unit: "19 oz box",
    description:
      "Crispy breaded fish fillets, oven-ready in minutes. A quick, kid-friendly dinner with tartar sauce.",
    rating: 4.6,
    reviews: 231,
    inStock: true,
  },

  // EBT-Eligible — Fruits & Vegetables (Walmart-style staples)
  {
    slug: "ebt-russet-potatoes-5lb",
    name: "Russet Potatoes",
    category: "EBT-Eligible",
    price: 2.47,
    unit: "5 lb bag",
    description:
      "Starchy russet potatoes, perfect for baking, mashing, and crispy fries. A kitchen workhorse.",
    rating: 4.8,
    reviews: 512,
    inStock: true,
  },
  {
    slug: "ebt-bananas-per-lb",
    name: "Bananas",
    category: "EBT-Eligible",
    price: 0.66,
    unit: "per lb",
    description:
      "Sweet, ripe bananas, sold by the pound. Great for snacking, smoothies, and baking.",
    rating: 4.8,
    reviews: 689,
    inStock: true,
  },
  {
    slug: "ebt-yellow-onions-3lb",
    name: "Yellow Onions",
    category: "EBT-Eligible",
    price: 2.48,
    unit: "3 lb bag",
    description:
      "Versatile yellow onions that add sweet, savory depth to soups, stir-fries, and roasts.",
    rating: 4.7,
    reviews: 298,
    inStock: true,
  },
  {
    slug: "ebt-baby-carrots-2lb",
    name: "Baby Carrots",
    category: "EBT-Eligible",
    price: 2.48,
    unit: "2 lb bag",
    description:
      "Sweet, crunchy baby carrots, washed and ready to eat. Perfect for lunchboxes and snacking.",
    rating: 4.7,
    reviews: 342,
    inStock: true,
  },
  {
    slug: "ebt-frozen-mixed-vegetables-32oz",
    name: "Frozen Mixed Vegetables",
    category: "EBT-Eligible",
    price: 2.98,
    unit: "32 oz bag",
    description:
      "A colorful mix of corn, peas, carrots, and green beans, flash-frozen at peak freshness. Ready in minutes.",
    rating: 4.6,
    reviews: 267,
    inStock: true,
  },
  {
    slug: "ebt-canned-green-beans-145oz",
    name: "Canned Green Beans",
    category: "EBT-Eligible",
    price: 1.18,
    unit: "14.5 oz can",
    description:
      "Tender cut green beans, ready to heat and serve. A quick side for any weeknight meal.",
    rating: 4.6,
    reviews: 189,
    inStock: true,
  },
  {
    slug: "ebt-canned-corn-15oz",
    name: "Canned Corn",
    category: "EBT-Eligible",
    price: 1.18,
    unit: "15 oz can",
    description:
      "Sweet golden corn kernels, packed at harvest. Great in salads, soups, and side dishes.",
    rating: 4.7,
    reviews: 213,
    inStock: true,
  },

  // EBT-Eligible — Pantry (Walmart-style staples)
  {
    slug: "ebt-vegetable-oil-1gal",
    name: "Vegetable Oil",
    category: "EBT-Eligible",
    price: 8.78,
    unit: "1 gal",
    description:
      "Light, neutral vegetable oil for frying, baking, and sautés. A pantry staple in a family-size jug.",
    rating: 4.7,
    reviews: 356,
    inStock: true,
  },
  {
    slug: "ebt-dried-pinto-beans-32oz",
    name: "Dried Pinto Beans",
    category: "EBT-Eligible",
    price: 1.98,
    unit: "32 oz bag",
    description:
      "Dried pinto beans, perfect for slow-cooked chili, refried beans, and hearty soups.",
    rating: 4.7,
    reviews: 234,
    inStock: true,
  },
  {
    slug: "ebt-peanut-butter-28oz",
    name: "Peanut Butter",
    category: "EBT-Eligible",
    price: 3.48,
    unit: "28 oz jar",
    description:
      "Creamy peanut butter made with roasted peanuts. A protein-packed staple for sandwiches and snacks.",
    rating: 4.8,
    reviews: 523,
    inStock: true,
  },
  {
    slug: "ebt-canned-tomato-sauce-15oz",
    name: "Canned Tomato Sauce",
    category: "EBT-Eligible",
    price: 1.28,
    unit: "15 oz can",
    description:
      "Smooth tomato sauce made from vine-ripened tomatoes. The base for pasta sauce, chili, and stews.",
    rating: 4.6,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "ebt-condensed-tomato-soup-1075oz",
    name: "Condensed Tomato Soup",
    category: "EBT-Eligible",
    price: 1.48,
    unit: "10.75 oz can",
    description:
      "Classic condensed tomato soup — just add water or milk. Perfect with a grilled cheese sandwich.",
    rating: 4.7,
    reviews: 276,
    inStock: true,
  },
  {
    slug: "ebt-maruchan-ramen-chicken-12pk",
    name: "Ramen Noodles — Chicken (Maruchan)",
    category: "EBT-Eligible",
    price: 3.58,
    unit: "12 pk",
    description:
      "Quick-cooking chicken ramen, ready in 3 minutes. A fast, warm meal or snack any time.",
    rating: 4.6,
    reviews: 445,
    inStock: true,
  },
  {
    slug: "ebt-canned-black-beans-15oz",
    name: "Canned Black Beans",
    category: "EBT-Eligible",
    price: 1.18,
    unit: "15 oz can",
    description:
      "Ready-to-eat black beans packed in water. A quick source of protein and fiber for tacos and rice bowls.",
    rating: 4.7,
    reviews: 223,
    inStock: true,
  },
  {
    slug: "ebt-granulated-sugar-4lb",
    name: "Granulated Sugar",
    category: "EBT-Eligible",
    price: 3.48,
    unit: "4 lb bag",
    description:
      "Pure granulated sugar for baking, sweetening, and preserving. A kitchen essential.",
    rating: 4.8,
    reviews: 289,
    inStock: true,
  },

  // EBT-Eligible — Snacks & Beverages (Walmart-style staples)
  {
    slug: "ebt-frito-lay-classic-mix-42ct",
    name: "Frito-Lay Classic Mix Chips",
    category: "EBT-Eligible",
    price: 20.97,
    unit: "42 ct",
    description:
      "A variety pack of classic chips — Lay's, Doritos, Cheetos, and more. Perfect for parties and lunchboxes.",
    rating: 4.7,
    reviews: 634,
    inStock: true,
  },
  {
    slug: "ebt-purified-drinking-water-40pk",
    name: "Purified Drinking Water",
    category: "EBT-Eligible",
    price: 5.37,
    unit: "40 pk",
    description:
      "Crisp purified drinking water in convenient half-liter bottles. Stock up for the whole family.",
    rating: 4.8,
    reviews: 712,
    inStock: true,
  },
  {
    slug: "ebt-orange-juice-52oz",
    name: "Orange Juice",
    category: "EBT-Eligible",
    price: 3.98,
    unit: "52 oz",
    description:
      "100% pure squeezed orange juice, not from concentrate. No added sugar, packed with vitamin C.",
    rating: 4.7,
    reviews: 398,
    inStock: true,
  },
  {
    slug: "ebt-ground-coffee-305oz",
    name: "Ground Coffee",
    category: "EBT-Eligible",
    price: 9.98,
    unit: "30.5 oz",
    description:
      "Rich, smooth medium-roast ground coffee. Brews a full, satisfying cup every morning.",
    rating: 4.8,
    reviews: 567,
    inStock: true,
  },
  {
    slug: "ebt-black-tea-bags-100ct",
    name: "Black Tea Bags",
    category: "EBT-Eligible",
    price: 3.48,
    unit: "100 ct",
    description:
      "Bold, classic black tea, perfect hot or iced. A pantry staple for everyday sipping.",
    rating: 4.6,
    reviews: 245,
    inStock: true,
  },
  {
    slug: "ebt-saltine-crackers-16oz",
    name: "Saltine Crackers",
    category: "EBT-Eligible",
    price: 2.48,
    unit: "16 oz box",
    description:
      "Light, crispy saltine crackers. Great with soup, cheese, or as an everyday snack.",
    rating: 4.6,
    reviews: 187,
    inStock: true,
  },

  // EBT-Eligible — Baby (Walmart-style staples)
  {
    slug: "ebt-infant-formula-124oz",
    name: "Infant Formula",
    category: "EBT-Eligible",
    price: 19.98,
    unit: "12.4 oz can",
    description:
      "Iron-fortified infant formula with DHA and prebiotics for babies 0–12 months.",
    rating: 4.8,
    reviews: 234,
    inStock: true,
  },
  {
    slug: "ebt-baby-food-jars-4oz",
    name: "Baby Food Jars",
    category: "EBT-Eligible",
    price: 1.48,
    unit: "4 oz jar",
    description:
      "Smooth, single-ingredient baby food made with real fruits and vegetables. Stage 1, for babies 4 months and up.",
    rating: 4.7,
    reviews: 198,
    inStock: true,
  },
  {
    slug: "ebt-baby-cereal-oatmeal-8oz",
    name: "Baby Cereal — Oatmeal",
    category: "EBT-Eligible",
    price: 3.48,
    unit: "8 oz box",
    description:
      "Iron-fortified oatmeal baby cereal. A gentle first food that mixes easily with breast milk or formula.",
    rating: 4.7,
    reviews: 156,
    inStock: true,
  },

  // EBT-Eligible — Frozen (Walmart-style staples)
  {
    slug: "ebt-frozen-pancake-sausage-stick-12ct",
    name: "Frozen Pancake & Sausage on a Stick",
    category: "EBT-Eligible",
    price: 9.96,
    unit: "12 ct",
    description:
      "Fluffy pancakes wrapped around savory sausage on a stick. Microwave-ready in a minute — breakfast on the go.",
    rating: 4.6,
    reviews: 187,
    inStock: true,
  },
  {
    slug: "ebt-frozen-broccoli-florets-32oz",
    name: "Frozen Broccoli Florets",
    category: "EBT-Eligible",
    price: 2.98,
    unit: "32 oz bag",
    description:
      "Fresh-frozen broccoli florets, cut and ready to steam, roast, or stir-fry. No washing, no waste.",
    rating: 4.7,
    reviews: 223,
    inStock: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

/** Free delivery threshold (USD). */
export const FREE_DELIVERY_THRESHOLD = 35;
