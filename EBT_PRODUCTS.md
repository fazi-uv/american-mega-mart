# American Mega Mart — EBT-Eligible Products (Walmart-style daily-use staples)

Research basis: Walmart SNAP/EBT acceptance + USDA SNAP eligibility rules.
Prices below are **typical Walmart prices** — they vary by store and location, and should be
re-checked against live Walmart pricing before launch. All 55 items are live in the store
catalog (`src/lib/products.ts`, category `EBT-Eligible`).

## SNAP / EBT eligibility rules (USDA)

**Eligible — food for home preparation only:**
- Fruits and vegetables (fresh, frozen, canned)
- Meat, poultry, and fish
- Dairy products and eggs
- Breads and cereals (bread, rice, pasta, oats, flour, tortillas)
- Canned and packaged pantry goods (beans, soups, sauces, oils, sugar)
- Snacks and non-alcoholic beverages (chips, crackers, juice, coffee, tea, water)
- Baby food and infant formula
- Seeds and plants that produce food

**NOT eligible — do NOT add these to this category:**
- Alcohol and tobacco
- Vitamins, medicines, and supplements
- Hot prepared foods (ready-to-eat meals sold hot)
- Pet food
- Cleaning supplies, paper products, and other household goods
- Personal care / hygiene products

## Full list (55 products)

### Dairy & Eggs (10)
| Product | Size | Price |
|---|---|---|
| Whole Milk — Gallon | 1 gal | $3.69 |
| 2% Reduced-Fat Milk — Gallon | 1 gal | $3.54 |
| Large White Eggs | 12 ct | $2.47 |
| Large White Eggs | 18 ct | $2.92 |
| Large White Eggs | 60 ct | $9.56 |
| Shredded Cheddar Cheese | 8 oz | $1.97 |
| Salted Butter Sticks | 4 ct | $4.49 |
| Plain Yogurt | 32 oz | $3.48 |
| Whole Milk (existing) | 1 gal | $3.89 |
| Salted Butter Sticks (existing, Dairy & Eggs) | 4 ct | $4.99 |

Note: the two "existing" rows above are the store's earlier Dairy & Eggs items; the
EBT-Eligible category itself carries the Walmart-priced versions listed first.

### Bread & Grains (9, incl. existing)
| Product | Size | Price |
|---|---|---|
| White Sandwich Bread | 20 oz loaf | $1.52 |
| Wheat Bread | 20 oz loaf | $1.52 |
| Long Grain White Rice | 5 lb bag | $3.52 |
| Spaghetti | 16 oz box | $1.00 |
| Flour Tortillas | 10 ct | $1.98 |
| Rolled Oats | 42 oz canister | $3.98 |
| All-Purpose Flour | 5 lb bag | $2.98 |
| Corn Tortillas | 30 ct | $2.48 |
| Whole Wheat Bread (existing) | 20 oz loaf | $2.99 |

### Meat, Poultry & Fish (8)
| Product | Size | Price |
|---|---|---|
| Boneless Chicken Breasts | 1 tray | $9.45 |
| Chicken Drumsticks | 5 lb bag | $5.94 |
| Ground Beef 80/20 | 2.25 lb | $14.93 |
| Ground Beef 73/27 | 3 lb | $14.44 |
| Canned Tuna in Water | 5 oz can | $1.48 |
| Pork Chops — Bone-In | 2 lb | $7.98 |
| Bacon | 16 oz | $5.98 |
| Frozen Breaded Fish Fillets | 19 oz box | $5.48 |

### Fruits & Vegetables (9, incl. existing)
| Product | Size | Price |
|---|---|---|
| Russet Potatoes | 5 lb bag | $2.47 |
| Bananas | per lb | $0.66 |
| Gala Apples | 3 lb bag | $3.98 |
| Yellow Onions | 3 lb bag | $2.48 |
| Baby Carrots | 2 lb bag | $2.48 |
| Frozen Mixed Vegetables | 32 oz bag | $2.98 |
| Canned Green Beans | 14.5 oz can | $1.18 |
| Canned Corn | 15 oz can | $1.18 |
| Fresh Carrots (existing) | 2 lb bag | $1.99 |

### Pantry (10, incl. existing)
| Product | Size | Price |
|---|---|---|
| Vegetable Oil | 1 gal | $8.78 |
| Dried Pinto Beans | 32 oz bag | $1.98 |
| Peanut Butter | 28 oz jar | $3.48 |
| Canned Tomato Sauce | 15 oz can | $1.28 |
| Condensed Tomato Soup | 10.75 oz can | $1.48 |
| Ramen Noodles — Chicken (Maruchan) | 12 pk | $3.58 |
| Canned Black Beans | 15 oz can | $1.18 |
| Granulated Sugar | 4 lb bag | $3.48 |
| Creamy Peanut Butter (existing) | 16 oz jar | $3.49 |
| Brown Rice (existing) | 2 lb bag | $2.49 |

### Snacks & Beverages (6)
| Product | Size | Price |
|---|---|---|
| Frito-Lay Classic Mix Chips | 42 ct | $20.97 |
| Purified Drinking Water | 40 pk | $5.37 |
| Orange Juice | 52 oz | $3.98 |
| Ground Coffee | 30.5 oz | $9.98 |
| Black Tea Bags | 100 ct | $3.48 |
| Saltine Crackers | 16 oz box | $2.48 |

### Baby (3)
| Product | Size | Price |
|---|---|---|
| Infant Formula | 12.4 oz can | $19.98 |
| Baby Food Jars | 4 oz jar | $1.48 |
| Baby Cereal — Oatmeal | 8 oz box | $3.48 |

### Frozen (2)
| Product | Size | Price |
|---|---|---|
| Frozen Pancake & Sausage on a Stick | 12 ct | $9.96 |
| Frozen Broccoli Florets | 32 oz bag | $2.98 |

## Notes
- Two items from the researched Walmart list duplicated existing EBT-Eligible products
  (Canned Tuna in Water 5oz, Fresh Gala Apples 3lb). Instead of adding duplicates, the
  existing items' prices were updated to the Walmart prices ($1.48 and $3.98).
- EBT-Eligible total: 55 products (6 original + 49 added). Store total: 139 products.
- EBT acceptance at launch is still to be confirmed (payment/fulfilment decision pending);
  the "EBT Eligible" tag in the store marks SNAP-eligible food items only.
