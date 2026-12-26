export const SKIN_TYPES = ["dry", "oily", "combination", "sensitive", "normal"] as const;
export type SkinType = (typeof SKIN_TYPES)[number];

export const SKIN_CONCERNS = [
  "acne",
  "dryness",
  "hyperpigmentation",
  "aging",
  "redness",
  "dullness",
] as const;
export type SkinConcern = (typeof SKIN_CONCERNS)[number];

export const PRODUCT_CATEGORIES = [
  "cleanser",
  "treatment",
  "serum",
  "moisturizer",
  "sunscreen",
] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const ROUTINE_SLOTS = ["am", "pm", "both"] as const;
export type RoutineSlot = (typeof ROUTINE_SLOTS)[number];

export const SORT_OPTIONS = [
  "featured",
  "price-asc",
  "price-desc",
  "rating-desc",
] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

export const INGREDIENT_IDS = [
  "retinol",
  "vitamin-c",
  "aha",
  "bha",
  "niacinamide",
  "hyaluronic-acid",
  "ceramides",
  "peptides",
  "azelaic-acid",
  "spf-mineral",
] as const;
export type IngredientId = (typeof INGREDIENT_IDS)[number];

export type ConflictSeverity = "high" | "medium";

export interface Ingredient {
  readonly id: IngredientId;
  readonly name: string;
  readonly shortLabel: string;
  readonly benefit: string;
  readonly recommendedTime: RoutineSlot;
  readonly isActiveExfoliantOrRetinoid: boolean;
}

export interface IngredientConflictRule {
  readonly id: string;
  readonly pair: readonly [IngredientId, IngredientId];
  readonly severity: ConflictSeverity;
  readonly title: string;
  readonly reason: string;
  readonly resolution: string;
}

export type ProductBadge = "Best Seller" | "New" | "Dermatologist Pick" | "Essential";

export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly subtitle: string;
  readonly description: string;
  readonly category: ProductCategory;
  readonly price: number;
  readonly volumeMl: number;
  readonly rating: number;
  readonly reviewCount: number;
  readonly badge?: ProductBadge;
  readonly image: string;
  readonly imageAlt: string;
  readonly isFeatured: boolean;
  readonly inStock: boolean;
  readonly skinTypes: readonly SkinType[];
  readonly concerns: readonly SkinConcern[];
  readonly keyIngredients: readonly IngredientId[];
  readonly routineSlot: RoutineSlot;
  readonly routineStepOrder: 1 | 2 | 3 | 4 | 5;
  readonly howToUse: string;
}

export interface CartItem {
  readonly productId: string;
  readonly quantity: number;
}

export interface ProductFilterParams {
  category?: ProductCategory;
  concern?: SkinConcern;
  skinType?: SkinType;
  sort?: SortOption;
  q?: string;
}

export interface RoutinePreferences {
  skinType: SkinType;
  concerns: readonly SkinConcern[];
  sensitivityLevel: "low" | "high";
}

export interface RoutineStepItem {
  readonly stepNumber: number;
  readonly label: string;
  readonly product: Product;
  readonly reason: string;
}

export interface GeneratedRoutine {
  readonly morning: readonly RoutineStepItem[];
  readonly evening: readonly RoutineStepItem[];
  readonly totalPrice: number;
  readonly note: string;
}

export interface DetectedConflict {
  readonly ruleId: string;
  readonly severity: ConflictSeverity;
  readonly title: string;
  readonly reason: string;
  readonly resolution: string;
  readonly ingredients: readonly [Ingredient, Ingredient];
  readonly productNames: readonly [string, string];
}