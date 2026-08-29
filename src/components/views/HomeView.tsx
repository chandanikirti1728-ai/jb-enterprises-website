import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ThreeJewelryHero } from '../ThreeJewelryHero';
import { ProductCard } from '../ProductCard';
import { CATEGORIES_DATA, REVIEWS_DATA, BRAND_INFO } from '../../data/products';
import { MarketplaceAndSocial } from '../MarketplaceAndSocial';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Gem, 
  Truck, 
  Star, 
  Heart, 
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Flame,
  Crown
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const { navigateToShop, products, navigateToProduct, setCurrentView } = useShop();
  const [bestsellerGender, setBestsellerGender] = useState<'all' | 'women' | 'men'>('all');

  // Filter bestsellers & new arrivals
  const bestsellers = products.filter(p => {
    if (!p.isBestseller) return false;
    if (bestsellerGender === 'all') return true;
    return p.gender === bestsellerGender || p.gender === 'unisex';
  }).slice(0, 8);

  const newArrivals = products.filter(p => p.isNew || p.tags.includes('western') || p.tags.includes('daily wear')).slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-[#E8E0D4]">
        
        {/* Ambient background glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left z-10">
              
              {/* Brand Tag / Eyebrow */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D4AF37]/40 shadow-xs text-xs font-semibold text-[#8A7550]">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="tracking-wide uppercase font-bold text-[#1A1A1A]">J&B Enterprises</span>
                <span className="text-[#D4AF37]">•</span>
                <span>24K Micro-Gold Imitation Collection</span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1A1A1A] leading-[1.12]">
                Elegance That <br className="hidden sm:inline" />
                <span className="text-[#9E7B35] font-serif-luxury italic">Completes</span> Your Look
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Stylish imitation jewellery for every occasion. Handcrafted royal Kundan sets, sparkling American Diamond solitaires, and waterproof 18K gold chains for both women and men.
              </p>

              {/* Action Buttons: Shop Women & Shop Men */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                
                {/* Shop Women Button */}
                <button
                  onClick={() => navigateToShop('all', 'women')}
                  className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-[#1A1A1A] hover:bg-[#2C2C2C] text-[#FAF7F2] font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-102 group border border-[#D4AF37]/30"
                >
                  <span>Shop Women</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Shop Men Button */}
                <button
                  onClick={() => navigateToShop('all', 'men')}
                  className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-102 group"
                >
                  <Crown className="w-4 h-4 fill-stone-950" />
                  <span>Shop Men</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

              </div>

              {/* Trust Badges Minimal Row */}
              <div className="pt-4 grid grid-cols-3 gap-3 border-t border-[#E8E0D4] max-w-md mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <span className="block font-serif-luxury text-lg sm:text-xl font-bold text-[#1A1A1A]">100%</span>
                  <span className="text-[11px] text-stone-500 font-medium">Anti-Tarnish</span>
                </div>
                <div className="text-center lg:text-left border-x border-[#E8E0D4] px-2">
                  <span className="block font-serif-luxury text-lg sm:text-xl font-bold text-[#1A1A1A]">50,000+</span>
                  <span className="text-[11px] text-stone-500 font-medium">Happy Clients</span>
                </div>
                <div className="text-center lg:text-left">
                  <span className="block font-serif-luxury text-lg sm:text-xl font-bold text-[#1A1A1A]">4.9 ★</span>
                  <span className="text-[11px] text-stone-500 font-medium">Verified Rating</span>
                </div>
              </div>

            </div>

            {/* Right: 3D Interactive Jewellery Canvas */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-lg relative bg-white/60 backdrop-blur-md rounded-3xl p-2 sm:p-4 border border-[#E8E0D4] shadow-xl">
                <ThreeJewelryHero />
                <div className="text-center py-2">
                  <p className="text-[11px] text-stone-500 font-medium">
                    ✨ Drag or hover above to rotate 3D jewel • Real-time diamond facet reflection
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest flex items-center gap-1.5">
              <Gem className="w-3.5 h-3.5 text-[#C5A059]" /> Explore Masterpieces
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
              Featured Categories
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-lg">
              Explore exquisite collections designed for weddings, daily elegance, office wear, and festive celebrations.
            </p>
          </div>

          <button
            onClick={() => navigateToShop('all', 'all')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9E7B35] hover:text-[#1A1A1A] transition-colors group self-start sm:self-auto"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigateToShop(cat.id, cat.gender === 'men' ? 'men' : 'all')}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#E8E0D4] hover:border-[#C5A059] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#F5EFE6]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Badge if available */}
                {cat.badge && (
                  <span className="absolute top-3 left-3 bg-[#1A1A1A]/90 text-[#E5C378] border border-[#D4AF37]/50 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {cat.badge}
                  </span>
                )}

                {/* Bottom Content */}
                <div className="absolute inset-x-3 bottom-3 text-white space-y-1">
                  <span className="text-[10px] text-[#E5C378] font-bold uppercase tracking-wider block">
                    {cat.itemCount} Designs
                  </span>
                  <h3 className="font-serif-luxury text-base sm:text-lg font-bold leading-tight">
                    {cat.name}
                  </h3>
                </div>
              </div>

              {/* Hover link label */}
              <div className="p-3 bg-white flex items-center justify-between text-xs font-semibold text-stone-800 group-hover:text-[#9E7B35] transition-colors">
                <span className="truncate">{cat.description}</span>
                <ChevronRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform flex-shrink-0 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#8B2635]" /> Customer Favorites
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
              Best Sellers
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Our most celebrated jewellery pieces loved for their authentic gold luster and durability.
            </p>
          </div>

          {/* Gender Filter Tabs */}
          <div className="flex items-center bg-[#FFFFFF] p-1 rounded-full border border-[#E8E0D4] shadow-xs self-start sm:self-auto">
            <button
              onClick={() => setBestsellerGender('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                bestsellerGender === 'all'
                  ? 'bg-[#1A1A1A] text-[#FAF7F2] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Styles
            </button>
            <button
              onClick={() => setBestsellerGender('women')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                bestsellerGender === 'women'
                  ? 'bg-[#1A1A1A] text-[#FAF7F2] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Women's
            </button>
            <button
              onClick={() => setBestsellerGender('men')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                bestsellerGender === 'men'
                  ? 'bg-[#1A1A1A] text-[#FAF7F2] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Men's
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Explore All CTA */}
        <div className="text-center pt-8">
          <button
            onClick={() => navigateToShop('all', bestsellerGender)}
            className="py-3 px-8 rounded-full bg-[#FAF7F2] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#FAF7F2] border-2 border-[#1A1A1A] font-bold text-xs sm:text-sm transition-all shadow-sm"
          >
            Explore Complete Best Sellers Collection ({products.length} Products)
          </button>
        </div>
      </section>

      {/* 4. NEW ARRIVALS SPOTLIGHT BANNER & GRID */}
      <section className="bg-[#F5EFE6] py-14 border-y border-[#E8E0D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest flex items-center justify-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#C5A059]" /> Season 2026 Collection
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
              New Arrivals
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Discover fresh runway designs, layered aesthetic neckpieces, and high-shine solitaire rings designed for trendsetting daily elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => navigateToShop('new-arrivals', 'all')}
              className="inline-flex items-center gap-2 py-3 px-8 rounded-full bg-[#C5A059] hover:bg-[#B89047] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
            >
              <span>Shop All New Arrivals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE J&B ENTERPRISES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            The J&B Promise
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
            Why Choose J&B Enterprises?
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            We bridge the gap between extravagant luxury pricing and affordable daily elegance without compromising on real artisan quality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND_INFO.highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E8E0D4] hover:border-[#D4AF37] shadow-xs hover:shadow-lg transition-all space-y-3 text-center sm:text-left flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#D4AF37]/40 flex items-center justify-center text-[#9E7B35] mx-auto sm:mx-0 shadow-xs">
                {idx === 0 && <ShieldCheck className="w-6 h-6" />}
                {idx === 1 && <Sparkles className="w-6 h-6" />}
                {idx === 2 && <Award className="w-6 h-6" />}
                {idx === 3 && <Truck className="w-6 h-6" />}
              </div>

              <div className="space-y-1.5">
                <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-center sm:justify-start gap-1 text-[11px] font-bold text-[#C5A059]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Quality</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. REAL CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E8E0D4] shadow-sm">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-[#E8E0D4] gap-4">
            <div>
              <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
                Customer Testimonials
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A] mt-1">
                Loved by 50,000+ Jewellery Enthusiasts
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-serif-luxury text-xl font-bold text-stone-900">4.9 / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {REVIEWS_DATA.map((rev) => (
              <div key={rev.id} className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8E0D4] flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-stone-400 font-medium">{rev.date}</span>
                  </div>

                  <h4 className="font-bold text-xs text-[#1A1A1A] leading-snug">"{rev.title}"</h4>
                  <p className="text-xs text-stone-600 leading-relaxed italic">"{rev.comment}"</p>
                </div>

                <div className="pt-2 border-t border-[#E8E0D4] flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">{rev.author}</span>
                    <span className="text-[10px] text-[#3E7B27] font-semibold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" /> Verified Buyer
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. MARKETPLACES & SOCIAL MEDIA INTEGRATION */}
      <MarketplaceAndSocial />

    </div>
  );
};
