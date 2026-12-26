"use client";

import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { INGREDIENTS_MAP } from "@/data/ingredients";
import type { Product } from "@/domain/types/skincare";
import { useStore } from "@/store/useStore";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);

  const isSaved = wishlist.includes(product.id);
  const activeLabels = product.keyIngredients
    .slice(0, 2)
    .map((id) => INGREDIENTS_MAP[id].shortLabel)
    .join(" · ");

  return (
    <article className="group flex flex-col">
      {/* إطار الصورة الموحد بنسبة 4:5 */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <EditorialImage
            src={product.image}
            alt={product.imageAlt}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            fallbackLabel="A"
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* شارة المنتج */}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-espresso backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* زر المفضلة */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/85 text-espresso backdrop-blur-sm transition hover:scale-105"
        >
          <Heart
            className={cn("h-4 w-4", isSaved && "fill-espresso")}
            strokeWidth={1.6}
          />
        </button>

        {/* زر إضافة سريع للسلة */}
        <button
          type="button"
          onClick={() => addToCart(product.id, 1)}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 rounded-full bg-espresso/90 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition hover:bg-espresso md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add to Bag · {formatPrice(product.price)}
        </button>
      </div>

      {/* تفاصيل المنتج */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="font-serif text-xl leading-snug text-espresso transition hover:opacity-75"
            >
              {product.name}
            </Link>
            <span className="text-sm font-medium text-espresso">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="mt-1 text-xs text-taupe">{activeLabels}</p>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs text-taupe">
          <span>{product.volumeMl} ml</span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-3 w-3 fill-olive text-olive" />
            {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}