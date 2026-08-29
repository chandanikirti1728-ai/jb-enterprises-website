import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  Check, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateToProduct,
    setCurrentView,
    setIsCartDrawerOpen
  } = useShop();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!quickViewProduct) return null;

  const inWishlist = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(quickViewProduct, quantity);
    setQuickViewProduct(null);
    setCurrentView('checkout');
  };

  const handleViewFullPage = () => {
    const prod = quickViewProduct;
    setQuickViewProduct(null);
    navigateToProduct(prod);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click closer */}
      <div 
        className="absolute inset-0" 
        onClick={() => setQuickViewProduct(null)} 
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E8E0D4] overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-stone-700 hover:text-black hover:bg-white shadow-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Images Gallery */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between bg-[#F5EFE6]">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#E8E0D4]">
            <img
              src={quickViewProduct.images[selectedImageIndex] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover object-center"
            />
            {quickViewProduct.discountPercentage > 0 && (
              <span className="absolute top-3 left-3 bg-[#8B2635] text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-xs">
                {quickViewProduct.discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {quickViewProduct.images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 bg-white ${
                    selectedImageIndex === idx ? 'border-[#C5A059] shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Meta */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-widest text-[#8A7550] uppercase">
                {quickViewProduct.categoryName} • {quickViewProduct.gender === 'men' ? "Men's Collection" : "Women's Collection"}
              </span>
              <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-1 rounded-md border border-amber-200">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-stone-800">{quickViewProduct.rating}</span>
                <span className="text-[11px] text-stone-500">({quickViewProduct.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-tight">
              {quickViewProduct.name}
            </h2>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 pb-2 border-b border-[#E8E0D4]">
              <span className="font-serif-luxury text-2xl font-bold text-[#1A1A1A]">
                ₹{quickViewProduct.price.toLocaleString('en-IN')}
              </span>
              {quickViewProduct.originalPrice > quickViewProduct.price && (
                <span className="text-sm text-stone-400 line-through">
                  ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-xs font-bold text-[#3E7B27] bg-[#3E7B27]/10 px-2 py-0.5 rounded">
                Save ₹{(quickViewProduct.originalPrice - quickViewProduct.price).toLocaleString('en-IN')}
              </span>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Key Quality Assurances */}
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-700 bg-white/70 p-3 rounded-xl border border-[#E8E0D4]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <span>Anti-Tarnish Plating</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>Skin Friendly (Nickel Free)</span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="space-y-3 pt-2">
            {/* Quantity Selector */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-stone-700">Quantity:</span>
              <div className="flex items-center border border-[#D4AF37]/50 rounded-xl bg-white overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-sm font-bold text-stone-700 hover:bg-[#F2ECE0]"
                >
                  -
                </button>
                <span className="px-3 py-1.5 text-xs font-bold text-stone-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-sm font-bold text-stone-700 hover:bg-[#F2ECE0]"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(quickViewProduct)}
                className={`p-2.5 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-semibold ${
                  inWishlist
                    ? 'border-[#8B2635] text-[#8B2635] bg-rose-50'
                    : 'border-[#E8E0D4] text-stone-700 hover:border-[#C5A059] bg-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#8B2635]' : ''}`} />
                <span>{inWishlist ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3 px-4 bg-[#1A1A1A] hover:bg-[#2C2C2C] text-[#FAF7F2] rounded-xl text-xs sm:text-sm font-bold shadow-md flex items-center justify-center gap-2 transition-all"
              >
                {isAdded ? <Check className="w-4 h-4 text-emerald-400" /> : <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />}
                <span>{isAdded ? 'Added to Bag!' : 'Add to Bag'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold rounded-xl text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <Zap className="w-4 h-4 fill-stone-950" />
                <span>Buy Now</span>
              </button>
            </div>

            {/* View Full Product Details Link */}
            <button
              onClick={handleViewFullPage}
              className="w-full text-center text-xs font-semibold text-[#8A7550] hover:text-[#1A1A1A] py-1 flex items-center justify-center gap-1 transition-colors"
            >
              <span>View full product specifications & customer reviews</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
