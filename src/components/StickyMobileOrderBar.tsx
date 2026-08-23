import React from 'react';
import { ShoppingBag, ArrowRight, Flame } from 'lucide-react';
import { StoreLocation } from '../types';

interface StickyMobileOrderBarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  selectedStore: StoreLocation;
}

export const StickyMobileOrderBar: React.FC<StickyMobileOrderBarProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  selectedStore,
}) => {
  if (cartCount === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-[#DA291C] text-white p-3 shadow-2xl border-t-2 border-[#FFC72C] sm:hidden animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-white text-[#DA291C] flex items-center justify-center font-black shadow-md">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="absolute -top-1.5 -right-1.5 bg-[#FFC72C] text-red-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-white">
              {cartCount}
            </span>
          </div>

          <div className="text-left">
            <div className="text-xs text-amber-200 font-bold uppercase tracking-wider">
              {selectedStore.name.split(' ')[0]} Pickup
            </div>
            <div className="text-base font-black text-white leading-tight">
              ${cartTotal.toFixed(2)}
            </div>
          </div>
        </div>

        <button
          onClick={onOpenCart}
          className="bg-[#FFC72C] hover:bg-amber-300 text-red-950 font-black text-xs px-5 py-3 rounded-xl uppercase tracking-wider shadow-lg flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <span>View Bag</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
