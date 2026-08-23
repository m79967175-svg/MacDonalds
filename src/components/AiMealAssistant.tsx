import React, { useState } from 'react';
import { Sparkles, Send, Flame, Clock, Check, ShoppingBag, ArrowRight, DollarSign, HeartPulse, RefreshCw } from 'lucide-react';
import { MenuItem, AiRecommendation } from '../types';
import { MENU_ITEMS } from '../data/mockData';

interface AiMealAssistantProps {
  onAddComboToCart: (items: MenuItem[]) => void;
}

export const AiMealAssistant: React.FC<AiMealAssistantProps> = ({ onAddComboToCart }) => {
  const [userPrompt, setUserPrompt] = useState('');
  const [budget, setBudget] = useState<string>('');
  const [dietaryPreference, setDietaryPreference] = useState<string>('none');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AiRecommendation | null>({
    headline: "The Ultimate Savory-Sweet Golden Feast",
    description: "Handpicked to give you maximum high-protein crunch with an ultra-satisfying vanilla dessert finish.",
    suggestedItems: [
      {
        itemId: "grand-double-burger",
        reason: "Two 100% pure seasoned beef patties with melted cheddar and tangy secret sauce for pure satisfaction.",
        customizationNote: "Upgrade with smoked bacon for extra richness."
      },
      {
        itemId: "world-famous-fries",
        reason: "Golden crinkle-cut fries cooked to crispy perfection and seasoned hot from the fryer.",
        customizationNote: "Dip in tangy BBQ sauce."
      },
      {
        itemId: "triple-thick-vanilla-shake",
        reason: "Ultra-thick Madagascar vanilla soft serve shake to perfectly balance the savory burger notes.",
        customizationNote: "Topped with fresh whipped cream."
      }
    ],
    totalPrice: 14.57,
    totalCalories: 1680,
    dietaryFitNotes: [
      "54g Muscle-Building Protein",
      "Savory + Sweet balance in one order",
      "Ready in under 5 minutes"
    ]
  });

  const promptChips = [
    "I have $10, craving something crispy and high protein",
    "Late-night comfort feast with something sweet",
    "Under 600 calories healthy lunch with iced coffee",
    "Spicy hot chicken craving with dipping sauces",
    "Quick breakfast on the go with energy boost"
  ];

  const handleGenerate = async (customText?: string) => {
    const textToSubmit = customText !== undefined ? customText : userPrompt;
    if (!textToSubmit.trim() && !budget && dietaryPreference === 'none') return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/gemini/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: textToSubmit || 'Create a mouthwatering combo',
          budget: budget ? Number(budget) : undefined,
          dietaryPreference: dietaryPreference !== 'none' ? dietaryPreference : undefined,
          availableItems: MENU_ITEMS.map((item) => ({
            id: item.id,
            name: item.name,
            category: item.category,
            price: item.price,
            calories: item.calories,
            description: item.description,
            protein: item.nutrition.protein
          }))
        })
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendation(data);
      }
    } catch (error) {
      console.error('Failed to fetch AI recommendation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAllToCart = () => {
    if (!recommendation) return;
    const itemsToAdd: MenuItem[] = [];
    recommendation.suggestedItems.forEach((sugg) => {
      const found = MENU_ITEMS.find((m) => m.id === sugg.itemId);
      if (found) itemsToAdd.push(found);
    });
    if (itemsToAdd.length > 0) {
      onAddComboToCart(itemsToAdd);
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-neutral-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-[#FFC72C] text-red-950 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest mb-3 shadow-lg">
            <Sparkles className="w-4 h-4 fill-red-950" />
            <span>Powered by Gemini 3.7 AI</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            GOLDEN CRAVING ASSISTANT
          </h2>
          <p className="text-amber-200/80 text-sm sm:text-base mt-2 font-medium">
            Not sure what you're in the mood for? Tell our AI Chef your budget, craving, or mood for an instant tailor-made meal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Input Prompt Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-800 rounded-3xl p-6 shadow-2xl border border-neutral-700 space-y-5">
              
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-amber-300 tracking-wider">
                  What are you craving today?
                </label>
                <textarea
                  rows={3}
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  placeholder="e.g. I just hit the gym, need 40g+ protein, under $12, and something cold to drink..."
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-2xl p-4 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                />
              </div>

              {/* Quick Constraints Options */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-400 uppercase">Max Budget ($)</label>
                  <input
                    type="number"
                    min="3"
                    max="50"
                    placeholder="e.g. 15"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-400 uppercase">Dietary Focus</label>
                  <select
                    value={dietaryPreference}
                    onChange={(e) => setDietaryPreference(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                  >
                    <option value="none">No Restrictions</option>
                    <option value="High Protein">High Protein</option>
                    <option value="Low Calorie">Low Calorie</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Extra Spicy">Extra Spicy</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={() => handleGenerate()}
                disabled={isLoading}
                className="w-full bg-[#DA291C] hover:bg-red-700 disabled:opacity-50 text-white font-black text-sm py-3.5 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#FFC72C]" />
                    <span>Analyzing Menu & Cravings...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#FFC72C]" />
                    <span>Generate My Custom Combo</span>
                  </>
                )}
              </button>

              {/* Quick Prompt Suggestions Chips */}
              <div className="pt-3 border-t border-neutral-700 space-y-2">
                <span className="text-[11px] font-bold uppercase text-neutral-400">Popular Craving Prompts:</span>
                <div className="flex flex-col gap-1.5">
                  {promptChips.map((chip, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setUserPrompt(chip);
                        handleGenerate(chip);
                      }}
                      className="text-left text-xs bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-700/80 hover:border-amber-400/50 p-2.5 rounded-xl text-neutral-300 hover:text-white transition-colors flex items-center justify-between group"
                    >
                      <span className="line-clamp-1">{chip}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#FFC72C] shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: AI Recommendation Results */}
          <div className="lg:col-span-7 space-y-6">
            {isLoading ? (
              <div className="bg-neutral-800 rounded-3xl p-12 text-center border border-neutral-700 shadow-2xl space-y-4">
                <div className="w-16 h-16 bg-[#DA291C] rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <Sparkles className="w-8 h-8 text-[#FFC72C]" />
                </div>
                <h3 className="text-xl font-black text-white">Cooking Up Your Perfect Combo...</h3>
                <p className="text-xs text-amber-200/80 max-w-sm mx-auto">
                  Our AI is calculating optimal macronutrients, matching secret sauce pairings, and applying current active discounts.
                </p>
              </div>
            ) : recommendation ? (
              <div className="bg-neutral-800 rounded-3xl p-6 sm:p-8 border-2 border-[#FFC72C]/50 shadow-2xl space-y-6 animate-in fade-in duration-300">
                
                {/* Result Header Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-700 pb-5">
                  <div>
                    <span className="bg-[#DA291C] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Chef's Recommendation
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                      {recommendation.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 mt-1 leading-relaxed">
                      {recommendation.description}
                    </p>
                  </div>

                  <div className="text-left sm:text-right bg-neutral-900 px-4 py-3 rounded-2xl border border-neutral-700 shrink-0">
                    <div className="text-2xl font-black text-[#FFC72C]">
                      ${recommendation.totalPrice.toFixed(2)}
                    </div>
                    <p className="text-xs text-neutral-400 font-bold">{recommendation.totalCalories} Total Cal</p>
                  </div>
                </div>

                {/* Suggested Items List */}
                <div className="space-y-3">
                  <span className="text-xs font-black uppercase text-amber-300 tracking-wider">
                    Included Items in Combo:
                  </span>

                  <div className="space-y-3">
                    {recommendation.suggestedItems.map((sugg, idx) => {
                      const itemData = MENU_ITEMS.find((m) => m.id === sugg.itemId);
                      if (!itemData) return null;

                      return (
                        <div
                          key={`${sugg.itemId}-${idx}`}
                          className="bg-neutral-900 rounded-2xl p-4 border border-neutral-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3.5">
                            <img
                              src={itemData.image}
                              alt={itemData.name}
                              className="w-16 h-16 rounded-xl object-cover shrink-0"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-sm sm:text-base text-white">{itemData.name}</h4>
                                <span className="bg-[#DA291C] text-white text-[10px] font-bold px-2 py-0.2 rounded-md">
                                  ${itemData.price.toFixed(2)}
                                </span>
                              </div>
                              <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{sugg.reason}</p>
                              {sugg.customizationNote && (
                                <p className="text-[11px] text-[#FFC72C] font-semibold mt-1">
                                  💡 Chef tip: {sugg.customizationNote}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="text-xs font-bold text-neutral-400 shrink-0">
                            {itemData.calories} Cal
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dietary fit tags */}
                {recommendation.dietaryFitNotes && recommendation.dietaryFitNotes.length > 0 && (
                  <div className="bg-neutral-900/90 p-4 rounded-2xl border border-neutral-700/80 space-y-2">
                    <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
                      Why This Combo Fits You:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {recommendation.dietaryFitNotes.map((note, i) => (
                        <span
                          key={i}
                          className="bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-bold px-3 py-1 rounded-xl flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{note}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 1-Click Conversion Action */}
                <button
                  onClick={handleAddAllToCart}
                  className="w-full bg-[#DA291C] hover:bg-red-700 text-white font-black text-sm sm:text-base py-4 px-6 rounded-2xl shadow-xl transition-all flex items-center justify-between uppercase tracking-wider group"
                >
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>Add Entire AI Combo to My Order Bag</span>
                  </div>
                  <span className="bg-red-950/60 text-[#FFC72C] font-black px-3 py-1 rounded-xl text-sm">
                    ${recommendation.totalPrice.toFixed(2)}
                  </span>
                </button>

              </div>
            ) : null}
          </div>

        </div>

      </div>
    </section>
  );
};
