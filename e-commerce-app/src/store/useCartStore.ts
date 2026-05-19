import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { IProduct } from "@/types/product";

interface CartItem extends IProduct {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (product: IProduct) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      
      // 1. Add Item to Cart Logic
      addToCart: (product) => set((state) => {
        const existing = state.cart.find((item) => item._id === product._id);
        if (existing) {
          return {
            cart: state.cart.map((item) =>
              item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }),
      
      // 2. Remove Item from Cart Logic
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter((item) => item._id !== productId),
      })),
      
      // 3. Dynamic Quantity Control Logic
      updateQuantity: (productId, quantity) => set((state) => ({
        cart: state.cart.map((item) =>
          item._id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
        ),
      })),
      
      // 4. Reset Cart after Checkout
      clearCart: () => set({ cart: [] }),
      
      // 5. Automatic Pricing Matrix Calculator
      getTotalPrice: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: "shopping-cart-storage", // LocalStorage custom key identifier
      storage: createJSONStorage(() => (typeof window !== "undefined" ? window.localStorage : undefined as any)),
    }
  )
);