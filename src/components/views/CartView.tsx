import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Tag, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';

export const CartView: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    cartSubtotal, 
    cartDiscount, 
    cartShipping, 
    cartTotal,
    setCurrentView,
    promoCode,
    applyPromoCode,
    removePromoCode,
    navigateToShop
  } = useShop();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  const freeShippingThreshold = 999;
  const progressToFreeShipping = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyPromoCode(inputCoupon);
    if (res.success) {
      setInputCoupon('');
      setCouponError('');
    } else {
      setCouponError(res.message);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#F2ECE0] flex items-center justify-center text-[#C5A059] mx-auto">
          <ShoppingBag className="w-10 h-10 opacity-70" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">Your Bag is Currently Empty</h2>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
            Looks like you haven't added any luxury imitation jewellery yet. Discover our latest collections for women and men.
          </p>
        </div>
        <button
          onClick={() => navigateToShop()}
          className="py-3 px-8 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
        >
          <span>Explore Jewellery Collection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E8E0D4] pb-4">
        <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          Shopping Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)} Items)
        </h1>
        <button
          onClick={() => navigateToShop()}
          className="text-xs font-bold text-[#C5A059] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
        </button>
      </div>

      {/* Free Shipping Banner */}
      <div className="bg-[#F5EFE6] p-4 rounded-2xl border border-[#E8E0D4]">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className="flex items-center gap-2 text-stone-800">
            <Truck className="w-4 h-4 text-[#C5A059]" />
            {amountNeededForFreeShipping === 0 ? (
              <span className="text-[#3E7B27] font-bold">🎉 Congratulations! You have unlocked FREE Express Delivery!</span>
            ) : (
              <span>Add <strong className="text-[#9E7B35]">₹{amountNeededForFreeShipping.toLocaleString('en-IN')}</strong> more to unlock FREE Express Delivery</span>
            )}
          </span>
          <span className="font-bold text-stone-600">{Math.round(progressToFreeShipping)}%</span>
        </div>
        <div className="w-full h-2 bg-[#E8E0D4] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#C5A059] to-[#3E7B27] transition-all duration-500"
            style={{ width: `${progressToFreeShipping}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-[#E8E0D4] divide-y divide-[#E8E0D4] shadow-xs">
            {cart.map((item) => (
              <div key={item.product.id} className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                
                <div className="flex items-center gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-2xl border border-[#E8E0D4] bg-white flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#8A7550] uppercase tracking-wider">
                      {item.product.categoryName} • Anti-Tarnish
                    </span>
                    <h3 className="font-serif-luxury text-sm sm:text-base font-bold text-[#1A1A1A] leading-snug">
                      {item.product.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-xs sm:text-sm text-stone-900">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-xs text-stone-400 line-through">
                          ₹{item.product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity & Item Subtotal */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                  <div className="flex items-center border border-[#D4AF37]/50 rounded-xl bg-[#FAF7F2] overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="px-3 py-1.5 text-stone-700 hover:bg-[#F2ECE0] text-xs font-bold"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 py-1.5 text-xs font-bold text-stone-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="px-3 py-1.5 text-stone-700 hover:bg-[#F2ECE0] text-xs font-bold"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="font-serif-luxury text-sm sm:text-base font-bold text-[#1A1A1A] block">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-xs text-stone-400 hover:text-[#8B2635] flex items-center gap-1 mt-1 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" /> Remove
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#E8E0D4] space-y-6 shadow-xs sticky top-28">
            <h3 className="font-serif-luxury text-lg font-bold text-[#1A1A1A] border-b border-[#E8E0D4] pb-3">
              Order Summary
            </h3>

            {/* Promo Code Form */}
            <div>
              {promoCode ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 rounded-xl text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span>Coupon <strong>{promoCode}</strong> applied (10% Off)</span>
                  </div>
                  <button
                    onClick={removePromoCode}
                    className="text-stone-400 hover:text-stone-700 font-bold underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    placeholder="Enter Coupon (e.g. ELEGANCE10)"
                    className="flex-1 bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3 py-2 text-xs text-[#1A1A1A] placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C5A059] uppercase"
                  />
                  <button
                    type="submit"
                    className="py-2 px-4 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs rounded-xl transition-all"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-[11px] text-rose-600 mt-1">{couponError}</p>}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-stone-900">₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-[#3E7B27] font-semibold">
                  <span>Special Promo Discount</span>
                  <span>-₹{cartDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Delivery</span>
                <span>
                  {cartShipping === 0 ? (
                    <strong className="text-[#3E7B27]">FREE</strong>
                  ) : (
                    `₹${cartShipping}`
                  )}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E8E0D4] text-base font-bold text-[#1A1A1A]">
                <span>Total Amount</span>
                <span className="font-serif-luxury text-xl font-bold text-[#9E7B35]">
                  ₹{cartTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => setCurrentView('checkout')}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold rounded-xl text-sm shadow-md flex items-center justify-center gap-2 transition-all group"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="pt-2 text-center text-[11px] text-stone-500 space-y-1">
              <div className="flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>100% Secure & Encrypted Checkout</span>
              </div>
              <p>Cash on Delivery, UPI, Cards & Net Banking accepted</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
