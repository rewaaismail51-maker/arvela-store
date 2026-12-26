import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductFilters } from "@/components/products/ProductFilters";
import { getFilteredProducts } from "@/data/queries";

export const metadata: Metadata = {
  title: "Shop All Formulations",
  description:
    "Explore Arvela cleansers, serums, moisturizers, and mineral SPF. Filter by skin type, concern, or active ingredient.",
};

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const rawParams = await searchParams;
  const { products } = getFilteredProducts(rawParams);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10 lg:pt-32">
      {/* ترويسة الكتالوج */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-taupe">
            The Collection
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-espresso">
            Skincare Essentials
          </h1>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-taupe">
          {products.length} {products.length === 1 ? "Formulation" : "Formulations"}
        </p>
      </div>

      {/* شريط الفلترة */}
      <Suspense fallback={<div className="h-28 rounded-2xl bg-cream/60" />}>
        <ProductFilters />
      </Suspense>

      {/* شبكة المنتجات */}
      {products.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-sand bg-cream p-12 text-center">
          <h2 className="font-serif text-3xl text-espresso">No matching formulations</h2>
          <p className="mt-2 text-sm text-taupe">
            Try clearing one of your filters or searching for another active ingredient.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-full bg-espresso px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-cream transition hover:bg-espresso/90"
          >
            Reset Collection
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}