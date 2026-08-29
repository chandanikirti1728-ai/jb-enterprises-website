import React from 'react';
import { ExternalLink, ShoppingBag, Star, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/products';

export const MarketplaceAndSocial: React.FC = () => {
  const instagramPosts = [
    {
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      handle: '@jb_enterprises',
      likes: '1.4k',
      tag: '#BridalJewels'
    },
    {
      image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=600&q=80',
      handle: '@jb_enterprises',
      likes: '2.1k',
      tag: '#MensChains'
    },
    {
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      handle: '@jb_enterprises',
      likes: '3.8k',
      tag: '#KundanEarrings'
    },
    {
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
      handle: '@jb_enterprises',
      likes: '950',
      tag: '#SolitaireRings'
    }
  ];

  return (
    <div className="space-y-16 py-12">
      
      {/* 1. Marketplace Showcase Section (Meesho & Flipkart) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#24211C] to-[#141414] text-[#FAF7F2] p-8 sm:p-12 border border-[#D4AF37]/30 shadow-2xl overflow-hidden">
          
          {/* Subtle Ambient Gold Radiance */}
          <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#C5A059]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-semibold text-[#E5C378]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Also Available on India's Leading Marketplaces</span>
              </div>

              <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#FAF7F2]">
                Love Shopping on <span className="text-[#E5C378]">Meesho</span> or <span className="text-[#5190FF]">Flipkart</span>?
              </h2>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl">
                Order your favorite J&B Enterprises imitation jewellery sets, chains, jhumkas, and rings directly through our verified seller storefronts with marketplace buyer protection and Cash on Delivery.
              </p>

              {/* Trust Perks */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-stone-300">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span>100% Genuine Polish</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-300">
                  <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                  <span>4.8/5 Star Rated</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-300">
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>50,000+ Orders</span>
                </div>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
              
              {/* Meesho Card / Button */}
              <a
                href={BRAND_INFO.marketplaces.meesho}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-[#E80071]/40 hover:border-[#E80071] transition-all flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#E80071] text-white flex items-center justify-center font-bold text-xl shadow-md">
                    M
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#E80071] tracking-wider block">
                      Verified Supplier
                    </span>
                    <h4 className="font-bold text-base text-white group-hover:text-[#E80071] transition-colors">
                      Shop on Meesho
                    </h4>
                    <span className="text-xs text-stone-400">Lowest prices & free COD delivery</span>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-stone-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>

              {/* Flipkart Card / Button */}
              <a
                href={BRAND_INFO.marketplaces.flipkart}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-[#2874F0]/40 hover:border-[#2874F0] transition-all flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#2874F0] text-white flex items-center justify-center font-bold text-xl shadow-md">
                    F
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#2874F0] tracking-wider block">
                      Flipkart Assured Seller
                    </span>
                    <h4 className="font-bold text-base text-white group-hover:text-[#2874F0] transition-colors">
                      Shop on Flipkart
                    </h4>
                    <span className="text-xs text-stone-400">Fast Plus delivery & safe payments</span>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-stone-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* 2. Social Media Showcase (Instagram & Snapchat) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest">
            Join The Style Tribe
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Follow J&B Enterprises on Social
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto">
            Discover real client styling videos, behind-the-scenes polish tests, and daily jewellery inspirations.
          </p>

          {/* Social CTA Links */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <a
              href={BRAND_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-xs font-bold shadow-md hover:opacity-90 transition-opacity"
            >
              <span>Follow on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={BRAND_INFO.social.snapchat}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFC00] text-black text-xs font-bold shadow-md hover:bg-yellow-300 transition-colors"
            >
              <span>Add on Snapchat</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.map((post, idx) => (
            <a
              key={idx}
              href={BRAND_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-stone-100 border border-[#E8E0D4] shadow-xs hover:shadow-lg transition-all"
            >
              <img
                src={post.image}
                alt="Social Jewellery Post"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
                <span className="text-[11px] font-semibold text-[#E5C378]">{post.handle}</span>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> {post.likes}
                  </span>
                  <span className="bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded text-[10px]">
                    {post.tag}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

    </div>
  );
};
