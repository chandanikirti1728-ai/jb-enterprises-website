import React from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Sparkles, 
  Crown, 
  ShieldCheck, 
  Award, 
  Users, 
  Gem, 
  ArrowRight,
  CheckCircle2,
  Heart
} from 'lucide-react';
import { BRAND_INFO } from '../../data/products';

export const AboutView: React.FC = () => {
  const { navigateToShop } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      
      {/* 1. Hero Story Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D4AF37]/40 shadow-xs text-xs font-semibold text-[#8A7550]">
          <Crown className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>The Heritage of J&B Enterprises</span>
        </div>
        
        <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#1A1A1A] leading-tight">
          Crafting Timeless Elegance That Completes Your Look
        </h1>
        
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          Founded with a commitment to celebrate individuality and regal beauty, <strong>J&B Enterprises</strong> is a contemporary imitation and fashion jewellery house dedicated to making high-end designer aesthetics accessible to women and men across India.
        </p>
      </div>

      {/* 2. Visual Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#E8E0D4] bg-white">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
              alt="J&B Enterprises Jewellery Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden sm:block w-48 p-4 rounded-2xl bg-[#1A1A1A] text-white border border-[#D4AF37]/50 shadow-2xl space-y-1">
            <span className="font-serif-luxury text-2xl font-bold text-[#E5C378]">50,000+</span>
            <p className="text-[11px] text-stone-300">Happy customers across 28 Indian states</p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            Our Purpose & Vision
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Why Pay Fortunes for Real Gold When Imitation Can Shine Identically?
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            In modern life, precious gold is often locked away in bank vaults while fashion trends evolve with every season. At J&B Enterprises, we believe jewellery should be worn, flaunted, and enjoyed fearlessly every single day.
          </p>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            By pairing traditional Kundan, Polki, and filigree artistry with cutting-edge 24K micron plating and surgical-grade stainless steel metallurgy, we create stunning ornaments that match the weight, luster, and regal charm of real heirloom jewellery.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white border border-[#E8E0D4] space-y-1">
              <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
              <h4 className="font-bold text-xs text-stone-900">Anti-Tarnish Formula</h4>
              <p className="text-[11px] text-stone-500">Resistant to humidity and everyday wear</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-[#E8E0D4] space-y-1">
              <Sparkles className="w-5 h-5 text-[#C5A059]" />
              <h4 className="font-bold text-xs text-stone-900">Skin Friendly</h4>
              <p className="text-[11px] text-stone-500">100% hypoallergenic, nickel & lead free</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Men's & Women's Inclusive Collections */}
      <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E8E0D4] shadow-xs space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            Curated For Everyone
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Jewellery for Women & Men
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            From ornate bridal neckpieces to sleek everyday 18K masculine chains and rings, our design ethos knows no boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Women's card */}
          <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E8E0D4] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-[#E5C378] flex items-center justify-center font-bold">
                W
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#1A1A1A]">
                The Women's Haute Collection
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Featuring royal bridal Kundan chokers, temple jhumkas, sparkling cubic zirconia tennis bracelets, and delicate layered collarbone necklaces suited for festive sarees, gowns, and modern office attire.
              </p>
            </div>
            <button
              onClick={() => navigateToShop('all', 'women')}
              className="py-2.5 px-5 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs rounded-xl transition-all self-start flex items-center gap-2"
            >
              <span>Explore Women's Jewellery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Men's card */}
          <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E8E0D4] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#C5A059] text-stone-950 flex items-center justify-center font-bold">
                M
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#1A1A1A]">
                The Men's Royal 18K Collection
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Engineered from 316L waterproof stainless steel with 18K vacuum gold PVD coating. Includes heavyweight 9mm Cuban chains, 3D relief lion signet rings, textured matte kadas, and designer kurta buttons.
              </p>
            </div>
            <button
              onClick={() => navigateToShop('mens-jewellery', 'men')}
              className="py-2.5 px-5 bg-[#C5A059] hover:bg-[#B89047] text-stone-950 font-bold text-xs rounded-xl transition-all self-start flex items-center gap-2"
            >
              <span>Explore Men's Jewellery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Our Quality Standards */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            The J&B Quality Standard
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Built with Integrity & Craft
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E8E0D4] space-y-2">
            <span className="font-serif-luxury text-2xl font-bold text-[#C5A059]">01</span>
            <h4 className="font-bold text-sm text-[#1A1A1A]">Premium Base Alloys</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              We never use cheap zinc or toxic lead. Our foundations use refined brass, copper alloys, and surgical steel.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8E0D4] space-y-2">
            <span className="font-serif-luxury text-2xl font-bold text-[#C5A059]">02</span>
            <h4 className="font-bold text-sm text-[#1A1A1A]">Multi-Layer Electro-Shield</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Applied with microscopic real 24K and 18K gold layer plus clear e-coat shielding to preserve brilliance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8E0D4] space-y-2">
            <span className="font-serif-luxury text-2xl font-bold text-[#C5A059]">03</span>
            <h4 className="font-bold text-sm text-[#1A1A1A]">Direct to Consumer Value</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              No showroom markups or middleman commissions — you receive pure luxury at direct artisan prices.
            </p>
          </div>
        </div>
      </div>

      {/* 5. CTA Bar */}
      <div className="rounded-3xl bg-[#1A1A1A] text-white p-8 sm:p-12 text-center space-y-4 border border-[#D4AF37]/40 shadow-xl">
        <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
          Ready to Find Your Signature Adornment?
        </h2>
        <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto">
          Explore our latest 2026 catalogue with free insured delivery and cash on delivery.
        </p>
        <button
          onClick={() => navigateToShop()}
          className="py-3 px-8 bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
        >
          <span>Shop Full Collection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
