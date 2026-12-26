"use client";

import Link from "next/link";
import { UI_COPY } from "@/lib/i18n";
import { useLocale } from "@/store/useLocale";
import { cn } from "@/lib/utils";

export function Footer() {
  const locale = useLocale((s) => s.locale);
  const t = UI_COPY[locale].footer;

  return (
    <footer className="border-t border-sand bg-cream text-espresso">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <p
            className={cn(
              "font-serif text-3xl",
              locale === "en" && "uppercase tracking-[0.22em]"
            )}
          >
            {locale === "ar" ? "أرفيلا" : "Arvela"}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe">{t.tagline}</p>
        </div>

        <div className="md:col-span-3">
          <h3
            className={cn(
              "text-xs font-semibold text-espresso",
              locale === "en" && "uppercase tracking-[0.18em]"
            )}
          >
            {t.explore}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-taupe">
            <li>
              <Link href="/products" className="transition hover:text-espresso">
                {t.allEssentials}
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=serum"
                className="transition hover:text-espresso"
              >
                {t.serums}
              </Link>
            </li>
            <li>
              <Link href="/routine-builder" className="transition hover:text-espresso">
                {t.builder}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3
            className={cn(
              "text-xs font-semibold text-espresso",
              locale === "en" && "uppercase tracking-[0.18em]"
            )}
          >
            {t.safetyTitle}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-taupe">{t.safetyBody}</p>
        </div>
      </div>

      <div className="border-t border-sand/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-taupe sm:flex-row lg:px-10">
          <p>
            © {new Date().getFullYear()} {t.rights}
          </p>
          <p className={cn(locale === "en" && "uppercase tracking-[0.16em]")}>
            {t.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}