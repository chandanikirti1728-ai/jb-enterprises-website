import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_DATA } from '../data/products';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Phone, 
  ShieldCheck, 
  Truck,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    cartCount, 
    wishlist, 
    setIsCartDrawerOpen, 
    navigateToShop, 
    products, 
    navigateToProduct,
    filters,
    setFilters
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchDropdownRef = useRef<HTMLDivElement>(null);

  // Filter products for instant search dropdown preview
  const searchResults = searchQuery.trim() 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchDropdownRef.current && !searchDropdownRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setFilters(prev => ({ ...prev, searchQuery: searchQuery.trim(), category: 'all', gender: 'all' }));
      setCurrentView('shop');
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E0D4] transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-[#1A1A1A] text-[#FAF7F2] py-2 px-4 text-xs tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex items-center gap-4 text-[#D4AF37]">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Anti-Tarnish Guarantee
            </span>
            <span className="text-[#666]">|</span>
            <span className="flex items-center gap-1.5 text-stone-300">
              <Truck className="w-3.5 h-3.5 text-[#D4AF37]" /> Free Express Delivery on ₹999+
            </span>
          </div>

          <div className="w-full md:w-auto text-center font-medium flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span>Use Code <span className="font-bold text-[#E5C378] tracking-wider uppercase">ELEGANCE10</span> for extra 10% OFF</span>
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          </div>

          <div className="hidden lg:flex items-center gap-3 text-stone-300">
            <button 
              onClick={() => setCurrentView('contact')}
              className="hover:text-[#D4AF37] transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3" /> Customer Care
            </button>
            <span className="text-[#555]">|</span>
            <a 
              href="https://www.meesho.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#E5C378] hover:underline flex items-center gap-1 font-semibold"
            >
              Meesho Store <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-[#1A1A1A] hover:text-[#C5A059] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo & Tagline */}
          <div className="flex-shrink-0 flex items-center">
            <button 
              onClick={() => setCurrentView('home')} 
              className="text-left group flex items-center gap-3 focus:outline-none"
            >
              {/* Luxury Monogram Badge */}
              <div className="w-11 h-11 rounded-full bg-[#1A1A1A] border-2 border-[#D4AF37] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <span className="font-serif-luxury text-xl font-bold text-[#E5C378] tracking-tighter">J&B</span>
              </div>

              <div>
                <span className="block font-serif-luxury text-xl sm:text-2xl font-bold tracking-wider text-[#1A1A1A] group-hover:text-[#9E7B35] transition-colors uppercase">
                  J&B Enterprises
                </span>
                <span className="block text-[10px] sm:text-xs text-[#8A7550] tracking-widest uppercase font-medium">
                  Elegance That Completes Your Look
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            <button
              onClick={() => setCurrentView('home')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'home' 
                  ? 'text-[#C5A059] font-semibold border-b-2 border-[#C5A059]' 
                  : 'text-[#1A1A1A] hover:text-[#C5A059]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => navigateToShop('all', 'all')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'shop' && filters.category === 'all' && filters.gender === 'all'
                  ? 'text-[#C5A059] font-semibold border-b-2 border-[#C5A059]' 
                  : 'text-[#1A1A1A] hover:text-[#C5A059]'
              }`}
            >
              Shop All
            </button>

            <button
              onClick={() => navigateToShop('all', 'women')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'shop' && filters.gender === 'women'
                  ? 'text-[#C5A059] font-semibold border-b-2 border-[#C5A059]' 
                  : 'text-[#1A1A1A] hover:text-[#C5A059]'
              }`}
            >
              Women
            </button>

            <button
              onClick={() => navigateToShop('all', 'men')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'shop' && filters.gender === 'men'
                  ? 'text-[#C5A059] font-semibold border-b-2 border-[#C5A059]' 
                  : 'text-[#1A1A1A] hover:text-[#C5A059]'
              }`}
            >
              Men's Jewellery
            </button>

            {/* Categories Flyout Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsCategoriesDropdownOpen(true)}
              onMouseLeave={() => setIsCategoriesDropdownOpen(false)}
            >
              <button
                onClick={() => navigateToShop()}
                className="px-3 py-2 text-sm font-medium text-[#1A1A1A] hover:text-[#C5A059] flex items-center gap-1 transition-colors"
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#C5A059]" />
              </button>

              {isCategoriesDropdownOpen && (
                <div className="absolute left-0 mt-1 w-64 bg-[#FAF7F2] rounded-xl shadow-xl border border-[#E8E0D4] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 border-b border-[#E8E0D4] text-[11px] font-semibold text-[#8A7550] uppercase tracking-wider">
                    Browse by Category
                  </div>
                  {CATEGORIES_DATA.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        navigateToShop(cat.id, cat.gender === 'men' ? 'men' : 'all');
                        setIsCategoriesDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-[#1A1A1A] hover:bg-[#F2ECE0] hover:text-[#9E7B35] flex items-center justify-between group transition-colors"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-xs text-stone-400 group-hover:text-[#9E7B35]">{cat.itemCount} items</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setCurrentView('about')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'about' ? 'text-[#C5A059] font-semibold border-b-2 border-[#C5A059]' : 'text-[#1A1A1A] hover:text-[#C5A059]'
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => setCurrentView('contact')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                currentView === 'contact' ? 'text-[#C5A059] font-semibold border-b-2 border-[#C5A059]' : 'text-[#1A1A1A] hover:text-[#C5A059]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Action Icons (Search, Wishlist, Cart) */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Search Trigger / Bar */}
            <div className="relative" ref={searchDropdownRef}>
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-[#1A1A1A] hover:text-[#C5A059] transition-colors rounded-full hover:bg-[#F2ECE0]"
                title="Search jewellery"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Search Flyout Dropdown */}
              {isSearchOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#E8E0D4] p-4 z-50 animate-in fade-in duration-200">
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search earrings, chains, rings, kundan..."
                      className="w-full bg-[#FFFFFF] border border-[#D4AF37]/50 rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#1A1A1A] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    />
                    <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3.5 top-3 text-stone-400 hover:text-stone-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </form>

                  {/* Instant Results Preview */}
                  {searchResults.length > 0 && (
                    <div className="mt-3 divide-y divide-[#E8E0D4]">
                      <p className="text-[11px] font-semibold text-[#8A7550] uppercase tracking-wider pb-1.5">
                        Matching Products
                      </p>
                      {searchResults.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => {
                            navigateToProduct(item);
                            setIsSearchOpen(false);
                          }}
                          className="flex items-center gap-3 py-2 cursor-pointer hover:bg-[#F2ECE0] rounded-lg px-2 transition-colors"
                        >
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-10 h-10 object-cover rounded-md border border-[#E8E0D4]"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-[#1A1A1A] truncate">{item.name}</h4>
                            <p className="text-xs text-[#9E7B35] font-bold">₹{item.price.toLocaleString('en-IN')}</p>
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={handleSearchSubmit}
                        className="w-full text-center text-xs font-semibold text-[#C5A059] pt-2 flex items-center justify-center gap-1 hover:underline"
                      >
                        View all results for "{searchQuery}" <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {searchQuery && searchResults.length === 0 && (
                    <div className="text-center py-4 text-xs text-stone-500">
                      No matching jewellery found for "{searchQuery}".
                    </div>
                  )}

                  {/* Popular quick searches */}
                  {!searchQuery && (
                    <div className="mt-3 pt-2 border-t border-[#E8E0D4]">
                      <p className="text-[11px] font-semibold text-[#8A7550] uppercase tracking-wider mb-2">
                        Popular Searches
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Kundan Choker', 'Cuban Chain', 'Temple Jhumkas', 'AD Rings', 'Tennis Bracelet'].map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setSearchQuery(term);
                              setFilters(prev => ({ ...prev, searchQuery: term, category: 'all', gender: 'all' }));
                              setCurrentView('shop');
                              setIsSearchOpen(false);
                            }}
                            className="text-xs bg-[#F2ECE0] text-[#1A1A1A] px-2.5 py-1 rounded-full hover:bg-[#C5A059] hover:text-white transition-colors"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => setCurrentView('wishlist')}
              className="relative p-2 text-[#1A1A1A] hover:text-[#C5A059] transition-colors rounded-full hover:bg-[#F2ECE0]"
              title="My Wishlist"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-[#C5A059] fill-[#C5A059]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#C5A059] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2 bg-[#1A1A1A] text-[#FAF7F2] px-3.5 py-2 rounded-full hover:bg-[#2A2A2A] transition-all shadow-sm group"
              title="Shopping Bag"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold hidden sm:inline tracking-wider uppercase">Bag</span>
              <span className="bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-[#E8E0D4] px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            <button
              onClick={() => { setCurrentView('home'); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#F2ECE0] hover:text-[#C5A059]"
            >
              Home
            </button>

            <button
              onClick={() => { navigateToShop('all', 'all'); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#F2ECE0] hover:text-[#C5A059]"
            >
              Shop All Jewellery
            </button>

            <button
              onClick={() => { navigateToShop('all', 'women'); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#F2ECE0] hover:text-[#C5A059] flex items-center justify-between"
            >
              <span>Women's Collection</span>
              <span className="text-xs bg-[#E8E0D4] px-2 py-0.5 rounded text-stone-700">Popular</span>
            </button>

            <button
              onClick={() => { navigateToShop('all', 'men'); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#F2ECE0] hover:text-[#C5A059] flex items-center justify-between"
            >
              <span>Men's Jewellery</span>
              <span className="text-xs bg-[#D4AF37]/20 text-[#8A7550] px-2 py-0.5 rounded font-semibold">18K Steel</span>
            </button>

            <div className="pt-2 pb-1 border-t border-[#E8E0D4]">
              <span className="px-3 text-xs font-semibold text-[#8A7550] uppercase tracking-wider">
                Categories
              </span>
              <div className="grid grid-cols-2 gap-1 mt-2">
                {CATEGORIES_DATA.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      navigateToShop(cat.id, cat.gender === 'men' ? 'men' : 'all');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left px-3 py-1.5 text-sm text-[#333] hover:text-[#C5A059] hover:bg-[#F2ECE0] rounded"
                  >
                    • {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8E0D4] space-y-1">
              <button
                onClick={() => { setCurrentView('about'); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 text-sm text-[#1A1A1A] hover:bg-[#F2ECE0] rounded"
              >
                About J&B Enterprises
              </button>
              <button
                onClick={() => { setCurrentView('contact'); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 text-sm text-[#1A1A1A] hover:bg-[#F2ECE0] rounded"
              >
                Contact & Support
              </button>
            </div>

            {/* Marketplace quick buttons */}
            <div className="pt-3 border-t border-[#E8E0D4] flex gap-2">
              <a
                href="https://www.meesho.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center text-xs font-bold bg-[#E80071]/10 text-[#E80071] rounded-lg border border-[#E80071]/30"
              >
                Meesho Store
              </a>
              <a
                href="https://www.flipkart.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center text-xs font-bold bg-[#2874F0]/10 text-[#2874F0] rounded-lg border border-[#2874F0]/30"
              >
                Flipkart Store
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
