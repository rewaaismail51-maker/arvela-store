"use client";

import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";
import { cn, formatPrice } from "@/lib/utils";

interface ProductActionsProps {
  productId: string;
  productName: string;
  price: number;
}

export function ProductActions({ productId, productName, price }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);

  const isSaved = wishlist.includes(productId);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* عداد الكمية */}
      <div className="inline-flex h-12 items-center justify-between rounded-full border border-sand bg-cream px-2 sm:w-32">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="p-2 text-espresso/80 hover:text-espresso"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="text-sm font-medium">{quantity}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity((q) => Math.min(10, q + 1))}
          className="p-2 text-espresso/80 hover:text-espresso"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* زر الإضافة للسلة */}
      <button
        type="button"
        onClick={() => addToCart(productId, quantity)}
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-8 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
      >
        <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
        Add to Bag · {formatPrice(price * quantity)}
      </button>

      {/* زر المفضلة */}
      <button
        type="button"
        onClick={() => toggleWishlist(productId)}
        aria-label={
          isSaved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`
        }
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sand bg-cream text-espresso transition hover:bg-beige"
      >
        <Heart className={cn("h-4 w-4", isSaved && "fill-espresso")} strokeWidth={1.6} />
      </button>
    </div>
  );
}