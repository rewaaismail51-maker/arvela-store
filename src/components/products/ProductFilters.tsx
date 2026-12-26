"use client";

import { useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  SKIN_CONCERNS,
  SKIN_TYPES,
  SORT_OPTIONS,
} from "@/domain/types/skincare";
import { cn, formatLabel } from "@/lib/utils";

const SORT_LABELS: Record<(typeof SORT_OPTIONS)[number], string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "rating-desc": "Highest Rated",
};

export function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);

  const activeCategory = searchParams.get("category") ?? "";
  const activeConcern = searchParams.get("concern") ?? "";
  const activeSkinType = searchParams.get("skinType") ?? "";
  const activeSort = searchParams.get("sort") ?? "featured";
  const activeQuery = searchParams.get("q") ?? "";

  const hasFilters = Boolean(
    activeCategory || activeConcern || activeSkinType || activeQuery || activeSort !== "featured"
  );

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (!value || (key === "sort" && value === "featured")) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    const qs = next.toString();
    router.push(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = inputRef.current?.value ?? "";
    updateParam("q", raw.trim().slice(0, 60));
  };

  const clearAll = () => {
    if (inputRef.current) inputRef.current.value = "";
    router.push("/products", { scroll: false });
  };

  return (
    <div className="space-y-5 rounded-2xl border border-sand bg-cream p-5 sm:p-6">
      {/* أزرار الفئات (Categories) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => updateParam("category", "")}
          className={cn(
            "rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition",
            !activeCategory
              ? "bg-espresso text-cream"
              : "border border-sand bg-beige/40 text-espresso hover:bg-beige"
          )}
        >
          All
        </button>
        {PRODUCT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() =>
              updateParam("category", activeCategory === category ? "" : category)
            }
            className={cn(
              "rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition",
              activeCategory === category
                ? "bg-espresso text-cream"
                : "border border-sand bg-beige/40 text-espresso hover:bg-beige"
            )}
          >
            {formatLabel(category)}
          </button>
        ))}
      </div>

      {/* البحث + القوائم المنسدلة */}
      <div className="grid gap-3 md:grid-cols-12">
        <form onSubmit={handleSearchSubmit} className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
          <input
            ref={inputRef}
            key={activeQuery}
            type="search"
            defaultValue={activeQuery}
            maxLength={60}
            placeholder="Search ingredient or product (e.g. Retinol)..."
            aria-label="Search products"
            className="w-full rounded-full border border-sand bg-beige/40 py-2.5 pl-10 pr-4 text-sm text-espresso placeholder:text-taupe/70 focus:border-espresso focus:outline-none"
          />
        </form>

        <select
          aria-label="Filter by skin concern"
          value={activeConcern}
          onChange={(e) => updateParam("concern", e.target.value)}
          className="rounded-full border border-sand bg-beige/40 px-4 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none md:col-span-2"
        >
          <option value="">All Concerns</option>
          {SKIN_CONCERNS.map((concern) => (
            <option key={concern} value={concern}>
              {formatLabel(concern)}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by skin type"
          value={activeSkinType}
          onChange={(e) => updateParam("skinType", e.target.value)}
          className="rounded-full border border-sand bg-beige/40 px-4 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none md:col-span-2"
        >
          <option value="">All Skin Types</option>
          {SKIN_TYPES.map((type) => (
            <option key={type} value={type}>
              {formatLabel(type)}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort products"
          value={activeSort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="rounded-full border border-sand bg-beige/40 px-4 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none md:col-span-3"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {SORT_LABELS[option]}
            </option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-taupe underline underline-offset-4 hover:text-espresso"
          >
            <X className="h-3.5 w-3.5" />
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}