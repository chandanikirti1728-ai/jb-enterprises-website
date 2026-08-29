import React from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  CheckCircle, 
  Package, 
  Truck, 
  Calendar, 
  ShoppingBag, 
  ArrowRight, 
  Printer, 
  Share2,
  PhoneCall,
  Sparkles,
  MapPin
} from 'lucide-react';
import { BRAND_INFO } from '../../data/products';

export const OrderSuccessView: React.FC = () => {
  const { lastOrder, setCurrentView, navigateToShop } = useShop();

  if (!lastOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-luxury text-2xl font-bold">No Recent Order Found</h2>
        <button
          onClick={() => navigateToShop()}
          className="py-2.5 px-6 bg-[#1A1A1A] text-white font-bold rounded-xl text-xs"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      
      {/* Celebration Header Card */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8E0D4] shadow-md text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm animate-bounce">
          <CheckCircle className="w-9 h-9" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            Order Successfully Placed
          </span>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Thank You, {lastOrder.customer.name}!
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto">
            Your jewellery order has been confirmed. A confirmation SMS with the tracking link has been dispatched to <strong>+91 {lastOrder.customer.mobile}</strong>.
          </p>
        </div>

        {/* Order ID & Date Pills */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 pt-2">
          <div className="bg-[#FAF7F2] border border-[#D4AF37]/50 px-4 py-1.5 rounded-full text-xs font-bold text-[#1A1A1A]">
            Order ID: <span className="text-[#9E7B35]">{lastOrder.id}</span>
          </div>
          <div className="bg-[#FAF7F2] border border-[#E8E0D4] px-4 py-1.5 rounded-full text-xs font-medium text-stone-600 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#C5A059]" /> {lastOrder.date}
          </div>
          <div className="bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-800">
            Payment: {lastOrder.paymentMethod.toUpperCase()}
          </div>
        </div>

        {/* Action Buttons: Print & WhatsApp */}
        <div className="flex items-center justify-center gap-3 pt-3">
          <button
            onClick={handlePrint}
            className="py-2 px-4 bg-[#FAF7F2] hover:bg-[#F2ECE0] text-stone-800 font-bold text-xs rounded-xl border border-[#E8E0D4] flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-[#C5A059]" /> Print Invoice
          </button>
          <a
            href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hi%20J%26B%20Enterprises,%20I%20placed%20order%20${lastOrder.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] font-bold text-xs rounded-xl border border-[#25D366]/30 flex items-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" /> WhatsApp Support
          </a>
        </div>
      </div>

      {/* Order Details & Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Shipping & Customer Details */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8E0D4] shadow-xs space-y-4">
          <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E8E0D4] pb-2">
            <MapPin className="w-4 h-4 text-[#C5A059]" />
            <span>Delivery Destination</span>
          </h3>

          <div className="space-y-1.5 text-xs text-stone-700">
            <p className="font-bold text-stone-900 text-sm">{lastOrder.customer.name}</p>
            <p>{lastOrder.customer.address}</p>
            <p>{lastOrder.customer.city}, {lastOrder.customer.state} - <strong>{lastOrder.customer.pincode}</strong></p>
            <p className="text-stone-500 pt-1">Phone: +91 {lastOrder.customer.mobile}</p>
            <p className="text-stone-500">Email: {lastOrder.customer.email}</p>
            {lastOrder.customer.notes && (
              <p className="text-amber-800 bg-amber-50 p-2 rounded-lg mt-2 text-[11px]">
                Note: {lastOrder.customer.notes}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-[#E8E0D4] flex items-center gap-2 text-xs text-[#3E7B27] font-semibold">
            <Truck className="w-4 h-4 text-[#3E7B27]" />
            <span>Estimated Delivery: 2 to 4 Business Days</span>
          </div>
        </div>

        {/* Ordered Items Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8E0D4] shadow-xs space-y-4">
          <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E8E0D4] pb-2">
            <Package className="w-4 h-4 text-[#C5A059]" />
            <span>Items Ordered ({lastOrder.items.length})</span>
          </h3>

          <div className="space-y-3 max-h-48 overflow-y-auto divide-y divide-[#E8E0D4]">
            {lastOrder.items.map((item) => (
              <div key={item.product.id} className="pt-2 first:pt-0 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-10 h-10 object-cover rounded-lg border border-[#E8E0D4]"
                  />
                  <div>
                    <span className="font-bold text-stone-900 line-clamp-1">{item.product.name}</span>
                    <span className="text-[10px] text-stone-500">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-stone-900">
                  ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E8E0D4] space-y-1 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{lastOrder.subtotal.toLocaleString('en-IN')}</span>
            </div>
            {lastOrder.discount > 0 && (
              <div className="flex justify-between text-[#3E7B27]">
                <span>Discount Applied:</span>
                <span>-₹{lastOrder.discount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>{lastOrder.shipping === 0 ? 'FREE' : `₹${lastOrder.shipping}`}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-[#1A1A1A] pt-2 border-t border-[#E8E0D4]">
              <span>Grand Total:</span>
              <span className="text-[#9E7B35] font-serif-luxury text-base">₹{lastOrder.total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Return to Shopping CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => navigateToShop()}
          className="py-3.5 px-8 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
        >
          <span>Continue Exploring J&B Enterprises</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
