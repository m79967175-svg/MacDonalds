import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { DealsSection } from './components/DealsSection';
import { StoreLocator } from './components/StoreLocator';
import { RewardsSection } from './components/RewardsSection';
import { NutritionCalculator } from './components/NutritionCalculator';
import { AiMealAssistant } from './components/AiMealAssistant';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { StickyMobileOrderBar } from './components/StickyMobileOrderBar';
import { Footer } from './components/Footer';
import { MenuItem, CartItem, Deal, StoreLocation, RewardItem } from './types';
import { STORE_LOCATIONS, DEALS, MENU_ITEMS } from './data/mockData';
import { MapPin, X, Check, Flame, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('golden_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedDeal, setAppliedDeal] = useState<Deal | null>(null);
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(STORE_LOCATIONS[0]);
  const [userPoints, setUserPoints] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('golden_points');
      return saved ? Number(saved) : 2450;
    } catch {
      return 2450;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('golden_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('golden_points', userPoints.toString());
    } catch (e) {
      console.error(e);
    }
  }, [userPoints]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Cart operations
  const handleAddToCart = (cartItem: CartItem) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) =>
          i.item.id === cartItem.item.id &&
          i.selectedSize === cartItem.selectedSize &&
          JSON.stringify(i.selectedAddons?.sort()) === JSON.stringify(cartItem.selectedAddons?.sort())
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx].quantity += cartItem.quantity;
        next[existingIdx].totalPrice = next[existingIdx].unitPrice * next[existingIdx].quantity;
        return next;
      }
      return [...prev, cartItem];
    });
    showToast(`Added ${cartItem.item.name} to order!`);
  };

  const handleAddMultipleToCart = (items: MenuItem[]) => {
    const newCartItems: CartItem[] = items.map((item) => ({
      cartId: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      item,
      quantity: 1,
      selectedSize: item.sizes ? item.sizes[0]?.name : 'Regular',
      unitPrice: item.price,
      totalPrice: item.price,
    }));
    setCartItems((prev) => [...prev, ...newCartItems]);
    showToast(`Added ${items.length} items to your bag!`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const nextQty = item.quantity + delta;
            if (nextQty <= 0) return null;
            return {
              ...item,
              quantity: nextQty,
              totalPrice: item.unitPrice * nextQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const handleApplyPromoCode = (code: string): boolean => {
    const foundDeal = DEALS.find((d) => d.code.toUpperCase() === code.toUpperCase());
    if (foundDeal) {
      setAppliedDeal(foundDeal);
      showToast(`Coupon applied: ${foundDeal.discountText}!`);
      return true;
    }
    return false;
  };

  const handleApplyDeal = (deal: Deal) => {
    setAppliedDeal(deal);
    showToast(`Deal applied: ${deal.discountText}!`);
    setIsCartOpen(true);
  };

  const handleRedeemReward = (reward: RewardItem) => {
    if (userPoints < reward.pointsRequired) return;
    setUserPoints((prev) => prev - reward.pointsRequired);

    // Find menuItem if exists or create 0-price reward item
    const targetItem = MENU_ITEMS.find((m) => m.id === reward.menuItemId) || {
      id: reward.id,
      name: reward.name,
      category: 'desserts' as any,
      price: 0.00,
      calories: 250,
      image: reward.image,
      description: reward.description,
      tags: ['Free Reward'],
      allergens: [],
      nutrition: { protein: 4, carbs: 30, fat: 5, sodium: 100 }
    };

    const cartRewardItem: CartItem = {
      cartId: `reward-${reward.id}-${Date.now()}`,
      item: { ...targetItem, price: 0 },
      quantity: 1,
      selectedSize: 'Regular',
      unitPrice: 0,
      totalPrice: 0,
      specialInstructions: 'Redeemed with MyRewards Points',
    };

    setCartItems((prev) => [...prev, cartRewardItem]);
    showToast(`🎉 Redeemed ${reward.name} for 0.00!`);
    setIsCartOpen(true);
  };

  const handleAddPoints = (pts: number) => {
    setUserPoints((prev) => prev + pts);
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedDeal(null);
  };

  // Cart summary calculations
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  let cartDiscount = 0;
  if (appliedDeal) {
    if (appliedDeal.discountAmount) {
      cartDiscount = appliedDeal.discountAmount;
    } else if (appliedDeal.discountPercent) {
      cartDiscount = (cartSubtotal * appliedDeal.discountPercent) / 100;
    }
  }
  cartDiscount = Math.min(cartDiscount, cartSubtotal);
  const cartTax = (cartSubtotal - cartDiscount) * 0.0875;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartTax);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans selection:bg-[#FFC72C] selection:text-red-950">
      
      {/* Sticky Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        selectedStore={selectedStore}
        onOpenStoreModal={() => setIsStoreModalOpen(true)}
        userPoints={userPoints}
      />

      {/* Main Page View Routing */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero
              onStartOrder={() => setActiveTab('menu')}
              onViewDeals={() => setActiveTab('deals')}
              onTryAi={() => setActiveTab('ai-assistant')}
              selectedStore={selectedStore}
              onOpenStoreModal={() => setIsStoreModalOpen(true)}
            />
            {/* Embedded Featured Menu on Home */}
            <MenuSection onAddToCart={handleAddToCart} />
            {/* Quick Deals Preview on Home */}
            <DealsSection
              onApplyDeal={handleApplyDeal}
              appliedDealId={appliedDeal?.id}
              onNavigateToMenu={() => setActiveTab('menu')}
            />
          </>
        )}

        {activeTab === 'menu' && (
          <MenuSection onAddToCart={handleAddToCart} />
        )}

        {activeTab === 'deals' && (
          <DealsSection
            onApplyDeal={handleApplyDeal}
            appliedDealId={appliedDeal?.id}
            onNavigateToMenu={() => setActiveTab('menu')}
          />
        )}

        {activeTab === 'locations' && (
          <StoreLocator
            selectedStore={selectedStore}
            onSelectStore={(store) => {
              setSelectedStore(store);
              showToast(`Selected ${store.name}`);
            }}
            onStartOrderHere={(store) => {
              setSelectedStore(store);
              setActiveTab('menu');
            }}
          />
        )}

        {activeTab === 'rewards' && (
          <RewardsSection
            userPoints={userPoints}
            onRedeemReward={handleRedeemReward}
            onNavigateToMenu={() => setActiveTab('menu')}
          />
        )}

        {activeTab === 'nutrition' && (
          <NutritionCalculator onAddMealToCart={handleAddMultipleToCart} />
        )}

        {activeTab === 'ai-assistant' && (
          <AiMealAssistant onAddComboToCart={handleAddMultipleToCart} />
        )}
      </main>

      {/* Cart Drawer Slide-over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onApplyPromoCode={handleApplyPromoCode}
        onRemovePromo={() => setAppliedDeal(null)}
        appliedDeal={appliedDeal}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        selectedStore={selectedStore}
      />

      {/* Checkout Modal Dialog */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        appliedDeal={appliedDeal}
        selectedStore={selectedStore}
        subtotal={cartSubtotal}
        discount={cartDiscount}
        tax={cartTax}
        total={cartTotal}
        onClearCart={handleClearCart}
        onAddPoints={handleAddPoints}
      />

      {/* Change Store Location Modal */}
      {isStoreModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white text-neutral-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#DA291C]" />
                <h3 className="text-xl font-black">Select Your Pickup Store</h3>
              </div>
              <button
                onClick={() => setIsStoreModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-neutral-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {STORE_LOCATIONS.map((store) => {
                const isSelected = selectedStore.id === store.id;
                return (
                  <div
                    key={store.id}
                    onClick={() => {
                      setSelectedStore(store);
                      setIsStoreModalOpen(false);
                      showToast(`Pickup location updated to ${store.name}`);
                    }}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#DA291C] bg-red-50/50 shadow-md'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm text-neutral-900">{store.name}</h4>
                        <p className="text-xs text-neutral-500 mt-0.5">{store.address}, {store.city}</p>
                        <p className="text-[11px] text-emerald-700 font-bold mt-1">{store.hours}</p>
                      </div>
                      <span className="text-xs font-black text-[#DA291C] bg-white px-2 py-0.5 rounded-md border border-red-100">
                        {store.distance}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-neutral-900 text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-2xl shadow-2xl border-2 border-[#FFC72C] flex items-center gap-2 animate-in slide-in-from-right duration-200">
          <Check className="w-4 h-4 text-[#FFC72C]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sticky Mobile Conversion Bar */}
      <StickyMobileOrderBar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        selectedStore={selectedStore}
      />

      {/* Global Footer */}
      <Footer onNavigate={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

    </div>
  );
}
