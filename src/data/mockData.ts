import { MenuItem, Deal, StoreLocation, RewardItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // --- BURGERS ---
  {
    id: 'grand-double-burger',
    name: 'Grand Double Deluxe Burger',
    category: 'burgers',
    price: 6.79,
    calories: 740,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    description: 'Two 100% pure beef patties seasoned to perfection, melted cheddar cheese, crisp shredded lettuce, ripe tomatoes, pickles, and our signature tangy golden sauce on a toasted sesame seed bun.',
    tags: ['Best Seller', 'Beef', 'Deluxe'],
    allergens: ['Dairy', 'Gluten', 'Eggs', 'Sesame'],
    isPopular: true,
    nutrition: { protein: 38, carbs: 45, fat: 42, sodium: 1140 },
    sizes: [
      { name: 'Single', priceMultiplier: 0.8, caloriesDiff: -220 },
      { name: 'Double', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: 'Triple Big Stack', priceMultiplier: 1.35, caloriesDiff: 240 }
    ],
    customizableAddons: [
      { name: 'Extra Smoked Bacon', price: 1.49, calories: 90 },
      { name: 'Extra Cheddar Slice', price: 0.79, calories: 70 },
      { name: 'Crispy Fried Onions', price: 0.69, calories: 50 },
      { name: 'Pickled Jalapeños', price: 0.49, calories: 10 }
    ]
  },
  {
    id: 'classic-cheeseburger',
    name: 'Classic Golden Cheeseburger',
    category: 'burgers',
    price: 3.29,
    calories: 420,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    description: 'Juicy pure beef patty topped with tangy pickles, minced white onions, ketchup, mustard, and a slice of creamy melted American cheese on a toasted golden bun.',
    tags: ['Classic', 'Value', 'Beef'],
    allergens: ['Dairy', 'Gluten', 'Soy'],
    isPopular: true,
    nutrition: { protein: 22, carbs: 36, fat: 20, sodium: 790 },
    sizes: [
      { name: 'Single', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: 'Double Stack', priceMultiplier: 1.4, caloriesDiff: 180 }
    ],
    customizableAddons: [
      { name: 'Extra Cheese', price: 0.79, calories: 70 },
      { name: 'Bacon Strip', price: 1.19, calories: 60 }
    ]
  },
  {
    id: 'smoky-bbq-bacon-burger',
    name: 'Smoky BBQ Bacon Flame Burger',
    category: 'burgers',
    price: 7.49,
    calories: 830,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    description: 'Quarter-pound beef patty with thick-cut applewood bacon, melted pepper jack cheese, crispy fried onion strings, and sweet bourbon hickory BBQ glaze.',
    tags: ['Smoky', 'Bacon', 'Chef Pick'],
    allergens: ['Dairy', 'Gluten', 'Soy'],
    isPopular: false,
    isNew: true,
    nutrition: { protein: 42, carbs: 54, fat: 48, sodium: 1380 },
    customizableAddons: [
      { name: 'Extra Smoked Bacon', price: 1.49, calories: 90 },
      { name: 'Double Patty', price: 2.29, calories: 230 }
    ]
  },
  {
    id: 'plant-power-burger',
    name: 'Plant-Power Veggie Burger',
    category: 'burgers',
    price: 6.99,
    calories: 490,
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=800&q=80',
    description: 'Savory 100% plant-based grilled patty with avocado crema, butter lettuce, ripe tomato, and red onion on a toasted vegan brioche bun.',
    tags: ['Vegetarian', 'Plant-Based', 'Healthy Choice'],
    allergens: ['Gluten', 'Soy'],
    isVegetarian: true,
    nutrition: { protein: 26, carbs: 48, fat: 21, sodium: 710 },
    customizableAddons: [
      { name: 'Guacamole Spread', price: 1.29, calories: 80 },
      { name: 'Grilled Mushrooms', price: 0.99, calories: 35 }
    ]
  },

  // --- CHICKEN ---
  {
    id: 'crispy-chicken-deluxe',
    name: 'Signature Crispy Chicken Deluxe',
    category: 'chicken',
    price: 6.49,
    calories: 620,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    description: 'Whole white meat chicken breast fillet fried to golden perfection, crispy pickles, green leaf lettuce, and creamy herb aioli on a toasted potato roll.',
    tags: ['Best Seller', 'Crispy Chicken'],
    allergens: ['Gluten', 'Eggs', 'Soy'],
    isPopular: true,
    nutrition: { protein: 32, carbs: 52, fat: 28, sodium: 1180 },
    sizes: [
      { name: 'Regular Crispy', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: 'Double Chicken Stack', priceMultiplier: 1.45, caloriesDiff: 280 }
    ],
    customizableAddons: [
      { name: 'Cheddar Cheese', price: 0.79, calories: 70 },
      { name: 'Spicy Fire Sauce', price: 0.49, calories: 45 },
      { name: 'Smoked Bacon', price: 1.49, calories: 90 }
    ]
  },
  {
    id: 'spicy-fire-chicken',
    name: 'Spicy Nashville Fire Chicken',
    category: 'chicken',
    price: 6.69,
    calories: 680,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
    description: 'Tender chicken breast hand-breaded and tossed in spicy habanero cayenne glaze, cool crinkle-cut pickles, and garlic slaw on a toasted brioche bun.',
    tags: ['Spicy', 'Nashville Hot', 'Trending'],
    allergens: ['Gluten', 'Eggs', 'Soy'],
    isSpicy: true,
    isPopular: true,
    nutrition: { protein: 34, carbs: 55, fat: 34, sodium: 1420 },
    customizableAddons: [
      { name: 'Extra Pickles', price: 0.29, calories: 5 },
      { name: 'Ranch Drizzle', price: 0.49, calories: 90 }
    ]
  },
  {
    id: 'golden-nuggets-10pc',
    name: 'Golden Crispy Nuggets (10 pc)',
    category: 'chicken',
    price: 5.49,
    calories: 440,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    description: 'Bite-sized, tender all-white meat chicken coated in a crispy, seasoned golden batter. Served with your choice of two signature dipping sauces.',
    tags: ['Shareable', 'Kid Favorite', 'Nuggets'],
    allergens: ['Gluten', 'Soy'],
    isPopular: true,
    nutrition: { protein: 25, carbs: 28, fat: 24, sodium: 890 },
    sizes: [
      { name: '6 Pieces', priceMultiplier: 0.7, caloriesDiff: -170 },
      { name: '10 Pieces', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: '20 Pieces Party Pack', priceMultiplier: 1.7, caloriesDiff: 440 }
    ],
    customizableAddons: [
      { name: 'Sweet & Tangy BBQ Dip', price: 0.35, calories: 50 },
      { name: 'Honey Mustard Dip', price: 0.35, calories: 60 },
      { name: 'Creamy Ranch Dip', price: 0.35, calories: 110 },
      { name: 'Habanero Hot Sauce Dip', price: 0.35, calories: 30 }
    ]
  },

  // --- SIDES ---
  {
    id: 'world-famous-fries',
    name: 'World-Famous Golden Crinkle Fries',
    category: 'sides',
    price: 3.49,
    calories: 380,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy on the outside, fluffy on the inside. Cut from premium whole potatoes and dusted with sea salt. The gold standard of fast-food fries.',
    tags: ['Iconic', 'Must-Have', 'Crispy'],
    allergens: ['Soy'],
    isPopular: true,
    isVegetarian: true,
    nutrition: { protein: 4, carbs: 48, fat: 18, sodium: 320 },
    sizes: [
      { name: 'Small', priceMultiplier: 0.75, caloriesDiff: -140 },
      { name: 'Medium', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: 'Large Basket', priceMultiplier: 1.3, caloriesDiff: 160 }
    ],
    customizableAddons: [
      { name: 'Melted Cheese Sauce', price: 0.99, calories: 120 },
      { name: 'Bacon Bits & Chives', price: 1.19, calories: 80 }
    ]
  },
  {
    id: 'crispy-onion-rings',
    name: 'Beer-Battered Golden Onion Rings',
    category: 'sides',
    price: 3.99,
    calories: 430,
    image: 'https://images.unsplash.com/photo-1639024471287-035186f55a1b?auto=format&fit=crop&w=800&q=80',
    description: 'Thick sliced sweet yellow onions dipped in crunchy seasoned batter and fried till golden brown. Served with creamy campfire dipping sauce.',
    tags: ['Crunchy', 'Appetizer'],
    allergens: ['Gluten', 'Soy'],
    isVegetarian: true,
    nutrition: { protein: 5, carbs: 52, fat: 22, sodium: 560 }
  },
  {
    id: 'loaded-cheese-fries',
    name: 'Loaded Chili Cheese Golden Fries',
    category: 'sides',
    price: 5.29,
    calories: 690,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    description: 'Our world-famous fries smothered in warm aged cheddar cheese sauce, slow-simmered beef chili, diced jalapeños, and green onions.',
    tags: ['Loaded', 'Indulgent', 'Late Night'],
    allergens: ['Dairy', 'Soy'],
    nutrition: { protein: 16, carbs: 62, fat: 38, sodium: 1240 }
  },

  // --- BREAKFAST ---
  {
    id: 'sunrise-mcmuffin',
    name: 'Egg & Smoked Bacon Sunrise Muffin',
    category: 'breakfast',
    price: 4.49,
    calories: 410,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    description: 'Freshly cracked Grade A egg, crispy applewood smoked bacon, and melted American cheese on a toasted warm English muffin.',
    tags: ['Morning Favorite', 'Fresh Egg'],
    allergens: ['Eggs', 'Dairy', 'Gluten'],
    isPopular: true,
    nutrition: { protein: 20, carbs: 32, fat: 22, sodium: 830 },
    customizableAddons: [
      { name: 'Extra Bacon', price: 1.19, calories: 60 },
      { name: 'Extra Egg', price: 0.99, calories: 75 }
    ]
  },
  {
    id: 'sausage-biscuit-gravy',
    name: 'Fluffy Sausage & Honey Biscuit',
    category: 'breakfast',
    price: 3.99,
    calories: 480,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    description: 'Warm, flaky buttermilk biscuit with a sizzling savory pork sausage patty brushed with golden honey butter.',
    tags: ['Warm & Flaky', 'Southern Style'],
    allergens: ['Dairy', 'Gluten', 'Soy'],
    nutrition: { protein: 14, carbs: 38, fat: 30, sodium: 980 }
  },
  {
    id: 'golden-hashbrown',
    name: 'Crispy Golden Hash Brown Patty',
    category: 'breakfast',
    price: 2.19,
    calories: 160,
    image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=800&q=80',
    description: 'Shredded potato patty fried to an irresistible golden crunch on the outside, hot and tender on the inside.',
    tags: ['Breakfast Side', 'Crunchy'],
    allergens: ['Soy'],
    isVegetarian: true,
    nutrition: { protein: 2, carbs: 18, fat: 9, sodium: 290 }
  },

  // --- DRINKS & SHAKES ---
  {
    id: 'triple-thick-vanilla-shake',
    name: 'Triple-Thick Vanilla Bean Shake',
    category: 'drinks',
    price: 4.29,
    calories: 560,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-creamy soft serve blended with pure Madagascar vanilla extract, topped with a swirl of whipped cream and a red maraschino cherry.',
    tags: ['Ice Cream', 'Sweet Treat', 'Thick Shake'],
    allergens: ['Dairy'],
    isPopular: true,
    isVegetarian: true,
    nutrition: { protein: 12, carbs: 82, fat: 18, sodium: 240 },
    sizes: [
      { name: 'Small (12oz)', priceMultiplier: 0.85, caloriesDiff: -140 },
      { name: 'Medium (16oz)', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: 'Large (22oz)', priceMultiplier: 1.25, caloriesDiff: 190 }
    ]
  },
  {
    id: 'fountain-drink-coke',
    name: 'Ice-Cold Coca-Cola Classic',
    category: 'drinks',
    price: 1.99,
    calories: 210,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp, refreshing Coca-Cola poured over freshly crushed ice. The ultimate meal companion.',
    tags: ['Refreshing', 'Fountain'],
    allergens: [],
    isVegetarian: true,
    nutrition: { protein: 0, carbs: 55, fat: 0, sodium: 40 },
    sizes: [
      { name: 'Small', priceMultiplier: 0.8, caloriesDiff: -70 },
      { name: 'Medium', priceMultiplier: 1.0, caloriesDiff: 0 },
      { name: 'Large 32oz', priceMultiplier: 1.2, caloriesDiff: 80 }
    ]
  },
  {
    id: 'iced-caramel-macchiato',
    name: 'McCafé Iced Salted Caramel Macchiato',
    category: 'drinks',
    price: 4.19,
    calories: 280,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    description: 'Rich dark espresso poured over whole milk and sweet salted caramel syrup, served over ice and drizzled with buttery caramel.',
    tags: ['Coffee', 'Caffeine Boost', 'Cold Brew'],
    allergens: ['Dairy'],
    isVegetarian: true,
    nutrition: { protein: 8, carbs: 42, fat: 7, sodium: 180 }
  },

  // --- DESSERTS ---
  {
    id: 'warm-apple-pie',
    name: 'Baked Hot Cinnamon Apple Pie',
    category: 'desserts',
    price: 1.99,
    calories: 240,
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp, bubbly pastry crust filled with real spiced cinnamon apples and baked to a golden crisp. Served piping hot.',
    tags: ['Hot Pastry', 'Classic Dessert'],
    allergens: ['Gluten', 'Soy'],
    isVegetarian: true,
    nutrition: { protein: 2, carbs: 36, fat: 11, sodium: 140 }
  },
  {
    id: 'oreo-fudge-mcflurry',
    name: 'Oreo® Cookie Fudge Blast',
    category: 'desserts',
    price: 4.79,
    calories: 630,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    description: 'Creamy golden soft serve swirled with crunchy chocolate Oreo cookie pieces and warm hot fudge syrup.',
    tags: ['Ice Cream', 'Top Rated'],
    allergens: ['Dairy', 'Gluten', 'Soy'],
    isPopular: true,
    isVegetarian: true,
    nutrition: { protein: 12, carbs: 94, fat: 22, sodium: 310 }
  },

  // --- VALUE COMBOS ---
  {
    id: 'combo-grand-deluxe',
    name: 'Grand Double Deluxe Meal Combo',
    category: 'combos',
    price: 10.49,
    calories: 1330,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    description: 'Includes Grand Double Deluxe Burger, Medium Golden Crinkle Fries, and an Ice-Cold Medium Fountain Drink.',
    tags: ['Value Meal', 'Full Combo', 'Best Deal'],
    allergens: ['Dairy', 'Gluten', 'Eggs', 'Soy'],
    isPopular: true,
    nutrition: { protein: 42, carbs: 148, fat: 60, sodium: 1500 }
  },
  {
    id: 'combo-crispy-chicken',
    name: 'Signature Crispy Chicken Meal Combo',
    category: 'combos',
    price: 9.99,
    calories: 1210,
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80',
    description: 'Includes Signature Crispy Chicken Sandwich, Medium Golden Fries, and a 16oz Cold Drink of your choice.',
    tags: ['Value Meal', 'Chicken Lover'],
    allergens: ['Gluten', 'Eggs', 'Soy'],
    isPopular: true,
    nutrition: { protein: 36, carbs: 155, fat: 46, sodium: 1540 }
  }
];

export const DEALS: Deal[] = [
  {
    id: 'deal-free-fries-friday',
    title: 'Free Medium Fries on Any $5+ Order',
    tagline: 'Friday Fry-Day Exclusive!',
    discountText: 'FREE FRIES',
    code: 'FRYDAYFREE',
    description: 'Add any Medium Golden Crinkle Fries to your bag with a minimum $5.00 purchase to get it 100% free.',
    expiresAt: 'Ends Tonight at 11:59 PM',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80',
    minSpend: 5.00,
    discountAmount: 3.49,
    isAppExclusive: true,
    category: 'daily'
  },
  {
    id: 'deal-bogo-burgers',
    title: 'Buy 1 Grand Double, Get 1 for $1',
    tagline: 'Double up your cravings',
    discountText: 'BOGO FOR $1',
    code: 'BOGODOUBLE',
    description: 'Buy one Grand Double Deluxe Burger at regular menu price and receive a second Grand Double for only $1.00.',
    expiresAt: 'Valid through Sunday',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    minSpend: 6.79,
    discountAmount: 5.79,
    isAppExclusive: false,
    category: 'limited'
  },
  {
    id: 'deal-free-10pc-nuggets',
    title: 'Free 10pc Nuggets on Orders $15+',
    tagline: 'Late Night Feast Unlocked',
    discountText: 'FREE 10PC NUGGETS',
    code: 'FEAST10NUG',
    description: 'Get a complimentary 10-piece Golden Crispy Nuggets with dipping sauces on any order over $15.',
    expiresAt: 'Expires in 3 days',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
    minSpend: 15.00,
    discountAmount: 5.49,
    isAppExclusive: true,
    category: 'rewards'
  },
  {
    id: 'deal-20-percent-off-combo',
    title: '20% Off Any Value Meal Combo',
    tagline: 'Lunchtime Saver',
    discountText: '20% OFF',
    code: 'LUNCHSAVER20',
    description: 'Enjoy 20% discount on all Meal Combos when you order between 11:00 AM and 2:00 PM.',
    expiresAt: 'Daily 11 AM - 2 PM',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80',
    discountPercent: 20,
    isAppExclusive: false,
    category: 'family'
  }
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'store-downtown-metro',
    name: 'Downtown Flagship Arch #104',
    address: '450 Market Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94105',
    distance: '0.4 miles away',
    lat: 37.7900,
    lng: -122.3999,
    phone: '(415) 555-0192',
    hours: 'Open 24/7 (Drive-Thru & Pickup)',
    status: '24 Hours',
    features: {
      driveThru: true,
      open24h: true,
      delivery: true,
      playPlace: false,
      cafe: true,
      mobilePickup: true
    }
  },
  {
    id: 'store-broadway-plaza',
    name: 'Broadway & 7th Avenue',
    address: '1280 Broadway Plaza',
    city: 'San Francisco',
    state: 'CA',
    zip: '94133',
    distance: '1.2 miles away',
    lat: 37.7980,
    lng: -122.4060,
    phone: '(415) 555-0844',
    hours: '6:00 AM – Midnight',
    status: 'Open Now',
    features: {
      driveThru: true,
      open24h: false,
      delivery: true,
      playPlace: true,
      cafe: true,
      mobilePickup: true
    }
  },
  {
    id: 'store-sunset-boulevard',
    name: 'Sunset District & 19th Ave',
    address: '2210 19th Avenue',
    city: 'San Francisco',
    state: 'CA',
    zip: '94116',
    distance: '2.8 miles away',
    lat: 37.7460,
    lng: -122.4760,
    phone: '(415) 555-0371',
    hours: 'Open 24 Hours Daily',
    status: '24 Hours',
    features: {
      driveThru: true,
      open24h: true,
      delivery: true,
      playPlace: true,
      cafe: true,
      mobilePickup: true
    }
  },
  {
    id: 'store-mission-express',
    name: 'Mission Cultural Arch',
    address: '2600 Mission Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94110',
    distance: '3.1 miles away',
    lat: 37.7550,
    lng: -122.4180,
    phone: '(415) 555-0919',
    hours: '5:30 AM – 1:00 AM',
    status: 'Open Now',
    features: {
      driveThru: false,
      open24h: false,
      delivery: true,
      playPlace: false,
      cafe: true,
      mobilePickup: true
    }
  }
];

export const REWARD_ITEMS: RewardItem[] = [
  {
    id: 'reward-soft-serve',
    name: 'Free Vanilla Bean Soft Serve Cone',
    pointsRequired: 1500,
    category: 'Level 1 Tier',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80',
    description: 'Crisp wafer cone filled with ultra-rich vanilla soft serve.',
    menuItemId: 'triple-thick-vanilla-shake'
  },
  {
    id: 'reward-hot-apple-pie',
    name: 'Free Baked Cinnamon Apple Pie',
    pointsRequired: 1500,
    category: 'Level 1 Tier',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=400&q=80',
    description: 'Piping hot baked pastry with tender spiced cinnamon apple filling.',
    menuItemId: 'warm-apple-pie'
  },
  {
    id: 'reward-med-fries',
    name: 'Free Medium Golden Crinkle Fries',
    pointsRequired: 3000,
    category: 'Level 2 Tier',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=400&q=80',
    description: 'Crispy salted golden fries cooked to crispy perfection.',
    menuItemId: 'world-famous-fries'
  },
  {
    id: 'reward-classic-cheeseburger',
    name: 'Free Classic Golden Cheeseburger',
    pointsRequired: 3000,
    category: 'Level 2 Tier',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80',
    description: 'Juicy 100% beef patty with melted cheese, pickles, onions and ketchup.',
    menuItemId: 'classic-cheeseburger'
  },
  {
    id: 'reward-crispy-chicken',
    name: 'Free Signature Crispy Chicken Sandwich',
    pointsRequired: 4500,
    category: 'Level 3 Tier',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80',
    description: 'Golden fried crispy chicken fillet with pickles on toasted potato bun.',
    menuItemId: 'crispy-chicken-deluxe'
  },
  {
    id: 'reward-grand-deluxe',
    name: 'Free Grand Double Deluxe Meal Combo',
    pointsRequired: 6000,
    category: 'VIP Arch Tier',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80',
    description: 'The whole feast: Grand Double Deluxe burger + Medium Fries + Drink!',
    menuItemId: 'combo-grand-deluxe'
  }
];
