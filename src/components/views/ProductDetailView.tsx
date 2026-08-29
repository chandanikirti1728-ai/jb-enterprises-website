import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../ProductCard';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  RefreshCw, 
  Check, 
  ChevronRight, 
  MapPin,
  Clock,
  Share2,
  Lock
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    selectedProduct, 
    products, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setCurrentView,
    navigateToShop,
    showToast
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'care' | 'reviews'>('details');

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-luxury text-2xl font-bold">No Product Selected</h2>
        <button
          onClick={() => navigateToShop()}
          className="py-2.5 px-6 bg-[#1A1A1A] text-white font-bold rounded-xl text-xs"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const inWishlist = isInWishlist(selectedProduct.id);

  // Related products
  const relatedProducts = products
    .filter(p => p.id !== selectedProduct.id && (p.category === selectedProduct.category || p.gender === selectedProduct.gender))
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity);
    setCurrentView('checkout');
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6 && /^\d+$/.test(pincode)) {
      setPincodeStatus('Available! Express Delivery in 2-4 business days. Cash on Delivery available.');
    } else {
      setPincodeStatus('Please enter a valid 6-digit Indian PIN code.');
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-stone-500 font-medium">
        <button onClick={() => setCurrentView('home')} className="hover:text-[#C5A059]">
          Home
        </button>
        <ChevronRight className="w-3 h-3 text-stone-400" />
        <button onClick={() => navigateToShop('all', 'all')} className="hover:text-[#C5A059]">
          Shop
        </button>
        <ChevronRight className="w-3 h-3 text-stone-400" />
        <button onClick={() => navigateToShop(selectedProduct.category, selectedProduct.gender)} className="hover:text-[#C5A059] capitalize">
          {selectedProduct.categoryName}
        </button>
        <ChevronRight className="w-3 h-3 text-stone-400" />
        <span className="text-stone-900 font-semibold truncate max-w-xs">{selectedProduct.name}</span>
      </nav>

      {/* Main Product Display Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        
        {/* Left: Images Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {/* Active Featured Image */}
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full rounded-3xl overflow-hidden bg-white border border-[#E8E0D4] shadow-sm">
            <img
              src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
              alt={selectedProduct.name}
              className="w-full h-full object-cover object-center"
            />
            {selectedProduct.discountPercentage > 0 && (
              <span className="absolute top-4 left-4 bg-[#8B2635] text-white text-xs font-bold px-3 py-1 rounded-md shadow-sm">
                {selectedProduct.discountPercentage}% OFF
              </span>
            )}
            <button
              onClick={handleShare}
              className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-stone-700 hover:text-black shadow-md transition-all hover:scale-110"
              title="Share product"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          {selectedProduct.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {selectedProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 bg-white ${
                    activeImageIndex === idx
                      ? 'border-[#C5A059] shadow-md scale-105'
                      : 'border-[#E8E0D4] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Quick Quality Promises Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-[#E8E0D4] text-center">
            <div className="space-y-1">
              <ShieldCheck className="w-5 h-5 text-[#C5A059] mx-auto" />
              <span className="text-[11px] font-bold text-stone-800 block">Anti-Tarnish</span>
              <span className="text-[10px] text-stone-400 block">24K Micro Polish</span>
            </div>
            <div className="space-y-1">
              <Sparkles className="w-5 h-5 text-[#C5A059] mx-auto" />
              <span className="text-[11px] font-bold text-stone-800 block">100% Skin Safe</span>
              <span className="text-[10px] text-stone-400 block">Nickel & Lead Free</span>
            </div>
            <div className="space-y-1">
              <Truck className="w-5 h-5 text-[#C5A059] mx-auto" />
              <span className="text-[11px] font-bold text-stone-800 block">Free Shipping</span>
              <span className="text-[10px] text-stone-400 block">On orders ₹999+</span>
            </div>
            <div className="space-y-1">
              <RefreshCw className="w-5 h-5 text-[#C5A059] mx-auto" />
              <span className="text-[11px] font-bold text-stone-800 block">7 Days Easy</span>
              <span className="text-[10px] text-stone-400 block">Exchange / Returns</span>
            </div>
          </div>
        </div>

        {/* Right: Product Buy Box & Content */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="space-y-3">
            {/* Category & Badge */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
                {selectedProduct.categoryName} • {selectedProduct.gender === 'men' ? "Men's Edition" : "Women's Edition"}
              </span>
              <span className="text-[11px] font-semibold text-[#3E7B27] bg-[#3E7B27]/10 px-2 py-0.5 rounded">
                In Stock & Ready to Ship
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-tight">
              {selectedProduct.name}
            </h1>

            {/* Ratings & Reviews */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-stone-900">{selectedProduct.rating}</span>
                <span className="text-xs text-stone-500 font-medium">({selectedProduct.reviewsCount} reviews)</span>
              </div>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-stone-500 font-medium">SKU: {selectedProduct.id.toUpperCase()}</span>
            </div>

            {/* Pricing Details */}
            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D4] space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="font-serif-luxury text-3xl font-bold text-[#1A1A1A]">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </span>
                {selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-base text-stone-400 line-through">
                    MRP ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs font-bold text-[#3E7B27] bg-[#3E7B27]/15 px-2.5 py-1 rounded-md">
                  {selectedProduct.discountPercentage}% OFF
                </span>
              </div>
              <span className="text-xs text-stone-500 block">
                Inclusive of all taxes. Free express shipping on orders above ₹999.
              </span>
            </div>
          </div>

          {/* Key Highlights Bullet Points */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[#8A7550] uppercase tracking-wider">
              Product Highlights
            </h3>
            <ul className="space-y-1.5 text-xs text-stone-700">
              {selectedProduct.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-stone-700">Select Quantity:</span>
              <div className="flex items-center border border-[#D4AF37]/50 rounded-xl bg-white overflow-hidden shadow-xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-2 text-sm font-bold text-stone-700 hover:bg-[#F2ECE0]"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-bold text-stone-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-2 text-sm font-bold text-stone-700 hover:bg-[#F2ECE0]"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(selectedProduct)}
                className={`p-3 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-bold shadow-xs ${
                  inWishlist
                    ? 'border-[#8B2635] text-[#8B2635] bg-rose-50'
                    : 'border-[#E8E0D4] text-stone-700 hover:border-[#C5A059] bg-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#8B2635]' : ''}`} />
                <span>{inWishlist ? 'Wishlisted' : 'Save'}</span>
              </button>
            </div>

            {/* Primary Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 bg-[#1A1A1A] hover:bg-[#2C2C2C] text-[#FAF7F2] rounded-xl text-xs sm:text-sm font-bold shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold rounded-xl text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Zap className="w-4 h-4 fill-stone-950" />
                <span>Buy Now (Instant Checkout)</span>
              </button>
            </div>
          </div>

          {/* Delivery & Pincode Checker */}
          <div className="p-4 bg-white rounded-2xl border border-[#E8E0D4] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-900">
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Check Delivery & Cash on Delivery Availability</span>
            </div>
            <form onSubmit={handleCheckPincode} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit PIN code (e.g. 400001)"
                className="flex-1 bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3 py-2 text-xs text-[#1A1A1A] placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
              />
              <button
                type="submit"
                className="py-2 px-4 bg-[#F2ECE0] hover:bg-[#C5A059] hover:text-white text-stone-900 font-bold text-xs rounded-xl transition-colors"
              >
                Check
              </button>
            </form>
            {pincodeStatus && (
              <p className={`text-xs ${pincodeStatus.startsWith('Available') ? 'text-[#3E7B27] font-semibold' : 'text-rose-600'}`}>
                {pincodeStatus}
              </p>
            )}
          </div>

          {/* Marketplace Badges */}
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8E0D4] flex items-center justify-between">
            <span className="text-xs text-stone-600 font-medium">Prefer Meesho or Flipkart?</span>
            <div className="flex gap-2">
              <a
                href="https://www.meesho.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-[#E80071]/10 text-[#E80071] rounded-lg text-xs font-bold border border-[#E80071]/30 hover:bg-[#E80071] hover:text-white transition-all"
              >
                Meesho
              </a>
              <a
                href="https://www.flipkart.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-[#2874F0]/10 text-[#2874F0] rounded-lg text-xs font-bold border border-[#2874F0]/30 hover:bg-[#2874F0] hover:text-white transition-all"
              >
                Flipkart
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs for Detailed Specifications, Description & Care Instructions */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E0D4] space-y-6">
        
        {/* Tab Headers */}
        <div className="flex items-center gap-4 border-b border-[#E8E0D4] overflow-x-auto pb-2">
          {[
            { id: 'details', label: 'Detailed Description' },
            { id: 'specs', label: 'Specifications & Material' },
            { id: 'care', label: 'Jewellery Care Guide' },
            { id: 'reviews', label: `Customer Reviews (${selectedProduct.reviewsCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`text-xs sm:text-sm font-bold pb-2 transition-colors whitespace-nowrap border-b-2 ${
                activeTab === tab.id
                  ? 'text-[#C5A059] border-[#C5A059]'
                  : 'text-stone-500 border-transparent hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="pt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
          {activeTab === 'details' && (
            <div className="space-y-4 max-w-3xl">
              <p>{selectedProduct.description}</p>
              <p>
                Each piece created by <strong>J&B Enterprises</strong> undergoes rigorous multi-stage electroplating and quality audits to ensure the luster mimics genuine 22K/18K fine gold ornaments. Whether attending a grand Indian wedding or elevating your daily modern attire, our jewellery provides unmatched royal charm.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E0D4]">
                <span className="text-[11px] text-stone-400 font-medium block">Base Material</span>
                <span className="font-bold text-stone-900">{selectedProduct.specifications.material}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E0D4]">
                <span className="text-[11px] text-stone-400 font-medium block">Plating & Polish</span>
                <span className="font-bold text-stone-900">{selectedProduct.specifications.plating}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E0D4]">
                <span className="text-[11px] text-stone-400 font-medium block">Stone & Gem Type</span>
                <span className="font-bold text-stone-900">{selectedProduct.specifications.stoneType}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E0D4]">
                <span className="text-[11px] text-stone-400 font-medium block">Item Weight</span>
                <span className="font-bold text-stone-900">{selectedProduct.specifications.weight}</span>
              </div>
              {selectedProduct.specifications.dimensions && (
                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E0D4]">
                  <span className="text-[11px] text-stone-400 font-medium block">Dimensions</span>
                  <span className="font-bold text-stone-900">{selectedProduct.specifications.dimensions}</span>
                </div>
              )}
              {selectedProduct.specifications.closureType && (
                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E0D4]">
                  <span className="text-[11px] text-stone-400 font-medium block">Closure Mechanism</span>
                  <span className="font-bold text-stone-900">{selectedProduct.specifications.closureType}</span>
                </div>
              )}
            </div>
          )}

          {activeTab === 'care' && (
            <div className="space-y-3 max-w-2xl bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8E0D4]">
              <h4 className="font-bold text-sm text-[#1A1A1A]">How to keep your J&B imitation jewellery shining for years:</h4>
              <ul className="space-y-2 text-xs text-stone-600 list-disc pl-4">
                <li>Always put on your jewellery <em>after</em> applying makeup, hairspray, and perfume.</li>
                <li>Store each piece separately in the complimentary J&B Enterprises satin pouch or an airtight ziplock container.</li>
                <li>Avoid storing with other metal jewelry to prevent surface friction scratches.</li>
                <li>Clean gently with a soft dry cotton microfiber cloth after each wear to remove skin oils and perspiration.</li>
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D4]">
                <div className="text-center pr-4 border-r border-[#E8E0D4]">
                  <span className="font-serif-luxury text-3xl font-bold text-[#1A1A1A]">{selectedProduct.rating}</span>
                  <div className="flex text-amber-400 justify-center my-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-500">Based on {selectedProduct.reviewsCount} ratings</span>
                </div>
                <div className="flex-1 text-xs text-stone-600">
                  <p className="font-semibold text-stone-900">98% of customers recommend this piece</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">Real verified purchase reviews collected from our website, Meesho & Flipkart storefronts.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#1A1A1A]">
              You May Also Love
            </h3>
            <button
              onClick={() => navigateToShop(selectedProduct.category, selectedProduct.gender)}
              className="text-xs font-bold text-[#C5A059] hover:underline"
            >
              View More from {selectedProduct.categoryName}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
