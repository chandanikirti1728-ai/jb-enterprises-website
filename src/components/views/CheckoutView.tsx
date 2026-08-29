import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { CustomerOrderInfo } from '../../types';
import { 
  ShieldCheck, 
  Lock, 
  Truck, 
  CreditCard, 
  QrCode, 
  Banknote, 
  CheckCircle2, 
  ArrowLeft,
  ShoppingBag,
  Sparkles
} from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    cartDiscount, 
    cartShipping, 
    cartTotal, 
    placeOrder, 
    setCurrentView,
    navigateToShop,
    promoCode
  } = useShop();

  const [customer, setCustomer] = useState<CustomerOrderInfo>({
    name: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card' | 'netbanking'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<CustomerOrderInfo>>({});

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-luxury text-2xl font-bold text-[#1A1A1A]">No items in checkout</h2>
        <p className="text-xs text-stone-500">Please add jewellery to your bag before checking out.</p>
        <button
          onClick={() => navigateToShop()}
          className="py-2.5 px-6 bg-[#1A1A1A] text-white font-bold rounded-xl text-xs"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const validateForm = () => {
    const errs: Partial<CustomerOrderInfo> = {};
    if (!customer.name.trim()) errs.name = 'Full Name is required';
    if (!customer.mobile.trim() || !/^\d{10}$/.test(customer.mobile.trim())) {
      errs.mobile = 'Enter a valid 10-digit mobile number';
    }
    if (!customer.email.trim() || !/\S+@\S+\.\S+/.test(customer.email)) {
      errs.email = 'Enter a valid email address';
    }
    if (!customer.address.trim()) errs.address = 'Street address is required';
    if (!customer.city.trim()) errs.city = 'City is required';
    if (!customer.state.trim()) errs.state = 'State is required';
    if (!customer.pincode.trim() || !/^\d{6}$/.test(customer.pincode.trim())) {
      errs.pincode = 'Enter a valid 6-digit PIN code';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await placeOrder(customer, paymentMethod);
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E8E0D4] pb-4">
        <div>
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            Secure Fast Checkout
          </span>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Delivery & Payment Information
          </h1>
        </div>
        <button
          onClick={() => setCurrentView('cart')}
          className="text-xs font-bold text-[#C5A059] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Bag
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Customer Details & Address */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Contact Information */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8E0D4] shadow-xs space-y-4">
            <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E8E0D4] pb-3">
              <span className="w-6 h-6 rounded-full bg-[#1A1A1A] text-white text-xs flex items-center justify-center font-sans">1</span>
              <span>Contact Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-stone-700">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  placeholder="e.g. Priya Sharma / Rahul Mehta"
                  className={`w-full bg-[#FAF7F2] border rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                    errors.name ? 'border-rose-500' : 'border-[#E8E0D4]'
                  }`}
                />
                {errors.name && <p className="text-[11px] text-rose-500">{errors.name}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">Mobile Number (for Delivery SMS & OTP) *</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-xs font-bold text-stone-500">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={customer.mobile}
                    onChange={(e) => setCustomer({ ...customer, mobile: e.target.value.replace(/\D/g, '') })}
                    placeholder="9876543210"
                    className={`w-full bg-[#FAF7F2] border rounded-xl pl-12 pr-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                      errors.mobile ? 'border-rose-500' : 'border-[#E8E0D4]'
                    }`}
                  />
                </div>
                {errors.mobile && <p className="text-[11px] text-rose-500">{errors.mobile}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">Email Address (for Order Receipt) *</label>
                <input
                  type="email"
                  required
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="name@example.com"
                  className={`w-full bg-[#FAF7F2] border rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                    errors.email ? 'border-rose-500' : 'border-[#E8E0D4]'
                  }`}
                />
                {errors.email && <p className="text-[11px] text-rose-500">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* 2. Shipping Address */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8E0D4] shadow-xs space-y-4">
            <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E8E0D4] pb-3">
              <span className="w-6 h-6 rounded-full bg-[#1A1A1A] text-white text-xs flex items-center justify-center font-sans">2</span>
              <span>Delivery Address</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-stone-700">Flat / House No. / Building / Street Address *</label>
                <input
                  type="text"
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="e.g. Flat 402, Lotus Apartments, MG Road"
                  className={`w-full bg-[#FAF7F2] border rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                    errors.address ? 'border-rose-500' : 'border-[#E8E0D4]'
                  }`}
                />
                {errors.address && <p className="text-[11px] text-rose-500">{errors.address}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">City / District *</label>
                <input
                  type="text"
                  required
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  placeholder="e.g. Mumbai / Delhi / Bengaluru"
                  className={`w-full bg-[#FAF7F2] border rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                    errors.city ? 'border-rose-500' : 'border-[#E8E0D4]'
                  }`}
                />
                {errors.city && <p className="text-[11px] text-rose-500">{errors.city}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">State *</label>
                <input
                  type="text"
                  required
                  value={customer.state}
                  onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                  placeholder="e.g. Maharashtra / Gujarat / Rajasthan"
                  className={`w-full bg-[#FAF7F2] border rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                    errors.state ? 'border-rose-500' : 'border-[#E8E0D4]'
                  }`}
                />
                {errors.state && <p className="text-[11px] text-rose-500">{errors.state}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">6-Digit PIN Code *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={customer.pincode}
                  onChange={(e) => setCustomer({ ...customer, pincode: e.target.value.replace(/\D/g, '') })}
                  placeholder="e.g. 400001"
                  className={`w-full bg-[#FAF7F2] border rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] ${
                    errors.pincode ? 'border-rose-500' : 'border-[#E8E0D4]'
                  }`}
                />
                {errors.pincode && <p className="text-[11px] text-rose-500">{errors.pincode}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-700">Delivery Instructions (Optional)</label>
                <input
                  type="text"
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder="e.g. Gift packaging / Call before delivery"
                  className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>
            </div>
          </div>

          {/* 3. Payment Method Choice */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8E0D4] shadow-xs space-y-4">
            <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E8E0D4] pb-3">
              <span className="w-6 h-6 rounded-full bg-[#1A1A1A] text-white text-xs flex items-center justify-center font-sans">3</span>
              <span>Select Payment Method</span>
            </h3>

            <div className="space-y-3">
              {/* Cash On Delivery */}
              <label
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-[#C5A059] bg-[#FAF7F2] shadow-sm'
                    : 'border-[#E8E0D4] bg-white hover:border-stone-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#9E7B35]">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#1A1A1A]">Cash on Delivery (COD)</h4>
                    <p className="text-[11px] text-stone-500">Pay cash or scan QR at your doorstep when parcel arrives</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-[#C5A059]' : 'border-stone-300'}`}>
                  {paymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-[#C5A059]" />}
                </div>
              </label>

              {/* UPI / QR */}
              <label
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-[#C5A059] bg-[#FAF7F2] shadow-sm'
                    : 'border-[#E8E0D4] bg-white hover:border-stone-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#1A1A1A]">Instant UPI (GPay, PhonePe, Paytm)</h4>
                    <p className="text-[11px] text-stone-500">Pay directly via any UPI App or QR code</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-[#C5A059]' : 'border-stone-300'}`}>
                  {paymentMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-[#C5A059]" />}
                </div>
              </label>

              {/* Cards */}
              <label
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-[#C5A059] bg-[#FAF7F2] shadow-sm'
                    : 'border-[#E8E0D4] bg-white hover:border-stone-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#1A1A1A]">Credit / Debit Card</h4>
                    <p className="text-[11px] text-stone-500">Visa, MasterCard, RuPay, Amex accepted</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-[#C5A059]' : 'border-stone-300'}`}>
                  {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-[#C5A059]" />}
                </div>
              </label>
            </div>
          </div>

        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-[#E8E0D4] shadow-xs space-y-6 sticky top-28">
            <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A] border-b border-[#E8E0D4] pb-3">
              Order Items ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>

            {/* Compact items list */}
            <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-[#E8E0D4] pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-12 object-cover rounded-xl border border-[#E8E0D4]"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-[#1A1A1A] line-clamp-1">{item.product.name}</h4>
                      <span className="text-[10px] text-stone-500">Qty: {item.quantity} × ₹{item.product.price}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-stone-900">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-2 text-xs text-stone-600 border-t border-[#E8E0D4] pt-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-stone-900">₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-[#3E7B27] font-semibold">
                  <span>Promo Discount ({promoCode})</span>
                  <span>-₹{cartDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Insured Shipping</span>
                <span>{cartShipping === 0 ? <strong className="text-[#3E7B27]">FREE</strong> : `₹${cartShipping}`}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E8E0D4] text-base font-bold text-[#1A1A1A]">
                <span>Total Amount Due</span>
                <span className="font-serif-luxury text-xl font-bold text-[#9E7B35]">
                  ₹{cartTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold rounded-xl text-sm shadow-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Generating Order...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Place Order • ₹{cartTotal.toLocaleString('en-IN')}</span>
                </>
              )}
            </button>

            <div className="space-y-2 text-center text-[10px] text-stone-500">
              <p className="flex items-center justify-center gap-1.5 font-medium text-stone-700">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>24K Micron Gold Guarantee & 7-Day Easy Exchange</span>
              </p>
              <p>By placing this order, you agree to J&B Enterprises terms of purchase.</p>
            </div>

          </div>
        </div>

      </form>

    </div>
  );
};
