"use client";

import { create } from "zustand";
import { getProductById } from "@/data/queries";
import { CartStorageSchema, WishlistStorageSchema } from "@/domain/schemas/validation";
import type { CartItem } from "@/domain/types/skincare";

const CART_STORAGE_KEY = "arvela_cart_v1";
const WISHLIST_STORAGE_KEY = "arvela_wishlist_v1";
const MAX_ITEM_QTY = 10;

function safeSave(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // تجاهل أخطاء امتلاء الذاكرة أو وضع التصفح الخفي
  }
}

function safeLoadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsedJson: unknown = JSON.parse(raw);
    const validated = CartStorageSchema.safeParse(parsedJson);
    if (!validated.success) return [];

    // التحقق من أن كل منتج ما زال موجوداً فعلاً في الكتالوج
    return validated.data.filter((item) => getProductById(item.productId) !== undefined);
  } catch {
    return [];
  }
}

function safeLoadWishlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsedJson: unknown = JSON.parse(raw);
    const validated = WishlistStorageSchema.safeParse(parsedJson);
    if (!validated.success) return [];

    return validated.data.filter((id) => getProductById(id) !== undefined);
  } catch {
    return [];
  }
}

interface StoreState {
  cart: readonly CartItem[];
  wishlist: readonly string[];
  isCartOpen: boolean;
  hasHydrated: boolean;

  hydrate: () => void;
  openCart: () => void;
  closeCart: () => void;

  addToCart: (productId: string, quantity?: number) => void;
  addMultipleToCart: (productIds: readonly string[]) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],
  isCartOpen: false,
  hasHydrated: false,

  hydrate: () => {
    if (get().hasHydrated) return;
    set({
      cart: safeLoadCart(),
      wishlist: safeLoadWishlist(),
      hasHydrated: true,
    });
  },

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),

  addToCart: (productId, quantity = 1) => {
    if (!getProductById(productId)) return;
    const safeDelta = Math.max(1, Math.min(MAX_ITEM_QTY, Math.floor(quantity)));
    const current = get().cart;
    const existing = current.find((item) => item.productId === productId);

    const nextCart: CartItem[] = existing
      ? current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(MAX_ITEM_QTY, item.quantity + safeDelta) }
            : item
        )
      : [...current, { productId, quantity: safeDelta }];

    safeSave(CART_STORAGE_KEY, nextCart);
    set({ cart: nextCart, isCartOpen: true });
  },

  addMultipleToCart: (productIds) => {
    const uniqueIds = Array.from(new Set(productIds)).filter(
      (id) => getProductById(id) !== undefined
    );
    if (uniqueIds.length === 0) return;

    const nextMap = new Map<string, number>();
    for (const item of get().cart) {
      nextMap.set(item.productId, item.quantity);
    }

    for (const id of uniqueIds) {
      const existingQty = nextMap.get(id) ?? 0;
      nextMap.set(id, Math.min(MAX_ITEM_QTY, existingQty + 1));
    }

    const nextCart: CartItem[] = Array.from(nextMap.entries()).map(
      ([productId, quantity]) => ({ productId, quantity })
    );

    safeSave(CART_STORAGE_KEY, nextCart);
    set({ cart: nextCart, isCartOpen: true });
  },

  updateQuantity: (productId, quantity) => {
    const clamped = Math.floor(quantity);
    const nextCart =
      clamped <= 0
        ? get().cart.filter((item) => item.productId !== productId)
        : get().cart.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(MAX_ITEM_QTY, clamped) }
              : item
          );

    safeSave(CART_STORAGE_KEY, nextCart);
    set({ cart: nextCart });
  },

  removeFromCart: (productId) => {
    const nextCart = get().cart.filter((item) => item.productId !== productId);
    safeSave(CART_STORAGE_KEY, nextCart);
    set({ cart: nextCart });
  },

  clearCart: () => {
    safeSave(CART_STORAGE_KEY, []);
    set({ cart: [] });
  },

  toggleWishlist: (productId) => {
    if (!getProductById(productId)) return;
    const current = get().wishlist;
    const exists = current.includes(productId);
    const nextWishlist = exists
      ? current.filter((id) => id !== productId)
      : [...current, productId];

    safeSave(WISHLIST_STORAGE_KEY, nextWishlist);
    set({ wishlist: nextWishlist });
  },
}));