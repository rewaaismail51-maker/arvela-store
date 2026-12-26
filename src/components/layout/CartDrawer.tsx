"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { getProductById } from "@/data/queries";
import { getConflictSummary } from "@/domain/engines/conflict-checker";
import type { CartItem, Product } from "@/domain/types/skincare";
import { useStore } from "@/store/useStore";
import { cn, formatPrice } from "@/lib/utils";

interface ResolvedCartEntry {
  readonly item: CartItem;
  readonly product: Product;
}

export function CartDrawer() {
  const isCartOpen = useStore((s) => s.isCartOpen);
  const closeCart = useStore((s) => s.closeCart);
  const cart = useStore((s) => s.cart);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const clearCart = useStore((s) => s.clearCart);

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [checkedOut, setCheckedOut] = useState(false);

  // إغلاق السلة بزر Escape لدعم إمكانية الوصول (Accessibility)
  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  const entries = useMemo<ResolvedCartEntry[]>(() => {
    const resolved: ResolvedCartEntry[] = [];
    for (const item of cart) {
      const product = getProductById(item.productId);
      if (product) resolved.push({ item, product });
    }
    return resolved;
  }, [cart]);

  const conflictSummary = useMemo(
    () => getConflictSummary(entries.map((entry) => entry.product)),
    [entries]
  );

  const subtotal = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.product.price * entry.item.quantity, 0),
    [entries]
  );

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      clearCart();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      {/* الخلفية المعتمة */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={() => {
          setCheckedOut(false);
          closeCart();
        }}
        className="absolute inset-0 bg-espresso/40 backdrop-blur-[2px]"
      />

      {/* جسم الدرج */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream text-espresso shadow-2xl">
        {/* رأس السلة */}
        <div className="flex items-center justify-between border-b border-sand px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-espresso" strokeWidth={1.6} />
            <h2 className="font-serif text-2xl font-normal tracking-wide">Your Ritual Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckedOut(false);
              closeCart();
            }}
            aria-label="Close bag"
            className="rounded-full p-2 text-taupe transition hover:bg-beige hover:text-espresso"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* المحتوى */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-olive" strokeWidth={1.3} />
              <h3 className="mt-4 font-serif text-3xl">Thank you</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-taupe">
                Your demo order has been placed safely. No real payment was charged.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  closeCart();
                }}
                className="mt-6 rounded-full bg-espresso px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
              >
                Continue Exploring
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl text-espresso">Your bag is currently empty</p>
              <p className="mt-2 max-w-xs text-sm text-taupe">
                Discover our essentials or let our Smart Routine Builder craft your morning and evening ritual.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/products"
                  onClick={closeCart}
                  className="rounded-full bg-espresso px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-cream transition hover:bg-espresso/90"
                >
                  Shop Collection
                </Link>
                <Link
                  href="/routine-builder"
                  onClick={closeCart}
                  className="rounded-full border border-espresso/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-espresso transition hover:bg-beige"
                >
                  Build Routine
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* تنبيهات تعارض المكونات الذكية */}
              {conflictSummary.total > 0 ? (
                <div className="space-y-3 rounded-2xl border border-terracotta/30 bg-[#F7EBE6] p-4">
                  <div className="flex items-center gap-2 text-terracotta">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Ingredient Check · {conflictSummary.total}{" "}
                      {conflictSummary.total === 1 ? "Note" : "Notes"}
                    </p>
                  </div>
                  {conflictSummary.conflicts.map((conflict) => (
                    <div
                      key={conflict.ruleId}
                      className="rounded-xl bg-white/75 p-3 text-xs leading-relaxed"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-espresso">{conflict.title}</span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                            conflict.severity === "high"
                              ? "bg-terracotta/15 text-terracotta"
                              : "bg-olive/15 text-olive"
                          )}
                        >
                          {conflict.severity === "high" ? "Separate" : "AM / PM Tip"}
                        </span>
                      </div>
                      <p className="mt-1 text-taupe">
                        <span className="font-medium text-espresso">
                          {conflict.productNames[0]}
                        </span>{" "}
                        +{" "}
                        <span className="font-medium text-espresso">
                          {conflict.productNames[1]}
                        </span>
                      </p>
                      <p className="mt-1.5 text-espresso/85">{conflict.resolution}</p>
                    </div>
                  ))}
                </div>
              ) : entries.length >= 2 ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-olive/25 bg-olive/10 px-4 py-3 text-xs text-olive">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Routine harmony verified — no active ingredient conflicts detected.</span>
                </div>
              ) : null}

              {/* قائمة المنتجات */}
              <ul className="divide-y divide-sand/70">
                {entries.map(({ item, product }) => {
                  const showFallback = Boolean(failedImages[product.id]);
                  return (
                    <li key={product.id} className="flex gap-4 py-4">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeCart}
                        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-beige"
                      >
                        {!showFallback ? (
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="80px"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                            }
                            className="arvela-photo object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center font-serif text-2xl text-taupe/70">
                            A
                          </div>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={closeCart}
                              className="font-serif text-lg leading-snug text-espresso hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-taupe">{product.volumeMl} ml</p>
                          </div>
                          <span className="text-sm font-medium text-espresso">
                            {formatPrice(product.price * item.quantity)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-sand bg-beige/40">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              onClick={() => updateQuantity(product.id, item.quantity - 1)}
                              className="px-2.5 py-1 text-espresso/80 hover:text-espresso"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              onClick={() => updateQuantity(product.id, item.quantity + 1)}
                              className="px-2.5 py-1 text-espresso/80 hover:text-espresso"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => removeFromCart(product.id)}
                            className="p-1.5 text-taupe transition hover:text-terracotta"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* الملخص وزر الإتمام */}
        {entries.length > 0 && !checkedOut && (
          <div className="border-t border-sand bg-beige/40 px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-taupe">Subtotal</span>
              <span className="font-serif text-2xl font-normal text-espresso">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-taupe">
              Complimentary shipping on rituals over $85.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full rounded-full bg-espresso py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-cream transition hover:bg-espresso/90"
            >
              Checkout (Demo)
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}