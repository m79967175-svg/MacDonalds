import React, { useState } from 'react';
import { Gift, Sparkles, QrCode, Check, Award, Star, ArrowRight, ShieldCheck, ChevronRight, ShoppingBag } from 'lucide-react';
import { RewardItem, CartItem } from '../types';
import { REWARD_ITEMS, MENU_ITEMS } from '../data/mockData';

interface RewardsSectionProps {
  userPoints: number;
  onRedeemReward: (reward: RewardItem) => void;
  onNavigateToMenu: () => void;
}

export const RewardsSection: React.FC<RewardsSectionProps> = ({
  userPoints,
  onRedeemReward,
  onNavigateToMenu,
}) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const [simSpendAmount, setSimSpendAmount] = useState(15);
  const [redeemedItemNotice, setRedeemedItemNotice] = useState<string | null>(null);

  // Tier calculation
  const nextTierPoints = 3000;
  const currentTier = userPoints >= 5000 ? 'Arch VIP' : userPoints >= 3000 ? 'Gold Member' : userPoints >= 1500 ? 'Silver Member' : 'Bronze Member';
  const progressPercent = Math.min(100, Math.round((userPoints / nextTierPoints) * 100));

  const handleRedeem = (reward: RewardItem) => {
    if (userPoints < reward.pointsRequired) return;
    onRedeemReward(reward);
    setRedeemedItemNotice(reward.name);
    setTimeout(() => setRedeemedItemNotice(null), 3000);
  };

  return (
    <section className="py-12 sm:py-20 bg-neutral-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="bg-[#FFC72C] text-red-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-widest inline-block mb-3 shadow-md">
            MyRewards Loyalty Program
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            EARN POINTS. UNLOCK FREE FOOD.
          </h2>
          <p className="text-amber-200/80 text-sm sm:text-base mt-2 font-medium">
            Get 100 points for every $1 spent. Redeem for sizzling burgers, hot crispy fries, and sweet treats.
          </p>
        </div>

        {/* Member Rewards Card Banner */}
        <div className="bg-gradient-to-br from-[#DA291C] via-[#ba1f14] to-[#7f0e06] rounded-3xl p-6 sm:p-8 border-2 border-[#FFC72C]/40 shadow-2xl relative overflow-hidden mb-12">
          
          {/* Decorative Arch */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <svg width="300" height="300" viewBox="0 0 100 100" className="fill-white">
              <path d="M 22 82 C 22 45, 34 22, 50 56 C 66 22, 78 45, 78 82 C 78 82, 86 82, 86 82 C 86 38, 68 12, 50 42 C 32 12, 14 38, 14 82 Z" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Points Balance & Tier info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-[#FFC72C] text-red-950 text-xs font-black px-3 py-1 rounded-lg uppercase">
                  {currentTier}
                </span>
                <span className="text-xs text-amber-200 font-semibold">Member #ARCH-9941</span>
              </div>

              <div>
                <p className="text-xs uppercase font-bold text-amber-200 tracking-wider">Available Points Balance</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-6xl font-black text-white">{userPoints.toLocaleString()}</span>
                  <span className="text-xl sm:text-2xl font-black text-[#FFC72C]">PTS</span>
                </div>
              </div>

              {/* Tier Progress Bar */}
              <div className="space-y-1.5 max-w-md">
                <div className="flex justify-between text-xs font-bold text-amber-100">
                  <span>Silver (1,500 pts)</span>
                  <span>Gold Goal (3,000 pts)</span>
                </div>
                <div className="w-full h-3.5 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/20">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-[#FFC72C] rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="text-[11px] text-amber-200 font-medium">
                  {Math.max(0, nextTierPoints - userPoints)} points to unlock next tier rewards + 2x bonus multiplier!
                </p>
              </div>
            </div>

            {/* In-Store Scan QR Code Trigger */}
            <div className="lg:col-span-5 bg-black/30 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center space-y-3">
              <div className="flex items-center justify-center gap-2 text-amber-300 text-xs font-black uppercase tracking-wider">
                <QrCode className="w-4 h-4 text-[#FFC72C]" />
                <span>Drive-Thru & Counter Kiosk Code</span>
              </div>

              <div className="bg-white p-3 rounded-xl inline-block shadow-lg mx-auto">
                {/* Simulated Barcode / QR Graphic */}
                <div className="w-36 h-36 bg-neutral-900 rounded-lg p-2 flex flex-col items-center justify-between">
                  <div className="grid grid-cols-6 gap-1 w-full h-full p-1 bg-white rounded">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${
                          (i * 7 + 3) % 2 === 0 ? 'bg-neutral-900' : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs text-amber-200 font-bold">9941 - 8204 - 1102</p>
                <p className="text-[11px] text-neutral-300">Scan at kiosk or drive-thru speaker before payment to earn points</p>
              </div>
            </div>

          </div>
        </div>

        {/* Redeemed Notice Banner */}
        {redeemedItemNotice && (
          <div className="mb-8 p-4 bg-emerald-700 text-white rounded-2xl shadow-xl flex items-center justify-between animate-in slide-in-from-top-2">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span className="font-bold text-sm">
                Redeemed <strong>{redeemedItemNotice}</strong>! It was added to your bag for $0.00.
              </span>
            </div>
            <button
              onClick={onNavigateToMenu}
              className="bg-white text-emerald-900 font-black text-xs px-3.5 py-1.5 rounded-xl uppercase hover:bg-emerald-50"
            >
              View in Bag
            </button>
          </div>
        )}

        {/* Rewards Catalog Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#FFC72C]" />
              <span>Rewards Redemption Catalog</span>
            </h3>
            <span className="text-xs text-neutral-400 font-medium">Select item to redeem using points</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REWARD_ITEMS.map((reward) => {
              const canAfford = userPoints >= reward.pointsRequired;
              return (
                <div
                  key={reward.id}
                  className={`bg-neutral-800 rounded-3xl overflow-hidden border transition-all flex flex-col justify-between ${
                    canAfford
                      ? 'border-amber-400/50 hover:border-amber-300 shadow-xl'
                      : 'border-neutral-700 opacity-75'
                  }`}
                >
                  <div className="relative h-44 bg-neutral-900 overflow-hidden">
                    <img
                      src={reward.image}
                      alt={reward.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute top-3 left-3 bg-[#FFC72C] text-red-950 font-black text-xs px-3 py-1 rounded-full uppercase shadow-md">
                      {reward.pointsRequired.toLocaleString()} Points
                    </div>

                    <div className="absolute bottom-3 left-3 text-amber-200 text-xs font-bold">
                      {reward.category}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-black text-base text-white">{reward.name}</h4>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{reward.description}</p>
                    </div>

                    <button
                      onClick={() => handleRedeem(reward)}
                      disabled={!canAfford}
                      className={`w-full py-3 px-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md ${
                        canAfford
                          ? 'bg-[#DA291C] hover:bg-red-700 text-white active:scale-95'
                          : 'bg-neutral-700 text-neutral-400 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? (
                        <>
                          <Gift className="w-4 h-4" />
                          <span>Redeem for Free</span>
                        </>
                      ) : (
                        <span>Need {reward.pointsRequired - userPoints} More Pts</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Points Calculator Simulator */}
        <div className="mt-14 bg-neutral-800/80 rounded-3xl p-6 sm:p-8 border border-neutral-700 max-w-2xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-amber-300 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#FFC72C]" />
            <span>Points Estimator</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white">How Many Points Will You Earn Today?</h3>
          <p className="text-xs text-neutral-400">Slide to see how fast you reach a free meal combo:</p>

          <div className="py-2 space-y-3">
            <input
              type="range"
              min="5"
              max="50"
              step="1"
              value={simSpendAmount}
              onChange={(e) => setSimSpendAmount(Number(e.target.value))}
              className="w-full accent-[#FFC72C] cursor-pointer"
            />
            <div className="flex justify-between text-xs font-bold text-neutral-400">
              <span>$5 Quick Snack</span>
              <span className="text-[#FFC72C] font-black text-base">${simSpendAmount} Order</span>
              <span>$50 Family Feast</span>
            </div>
          </div>

          <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-700 inline-block">
            <span className="text-xs text-neutral-400 uppercase font-bold">You Earn:</span>
            <div className="text-3xl font-black text-[#FFC72C]">
              +{(simSpendAmount * 100).toLocaleString()} Points
            </div>
            <p className="text-[11px] text-emerald-400 font-semibold mt-1">
              Enough for {simSpendAmount >= 30 ? 'a Free Cheeseburger or Fries!' : 'a Free Apple Pie cone!'}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
