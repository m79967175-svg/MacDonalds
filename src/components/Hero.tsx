import React, { useState } from 'react';
import { Flame, Clock, Sparkles, ArrowRight, Star, ShoppingBag, CheckCircle, ShieldCheck, MapPin, Truck, ChevronRight } from 'lucide-react';
import { StoreLocation } from '../types';

interface HeroProps {
  onStartOrder: () => void;
  onViewDeals: () => void;
  onTryAi: () => void;
  selectedStore: StoreLocation;
  onOpenStoreModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onStartOrder,
  onViewDeals,
  onTryAi,
  selectedStore,
  onOpenStoreModal,
}) => {
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#DA291C] via-[#c92418] to-[#9c140b] text-white pt-8 pb-16 lg:pt-12 lg:pb-24">
      {/* Decorative Golden Arches Watermark */}
      <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-12 opacity-10 pointer-events-none select-none">
        <svg width="600" height="600" viewBox="0 0 100 100" className="fill-[#FFC72C]">
          <path d="M 22 82 C 22 45, 34 22, 50 56 C 66 22, 78 45, 78 82 C 78 82, 86 82, 86 82 C 86 38, 68 12, 50 42 C 32 12, 14 38, 14 82 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Conversion Copy & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Promo Pill */}
            <div className="inline-flex items-center gap-2 bg-black/25 backdrop-blur-md border border-amber-300/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-200 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-[#FFC72C] animate-ping" />
              <span className="text-[#FFC72C] uppercase tracking-wider font-black">Today's Hot Special</span>
              <span className="text-white">• Free Medium Fries on Any $5+ Order</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.08] text-white">
              CRAVE THE CRUNCH. <br className="hidden sm:block" />
              <span className="text-[#FFC72C] drop-shadow-sm">SAVOR THE FLAVOR.</span>
            </h1>

            <p className="text-base sm:text-lg text-amber-100/90 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              100% pure seasoned beef, crispy golden crinkle fries, and thick handcrafted shakes made fresh to order. Skip the line and order ahead in seconds.
            </p>

            {/* Quick Order Setup Card (Pickup vs Delivery) */}
            <div className="bg-white text-neutral-900 rounded-2xl p-4 sm:p-5 shadow-2xl border-2 border-[#FFC72C]/40 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center justify-between gap-3 mb-3 border-b border-neutral-100 pb-3">
                <div className="flex bg-neutral-100 p-1 rounded-xl w-full sm:w-auto">
                  <button
                    onClick={() => setFulfillmentType('pickup')}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                      fulfillmentType === 'pickup'
                        ? 'bg-[#DA291C] text-white shadow-md'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Pickup (Ready 5-8 min)</span>
                  </button>
                  <button
                    onClick={() => setFulfillmentType('delivery')}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                      fulfillmentType === 'delivery'
                        ? 'bg-[#DA291C] text-white shadow-md'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Fast Delivery (20-30 min)</span>
                  </button>
                </div>
              </div>

              {/* Location display & Action */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-left w-full sm:w-auto">
                  <span className="text-[11px] font-bold uppercase text-neutral-400 tracking-wider">Pickup Location</span>
                  <div className="flex items-center gap-1.5 text-neutral-900 font-extrabold text-sm truncate max-w-[280px]">
                    <MapPin className="w-4 h-4 text-[#DA291C] shrink-0" />
                    <span className="truncate">{selectedStore.name}</span>
                  </div>
                  <p className="text-xs text-neutral-500">{selectedStore.address} ({selectedStore.distance})</p>
                </div>

                <button
                  onClick={onStartOrder}
                  className="w-full sm:w-auto bg-[#FFC72C] hover:bg-amber-400 text-red-950 font-black text-sm px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 uppercase tracking-wider shrink-0"
                >
                  <Flame className="w-4 h-4 fill-red-900 text-red-900" />
                  <span>Start Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Secondary Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={onViewDeals}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/30 font-extrabold text-sm px-5 py-2.5 rounded-xl transition-all flex items-center gap-2"
              >
                <span>🔥 View Current Deals (Save up to 50%)</span>
              </button>
              <button
                onClick={onTryAi}
                className="bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-red-950 font-black text-sm px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-red-900" />
                <span>AI Meal Craving Finder</span>
              </button>
            </div>

          </div>

          {/* Right Column: Hero Visual Food Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Glowing Background Disc */}
              <div className="absolute inset-0 bg-[#FFC72C]/30 rounded-full blur-3xl transform scale-95" />

              {/* Main Food Card Showcase */}
              <div className="relative bg-neutral-900/40 backdrop-blur-md rounded-3xl p-3 sm:p-4 border-2 border-white/20 shadow-2xl transform hover:scale-[1.02] transition-transform">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
                    alt="Grand Double Deluxe Burger"
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Floating Price & Badge */}
                  <div className="absolute top-3 left-3 bg-[#DA291C] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    #1 Fan Favorite
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#FFC72C] text-red-950 font-black text-lg px-3.5 py-1 rounded-xl shadow-lg">
                    $6.79
                  </div>
                </div>

                <div className="mt-4 p-2 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-black text-lg sm:text-xl text-white">Grand Double Deluxe Combo</h3>
                    <div className="flex items-center gap-1 bg-amber-400/20 px-2 py-0.5 rounded-md text-amber-300 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      <span>4.9 (18k+ reviews)</span>
                    </div>
                  </div>
                  <p className="text-xs text-amber-100/80 mb-3">
                    Two 100% pure beef patties, melted sharp cheddar, tangy golden secret sauce, with crispy crinkle fries & soft drink.
                  </p>

                  <button
                    onClick={onStartOrder}
                    className="w-full bg-[#DA291C] hover:bg-red-700 text-white font-black py-2.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Quick Add to Bag</span>
                  </button>
                </div>
              </div>

              {/* Floating Testimonial / Social Proof Floating Badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white text-neutral-900 px-4 py-2.5 rounded-2xl shadow-2xl border border-amber-300 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-[#DA291C] font-black text-sm">
                  ⚡
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-xs text-neutral-900">Average Pickup Time</p>
                  <p className="text-xs font-bold text-emerald-600">4 min 30 sec • Blazing Fast</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Trust & Social Proof Strip */}
        <div className="mt-14 pt-8 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-black/20 rounded-xl">
            <div className="text-2xl sm:text-3xl font-black text-[#FFC72C]">50,000,000+</div>
            <p className="text-xs text-amber-100 font-semibold mt-0.5">Burgers Flipped with Pride</p>
          </div>
          <div className="p-3 bg-black/20 rounded-xl">
            <div className="text-2xl sm:text-3xl font-black text-[#FFC72C]">100% Fresh</div>
            <p className="text-xs text-amber-100 font-semibold mt-0.5">Pure Beef & Premium Potatoes</p>
          </div>
          <div className="p-3 bg-black/20 rounded-xl">
            <div className="text-2xl sm:text-3xl font-black text-[#FFC72C]">4.9 / 5.0 ⭐</div>
            <p className="text-xs text-amber-100 font-semibold mt-0.5">App Store Rating (2M+ Reviews)</p>
          </div>
          <div className="p-3 bg-black/20 rounded-xl">
            <div className="text-2xl sm:text-3xl font-black text-[#FFC72C]">Zero Wait</div>
            <p className="text-xs text-amber-100 font-semibold mt-0.5">Curbside & Drive-Thru Pickup</p>
          </div>
        </div>

      </div>
    </div>
  );
};
