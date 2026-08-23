import React, { useState } from 'react';
import { Smartphone, Mail, ShieldCheck, Heart, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800 pt-16 pb-24 sm:pb-16 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Newsletter Promo Card */}
        <div className="bg-gradient-to-r from-[#DA291C] to-[#8f1209] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-red-800">
          <div className="text-center md:text-left space-y-1">
            <h4 className="text-xl sm:text-2xl font-black text-white">Join the Golden VIP Club</h4>
            <p className="text-amber-100 text-xs sm:text-sm">
              Get secret menu drops, birthday rewards, and an instant $2 off coupon in your inbox.
            </p>
          </div>

          {subscribed ? (
            <div className="bg-white text-emerald-800 font-bold px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg">
              <Check className="w-5 h-5 text-emerald-600" />
              <span>You're in! Check your inbox for your $2 reward code.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2 max-w-md">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-64 px-4 py-3 bg-white text-neutral-900 placeholder:text-neutral-400 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
              />
              <button
                type="submit"
                className="bg-[#FFC72C] hover:bg-amber-300 text-red-950 font-black px-5 py-3 rounded-xl uppercase tracking-wider text-xs whitespace-nowrap shadow-md"
              >
                Join Free
              </button>
            </form>
          )}
        </div>

        {/* Multi-column link directory */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-3 col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#FFC72C] rounded-lg flex items-center justify-center font-black text-red-950 text-base">
                M
              </div>
              <span className="font-black text-lg tracking-tight">GOLDEN ARCH</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Dedicated to serving world-class burgers, golden crinkle fries, and joyful family moments since 1955.
            </p>
            <div className="text-[11px] text-amber-300/80 font-bold">
              ★ 100% Quality Inspected Pure Beef
            </div>
          </div>

          {/* Col 2: Menu & Ordering */}
          <div className="space-y-2.5">
            <p className="font-black text-sm uppercase text-white tracking-wider">Quick Links</p>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Full Food Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('deals')} className="hover:text-white transition-colors">
                  Daily Hot Deals
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('locations')} className="hover:text-white transition-colors">
                  Store Locator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('rewards')} className="hover:text-white transition-colors">
                  MyRewards Loyalty
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ai-assistant')} className="hover:text-white transition-colors">
                  AI Meal Recommendation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Nutrition & Quality */}
          <div className="space-y-2.5">
            <p className="font-black text-sm uppercase text-white tracking-wider">Food & Nutrition</p>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button onClick={() => onNavigate('nutrition')} className="hover:text-white transition-colors">
                  Nutrition Calculator
                </button>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer">Allergen Information Guide</span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer">Our Ingredient Sourcing</span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer">Sustainable Packaging</span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer">Gluten-Conscious Menu</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Customer Care & Mobile App */}
          <div className="space-y-3">
            <p className="font-black text-sm uppercase text-white tracking-wider">Download the App</p>
            <p className="text-xs text-neutral-400">
              Order ahead, customize your burgers, and earn double points on every order.
            </p>
            <div className="flex flex-col gap-2">
              <div className="bg-neutral-900 border border-neutral-800 p-2.5 rounded-xl flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-[#FFC72C]" />
                <div>
                  <p className="text-[10px] text-neutral-400">Available on</p>
                  <p className="text-xs font-bold text-white">iOS & Android</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Allergen & Health Legal Disclaimer */}
        <div className="pt-8 border-t border-neutral-800 text-[11px] text-neutral-500 space-y-2 leading-relaxed">
          <p>
            <strong>Nutrition & Allergen Disclaimer:</strong> Standard 2,000 calories a day is used for general nutrition advice, but calorie needs vary. Variations in serving sizes, preparation techniques, product testing and sources of supply, as well as regional and seasonal differences may affect the nutrition values for each product.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 text-neutral-400">
            <p>© {new Date().getFullYear()} Golden Arches Express Corporation. Unofficial high-converting concept design.</p>
            <div className="flex gap-4">
              <span className="hover:text-white cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer">Terms of Service</span>
              <span className="hover:text-white cursor-pointer">Do Not Sell My Info</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
