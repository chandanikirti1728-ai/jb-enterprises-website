import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { BRAND_INFO, CATEGORIES_DATA } from '../data/products';
import { 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  RefreshCw, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  ExternalLink,
  Heart,
  Check
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, navigateToShop, showToast } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setIsSubscribed(true);
      showToast('Thank you for subscribing! Your 10% coupon code is ELEGANCE10', 'success');
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#141414] text-[#FAF7F2] border-t border-[#D4AF37]/20 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-stone-800">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Anti-Tarnish Plating</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">24K micro gold & PVD protection</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378] flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">100% Skin Safe</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">Lead-free, nickel-free & hypoallergenic</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378] flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Pan-India Express</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">Free shipping on orders above ₹999</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378] flex-shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Cash On Delivery</h4>
              <p className="text-[11px] text-stone-400 mt-0.5">Pay at your doorstep with ease</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-stone-800">
          
          {/* Brand Info & Story */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border-2 border-[#D4AF37] flex items-center justify-center shadow-sm">
                <span className="font-serif-luxury text-lg font-bold text-[#E5C378]">J&B</span>
              </div>
              <div>
                <span className="font-serif-luxury text-xl font-bold tracking-wider text-white uppercase block">
                  J&B Enterprises
                </span>
                <span className="text-[10px] text-[#C5A059] tracking-widest uppercase font-medium">
                  {BRAND_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed pr-4">
              J&B Enterprises brings timeless royal Indian aesthetics and modern Western trends together in premium anti-tarnish imitation jewellery. Handcrafted with precision for both women and men.
            </p>

            <div className="space-y-2 text-xs text-stone-300 pt-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <span>{BRAND_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{BRAND_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-sm font-bold text-white uppercase tracking-wider border-b border-stone-800 pb-2">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {CATEGORIES_DATA.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigateToShop(cat.id, cat.gender === 'men' ? 'men' : 'all')}
                    className="hover:text-[#E5C378] transition-colors flex items-center gap-1.5"
                  >
                    <span>• {cat.name}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigateToShop('mens-jewellery', 'men')}
                  className="hover:text-[#E5C378] transition-colors flex items-center gap-1.5 font-semibold text-[#E5C378]"
                >
                  <span>• Men's 18K Jewellery</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-sm font-bold text-white uppercase tracking-wider border-b border-stone-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => setCurrentView('home')} className="hover:text-[#E5C378] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigateToShop('all', 'all')} className="hover:text-[#E5C378] transition-colors">
                  All Collections
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="hover:text-[#E5C378] transition-colors">
                  About J&B Enterprises
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('contact')} className="hover:text-[#E5C378] transition-colors">
                  Contact & Support
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('wishlist')} className="hover:text-[#E5C378] transition-colors">
                  My Wishlist
                </button>
              </li>
              <li>
                <button onClick={() => navigateToShop('new-arrivals')} className="hover:text-[#E5C378] transition-colors">
                  New 2026 Arrivals
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <h5 className="text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-2">
                Marketplaces
              </h5>
              <div className="flex flex-col gap-1.5 text-xs">
                <a
                  href={BRAND_INFO.marketplaces.meesho}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E80071] hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Shop on Meesho</span> <ExternalLink className="w-2.5 h-2.5" />
                </a>
                <a
                  href={BRAND_INFO.marketplaces.flipkart}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5190FF] hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Shop on Flipkart</span> <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter & Discount */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-sm font-bold text-white uppercase tracking-wider border-b border-stone-800 pb-2">
              Get 10% Discount
            </h4>
            <p className="text-xs text-stone-400">
              Subscribe to get exclusive early access to festival sales, new collections, and secret voucher codes.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-gradient-to-r from-[#C5A059] to-[#DFBE76] hover:from-[#B89047] hover:to-[#C5A059] text-stone-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
              >
                {isSubscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Subscribed! Use: ELEGANCE10
                  </>
                ) : (
                  <>
                    <span>Claim 10% Off Voucher</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs text-stone-400">Follow us:</span>
              <a
                href={BRAND_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-[#E5C378] text-xs font-semibold"
              >
                Instagram
              </a>
              <span className="text-stone-700">•</span>
              <a
                href={BRAND_INFO.social.snapchat}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-[#E5C378] text-xs font-semibold"
              >
                Snapchat
              </a>
            </div>
          </div>

        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} J&B Enterprises. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Premium Imitation & Fashion Jewellery</span>
            <span>•</span>
            <span className="text-[#C5A059]">"Elegance That Completes Your Look"</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
