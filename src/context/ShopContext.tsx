import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, WishlistItem, FilterState, ViewMode, Order, CustomerOrderInfo } from '../types';
import { PRODUCTS_DATA } from '../data/products';
import confetti from 'canvas-confetti';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  products: Product[];
  currentView: ViewMode;
  setCurrentView: (view: ViewMode) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedSize?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartShipping: number;
  cartTotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  
  // Promo code
  promoCode: string;
  promoDiscountPercentage: number;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;

  // Wishlist
  wishlist: WishlistItem[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Search and Filters
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredProducts: Product[];
  
  // Orders
  lastOrder: Order | null;
  orders: Order[];
  placeOrder: (customer: CustomerOrderInfo, paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking') => Promise<Order>;

  // Navigation helpers
  navigateToShop: (category?: string, gender?: string) => void;
  navigateToProduct: (product: Product) => void;

  // Toast
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const initialFilters: FilterState = {
  searchQuery: '',
  category: 'all',
  gender: 'all',
  sortBy: 'featured',
  priceRange: [0, 5000],
  inStockOnly: false,
  antiTarnishOnly: false,
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS_DATA);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscountPercentage, setPromoDiscountPercentage] = useState<number>(0);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Local storage state initialization
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('jb_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('jb_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('jb_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastOrder, setLastOrder] = useState<Order | null>(() => {
    try {
      const saved = localStorage.getItem('jb_last_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // Sync with Local Storage
  useEffect(() => {
    localStorage.setItem('jb_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('jb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('jb_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (lastOrder) {
      localStorage.setItem('jb_last_order', JSON.stringify(lastOrder));
    }
  }, [lastOrder]);

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProduct]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, selectedSize?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize }];
      }
    });
    showToast(`Added "${product.name}" to your bag!`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from bag', 'info');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.product.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist`, 'info');
        return prev.filter((item) => item.product.id !== product.id);
      } else {
        showToast(`Saved to your Wishlist ❤️`, 'success');
        return [...prev, { product, addedAt: new Date().toISOString() }];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.product.id === productId);
  };

  // Calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const cartDiscount = Math.round(cartSubtotal * (promoDiscountPercentage / 100));
  const cartShipping = cartSubtotal > 999 || cartSubtotal === 0 ? 0 : 79;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartShipping);

  // Promo code
  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'ELEGANCE10' || clean === 'JB10' || clean === 'WELCOME10') {
      setPromoCode(clean);
      setPromoDiscountPercentage(10);
      showToast('Promo Code Applied: 10% Extra Discount!', 'success');
      return { success: true, message: '10% discount applied successfully!' };
    } else if (clean === 'ROYAL20' && cartSubtotal >= 2500) {
      setPromoCode(clean);
      setPromoDiscountPercentage(20);
      showToast('VIP Promo Code Applied: 20% Off!', 'success');
      return { success: true, message: 'VIP 20% discount applied!' };
    } else {
      showToast('Invalid or expired coupon code. Try ELEGANCE10', 'error');
      return { success: false, message: 'Invalid coupon code. Try "ELEGANCE10".' };
    }
  };

  const removePromoCode = () => {
    setPromoCode('');
    setPromoDiscountPercentage(0);
    showToast('Promo code removed', 'info');
  };

  // Filtering
  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const filteredProducts = products.filter((product) => {
    // Search
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchTag = product.tags.some((t) => t.toLowerCase().includes(q));
      const matchCat = product.categoryName.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchTag && !matchCat) return false;
    }

    // Category
    if (filters.category !== 'all') {
      if (filters.category === 'new-arrivals') {
        if (!product.isNew) return false;
      } else if (product.category !== filters.category) {
        return false;
      }
    }

    // Gender
    if (filters.gender !== 'all') {
      if (product.gender !== filters.gender && product.gender !== 'unisex') {
        return false;
      }
    }

    // Price
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
      return false;
    }

    // In Stock
    if (filters.inStockOnly && !product.inStock) {
      return false;
    }

    // Anti-tarnish
    if (filters.antiTarnishOnly && !product.specifications.antiTarnish) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case 'featured':
      default:
        return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    }
  });

  // Navigation helpers
  const navigateToShop = (category?: string, gender?: string) => {
    setFilters((prev) => ({
      ...prev,
      category: category || 'all',
      gender: gender || 'all',
      searchQuery: '',
    }));
    setCurrentView('shop');
  };

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  // Place order
  const placeOrder = async (customer: CustomerOrderInfo, paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking'): Promise<Order> => {
    const orderId = 'JB-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customer,
      items: [...cart],
      subtotal: cartSubtotal,
      discount: cartDiscount,
      shipping: cartShipping,
      total: cartTotal,
      paymentMethod,
      status: 'Confirmed',
      promoCode: promoCode || undefined,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    clearCart();
    setPromoCode('');
    setPromoDiscountPercentage(0);
    setCurrentView('order-success');

    // Confetti celebration
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#D4AF37', '#DFBE76', '#FAF7F2', '#1A1A1A'],
      });
    } catch {
      // safe fallback
    }

    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        currentView,
        setCurrentView,
        selectedProduct,
        setSelectedProduct,
        quickViewProduct,
        setQuickViewProduct,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartShipping,
        cartTotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        promoCode,
        promoDiscountPercentage,
        applyPromoCode,
        removePromoCode,
        wishlist,
        toggleWishlist,
        isInWishlist,
        filters,
        setFilters,
        resetFilters,
        filteredProducts,
        lastOrder,
        orders,
        placeOrder,
        navigateToShop,
        navigateToProduct,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
