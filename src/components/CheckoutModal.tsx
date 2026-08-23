import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Flame, Clock, MapPin, Truck, CreditCard, ShieldCheck, Sparkles, Phone, User, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, StoreLocation, Deal } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  appliedDeal: Deal | null;
  selectedStore: StoreLocation;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  onClearCart: () => void;
  onAddPoints: (pts: number) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  appliedDeal,
  selectedStore,
  subtotal,
  discount,
  tax,
  total,
  onClearCart,
  onAddPoints,
}) => {
  if (!isOpen) return null;

  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [pickupMethod, setPickupMethod] = useState<'counter' | 'curbside' | 'drivethru'>('curbside');
  const [curbsideBay, setCurbsideBay] = useState('Stall #4 (Gold Zone)');
  const [customerName, setCustomerName] = useState('Alex Morgan');
  const [customerPhone, setCustomerPhone] = useState('(415) 555-0199');
  const [deliveryAddress, setDeliveryAddress] = useState('120 Pine Street, Apt 4B, San Francisco, CA');
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [paymentMethod, setPaymentMethod] = useState<'apple' | 'google' | 'card' | 'counter'>('apple');
  
  // Order completion simulation state
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderStep, setOrderStep] = useState(1);
  const [orderNumber, setOrderNumber] = useState('');

  const tipAmount = (subtotal * tipPercent) / 100;
  const finalTotal = total + tipAmount + (fulfillmentType === 'delivery' ? 2.99 : 0);
  const earnedPoints = Math.round(finalTotal * 100);

  const handlePlaceOrder = () => {
    const generatedOrderNum = `ARCH-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(generatedOrderNum);
    setOrderPlaced(true);
    setOrderStep(1);
    onAddPoints(earnedPoints);
    onClearCart();
  };

  // Step-by-step cooking progress simulation
  useEffect(() => {
    if (orderPlaced) {
      const stepTimer1 = setTimeout(() => setOrderStep(2), 3000);
      const stepTimer2 = setTimeout(() => setOrderStep(3), 6000);
      const stepTimer3 = setTimeout(() => setOrderStep(4), 9000);

      return () => {
        clearTimeout(stepTimer1);
        clearTimeout(stepTimer2);
        clearTimeout(stepTimer3);
      };
    }
  }, [orderPlaced]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="relative bg-white text-neutral-900 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-neutral-200 animate-in zoom-in-95 duration-200 max-h-[94vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#DA291C] text-white p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFC72C] flex items-center justify-center text-red-950 font-black text-xs">
              M
            </div>
            <div>
              <h3 className="font-black text-lg sm:text-xl">
                {orderPlaced ? 'Live Kitchen Tracker' : 'Fast Contactless Checkout'}
              </h3>
              <p className="text-xs text-amber-200">
                {orderPlaced ? `Order ${orderNumber}` : `${selectedStore.name}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="bg-black/20 hover:bg-black/40 text-white p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          
          {orderPlaced ? (
            /* --- ORDER TRACKER VIEW --- */
            <div className="space-y-6 text-center py-2 animate-in fade-in">
              
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div>
                <span className="bg-amber-100 text-amber-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  Order Confirmed • Ready in ~6 Mins
                </span>
                <h4 className="text-3xl font-black text-neutral-900 mt-2">Order {orderNumber}</h4>
                <p className="text-xs text-neutral-500 mt-1">
                  We're cooking your order hot & fresh at <strong>{selectedStore.name}</strong>.
                </p>
              </div>

              {/* Progress Steps */}
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-4 text-left">
                
                {/* Step 1 */}
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                    orderStep >= 1 ? 'bg-emerald-600 text-white' : 'bg-neutral-200 text-neutral-500'
                  }`}>
                    {orderStep > 1 ? '✓' : '1'}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-xs text-neutral-900">Order Received & Sent to Kitchen</p>
                    <p className="text-[11px] text-neutral-500">Ticket printed at grill station</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                    orderStep >= 2 ? 'bg-[#DA291C] text-white animate-pulse' : 'bg-neutral-200 text-neutral-500'
                  }`}>
                    {orderStep > 2 ? '✓' : '2'}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-xs text-neutral-900">Sizzling & Frying</p>
                    <p className="text-[11px] text-neutral-500">Pure beef patties on the grill, fries in golden oil</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                    orderStep >= 3 ? 'bg-[#FFC72C] text-red-950 font-bold' : 'bg-neutral-200 text-neutral-500'
                  }`}>
                    {orderStep > 3 ? '✓' : '3'}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-xs text-neutral-900">Bagged & Quality Sealed</p>
                    <p className="text-[11px] text-neutral-500">Packed with napkins, condiments and ice cold drinks</p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
                    orderStep >= 4 ? 'bg-emerald-600 text-white' : 'bg-neutral-200 text-neutral-500'
                  }`}>
                    4
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-xs text-neutral-900">
                      {fulfillmentType === 'pickup' ? `Ready for Pickup at ${pickupMethod === 'curbside' ? curbsideBay : 'Counter'}` : 'Out for Delivery'}
                    </p>
                    <p className="text-[11px] text-neutral-500">Show order {orderNumber} at counter or vehicle</p>
                  </div>
                </div>

              </div>

              {/* Earned Rewards Bonus Box */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-2xl border border-amber-200 text-left flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase text-amber-900">Reward Points Credited</p>
                  <p className="text-lg font-black text-[#DA291C]">+{earnedPoints.toLocaleString()} Points</p>
                </div>
                <Sparkles className="w-6 h-6 text-[#FFC72C]" />
              </div>

              <button
                onClick={onClose}
                className="w-full bg-[#DA291C] hover:bg-red-700 text-white font-black py-3.5 rounded-2xl uppercase tracking-wider shadow-lg"
              >
                Close & Return to Menu
              </button>

            </div>
          ) : (
            /* --- CHECKOUT FORM VIEW --- */
            <>
              {/* Fulfillment Toggle */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-neutral-500 tracking-wider">
                  How will you receive your order?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('pickup')}
                    className={`p-3 rounded-xl border-2 font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      fulfillmentType === 'pickup'
                        ? 'border-[#DA291C] bg-red-50 text-[#DA291C]'
                        : 'border-neutral-200 text-neutral-700'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Store Pickup (Ready 5-8 min)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`p-3 rounded-xl border-2 font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      fulfillmentType === 'delivery'
                        ? 'border-[#DA291C] bg-red-50 text-[#DA291C]'
                        : 'border-neutral-200 text-neutral-700'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Delivery ($2.99 fee)</span>
                  </button>
                </div>
              </div>

              {/* Pickup Sub-options */}
              {fulfillmentType === 'pickup' ? (
                <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-3">
                  <span className="text-xs font-bold text-neutral-800">Pickup Preference:</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'curbside', label: '🚗 Curbside' },
                      { id: 'counter', label: '🚶 Inside Counter' },
                      { id: 'drivethru', label: '⚡ Drive-Thru' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPickupMethod(m.id as any)}
                        className={`p-2 rounded-lg text-xs font-bold border transition-all ${
                          pickupMethod === m.id
                            ? 'bg-[#DA291C] text-white border-[#DA291C]'
                            : 'bg-white text-neutral-700 border-neutral-200'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {pickupMethod === 'curbside' && (
                    <div className="pt-2">
                      <label className="text-[11px] font-bold text-neutral-500">Assigned Parking Bay:</label>
                      <input
                        type="text"
                        value={curbsideBay}
                        onChange={(e) => setCurbsideBay(e.target.value)}
                        className="w-full mt-1 px-3 py-2 bg-white border border-neutral-200 rounded-lg text-xs font-bold"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700">Delivery Address:</label>
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-semibold"
                  />
                </div>
              )}

              {/* Contact Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700">Your Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700">Phone (for order alerts)</label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              {/* Tip Selector */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-neutral-500 tracking-wider">
                  Add Tip for the Crew (Optional)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 10, 15, 20].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setTipPercent(pct)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        tipPercent === pct
                          ? 'bg-[#FFC72C] text-red-950 border-[#FFC72C]'
                          : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                      }`}
                    >
                      {pct === 0 ? 'No Tip' : `${pct}% ($${((subtotal * pct) / 100).toFixed(2)})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-neutral-500 tracking-wider">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple')}
                    className={`p-3 rounded-xl border-2 font-black text-xs flex items-center justify-center gap-2 ${
                      paymentMethod === 'apple'
                        ? 'border-neutral-900 bg-neutral-900 text-white'
                        : 'border-neutral-200 text-neutral-700'
                    }`}
                  >
                    <span> Apple Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('google')}
                    className={`p-3 rounded-xl border-2 font-black text-xs flex items-center justify-center gap-2 ${
                      paymentMethod === 'google'
                        ? 'border-blue-600 bg-blue-50 text-blue-800'
                        : 'border-neutral-200 text-neutral-700'
                    }`}
                  >
                    <span>G Pay</span>
                  </button>
                </div>
              </div>

              {/* Final Cost Summary */}
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-1.5 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="font-bold text-neutral-900">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Coupon Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                {fulfillmentType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-neutral-900">$2.99</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Sales Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {tipAmount > 0 && (
                  <div className="flex justify-between">
                    <span>Crew Tip</span>
                    <span>${tipAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-neutral-200 flex justify-between text-base font-black text-neutral-900">
                  <span>Total Amount Due</span>
                  <span className="text-[#DA291C]">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Place Order CTA */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full bg-[#DA291C] hover:bg-red-700 text-white font-black text-base py-4 px-6 rounded-2xl shadow-xl transition-all flex items-center justify-between uppercase tracking-wider"
              >
                <span>Place Order & Start Grilling</span>
                <span className="bg-red-950/50 text-[#FFC72C] px-3 py-1 rounded-xl text-sm font-black">
                  ${finalTotal.toFixed(2)}
                </span>
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
