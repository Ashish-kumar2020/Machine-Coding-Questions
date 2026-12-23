
import { create } from "zustand";

export type CartItem = {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  quantity: number;
};

type CartProduct = Omit<CartItem, "quantity">;

type CartStore = {
  cartItems: CartItem[];

  addToCart: (product: CartProduct) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (
    id: number,
    action: "increment" | "decrement"
  ) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>((set) => ({
  cartItems: [],

  // Add product to cart
  addToCart: (product) =>
    set((state) => {
      const existingProduct = state.cartItems.find(
        (item) => item.id === product.id
      );
     

      if (existingProduct) {
        return {
          cartItems: state.cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
     

      return {
        cartItems: [
          ...state.cartItems,
          { ...product, quantity: 1 },
        ],
      };
    }),

  // Remove product from cart
  removeFromCart: (id) =>
    set((state) => ({
      cartItems: state.cartItems.filter(
        (item) => item.id !== id
      ),
    })),

  // Increment or decrement quantity
  updateQuantity: (id, action) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                action === "increment"
                  ? item.quantity + 1
                  : Math.max(1, item.quantity - 1),
            }
          : item
      ),
    })),

  // Clear entire cart
  clearCart: () => set({ cartItems: [] }),
}));
