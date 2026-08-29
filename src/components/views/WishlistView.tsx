import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../ProductCard';
import { 
  Heart, 
  ArrowRight, 
  Trash2, 
  ShoppingBag,
  Sparkles
} from 'lucide-react';

export const WishlistView: React.FC = () => {
  const { wishlist, products, clearWishlist, navigateToShop, addToCart, showToast } = useShop();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const handleAddAllToCart = () => {
    wishlistProducts.forEach(p => {
      addToCart(p, 1);
    });
    showToast(`Added ${wishlistProducts.length} items to your shopping bag!`);
  };

  if (wishlistProducts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#FAF7F2] border border-[#E8E0D4] flex items-center justify-center text-rose-400 mx-auto">
          <Heart className="w-10 h-10 opacity-70" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">Your Wishlist is Empty</h2>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
            Save your favorite imitation Kundan necklaces, bridal sets, and men's chains by tapping the heart icon on any design.
          </p>
        </div>
        <button
          onClick={() => navigateToShop()}
          className="py-3 px-8 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
        >
          <span>Explore Jewellery</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E8E0D4] pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-[#8A7550] uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" /> Saved Collection
          </span>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            My Wishlist ({wishlistProducts.length} Items)
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAddAllToCart}
            className="py-2.5 px-4 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-xs transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Move All to Bag</span>
          </button>
          
          <button
            onClick={clearWishlist}
            className="py-2.5 px-3 bg-white hover:bg-rose-50 text-stone-600 hover:text-rose-600 font-bold text-xs rounded-xl border border-[#E8E0D4] flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
};
