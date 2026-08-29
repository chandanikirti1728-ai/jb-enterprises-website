import React, { useState } from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingBag, Eye, Star, Sparkles, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, navigateToProduct, setQuickViewProduct } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div
      onClick={() => navigateToProduct(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[#FFFFFF] rounded-2xl border border-[#E8E0D4] hover:border-[#D4AF37]/60 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Top Media / Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F7F4EE]">
        {/* Main Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 ${
            isHovered && product.images.length > 1 ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />

        {/* Secondary Hover Image if available */}
        {product.images.length > 1 && (
          <img
            src={product.images[1]}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out scale-105 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="bg-[#1A1A1A] text-[#FAF7F2] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1 border border-[#D4AF37]/50">
              <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" /> Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#C5A059] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              New Arrival
            </span>
          )}
          {product.discountPercentage > 0 && (
            <span className="bg-[#8B2635] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#1A1A1A] hover:text-[#C5A059] shadow-md transition-all hover:scale-110"
          title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
          aria-label="Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              inWishlist ? 'text-[#8B2635] fill-[#8B2635]' : 'text-stone-700'
            }`}
          />
        </button>

        {/* Quick View Button Hover Trigger */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleQuickView}
            className="flex-1 py-2 px-3 bg-white/95 backdrop-blur-md hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#FAF7F2] rounded-xl text-xs font-semibold shadow-md flex items-center justify-center gap-1.5 transition-all border border-[#E8E0D4]"
          >
            <Eye className="w-3.5 h-3.5 text-[#C5A059]" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Polish Meta */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium mb-1">
            <span className="uppercase tracking-wider text-[#8A7550]">{product.categoryName}</span>
            {product.specifications.antiTarnish && (
              <span className="text-[#3E7B27] bg-[#3E7B27]/10 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                Anti-Tarnish
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="font-serif-luxury text-sm sm:text-base font-semibold text-[#1A1A1A] group-hover:text-[#9E7B35] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Ratings */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
            <span className="text-xs font-bold text-stone-800">{product.rating}</span>
            <span className="text-xs text-stone-400">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Price & Action Button */}
        <div className="pt-2 border-t border-[#F2ECE0] flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif-luxury text-base sm:text-lg font-bold text-[#1A1A1A]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <span className="text-[10px] text-stone-400 block font-normal">Inclusive of all taxes</span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`p-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center ${
              isAdded
                ? 'bg-[#3E7B27] text-white scale-105'
                : 'bg-[#1A1A1A] text-[#FAF7F2] hover:bg-[#C5A059] hover:text-white'
            }`}
            title="Add to Bag"
            aria-label="Add to Bag"
          >
            {isAdded ? (
              <Check className="w-4 h-4" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
