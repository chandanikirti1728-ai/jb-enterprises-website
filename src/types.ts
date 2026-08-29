export type CategoryType = 
  | 'earrings'
  | 'necklaces'
  | 'rings'
  | 'bracelets'
  | 'bangles'
  | 'jewellery-sets'
  | 'mens-jewellery'
  | 'new-arrivals';

export type GenderType = 'women' | 'men' | 'unisex';

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  category: CategoryType;
  categoryName: string;
  gender: GenderType;
  images: string[];
  description: string;
  shortDescription: string;
  highlights: string[];
  specifications: {
    material: string;
    plating: string;
    stoneType: string;
    closureType?: string;
    weight: string;
    dimensions?: string;
    careInstructions: string;
    skinFriendly: boolean;
    antiTarnish: boolean;
  };
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  isTrending?: boolean;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface CategoryInfo {
  id: CategoryType;
  name: string;
  description: string;
  image: string;
  itemCount: number;
  gender: GenderType;
  badge?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  productName?: string;
  avatarBg?: string;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  gender: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  priceRange: [number, number];
  inStockOnly: boolean;
  antiTarnishOnly: boolean;
}

export interface CustomerOrderInfo {
  name: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

export interface Order {
  id: string;
  date: string;
  customer: CustomerOrderInfo;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking';
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  promoCode?: string;
}

export type ViewMode = 
  | 'home'
  | 'shop'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'about'
  | 'contact'
  | 'wishlist'
  | 'order-success';
