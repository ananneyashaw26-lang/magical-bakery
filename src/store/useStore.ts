import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  badge?: string;
  emoji: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface WishlistItem extends Product {}

interface StoreState {
  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Loading
  isLoading: boolean;
  loadingProgress: number;
  setIsLoading: (loading: boolean) => void;
  setLoadingProgress: (progress: number) => void;

  // Category Transition
  isTransitioning: boolean;
  transitionCategory: string;
  triggerTransition: (category: string, callback?: () => void) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;

  // Wishlist
  wishlist: WishlistItem[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Cart Drawer
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  // Mobile Menu
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  // Theme
  darkMode: true,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

  // Loading
  isLoading: true,
  loadingProgress: 0,
  setIsLoading: (loading) => set({ isLoading: loading }),
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),

  // Category Transition
  isTransitioning: false,
  transitionCategory: '',
  triggerTransition: (category, callback) => {
    set({ isTransitioning: true, transitionCategory: category });
    setTimeout(() => {
      if (callback) callback();
      setTimeout(() => {
        set({ isTransitioning: false });
      }, 800); // Fade out transition screen
    }, 1500); // Waving screen duration
  },

  // Cart
  cart: [],
  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find((item) => item.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart:
        quantity <= 0
          ? state.cart.filter((item) => item.id !== productId)
          : state.cart.map((item) =>
              item.id === productId ? { ...item, quantity } : item
            ),
    })),
  clearCart: () => set({ cart: [] }),
  cartTotal: () =>
    get().cart.reduce((total, item) => total + item.price * item.quantity, 0),
  cartCount: () =>
    get().cart.reduce((count, item) => count + item.quantity, 0),

  // Wishlist
  wishlist: [],
  addToWishlist: (product) =>
    set((state) => ({
      wishlist: [...state.wishlist, product],
    })),
  removeFromWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.filter((item) => item.id !== productId),
    })),
  isInWishlist: (productId) =>
    get().wishlist.some((item) => item.id === productId),

  // Cart Drawer
  isCartOpen: false,
  setCartOpen: (open) => set({ isCartOpen: open }),

  // Mobile Menu
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),

  // Search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  isSearchOpen: false,
  setSearchOpen: (open) => set({ isSearchOpen: open }),
}));
