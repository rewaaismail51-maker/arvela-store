import { PRODUCTS } from "@/data/products";
import { ProductFilterSchema, SlugSchema } from "@/domain/schemas/validation";
import type { Product, ProductFilterParams } from "@/domain/types/skincare";

type RawSearchParams = Record<string, string | string[] | undefined>;

function getSingleParam(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0];
  return undefined;
}

export function getAllProducts(): readonly Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): readonly Product[] {
  return PRODUCTS.filter((product) => product.isFeatured);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductBySlug(rawSlug: string): Product | undefined {
  const parsed = SlugSchema.safeParse(rawSlug);
  if (!parsed.success) return undefined;

  return PRODUCTS.find((product) => product.slug === parsed.data);
}

export function getRelatedProducts(current: Product, limit = 3): readonly Product[] {
  return PRODUCTS.filter(
    (product) =>
      product.id !== current.id &&
      (product.category === current.category ||
        product.concerns.some((c) => current.concerns.includes(c)))
  ).slice(0, limit);
}

export function parseProductFilters(rawParams: RawSearchParams): ProductFilterParams {
  const result = ProductFilterSchema.safeParse({
    category: getSingleParam(rawParams.category),
    concern: getSingleParam(rawParams.concern),
    skinType: getSingleParam(rawParams.skinType),
    sort: getSingleParam(rawParams.sort),
    q: getSingleParam(rawParams.q),
  });

  if (!result.success) {
    return { sort: "featured" };
  }

  return result.data;
}

export function getFilteredProducts(rawParams: RawSearchParams): {
  products: readonly Product[];
  appliedFilters: ProductFilterParams;
} {
  const filters = parseProductFilters(rawParams);
  const query = filters.q?.toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.concern && !product.concerns.includes(filters.concern)) return false;
    if (filters.skinType && !product.skinTypes.includes(filters.skinType)) return false;

    if (query && query.length > 0) {
      const searchable = [
        product.name,
        product.subtitle,
        product.description,
        ...product.keyIngredients,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) return false;
    }

    return true;
  });

  const sorted = [...filtered];

  switch (filters.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "featured":
    default:
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
      break;
  }

  return { products: sorted, appliedFilters: filters };
}