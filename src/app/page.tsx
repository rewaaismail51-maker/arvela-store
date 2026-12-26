import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles, Star } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { getFeaturedProducts } from "@/data/queries";

const EDITORIAL_STORIES = [
  {
    id: "story-1",
    eyebrow: "The Secret to Radiant Skin",
    title: "Everyday Skin Intelligence",
    image: "/images/story-1.webp",
    fallback: "from-[#B5977D] via-[#9C7F66] to-[#6B5442]",
    href: "/routine-builder",
  },
  {
    id: "story-2",
    eyebrow: "Calm · Repair · Protect",
    title: "Perfectly Cared For",
    image: "/images/story-2.webp",
    fallback: "from-[#A98B72] via-[#8F7159] to-[#5E4939]",
    href: "/products?category=moisturizer",
  },
  {
    id: "story-3",
    eyebrow: "Botanical Actives",
    title: "Radiance in Every Drop",
    image: "/images/story-3.webp",
    fallback: "from-[#C8B8A2] via-[#AC987F] to-[#7D6C58]",
    href: "/products?category=serum",
  },
  {
    id: "story-4",
    eyebrow: "Ritual Architecture",
    title: "Your Journey to Healthy",
    image: "/images/story-4.webp",
    fallback: "from-[#4F4D34] via-[#3B3926] to-[#232117]",
    href: "/routine-builder",
  },
] as const;

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  return (
    <div className="bg-beige">
      {/* 1. قسم الـ Hero بستايل Quiet Luxury */}
      <section className="relative flex min-h-[92vh] w-full items-end overflow-hidden">
     <EditorialImage
          src="/images/hero.webp"
          alt="Arvela luxury botanical serum editorial campaign"
          sizes="100vw"
          priority
          objectPosition="center 15%"
          fallbackClassName="from-[#9D8268] via-[#7A614A] to-[#413226]"
        />

        {/* تدرج ناعم لضمان وضوح النص الأبيض فوق أي صورة */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/70 via-[#1E1B18]/20 to-[#1E1B18]/35" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pb-14 pt-32 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-20">
          {/* العنوان الضخم + بطاقة التقييم الزجاجية */}
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl font-light uppercase leading-[0.95] tracking-[0.02em] text-white sm:text-7xl lg:text-[88px]">
              Luxury,
              <br />
              Made For
              <br />
              Skin.
            </h1>

            {/* بطاقة التقييم الزجاجية المستوحاة من التصميم */}
            <Link
              href="/products"
              className="mt-8 inline-flex flex-col gap-2 rounded-2xl border border-white/25 bg-white/15 px-5 py-4 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <div className="flex items-center -space-x-2">
                {["A", "M", "S", "L"].map((initial) => (
                  <span
                    key={initial}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-[#C7AE95]/90 font-serif text-xs text-espresso"
                  >
                    {initial}
                  </span>
                ))}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs tracking-wide text-white/95">
                <Star className="h-3.5 w-3.5 fill-white text-white" />
                <span className="font-medium">4.9/5</span>
                <span className="text-white/80">Happy users</span>
              </div>
            </Link>
          </div>

          {/* الوصف المختصر وأزرار الدعوة للإجراء */}
        {/* الوصف المختصر وأزرار الدعوة للإجراء */}
          <div className="max-w-lg lg:text-right">
            <p className="text-sm font-light leading-relaxed text-white/90 sm:text-base">
              Thoughtfully crafted skincare for skin that feels as beautiful as it looks —
              guided by intelligent ingredient harmony.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 lg:flex-nowrap lg:justify-end">
              <Link
                href="/products"
                className="whitespace-nowrap rounded-full bg-espresso px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
              >
                Shop the Collection
              </Link>
              <Link
                href="/routine-builder"
                className="whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Build Routine
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. شريط القصص العمودية (بستايل Arvela Stories) */}
      <section id="stories" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-taupe">
              The Arvela Journal
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light text-espresso sm:text-5xl">
              Everyday Skin Intelligence
            </h2>
          </div>
          <Link
            href="/routine-builder"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-espresso underline underline-offset-8 transition hover:opacity-70"
          >
            Discover your ritual
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EDITORIAL_STORIES.map((story) => (
            <Link
              key={story.id}
              href={story.href}
              className="group relative aspect-[9/14] overflow-hidden rounded-2xl bg-cream"
            >
              <EditorialImage
                src={story.image}
                alt={story.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                fallbackClassName={story.fallback}
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/75 via-[#1E1B18]/15 to-transparent" />
              <div className="absolute inset-x-0 top-0 p-4">
                <div className="h-0.5 w-full rounded-full bg-white/30">
                  <div className="h-full w-1/2 rounded-full bg-white/90 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">
                  {story.eyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-light leading-tight">
                  {story.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. المنتجات المميزة */}
      <section className="border-y border-sand/80 bg-cream/60">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-taupe">
                Curated Essentials
              </p>
              <h2 className="mt-2 font-serif text-4xl font-light text-espresso sm:text-5xl">
                Most-Loved Formulations
              </h2>
            </div>
            <Link
              href="/products"
              className="rounded-full border border-espresso/25 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-espresso transition hover:bg-espresso hover:text-cream"
            >
              View All Essentials
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. قسم فلسفة المتجر + الميزة التنافسية الفريدة */}
      <section id="philosophy" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid overflow-hidden rounded-3xl border border-sand bg-cream lg:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-16">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-olive">
              Skin Safety Architecture
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight text-espresso sm:text-5xl">
              Not sure which actives belong together?
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
              Our Smart Routine Builder designs a morning and evening ritual tailored to
              your exact skin profile — while our live Ingredient Conflict Checker guards
              your bag against pairing harsh actives like Retinol with AHA or BHA.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl bg-beige/60 p-4">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-olive" strokeWidth={1.5} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-espresso">
                    AM / PM Routine Engine
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-taupe">
                    Personalized steps with one-click full ritual add-to-bag.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-beige/60 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-olive" strokeWidth={1.5} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-espresso">
                    Live Conflict Guard
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-taupe">
                    Automatic alerts inside your bag when actives should be separated.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <Link
                href="/routine-builder"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
              >
                Start Smart Routine Builder
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[320px] lg:col-span-5">
            <EditorialImage
              src="/images/routine-banner.jpg"
              alt="Arvela calm botanical skincare ritual"
              sizes="(max-width: 1024px) 100vw, 40vw"
              fallbackLabel="Arvela"
              fallbackClassName="from-[#5C5D3B] via-[#46472D] to-[#2B2B1C]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}