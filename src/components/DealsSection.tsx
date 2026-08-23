import React, { useState, useEffect } from 'react';
import { Tag, Clock, Copy, Check, Sparkles, Smartphone, ArrowRight, ShieldCheck, Flame } from 'lucide-react';
import { Deal } from '../types';
import { DEALS } from '../data/mockData';

interface DealsSectionProps {
  onApplyDeal: (deal: Deal) => void;
  appliedDealId?: string;
  onNavigateToMenu: () => void;
}

export const DealsSection: React.FC<DealsSectionProps> = ({
  onApplyDeal,
  appliedDealId,
  onNavigateToMenu,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 38, seconds: 45 });

  // Countdown timer tick effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredDeals = activeCategory === 'all'
    ? DEALS
    : DEALS.filter((d) => d.category === activeCategory || (activeCategory === 'app' && d.isAppExclusive));

  return (
    <section className="py-12 sm:py-20 bg-neutral-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Live Countdown Bar */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#DA291C] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest text-white mb-3 shadow-lg">
            <Flame className="w-3.5 h-3.5 fill-white" />
            <span>Limited-Time Promotions</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            HOT DEALS & APP OFFERS
          </h2>
          <p className="text-amber-200/80 text-sm sm:text-base mt-2 font-medium">
            Stack massive savings on your favorites. Apply coupon directly to your bag with a single tap.
          </p>

          {/* Live Flash Deals Countdown Box */}
          <div className="mt-6 inline-flex items-center gap-3 bg-neutral-800/90 border border-neutral-700 px-5 py-2.5 rounded-2xl shadow-inner">
            <Clock className="w-4 h-4 text-[#FFC72C] animate-pulse" />
            <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider">Today's Deals Refresh In:</span>
            <div className="flex items-center gap-1 font-mono font-black text-sm text-[#FFC72C]">
              <span className="bg-black/50 px-2 py-0.5 rounded-md">{String(timeLeft.hours).padStart(2, '0')}h</span>
              <span>:</span>
              <span className="bg-black/50 px-2 py-0.5 rounded-md">{String(timeLeft.minutes).padStart(2, '0')}m</span>
              <span>:</span>
              <span className="bg-black/50 px-2 py-0.5 rounded-md">{String(timeLeft.seconds).padStart(2, '0')}s</span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'all', label: 'All Deals' },
            { id: 'app', label: '📱 App Exclusives' },
            { id: 'daily', label: '🔥 Daily Specials' },
            { id: 'limited', label: '⚡ Limited Time' },
            { id: 'rewards', label: '🎁 Member Rewards' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#FFC72C] text-red-950 shadow-md font-black'
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Deals Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {filteredDeals.map((deal) => {
            const isApplied = appliedDealId === deal.id;
            return (
              <div
                key={deal.id}
                className="bg-neutral-800 rounded-3xl overflow-hidden border border-neutral-700 shadow-xl flex flex-col sm:flex-row hover:border-[#FFC72C]/60 transition-all group"
              >
                {/* Image side */}
                <div className="relative sm:w-2/5 h-48 sm:h-auto shrink-0 bg-neutral-900 overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#DA291C] text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {deal.discountText}
                    </span>
                  </div>

                  {deal.isAppExclusive && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#FFC72C] text-red-950 text-[10px] font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      <Smartphone className="w-3 h-3" />
                      <span>App Exclusive</span>
                    </div>
                  )}
                </div>

                {/* Content Side */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-amber-300 font-bold mb-1">
                      <span>{deal.tagline}</span>
                      <span className="text-neutral-400 font-normal">{deal.expiresAt}</span>
                    </div>

                    <h3 className="text-xl font-black text-white group-hover:text-[#FFC72C] transition-colors leading-snug">
                      {deal.title}
                    </h3>
                    
                    <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                      {deal.description}
                    </p>

                    {deal.minSpend && (
                      <p className="text-[11px] text-neutral-400 mt-1.5 font-semibold">
                        *Minimum order of ${deal.minSpend.toFixed(2)} required
                      </p>
                    )}
                  </div>

                  {/* Promo Code Box & Apply Button */}
                  <div className="pt-3 border-t border-neutral-700/80 space-y-3">
                    <div className="flex items-center justify-between bg-neutral-900/80 px-3.5 py-2 rounded-xl border border-neutral-700">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-[#FFC72C]" />
                        <span className="font-mono font-black text-sm text-[#FFC72C] tracking-wider">
                          {deal.code}
                        </span>
                      </div>

                      <button
                        onClick={(e) => handleCopyCode(deal.code, e)}
                        className="text-xs font-bold text-neutral-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        {copiedCode === deal.code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onApplyDeal(deal)}
                        className={`font-black text-xs sm:text-sm py-2.5 px-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 ${
                          isApplied
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#FFC72C] hover:bg-amber-300 text-red-950'
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Applied to Bag</span>
                          </>
                        ) : (
                          <>
                            <Tag className="w-4 h-4" />
                            <span>Apply Deal</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={onNavigateToMenu}
                        className="bg-neutral-700 hover:bg-neutral-600 text-white font-bold text-xs sm:text-sm py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1"
                      >
                        <span>Order Items</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile App Download Promotion Card */}
        <div className="mt-12 bg-gradient-to-r from-[#DA291C] to-[#9c140b] rounded-3xl p-6 sm:p-10 border border-red-700 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="bg-[#FFC72C] text-red-950 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              Golden App Exclusive
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Get $2 Off Your First Order + 1,500 Bonus Reward Points
            </h3>
            <p className="text-amber-100 text-xs sm:text-sm font-medium">
              Download the official Golden Arches Express mobile app to unlock daily 50% flash coupons, table service ordering, and contactless curbside pickup.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <div className="bg-white text-neutral-900 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg">
              <Smartphone className="w-5 h-5 text-[#DA291C]" />
              <div>
                <p className="text-[10px] text-neutral-500 font-bold uppercase">Scan to Download</p>
                <p className="text-xs font-black">iOS & Android App</p>
              </div>
            </div>
            <button
              onClick={onNavigateToMenu}
              className="bg-[#FFC72C] hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl uppercase tracking-wider shadow-lg transition-transform active:scale-95"
            >
              Order Online Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
