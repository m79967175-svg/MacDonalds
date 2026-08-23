import React, { useState } from 'react';
import { MapPin, Search, Phone, Clock, Navigation, Check, CheckCircle2, Coffee, Car, Shield, Sparkles } from 'lucide-react';
import { StoreLocation } from '../types';
import { STORE_LOCATIONS } from '../data/mockData';

interface StoreLocatorProps {
  selectedStore: StoreLocation;
  onSelectStore: (store: StoreLocation) => void;
  onStartOrderHere: (store: StoreLocation) => void;
}

export const StoreLocator: React.FC<StoreLocatorProps> = ({
  selectedStore,
  onSelectStore,
  onStartOrderHere,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDriveThru, setFilterDriveThru] = useState(false);
  const [filter24h, setFilter24h] = useState(false);
  const [filterPlayPlace, setFilterPlayPlace] = useState(false);
  const [activePinId, setActivePinId] = useState<string>(selectedStore.id);

  const filteredStores = STORE_LOCATIONS.filter((store) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = store.name.toLowerCase().includes(q);
      const matchAddress = store.address.toLowerCase().includes(q);
      const matchZip = store.zip.includes(q);
      const matchCity = store.city.toLowerCase().includes(q);
      if (!matchName && !matchAddress && !matchZip && !matchCity) return false;
    }
    if (filterDriveThru && !store.features.driveThru) return false;
    if (filter24h && !store.features.open24h) return false;
    if (filterPlayPlace && !store.features.playPlace) return false;
    return true;
  });

  const activeStore = STORE_LOCATIONS.find((s) => s.id === activePinId) || selectedStore;

  return (
    <section className="py-12 sm:py-16 bg-neutral-100 min-h-screen text-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="bg-[#DA291C] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-widest inline-block mb-3 shadow-sm">
            Restaurant Finder
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900">
            FIND A GOLDEN ARCH NEAR YOU
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base mt-2 font-medium">
            Locate nearby drive-thrus, check real-time hours, and order ahead for curbside or counter pickup.
          </p>
        </div>

        {/* Search & Feature Filter Bar */}
        <div className="bg-white rounded-3xl p-5 shadow-md border border-neutral-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Zip Code, City, or Street..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
              />
            </div>

            {/* Feature Filters */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              <button
                onClick={() => setFilterDriveThru(!filterDriveThru)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  filterDriveThru
                    ? 'bg-[#DA291C] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                <Car className="w-3.5 h-3.5" />
                <span>Drive-Thru</span>
              </button>

              <button
                onClick={() => setFilter24h(!filter24h)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  filter24h
                    ? 'bg-[#DA291C] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Open 24/7</span>
              </button>

              <button
                onClick={() => setFilterPlayPlace(!filterPlayPlace)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  filterPlayPlace
                    ? 'bg-[#DA291C] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>PlayPlace</span>
              </button>
            </div>
          </div>
        </div>

        {/* Map + List Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Stores List */}
          <div className="lg:col-span-5 space-y-4 max-h-[620px] overflow-y-auto pr-1">
            <p className="text-xs font-black uppercase text-neutral-400 tracking-wider">
              {filteredStores.length} Restaurants Found
            </p>

            {filteredStores.map((store) => {
              const isCurrentSelected = selectedStore.id === store.id;
              const isPinActive = activePinId === store.id;

              return (
                <div
                  key={store.id}
                  onClick={() => setActivePinId(store.id)}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer bg-white ${
                    isPinActive
                      ? 'border-[#DA291C] shadow-lg ring-1 ring-red-500'
                      : 'border-neutral-200 hover:border-neutral-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-base text-neutral-900">{store.name}</h3>
                        {isCurrentSelected && (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                            My Store
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">{store.address}, {store.city}, {store.state} {store.zip}</p>
                    </div>

                    <span className="text-xs font-extrabold text-[#DA291C] bg-red-50 px-2.5 py-1 rounded-lg shrink-0">
                      {store.distance}
                    </span>
                  </div>

                  {/* Hours and Status */}
                  <div className="mt-3 flex items-center gap-3 text-xs text-neutral-600 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <strong className="text-emerald-700 font-bold">{store.status}</strong> ({store.hours})
                    </span>
                  </div>

                  {/* Feature Badges */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {store.features.driveThru && (
                      <span className="bg-neutral-100 text-neutral-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        🚗 Drive-Thru
                      </span>
                    )}
                    {store.features.open24h && (
                      <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        ⏰ 24/7 Service
                      </span>
                    )}
                    {store.features.cafe && (
                      <span className="bg-amber-50 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        ☕ McCafé
                      </span>
                    )}
                    {store.features.playPlace && (
                      <span className="bg-purple-50 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        🎈 PlayPlace
                      </span>
                    )}
                  </div>

                  {/* Action CTAs */}
                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectStore(store);
                      }}
                      className={`flex-1 text-xs font-black py-2.5 px-3 rounded-xl transition-all ${
                        isCurrentSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-900'
                      }`}
                    >
                      {isCurrentSelected ? '✓ Selected Store' : 'Set as My Store'}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectStore(store);
                        onStartOrderHere(store);
                      }}
                      className="flex-1 bg-[#DA291C] hover:bg-red-700 text-white font-black text-xs py-2.5 px-3 rounded-xl transition-all shadow-sm"
                    >
                      Order Ahead Here
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Interactive Map Graphic */}
          <div className="lg:col-span-7 bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 relative h-[620px] flex flex-col justify-between p-6">
            
            {/* Map Background Grid & Radar Overlay */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#FFC72C_1px,transparent_1px)] [background-size:24px_24px]" />
            
            {/* Animated Radar Pulse Center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-[#FFC72C]/20 rounded-full animate-ping pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#FFC72C]/10 rounded-full pointer-events-none" />

            {/* Top Map Status Card */}
            <div className="relative z-10 flex justify-between items-center bg-black/70 backdrop-blur-md px-4 py-3 rounded-2xl border border-neutral-700">
              <div className="flex items-center gap-2 text-white text-xs font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>San Francisco Metro Area • Live GPS</span>
              </div>
              <span className="text-[11px] text-[#FFC72C] font-bold">4 Active Stores Nearby</span>
            </div>

            {/* Map Interactive Pins Simulation */}
            <div className="relative z-10 my-auto h-64 w-full">
              {STORE_LOCATIONS.map((loc, idx) => {
                // Approximate visual positioning
                const positions = [
                  { top: '35%', left: '45%' },
                  { top: '20%', left: '60%' },
                  { top: '65%', left: '25%' },
                  { top: '55%', left: '75%' },
                ];
                const pos = positions[idx] || { top: '50%', left: '50%' };
                const isSelected = activePinId === loc.id;

                return (
                  <button
                    key={loc.id}
                    onClick={() => {
                      setActivePinId(loc.id);
                      onSelectStore(loc);
                    }}
                    style={{ top: pos.top, left: pos.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-all transform hover:scale-125 z-20 ${
                      isSelected ? 'scale-125 z-30' : ''
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shadow-2xl transition-transform ${
                        isSelected
                          ? 'bg-[#FFC72C] text-red-950 ring-4 ring-[#DA291C]'
                          : 'bg-[#DA291C] text-white hover:bg-red-700'
                      }`}
                    >
                      <MapPin className="w-5 h-5 fill-current" />
                    </div>
                    <span className="mt-1 bg-black/90 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-md whitespace-nowrap border border-neutral-700">
                      {loc.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Active Store Pop-up Banner */}
            <div className="relative z-10 bg-white text-neutral-900 rounded-2xl p-4 shadow-2xl border-2 border-[#FFC72C] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left w-full sm:w-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span className="font-extrabold text-sm text-neutral-900">{activeStore.name}</span>
                  <span className="text-xs text-neutral-500 font-bold">({activeStore.distance})</span>
                </div>
                <p className="text-xs text-neutral-600 mt-0.5">{activeStore.address} • {activeStore.phone}</p>
                <p className="text-[11px] font-bold text-emerald-700">{activeStore.hours}</p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => onStartOrderHere(activeStore)}
                  className="flex-1 sm:flex-initial bg-[#DA291C] hover:bg-red-700 text-white font-black text-xs px-5 py-2.5 rounded-xl uppercase tracking-wider shadow-md"
                >
                  Order Ahead Here
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
