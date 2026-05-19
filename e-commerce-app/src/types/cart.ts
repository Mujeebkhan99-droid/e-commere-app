import { IProduct } from "./product";

// Single cart item entity definition
export interface ICartItem extends IProduct {
  quantity: number;
}

// Global cart context/state structural blueprint
export interface ICartState {
  cart: ICartItem[];
  addToCart: (product: IProduct) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}