import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../ProductCard';
import { CATEGORIES_DATA } from '../../data/products';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  RotateCcw, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  ArrowUpDown,
  Layers,
  Filter
} from 'lucide-react';

export const ShopView: React.FC = () => {
  const { filters, setFilters, resetFilters, filteredProducts, products } = useShop();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const activeFiltersCount = 
    (filters.category !== 'all' ? 1 : 0) +
    (filters.gender !== 'all' ? 1 : 0) +
    (filters.searchQuery ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.antiTarnishOnly ? 1 : 0) +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000 ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Page Header */}
      <div className="text-center sm:text-left space-y-2 border-b border-[#E8E0D4] pb-6">
        <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-[#8A7550] uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>J&B Enterprises Curated Catalog</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
          {filters.category !== 'all' 
            ? CATEGORIES_DATA.find(c => c.id === filters.category)?.name || 'Jewellery Collection'
            : filters.gender === 'women'
            ? "Women's Jewellery Collection"
            : filters.gender === 'men'
            ? "Men's 18K Jewellery Collection"
            : "All Imitation Jewellery"}
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 max-w-2xl">
          Discover handcrafted royal Kundan sets, antique temple jhumkas, waterproof Cuban chains, and sparkling solitaire rings crafted with 24K micron gold polish.
        </p>
      </div>

      {/* Top Search & Filter Bar Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E8E0D4] shadow-xs">
        
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
            placeholder="Search by title, stone, style..."
            className="w-full bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl pl-9 pr-8 py-2 text-xs text-[#1A1A1A] placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          {filters.searchQuery && (
            <button
              onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
              className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Action Controls & Sort */}
        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          
          {/* Mobile Filter Drawer Button */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 py-2 px-4 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE0] text-stone-800 text-xs font-bold border border-[#E8E0D4]"
          >
            <Filter className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Filters ({activeFiltersCount})</span>
          </button>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 font-medium hidden sm:inline">Sort by:</span>
            <div className="relative">
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                aria-label="Sort products"
                className="bg-[#FAF7F2] border border-[#E8E0D4] rounded-xl px-3 py-2 text-xs font-semibold text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A059] cursor-pointer"
              >
                <option value="featured">Featured & Bestsellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating (High to Low)</option>
                <option value="newest">Newest Designs First</option>
              </select>
            </div>
          </div>

          <span className="text-xs text-stone-500 font-medium hidden md:inline">
            Showing <strong className="text-stone-900">{filteredProducts.length}</strong> of {products.length}
          </span>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-stone-500 font-semibold">Active Filters:</span>
          
          {filters.category !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-[#F2ECE0] text-[#8A7550] text-xs font-bold px-3 py-1 rounded-full border border-[#E8E0D4]">
              Category: {CATEGORIES_DATA.find(c => c.id === filters.category)?.name || filters.category}
              <button onClick={() => setFilters(prev => ({ ...prev, category: 'all' }))}>
                <X className="w-3 h-3 text-stone-600 hover:text-black" />
              </button>
            </span>
          )}

          {filters.gender !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-[#F2ECE0] text-[#8A7550] text-xs font-bold px-3 py-1 rounded-full border border-[#E8E0D4]">
              Gender: {filters.gender === 'men' ? "Men" : "Women"}
              <button onClick={() => setFilters(prev => ({ ...prev, gender: 'all' }))}>
                <X className="w-3 h-3 text-stone-600 hover:text-black" />
              </button>
            </span>
          )}

          {filters.searchQuery && (
            <span className="inline-flex items-center gap-1 bg-[#F2ECE0] text-[#8A7550] text-xs font-bold px-3 py-1 rounded-full border border-[#E8E0D4]">
              Search: "{filters.searchQuery}"
              <button onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}>
                <X className="w-3 h-3 text-stone-600 hover:text-black" />
              </button>
            </span>
          )}

          {filters.antiTarnishOnly && (
            <span className="inline-flex items-center gap-1 bg-[#3E7B27]/15 text-[#3E7B27] text-xs font-bold px-3 py-1 rounded-full border border-[#3E7B27]/30">
              Anti-Tarnish Only
              <button onClick={() => setFilters(prev => ({ ...prev, antiTarnishOnly: false }))}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.inStockOnly && (
            <span className="inline-flex items-center gap-1 bg-[#F2ECE0] text-[#8A7550] text-xs font-bold px-3 py-1 rounded-full border border-[#E8E0D4]">
              In Stock Only
              <button onClick={() => setFilters(prev => ({ ...prev, inStockOnly: false }))}>
                <X className="w-3 h-3 text-stone-600 hover:text-black" />
              </button>
            </span>
          )}

          <button
            onClick={resetFilters}
            className="text-xs text-[#8B2635] hover:underline font-bold flex items-center gap-1 ml-2"
          >
            <RotateCcw className="w-3 h-3" /> Reset All
          </button>
        </div>
      )}

      {/* Main Grid & Desktop Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block lg:col-span-3 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-[#E8E0D4] space-y-6 shadow-xs sticky top-28">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E0D4]">
              <div className="flex items-center gap-2 font-serif-luxury font-bold text-sm text-[#1A1A1A]">
                <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
                <span>Filter Collection</span>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-[11px] text-[#8B2635] font-bold hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Gender Filter */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#8A7550] uppercase tracking-wider">
                Gender / Collection
              </h4>
              <div className="space-y-1">
                {[
                  { id: 'all', label: 'All Jewellery' },
                  { id: 'women', label: "Women's Collection" },
                  { id: 'men', label: "Men's Collection" },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setFilters(prev => ({ ...prev, gender: g.id }))}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                      filters.gender === g.id
                        ? 'bg-[#1A1A1A] text-[#FAF7F2]'
                        : 'text-stone-700 hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <span>{g.label}</span>
                    {filters.gender === g.id && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories Filter */}
            <div className="space-y-2 pt-2 border-t border-[#E8E0D4]">
              <h4 className="text-xs font-bold text-[#8A7550] uppercase tracking-wider">
                Category
              </h4>
              <div className="space-y-1">
                <button
                  onClick={() => setFilters(prev => ({ ...prev, category: 'all' }))}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                    filters.category === 'all'
                      ? 'bg-[#1A1A1A] text-[#FAF7F2]'
                      : 'text-stone-700 hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] text-stone-400">{products.length}</span>
                </button>

                {CATEGORIES_DATA.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                      filters.category === cat.id
                        ? 'bg-[#1A1A1A] text-[#FAF7F2]'
                        : 'text-stone-700 hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-stone-400">{cat.itemCount}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quality & Highlights Filter */}
            <div className="space-y-2 pt-2 border-t border-[#E8E0D4]">
              <h4 className="text-xs font-bold text-[#8A7550] uppercase tracking-wider">
                Special Features
              </h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.antiTarnishOnly}
                    onChange={(e) => setFilters(prev => ({ ...prev, antiTarnishOnly: e.target.checked }))}
                    className="rounded border-[#E8E0D4] text-[#C5A059] focus:ring-[#C5A059]"
                  />
                  <span>100% Anti-Tarnish Finish</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                    className="rounded border-[#E8E0D4] text-[#C5A059] focus:ring-[#C5A059]"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-3 pt-2 border-t border-[#E8E0D4]">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-[#8A7550] uppercase tracking-wider">
                  Max Price
                </h4>
                <span className="text-xs font-bold text-[#1A1A1A]">₹{filters.priceRange[1].toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={filters.priceRange[1]}
                onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], Number(e.target.value)] }))}
                className="w-full accent-[#C5A059]"
              />
              <div className="flex justify-between text-[10px] text-stone-400">
                <span>₹500</span>
                <span>₹5,000+</span>
              </div>
            </div>

          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#E8E0D4] space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF7F2] flex items-center justify-center text-stone-400 mx-auto">
                <Search className="w-8 h-8 opacity-50" />
              </div>
              <h3 className="font-serif-luxury text-xl font-bold text-[#1A1A1A]">No jewellery matches your filter</h3>
              <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto">
                Try adjusting your search terms, changing the category, or resetting the price filter to explore our catalogue.
              </p>
              <button
                onClick={resetFilters}
                className="py-2.5 px-6 rounded-xl bg-[#1A1A1A] hover:bg-[#C5A059] text-white text-xs font-bold transition-all shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Mobile Filters Slide-over Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-[#FAF7F2] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
              
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8E0D4]">
                  <h3 className="font-serif-luxury text-base font-bold text-[#1A1A1A]">Filter Jewellery</h3>
                  <button onClick={() => setIsMobileFilterOpen(false)}>
                    <X className="w-5 h-5 text-stone-500" />
                  </button>
                </div>

                {/* Gender */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#8A7550] uppercase">Gender</h4>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['all', 'women', 'men'].map((g) => (
                      <button
                        key={g}
                        onClick={() => setFilters(prev => ({ ...prev, gender: g }))}
                        className={`py-1.5 px-2 rounded-lg text-xs font-bold uppercase transition-colors ${
                          filters.gender === g ? 'bg-[#1A1A1A] text-white' : 'bg-white text-stone-700 border border-[#E8E0D4]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#8A7550] uppercase">Category</h4>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-white border border-[#E8E0D4] rounded-xl p-2.5 text-xs font-semibold"
                  >
                    <option value="all">All Categories</option>
                    {CATEGORIES_DATA.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#8A7550] uppercase">Options</h4>
                  <label className="flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={filters.antiTarnishOnly}
                      onChange={(e) => setFilters(prev => ({ ...prev, antiTarnishOnly: e.target.checked }))}
                    />
                    <span>Anti-Tarnish Only</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={filters.inStockOnly}
                      onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                    />
                    <span>In Stock Only</span>
                  </label>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Max Price</span>
                    <span>₹{filters.priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={5000}
                    step={100}
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], Number(e.target.value)] }))}
                    className="w-full accent-[#C5A059]"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-[#E8E0D4] flex gap-2">
                <button
                  onClick={resetFilters}
                  className="flex-1 py-2.5 bg-[#F2ECE0] text-stone-800 font-bold rounded-xl text-xs"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 py-2.5 bg-[#1A1A1A] text-white font-bold rounded-xl text-xs"
                >
                  Apply Filters
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
