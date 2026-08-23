import React, { useState } from 'react';
import { ShoppingBag, MapPin, Sparkles, Gift, Tag, Menu as MenuIcon, X, Flame, ShieldAlert, ChevronRight, Phone } from 'lucide-react';
import { StoreLocation } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  selectedStore: StoreLocation;
  onOpenStoreModal: () => void;
  userPoints: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  cartTotal,
  onOpenCart,
  selectedStore,
  onOpenStoreModal,
  userPoints,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Full Menu', icon: Flame },
    { id: 'deals', label: 'Hot Deals', icon: Tag, badge: 'Save $' },
    { id: 'locations', label: 'Stores', icon: MapPin },
    { id: 'rewards', label: 'Rewards', icon: Gift, points: `${userPoints} pts` },
    { id: 'nutrition', label: 'Nutrition', icon: ShieldAlert },
    { id: 'ai-assistant', label: 'AI Meal Finder', icon: Sparkles, highlight: true },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#DA291C] text-white shadow-lg border-b border-red-800">
      {/* Top micro-announcement banner */}
      <div className="bg-[#B31B10] px-4 py-1.5 text-xs text-amber-100 flex justify-between items-center font-medium">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-[#FFC72C] text-red-900 font-bold px-2 py-0.5 rounded-full text-[11px] uppercase tracking-wider">
              Limited Offer
            </span>
            <span className="hidden sm:inline">Use code <strong>FRYDAYFREE</strong> for a Free Medium Fries on $5+ orders!</span>
            <span className="sm:hidden">Code <strong>FRYDAYFREE</strong> = Free Fries</span>
          </div>

          <button
            onClick={onOpenStoreModal}
            className="flex items-center gap-1.5 hover:text-white transition-colors bg-black/20 hover:bg-black/30 px-2.5 py-0.5 rounded-md text-xs font-semibold"
          >
            <MapPin className="w-3.5 h-3.5 text-[#FFC72C]" />
            <span className="truncate max-w-[170px] sm:max-w-[260px]">{selectedStore.name}</span>
            <span className="text-[#FFC72C] text-[11px] underline ml-1">Change</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 text-left group"
            >
              {/* Iconic Golden Arch Logo */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FFC72C] rounded-xl flex items-center justify-center shadow-md transform group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 100 100" className="w-8 h-8 fill-[#DA291C]">
                  <path d="M 22 82 C 22 45, 34 22, 50 56 C 66 22, 78 45, 78 82 C 78 82, 86 82, 86 82 C 86 38, 68 12, 50 42 C 32 12, 14 38, 14 82 Z" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white font-sans">
                    GOLDEN<span className="text-[#FFC72C]">ARCH</span>
                  </span>
                  <span className="bg-[#FFC72C] text-red-900 text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest">
                    EXPRESS
                  </span>
                </div>
                <p className="text-[11px] text-amber-200 hidden sm:block font-medium tracking-wide">
                  Always Hot, Always Fresh • Since 1955
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-1.5 relative ${
                    isActive
                      ? 'bg-white text-[#DA291C] shadow-md'
                      : item.highlight
                      ? 'bg-gradient-to-r from-[#FFC72C] to-amber-300 text-red-950 hover:brightness-105 shadow-sm'
                      : 'text-white hover:bg-white/15'
                  }`}
                >
                  {Icon && <Icon className={`w-4 h-4 ${isActive ? 'text-[#DA291C]' : item.highlight ? 'text-red-900' : 'text-amber-300'}`} />}
                  <span>{item.label}</span>

                  {item.badge && (
                    <span className="bg-[#FFC72C] text-red-900 text-[10px] font-black px-1.5 py-0.2 rounded-full uppercase">
                      {item.badge}
                    </span>
                  )}
                  {item.points && (
                    <span className="bg-amber-950/40 text-[#FFC72C] text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {item.points}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs: Order Now Button + Cart Bag */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => handleNavClick('menu')}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#FFC72C] text-red-950 hover:bg-amber-300 font-extrabold text-sm px-4 py-2.5 rounded-xl shadow-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all uppercase tracking-wider"
            >
              <Flame className="w-4 h-4 fill-red-800 text-red-800" />
              <span>Order Now</span>
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-white text-[#DA291C] hover:bg-amber-50 font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-md transition-all active:scale-95 group"
              aria-label="View Order Bag"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-[#DA291C] group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-[#DA291C] text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-extrabold text-sm text-neutral-900">
                ${cartTotal.toFixed(2)}
              </span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Nav Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#B31B10] border-t border-red-800 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          <div className="p-3 bg-black/20 rounded-xl mb-3 flex items-center justify-between text-xs text-amber-100">
            <div>
              <p className="text-[11px] text-amber-300 font-bold uppercase tracking-wider">Ordering from:</p>
              <p className="font-bold text-white text-sm truncate">{selectedStore.name}</p>
              <p className="text-xs text-amber-200/80">{selectedStore.address}, {selectedStore.city}</p>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStoreModal();
              }}
              className="bg-[#FFC72C] text-red-950 font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-amber-300"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`p-3 rounded-xl font-bold text-left flex items-center justify-between text-sm ${
                    isActive
                      ? 'bg-white text-[#DA291C] shadow-md'
                      : item.highlight
                      ? 'bg-gradient-to-r from-[#FFC72C] to-amber-300 text-red-950 font-black'
                      : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {Icon && <Icon className="w-4 h-4" />}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-[#FFC72C] text-red-900 text-[10px] font-black px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={() => handleNavClick('menu')}
              className="w-full bg-[#FFC72C] text-red-950 font-black text-center py-3 rounded-xl uppercase tracking-wider shadow-md hover:bg-amber-300 flex items-center justify-center gap-2 text-base"
            >
              <Flame className="w-5 h-5 fill-red-900 text-red-900" />
              <span>Browse Full Menu & Order Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
