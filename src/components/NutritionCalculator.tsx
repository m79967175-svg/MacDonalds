import React, { useState } from 'react';
import { ShieldAlert, Plus, Trash2, CheckCircle2, Flame, HeartPulse, ShoppingBag, Sparkles, AlertCircle } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data/mockData';

interface NutritionCalculatorProps {
  onAddMealToCart: (items: MenuItem[]) => void;
}

export const NutritionCalculator: React.FC<NutritionCalculatorProps> = ({ onAddMealToCart }) => {
  const [selectedItems, setSelectedItems] = useState<MenuItem[]>([
    MENU_ITEMS.find((m) => m.id === 'grand-double-burger') || MENU_ITEMS[0],
    MENU_ITEMS.find((m) => m.id === 'world-famous-fries') || MENU_ITEMS[4],
    MENU_ITEMS.find((m) => m.id === 'fountain-drink-coke') || MENU_ITEMS[7],
  ]);

  const [filterCategory, setFilterCategory] = useState('all');

  const addItemToTray = (item: MenuItem) => {
    setSelectedItems([...selectedItems, item]);
  };

  const removeItemFromTray = (index: number) => {
    const next = [...selectedItems];
    next.splice(index, 1);
    setSelectedItems(next);
  };

  // Aggregated calculations
  const totalCalories = selectedItems.reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = selectedItems.reduce((sum, item) => sum + item.nutrition.protein, 0);
  const totalCarbs = selectedItems.reduce((sum, item) => sum + item.nutrition.carbs, 0);
  const totalFat = selectedItems.reduce((sum, item) => sum + item.nutrition.fat, 0);
  const totalSodium = selectedItems.reduce((sum, item) => sum + item.nutrition.sodium, 0);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price, 0);

  // Aggregated allergens
  const allAllergens = Array.from(
    new Set(selectedItems.flatMap((item) => item.allergens || []))
  );

  const handleAddAllToCart = () => {
    onAddMealToCart(selectedItems);
  };

  return (
    <section className="py-12 sm:py-16 bg-neutral-100 min-h-screen text-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="bg-[#DA291C] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-widest inline-block mb-3 shadow-sm">
            Health & Nutrition Transparency
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900">
            NUTRITION CALCULATOR & ALLERGEN MATRIX
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base mt-2 font-medium">
            Build your personalized meal tray to analyze real-time calories, macronutrients, and allergen ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Assembled Meal Summary Card & Macros */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 sticky top-24 space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div>
                  <h3 className="text-xl font-black text-neutral-900">Your Meal Tray</h3>
                  <p className="text-xs text-neutral-500">{selectedItems.length} items assembled</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-[#DA291C]">${totalPrice.toFixed(2)}</div>
                  <span className="text-xs text-neutral-400 font-bold">Estimated Cost</span>
                </div>
              </div>

              {/* Items currently in tray */}
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {selectedItems.length === 0 ? (
                  <p className="text-xs text-neutral-400 text-center py-6">
                    Your tray is empty. Tap any item on the right to add!
                  </p>
                ) : (
                  selectedItems.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="flex items-center justify-between p-2.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-9 h-9 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-bold text-neutral-900 line-clamp-1">{item.name}</p>
                          <p className="text-[11px] text-neutral-500 font-semibold">{item.calories} Cal • ${item.price.toFixed(2)}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => removeItemFromTray(idx)}
                        className="text-neutral-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Key Calorie Gauge */}
              <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs font-black uppercase text-amber-900 tracking-wider">Total Energy</span>
                  <span className="text-2xl font-black text-amber-950">{totalCalories} <span className="text-xs font-bold text-neutral-600">/ 2,000 Cal Daily</span></span>
                </div>
                <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-amber-200 p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-[#DA291C] rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (totalCalories / 2000) * 100)}%` }}
                  />
                </div>
              </div>

              {/* 4-Macro Grid Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  <div className="text-lg font-black text-neutral-900">{totalProtein}g</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-500 mt-0.5">Protein</div>
                </div>
                <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  <div className="text-lg font-black text-neutral-900">{totalCarbs}g</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-500 mt-0.5">Carbs</div>
                </div>
                <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  <div className="text-lg font-black text-neutral-900">{totalFat}g</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-500 mt-0.5">Total Fat</div>
                </div>
                <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  <div className="text-lg font-black text-neutral-900">{totalSodium}mg</div>
                  <div className="text-[10px] uppercase font-bold text-neutral-500 mt-0.5">Sodium</div>
                </div>
              </div>

              {/* Allergen Matrix Notification */}
              <div className="p-3.5 bg-neutral-50 rounded-2xl border border-neutral-200 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-neutral-800 mb-1.5">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  <span>Allergens Present in Meal:</span>
                </div>
                {allAllergens.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {allAllergens.map((allergen) => (
                      <span
                        key={allergen}
                        className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md text-[11px]"
                      >
                        ⚠️ {allergen}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-emerald-700 font-semibold text-[11px]">No major registered allergens in current selection.</p>
                )}
              </div>

              {/* Add Tray to Order Action */}
              <button
                onClick={handleAddAllToCart}
                disabled={selectedItems.length === 0}
                className="w-full bg-[#DA291C] hover:bg-red-700 disabled:opacity-50 text-white font-black text-sm py-3.5 px-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Entire Meal to Order Bag</span>
              </button>

            </div>
          </div>

          {/* Right Column: Menu Item Selector Catalog */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-md border border-neutral-200">
              
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-black text-neutral-900">Add Items to Calculate</h3>
                  <p className="text-xs text-neutral-500">Tap the plus icon to add to your tray</p>
                </div>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 text-xs font-bold text-neutral-700 focus:ring-2 focus:ring-[#DA291C]"
                >
                  <option value="all">All Categories</option>
                  <option value="burgers">Burgers</option>
                  <option value="chicken">Chicken</option>
                  <option value="sides">Sides</option>
                  <option value="drinks">Drinks</option>
                  <option value="desserts">Desserts</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MENU_ITEMS.filter((item) => filterCategory === 'all' || item.category === filterCategory).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl border border-neutral-200 hover:border-neutral-300 transition-all flex items-center justify-between gap-3 bg-neutral-50/50"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-neutral-900 line-clamp-1">{item.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-neutral-500 font-semibold mt-0.5">
                          <span className="text-[#DA291C] font-bold">{item.calories} Cal</span>
                          <span>•</span>
                          <span>${item.price.toFixed(2)}</span>
                        </div>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {item.nutrition.protein}g P | {item.nutrition.carbs}g C | {item.nutrition.fat}g F
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => addItemToTray(item)}
                      className="bg-white hover:bg-[#DA291C] text-neutral-800 hover:text-white border border-neutral-200 hover:border-[#DA291C] p-2.5 rounded-xl transition-all shadow-sm shrink-0"
                      title="Add to Tray"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
