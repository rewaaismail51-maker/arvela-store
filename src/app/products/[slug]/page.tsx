import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Moon, ShieldCheck, Star, Sun } from "lucide-react";
import { ProductActions } from "@/components/products/ProductActions";
import { ProductCard } from "@/components/products/ProductCard";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { INGREDIENTS_MAP } from "@/data/ingredients";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/data/queries";
import { formatLabel, formatPrice } from "@/lib/utils";

interface ProductDetailProps {
  params: Promise<{ slug: string }>;
}

// توليد الصفحات مسبقاً (SSG) لسرعة فائقة عند التحميل
export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

// توليد عنوان ووصف SEO ديناميكي لكل منتج
export async function generateMetadata({ params }: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Arvela`,
      description: product.subtitle,
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 3);
  const slotLabel =
    product.routineSlot === "am"
      ? "Morning (AM)"
      : product.routineSlot === "pm"
        ? "Evening (PM)"
        : "Morning & Evening";

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10 lg:pt-32">
      <Link
        href="/products"
        className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-taupe transition hover:text-espresso"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Collection
      </Link>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* صورة المنتج */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream lg:col-span-6">
          <EditorialImage
            src={product.image}
            alt={product.imageAlt}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            fallbackLabel="A"
          />
          {product.badge && (
            <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso backdrop-blur-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* تفاصيل المنتج */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-taupe">
            {formatLabel(product.category)} · Step {product.routineStepOrder}
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-espresso sm:text-6xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-taupe">{product.subtitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <span className="font-serif text-3xl text-espresso">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-taupe">{product.volumeMl} ml</span>
            <span className="inline-flex items-center gap-1.5 text-sm text-espresso">
              <Star className="h-4 w-4 fill-olive text-olive" />
              {product.rating.toFixed(1)}
              <span className="text-taupe">({product.reviewCount} reviews)</span>
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-espresso/90 sm:text-base">
            {product.description}
          </p>

          {/* وقت الاستخدام */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-cream px-4 py-2 text-xs text-espresso">
              {product.routineSlot === "pm" ? (
                <Moon className="h-3.5 w-3.5 text-olive" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-olive" />
              )}
              {slotLabel}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-cream px-4 py-2 text-xs text-espresso">
              <ShieldCheck className="h-3.5 w-3.5 text-olive" />
              Auto Conflict Checked in Bag
            </span>
          </div>

          {/* أزرار السلة والمفضلة */}
          <div className="mt-8">
            <ProductActions
              productId={product.id}
              productName={product.name}
              price={product.price}
            />
          </div>

          {/* المكونات الفعالة */}
          <div className="mt-10 border-t border-sand pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
              Key Active Ingredients
            </h2>
            <div className="mt-4 space-y-3">
              {product.keyIngredients.map((id) => {
                const ingredient = INGREDIENTS_MAP[id];
                return (
                  <div
                    key={ingredient.id}
                    className="rounded-2xl border border-sand/80 bg-cream p-4"
                  >
                    <p className="font-serif text-xl text-espresso">{ingredient.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-taupe">
                      {ingredient.benefit}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* طريقة الاستخدام + أنواع البشرة */}
          <div className="mt-8 space-y-4 border-t border-sand pt-6 text-sm">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
                How to Use
              </h3>
              <p className="mt-2 leading-relaxed text-taupe">{product.howToUse}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
                Best Suited For
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.skinTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-cream px-3 py-1 text-xs text-taupe"
                  >
                    {formatLabel(type)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* منتجات ذات صلة */}
      {related.length > 0 && (
        <section className="mt-24 border-t border-sand pt-16">
          <h2 className="font-serif text-4xl font-light text-espresso">
            Complete the Ritual
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}