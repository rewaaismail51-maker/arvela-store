"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { getProductById } from "@/data/queries";
import { getConflictSummary } from "@/domain/engines/conflict-checker";
import type { Product } from "@/domain/types/skincare";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/products", label: "Shop" },
  { href: "/routine-builder", label: "Routine Builder" },
  { href: "/#stories", label: "Journal" },
  { href: "/#philosophy", label: "About" },
] as const;

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cart = useStore((s) => s.cart);
  const openCart = useStore((s) => s.openCart);
  const hydrate = useStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const hasConflict = useMemo(() => {
    const products: Product[] = [];
    for (const item of cart) {
      const product = getProductById(item.productId);
      if (product) products.push(product);
    }
    return getConflictSummary(products).total > 0;
  }, [cart]);

  const useLightText = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        useLightText
          ? "bg-transparent py-6 text-white"
          : "border-b border-sand/70 bg-beige/90 py-4 text-espresso backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* شعار Arvela */}
        <Link
          href="/"
          className="font-serif text-2xl font-normal uppercase tracking-[0.22em] transition-opacity hover:opacity-80 sm:text-[26px]"
        >
          Arvela
        </Link>

        {/* روابط سطح المكتب بنمط النقاط */}
        <nav aria-label="Main navigation" className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((link, index) => (
            <div key={link.href} className="flex items-center gap-5">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1 w-1 rounded-full",
                    useLightText ? "bg-white/60" : "bg-taupe/50"
                  )}
                />
              )}
              <Link
                href={link.href}
                className={cn(
                  "text-xs font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-70",
                  pathname === link.href && "underline underline-offset-8"
                )}
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        {/* زر السلة الدائري + زر الموبايل */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={
              hasConflict
                ? `Open shopping bag, ${totalItems} items, ingredient note available`
                : `Open shopping bag, ${totalItems} items`
            }
            title={hasConflict ? "Ingredient conflict note inside bag" : "Open bag"}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cream text-espresso shadow-sm transition hover:scale-105"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
            {totalItems > 0 && (
              <span
                className={cn(
                  "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-medium text-cream ring-2 ring-cream transition-colors",
                  hasConflict ? "bg-terracotta" : "bg-espresso"
                )}
              >
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-sand/60 bg-beige px-6 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium uppercase tracking-[0.18em] text-espresso"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}