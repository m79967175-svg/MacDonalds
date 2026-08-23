import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Tag, ShoppingBag, ArrowRight, Sparkles, Check, AlertCircle } from 'lucide-react';
import { CartItem, Deal, StoreLocation } from '../types';
import { DEALS } from '../data/mockData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onApplyPromoCode: (code: string) => boolean;
  onRemovePromo: () => void;
  appliedDeal: Deal | null;
  onOpenCheckout: () => void;
  selectedStore: StoreLocation;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromoCode,
  onRemovePromo,
  appliedDeal,
  onOpenCheckout,
  selectedStore,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  // Calculate discount if promo applied
  let discount = 0;
  if (appliedDeal) {
    if (appliedDeal.discountAmount) {
      discount = appliedDeal.discountAmount;
    } else if (appliedDeal.discountPercent) {
      discount = (subtotal * appliedDeal.discountPercent) / 100;
    }
  }
  discount = Math.min(discount, subtotal);

  const tax = (subtotal - discount) * 0.0875; // 8.75% local tax
  const total = Math.max(0, subtotal - discount + tax);
  const totalItemsCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = onApplyPromoCode(promoInput.trim());
    if (!success) {
      setPromoError('Invalid coupon code. Try FRYDAYFREE or BOGODOUBLE');
    } else {
      setPromoError(null);
      setPromoInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white text-neutral-900 h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-[#DA291C] text-white flex items-center justify-between border-b border-red-800 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#FFC72C]" />
            <h3 className="font-black text-lg sm:text-xl">Your Order Bag</h3>
            <span className="bg-[#FFC72C] text-red-950 font-black text-xs px-2 py-0.5 rounded-full">
              {totalItemsCount}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/20 hover:bg-black/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Items Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4">
          
          {/* Pickup Store Pill */}
          <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-200 text-xs flex items-center justify-between">
            <div>
              <span className="text-neutral-400 font-bold uppercase text-[10px]">Pickup Store:</span>
              <p className="font-extrabold text-neutral-900 truncate max-w-[200px]">{selectedStore.name}</p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full">
              Ready in ~6 Min
            </span>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 bg-red-50 text-[#DA291C] rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-black text-neutral-800">Your bag is empty</h4>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Explore our menu to add sizzling burgers, golden fries, and thick shakes!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((cartItem) => (
                <div
                  key={cartItem.cartId}
                  className="p-3 bg-white rounded-2xl border border-neutral-200 shadow-sm flex items-start gap-3 relative group"
                >
                  <img
                    src={cartItem.item.image}
                    alt={cartItem.item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-neutral-900 truncate pr-2">
                        {cartItem.item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(cartItem.cartId)}
                        className="text-neutral-300 hover:text-red-600 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {cartItem.selectedSize && (
                      <p className="text-[11px] text-neutral-500 font-semibold">
                        Size: {cartItem.selectedSize}
                      </p>
                    )}

                    {cartItem.selectedAddons && cartItem.selectedAddons.length > 0 && (
                      <p className="text-[11px] text-[#DA291C] font-semibold line-clamp-1">
                        + {cartItem.selectedAddons.join(', ')}
                      </p>
                    )}

                    {cartItem.specialInstructions && (
                      <p className="text-[10px] text-neutral-400 italic">
                        Note: {cartItem.specialInstructions}
                      </p>
                    )}

                    {/* Quantity modifier and Price */}
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center bg-neutral-100 rounded-lg p-0.5 border border-neutral-200">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                          className="p-1 hover:bg-neutral-200 rounded text-neutral-700"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-bold text-xs text-neutral-900">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                          className="p-1 hover:bg-neutral-200 rounded text-neutral-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-black text-sm text-neutral-900">
                        ${cartItem.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Promo Code Input Form */}
          {cartItems.length > 0 && (
            <div className="pt-2 space-y-2">
              {appliedDeal ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span>Coupon '{appliedDeal.code}' Applied ({appliedDeal.discountText})</span>
                  </div>
                  <button
                    onClick={onRemovePromo}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo / Coupon code..."
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError(null);
                      }}
                      className="flex-1 px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs uppercase font-bold focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
                    />
                    <button
                      type="submit"
                      className="bg-neutral-900 hover:bg-black text-white text-xs font-black px-4 py-2 rounded-xl"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-red-600 font-semibold">{promoError}</p>
                  )}
                </form>
              )}
            </div>
          )}

        </div>

        {/* Drawer Footer & Checkout Action */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 bg-neutral-50 border-t border-neutral-200 space-y-3 shrink-0">
            
            {/* Cost Summary Breakdown */}
            <div className="space-y-1 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-neutral-900">${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="pt-1.5 border-t border-neutral-200 flex justify-between text-base font-black text-neutral-900">
                <span>Total</span>
                <span className="text-[#DA291C]">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Points Earn Banner */}
            <div className="bg-amber-100 text-amber-900 px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>You will earn <strong>+{Math.round(total * 100)} points</strong></span>
              </span>
              <span className="uppercase text-[10px] tracking-wider text-amber-950 font-black">MyRewards</span>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={() => {
                onClose();
                onOpenCheckout();
              }}
              className="w-full bg-[#DA291C] hover:bg-red-700 text-white font-black text-base py-3.5 px-6 rounded-2xl shadow-xl transition-all flex items-center justify-between uppercase tracking-wider active:scale-95"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
