export interface MenuItem {
  id: string;
  name: string;
  category: 'burgers' | 'chicken' | 'breakfast' | 'sides' | 'drinks' | 'desserts' | 'combos';
  price: number;
  calories: number;
  image: string;
  description: string;
  tags: string[];
  allergens: string[];
  isPopular?: boolean;
  isNew?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  isGlutenConscious?: boolean;
  nutrition: {
    protein: number; // grams
    carbs: number; // grams
    fat: number; // grams
    sodium: number; // mg
  };
  sizes?: { name: string; priceMultiplier: number; caloriesDiff: number }[];
  customizableAddons?: { name: string; price: number; calories: number }[];
}

export interface Deal {
  id: string;
  title: string;
  tagline: string;
  discountText: string;
  code: string;
  description: string;
  expiresAt: string; // ISO or relative
  image: string;
  minSpend?: number;
  discountAmount?: number;
  discountPercent?: number;
  isAppExclusive: boolean;
  category: 'daily' | 'limited' | 'rewards' | 'family';
  applicableItemIds?: string[];
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  distance: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string;
  status: 'Open Now' | 'Closes at 11 PM' | '24 Hours';
  features: {
    driveThru: boolean;
    open24h: boolean;
    delivery: boolean;
    playPlace: boolean;
    cafe: boolean;
    mobilePickup: boolean;
  };
}

export interface CartItem {
  cartId: string;
  item: MenuItem;
  quantity: number;
  selectedSize?: string;
  selectedAddons?: string[];
  specialInstructions?: string;
  unitPrice: number;
  totalPrice: number;
}

export interface RewardItem {
  id: string;
  name: string;
  pointsRequired: number;
  category: string;
  image: string;
  description: string;
  menuItemId: string;
}

export interface UserRewardProfile {
  name: string;
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Arch VIP';
  memberId: string;
  lifetimePoints: number;
  streakDays: number;
}

export interface AiRecommendation {
  headline: string;
  description: string;
  suggestedItems: {
    itemId: string;
    reason: string;
    customizationNote?: string;
  }[];
  totalPrice: number;
  totalCalories: number;
  dietaryFitNotes: string[];
}
