import type { Category, Product } from "./products";

/**
 * Real photos for the store, copied as-is from the UI preview
 * (~/workspace/ts-spaces/american-mega-mart-ui-preview/assets/)
 * into public/assets/. No product data lives here — this only maps
 * each product/category to the closest preview photo by type.
 */

export const CATEGORY_IMAGE: Record<Category, string> = {
  Groceries: "/assets/hero.jpg",
  "Food & Drinks": "/assets/coffee.jpg",
  "Dairy & Eggs": "/assets/eggs.jpg",
  Beverages: "/assets/coffee.jpg",
  "Pet Food": "/assets/pet.jpg",
  Household: "/assets/household.jpg",
  "Personal Care": "/assets/care.jpg",
  "Baby & Kids": "/assets/baby.jpg",
  Electronics: "/assets/earbuds.jpg",
  Fashion: "/assets/hoodie.jpg",
  Beauty: "/assets/beauty.jpg",
  "Home & Living": "/assets/candle.jpg",
  Sports: "/assets/sports.jpg",
  Books: "/assets/books.jpg",
  Perfumes: "/assets/perfume.jpg",
  "EBT-Eligible": "/assets/strawberries.jpg",
};

export const CATEGORY_SUBTITLE: Record<Category, string> = {
  Groceries: "Fresh, dairy, bakery & pantry",
  "Food & Drinks": "Coffee, honey & beverages",
  "Dairy & Eggs": "Milk, eggs & yogurt",
  Beverages: "Coffee, tea & drinks",
  "Pet Food": "Dogs, cats & more",
  Household: "Cleaning & daily use",
  "Personal Care": "Shampoo, soap & care",
  "Baby & Kids": "Diapers, care & toys",
  Electronics: "Earbuds, gadgets & more",
  Fashion: "Clothing for men & women",
  Beauty: "Skincare & makeup",
  "Home & Living": "Decor & essentials",
  Sports: "Fitness & outdoor",
  Books: "Reading & learning",
  Perfumes: "Fragrances for all",
  "EBT-Eligible": "SNAP-eligible staples",
};

/** Product-photo fallback per category. EBT-Eligible products use the
 * generic produce-aisle photo (not the strawberry tile photo), so meat
 * and pantry staples never show a fruit picture. */
const PRODUCT_FALLBACK_IMAGE: Record<Category, string> = {
  ...CATEGORY_IMAGE,
  "EBT-Eligible": "/assets/hero.jpg",
};
const KEYWORD_IMAGES: [RegExp, string][] = [
  [/avocado/, "/assets/avocado.jpg"],
  [/banana/, "/assets/bananas.jpg"],
  [/strawberr/, "/assets/strawberries.jpg"],
  [/coffee-maker/, "/assets/candle.jpg"],
  [/candle|dinnerware|string-lights|pillow/, "/assets/candle.jpg"],
  [/egg/, "/assets/eggs.jpg"],
  [/bread|flour|tortilla|oats/, "/assets/bread.jpg"],
  [/rice/, "/assets/hero.jpg"],
  [/honey|nut|peanut/, "/assets/honey.jpg"],
  [/coffee/, "/assets/coffee.jpg"],
  [/dog|cat|bird|puppy|litter/, "/assets/pet.jpg"],
  [/detergent|trash|clean/, "/assets/household.jpg"],
  [/shampoo|soap/, "/assets/care.jpg"],
  [/diaper|formula|blocks|coloring|baby|kids/, "/assets/baby.jpg"],
  [/earbud|speaker|watch|charger|mouse|lamp/, "/assets/earbuds.jpg"],
  [/hoodie|backpack|sneaker|jacket|tshirt|wallet/, "/assets/hoodie.jpg"],
  [/skincare|makeup|serum|lipstick|moisturizer|nail/, "/assets/beauty.jpg"],
  [/yoga|dumbbell|soccer|bottle|resistance|running/, "/assets/sports.jpg"],
  [/gatsby|atomic-habits|bedtime|cookbook|mystery|python/, "/assets/books.jpg"],
  [/parfum|cologne|oud|mist|perfume/, "/assets/perfume.jpg"],
];

/** The real photo for a product: closest keyword match, else its category photo. */
export function productImage(product: Product): string {
  if (product.image) return product.image;
  for (const [re, src] of KEYWORD_IMAGES) {
    if (re.test(product.slug)) return src;
  }
  return PRODUCT_FALLBACK_IMAGE[product.category];
}

export function categoryImage(category: Category): string {
  return CATEGORY_IMAGE[category];
}
