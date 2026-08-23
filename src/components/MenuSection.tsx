import React, { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Filter, Plus, SlidersHorizontal, Check, Star, ArrowUpDown } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data/mockData';
import { MenuItemModal } from './MenuItemModal';

interface MenuSectionProps {
  onAddToCart: (cartItem: CartItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'calories'>('popular');
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  const [addedItemFeedback, setAddedItemFeedback] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items', emoji: '⭐' },
    { id: 'burgers', label: 'Flame Burgers', emoji: '🍔' },
    { id: 'chicken', label: 'Crispy Chicken', emoji: '🍗' },
    { id: 'combos', label: 'Value Combos', emoji: '🍟' },
    { id: 'breakfast', label: 'Breakfast', emoji: '🍳' },
    { id: 'sides', label: 'Sides & Fries', emoji: '🥔' },
    { id: 'drinks', label: 'Drinks & McCafé', emoji: '🥤' },
    { id: 'desserts', label: 'Sweets & Treats', emoji: '🍦' },
  ];

  const dietaryOptions = [
    { id: 'all', label: 'All' },
    { id: 'protein', label: 'High Protein (30g+)' },
    { id: 'under500', label: 'Under 500 Calories' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'spicy', label: 'Spicy Kick 🌶️' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesTags) return false;
      }
      // Dietary filter
      if (dietaryFilter === 'protein' && item.nutrition.protein < 30) return false;
      if (dietaryFilter === 'under500' && item.calories >= 500) return false;
      if (dietaryFilter === 'vegetarian' && !item.isVegetarian) return false;
      if (dietaryFilter === 'spicy' && !item.isSpicy) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'calories') return a.calories - b.calories;
      // 'popular' default
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [activeCategory, searchQuery, dietaryFilter, sortBy]);

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const cartItem: CartItem = {
      cartId: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      item,
      quantity: 1,
      selectedSize: item.sizes ? item.sizes[0]?.name : 'Regular',
      unitPrice: item.price,
      totalPrice: item.price,
    };
    onAddToCart(cartItem);

    // Trigger visual checkmark feedback
    setAddedItemFeedback(item.id);
    setTimeout(() => {
      setAddedItemFeedback(null);
    }, 1200);
  };

  return (
    <section id="menu-section" className="py-10 sm:py-16 bg-neutral-100 min-h-screen text-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="bg-[#DA291C] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-widest inline-block mb-3 shadow-sm">
            Fresh & Handcrafted Menu
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900">
            EXPLORE OUR ICONIC MENU
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base mt-2 font-medium">
            From sizzling 100% beef burgers to golden hot fries, discover your next favorite meal.
          </p>
        </div>

        {/* Search & Filter Bar Controls */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-md border border-neutral-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search burgers, fries, shakes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-neutral-400 hover:text-neutral-700"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dietary quick toggles */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {dietaryOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setDietaryFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    dietaryFilter === opt.id
                      ? 'bg-[#DA291C] text-white shadow-sm'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <ArrowUpDown className="w-4 h-4 text-neutral-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-neutral-50 border border-neutral-200 text-xs font-bold rounded-xl px-3 py-2 text-neutral-700 focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="calories">Lowest Calories</option>
              </select>
            </div>

          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-black text-sm whitespace-nowrap transition-all transform active:scale-95 shadow-sm ${
                  isSelected
                    ? 'bg-[#FFC72C] text-red-950 ring-2 ring-red-600 shadow-md scale-105'
                    : 'bg-white text-neutral-700 hover:bg-neutral-50 border border-neutral-200'
                }`}
              >
                <span className="text-lg">{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-lg mx-auto shadow-sm border border-neutral-200">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-xl font-black text-neutral-900">No matching menu items</h3>
            <p className="text-sm text-neutral-500 mt-1 mb-4">
              Try adjusting your search query or dietary filters to find something delicious.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setDietaryFilter('all');
              }}
              className="bg-[#DA291C] text-white font-bold text-xs px-4 py-2 rounded-xl"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const isAdded = addedItemFeedback === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItemForModal(item)}
                  className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col group cursor-pointer transform hover:-translate-y-1"
                >
                  {/* Item Image with Badges */}
                  <div className="relative h-48 sm:h-52 bg-neutral-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {item.isPopular && (
                        <span className="bg-[#DA291C] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                          ★ Best Seller
                        </span>
                      )}
                      {item.isNew && (
                        <span className="bg-[#FFC72C] text-red-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                          New
                        </span>
                      )}
                      {item.isSpicy && (
                        <span className="bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
                          Spicy
                        </span>
                      )}
                      {item.isVegetarian && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
                          Veggie
                        </span>
                      )}
                    </div>

                    {/* Calories Tag */}
                    <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                      {item.calories} Cal
                    </div>

                    {/* Price Badge */}
                    <div className="absolute bottom-3 right-3 bg-[#FFC72C] text-red-950 text-base font-black px-3 py-1 rounded-xl shadow-md">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Item Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-black text-lg text-neutral-900 group-hover:text-[#DA291C] transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-xs text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Nutrition Macro Micro Strip */}
                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500 font-semibold">
                      <span>Protein: <strong className="text-neutral-800">{item.nutrition.protein}g</strong></span>
                      <span>Carbs: <strong className="text-neutral-800">{item.nutrition.carbs}g</strong></span>
                      <span>Fat: <strong className="text-neutral-800">{item.nutrition.fat}g</strong></span>
                    </div>

                    {/* Actions: Customize & Quick Add */}
                    <div className="mt-4 grid grid-cols-12 gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedItemForModal(item);
                        }}
                        className="col-span-5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold py-2.5 px-2 rounded-xl transition-colors text-center"
                      >
                        Customize
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(item, e)}
                        className={`col-span-7 font-black text-xs py-2.5 px-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#DA291C] hover:bg-red-700 text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Quick Add</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Item Customization Modal */}
      {selectedItemForModal && (
        <MenuItemModal
          item={selectedItemForModal}
          onClose={() => setSelectedItemForModal(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );
};
