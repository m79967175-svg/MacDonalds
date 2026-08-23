import React, { useState } from 'react';
import { X, Plus, Minus, Flame, ShieldAlert, Sparkles, Check, Info } from 'lucide-react';
import { MenuItem, CartItem } from '../types';

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const MenuItemModal: React.FC<MenuItemModalProps> = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>(
    item.sizes && item.sizes.length > 0 ? item.sizes[1]?.name || item.sizes[0]?.name : 'Regular'
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Calculate dynamic price based on size and add-ons
  const currentSizeObj = item.sizes?.find((s) => s.name === selectedSize);
  const sizeMultiplier = currentSizeObj ? currentSizeObj.priceMultiplier : 1.0;
  const sizeCaloriesDiff = currentSizeObj ? currentSizeObj.caloriesDiff : 0;

  const addonsPrice = selectedAddons.reduce((sum, addonName) => {
    const addon = item.customizableAddons?.find((a) => a.name === addonName);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const addonsCalories = selectedAddons.reduce((sum, addonName) => {
    const addon = item.customizableAddons?.find((a) => a.name === addonName);
    return sum + (addon ? addon.calories : 0);
  }, 0);

  const unitPrice = item.price * sizeMultiplier + addonsPrice;
  const totalPrice = unitPrice * quantity;
  const totalCalories = Math.max(50, Math.round(item.calories + sizeCaloriesDiff + addonsCalories));

  const toggleAddon = (addonName: string) => {
    if (selectedAddons.includes(addonName)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== addonName));
    } else {
      setSelectedAddons([...selectedAddons, addonName]);
    }
  };

  const handleAdd = () => {
    const cartItem: CartItem = {
      cartId: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      item,
      quantity,
      selectedSize,
      selectedAddons,
      specialInstructions: specialInstructions.trim() || undefined,
      unitPrice,
      totalPrice,
    };
    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div
        className="relative bg-white text-neutral-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-neutral-200 animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-60 sm:h-72 w-full bg-neutral-900 shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              {item.isPopular && (
                <span className="bg-[#DA291C] text-white text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Popular
                </span>
              )}
              {item.isNew && (
                <span className="bg-[#FFC72C] text-red-950 text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  New Arrival
                </span>
              )}
              {item.isSpicy && (
                <span className="bg-orange-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                  🌶️ Spicy Kick
                </span>
              )}
              {item.isVegetarian && (
                <span className="bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                  🌱 Vegetarian
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black leading-tight">{item.name}</h2>
            <div className="flex items-center gap-3 text-amber-200 text-sm font-bold mt-1">
              <span>{totalCalories} Cal</span>
              <span>•</span>
              <span>Base price: ${item.price.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Customization Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Description */}
          <p className="text-sm text-neutral-600 leading-relaxed">
            {item.description}
          </p>

          {/* Size Selector */}
          {item.sizes && item.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-neutral-500 tracking-wider">
                Select Portion Size:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {item.sizes.map((size) => {
                  const isSelected = selectedSize === size.name;
                  const calculatedSizePrice = item.price * size.priceMultiplier;
                  return (
                    <button
                      key={size.name}
                      type="button"
                      onClick={() => setSelectedSize(size.name)}
                      className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                        isSelected
                          ? 'border-[#DA291C] bg-red-50/50 text-[#DA291C]'
                          : 'border-neutral-200 hover:border-neutral-300 text-neutral-800'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-sm">{size.name}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#DA291C]" />}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-neutral-600">
                        ${calculatedSizePrice.toFixed(2)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add-ons & Custom Toppings */}
          {item.customizableAddons && item.customizableAddons.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-neutral-500 tracking-wider">
                Customize & Add Extra Goodness:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.customizableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.name);
                  return (
                    <button
                      key={addon.name}
                      type="button"
                      onClick={() => toggleAddon(addon.name)}
                      className={`p-3 rounded-xl border-2 flex items-center justify-between text-left transition-all ${
                        isChecked
                          ? 'border-[#DA291C] bg-red-50 text-red-950 font-bold'
                          : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                            isChecked
                              ? 'bg-[#DA291C] border-[#DA291C] text-white'
                              : 'border-neutral-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold">{addon.name}</span>
                      </div>
                      <div className="text-xs font-bold text-neutral-600">
                        +${addon.price.toFixed(2)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Instructions */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase text-neutral-500 tracking-wider">
              Special Instructions:
            </label>
            <input
              type="text"
              placeholder="e.g. Extra crisp fries, sauce on the side, no onions..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
              maxLength={120}
            />
          </div>

          {/* Nutrition & Allergens Info Panel */}
          <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-neutral-800 uppercase tracking-wider flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-neutral-500" />
                Nutrition Breakdown
              </span>
              <span className="text-xs font-bold text-neutral-600">{totalCalories} Calories</span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-white p-2 rounded-lg border border-neutral-200">
                <div className="font-black text-neutral-900">{item.nutrition.protein}g</div>
                <div className="text-[10px] text-neutral-500 font-bold uppercase">Protein</div>
              </div>
              <div className="bg-white p-2 rounded-lg border border-neutral-200">
                <div className="font-black text-neutral-900">{item.nutrition.carbs}g</div>
                <div className="text-[10px] text-neutral-500 font-bold uppercase">Carbs</div>
              </div>
              <div className="bg-white p-2 rounded-lg border border-neutral-200">
                <div className="font-black text-neutral-900">{item.nutrition.fat}g</div>
                <div className="text-[10px] text-neutral-500 font-bold uppercase">Fat</div>
              </div>
              <div className="bg-white p-2 rounded-lg border border-neutral-200">
                <div className="font-black text-neutral-900">{item.nutrition.sodium}mg</div>
                <div className="text-[10px] text-neutral-500 font-bold uppercase">Sodium</div>
              </div>
            </div>

            {item.allergens && item.allergens.length > 0 && (
              <div className="pt-2 border-t border-neutral-200/80 flex items-center gap-2 text-xs text-neutral-600">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>
                  <strong>Contains:</strong> {item.allergens.join(', ')}
                </span>
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer / Action Bar */}
        <div className="p-4 sm:p-5 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between gap-4 shrink-0">
          
          {/* Quantity Incrementer */}
          <div className="flex items-center bg-white border border-neutral-200 rounded-xl p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-700 disabled:opacity-40"
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-9 text-center font-black text-base text-neutral-900">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-700"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Add to Order Button */}
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 bg-[#DA291C] hover:bg-red-700 text-white font-black text-sm sm:text-base py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-between tracking-wide"
          >
            <span>Add to Order</span>
            <span className="bg-red-900/40 px-2.5 py-0.5 rounded-lg text-amber-200 font-bold">
              ${totalPrice.toFixed(2)}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};
