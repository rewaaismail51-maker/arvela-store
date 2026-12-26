import type {
  Ingredient,
  IngredientConflictRule,
  IngredientId,
} from "@/domain/types/skincare";

export const INGREDIENTS_MAP: Record<IngredientId, Ingredient> = {
  retinol: {
    id: "retinol",
    name: "Encapsulated Retinol",
    shortLabel: "Retinol",
    benefit: "Accelerates cell turnover to refine texture and visibly soften fine lines.",
    recommendedTime: "pm",
    isActiveExfoliantOrRetinoid: true,
  },
  "vitamin-c": {
    id: "vitamin-c",
    name: "Stabilized Vitamin C (15%)",
    shortLabel: "Vitamin C",
    benefit: "Brightens uneven tone and shields skin from daily oxidative stress.",
    recommendedTime: "am",
    isActiveExfoliantOrRetinoid: false,
  },
  aha: {
    id: "aha",
    name: "Glycolic & Lactic Acid (AHA)",
    shortLabel: "AHA",
    benefit: "Gently resurfaces dull surface cells for luminous, smoother skin.",
    recommendedTime: "pm",
    isActiveExfoliantOrRetinoid: true,
  },
  bha: {
    id: "bha",
    name: "Salicylic Acid (BHA)",
    shortLabel: "BHA",
    benefit: "Clears congested pores and calms blemish-prone skin.",
    recommendedTime: "pm",
    isActiveExfoliantOrRetinoid: true,
  },
  niacinamide: {
    id: "niacinamide",
    name: "Niacinamide (5%)",
    shortLabel: "Niacinamide",
    benefit: "Balances excess oil, minimizes visible pores, and fortifies the barrier.",
    recommendedTime: "both",
    isActiveExfoliantOrRetinoid: false,
  },
  "hyaluronic-acid": {
    id: "hyaluronic-acid",
    name: "Multi-Weight Hyaluronic Acid",
    shortLabel: "Hyaluronic Acid",
    benefit: "Draws deep hydration into multiple skin layers for lasting plumpness.",
    recommendedTime: "both",
    isActiveExfoliantOrRetinoid: false,
  },
  ceramides: {
    id: "ceramides",
    name: "Biomimetic Ceramides",
    shortLabel: "Ceramides",
    benefit: "Restores essential lipids and locks in moisture to prevent sensitivity.",
    recommendedTime: "both",
    isActiveExfoliantOrRetinoid: false,
  },
  peptides: {
    id: "peptides",
    name: "Signal Peptides",
    shortLabel: "Peptides",
    benefit: "Supports firmness and natural skin resilience over time.",
    recommendedTime: "both",
    isActiveExfoliantOrRetinoid: false,
  },
  "azelaic-acid": {
    id: "azelaic-acid",
    name: "Azelaic Acid (10%)",
    shortLabel: "Azelaic Acid",
    benefit: "Visibly reduces redness, post-blemish marks, and uneven tone.",
    recommendedTime: "both",
    isActiveExfoliantOrRetinoid: false,
  },
  "spf-mineral": {
    id: "spf-mineral",
    name: "Broad-Spectrum Zinc Oxide",
    shortLabel: "Mineral SPF",
    benefit: "Protects skin from UVA/UVB damage with a seamless, non-chalky finish.",
    recommendedTime: "am",
    isActiveExfoliantOrRetinoid: false,
  },
};

export const INGREDIENT_CONFLICT_RULES: readonly IngredientConflictRule[] = [
  {
    id: "retinol-aha",
    pair: ["retinol", "aha"],
    severity: "high",
    title: "Over-Exfoliation Risk",
    reason:
      "Combining Retinol with AHAs in the same routine weakens the skin barrier and can trigger redness, peeling, and stinging.",
    resolution:
      "Use them on alternate nights only — for example, Retinol on Monday/Thursday and AHA on Tuesday/Friday.",
  },
  {
    id: "retinol-bha",
    pair: ["retinol", "bha"],
    severity: "high",
    title: "Barrier Irritation Risk",
    reason:
      "Layering Salicylic Acid (BHA) with Retinol increases dryness and compromises your protective lipid barrier.",
    resolution:
      "Keep BHA in your morning cleanse or alternate evenings separately from your Retinol serum.",
  },
  {
    id: "retinol-vitamin-c",
    pair: ["retinol", "vitamin-c"],
    severity: "medium",
    title: "Optimal pH & Sensitivity Mismatch",
    reason:
      "Both actives are potent and perform best at different pH levels. Layering them together elevates irritation risk.",
    resolution:
      "Apply Vitamin C in the morning for antioxidant glow, and reserve Retinol exclusively for the evening.",
  },
  {
    id: "vitamin-c-aha",
    pair: ["vitamin-c", "aha"],
    severity: "medium",
    title: "Acidity Overload",
    reason:
      "Combining low-pH Vitamin C with exfoliating AHAs can overwhelm sensitive skin and reduce overall comfort.",
    resolution:
      "Split them by time of day: Vitamin C in the morning (with SPF) and AHA in the evening.",
  },
  {
    id: "vitamin-c-bha",
    pair: ["vitamin-c", "bha"],
    severity: "medium",
    title: "Potential Stinging & Dryness",
    reason:
      "Using Vitamin C directly after a BHA formula may cause tingling or heightened sensitivity.",
    resolution:
      "Use Vitamin C in your AM routine and move BHA treatments to your PM routine.",
  },
  {
    id: "aha-bha",
    pair: ["aha", "bha"],
    severity: "medium",
    title: "Double Chemical Exfoliation",
    reason:
      "Stacking separate AHA and BHA products increases the likelihood of over-exfoliation and dehydration.",
    resolution:
      "Alternate nights between your AHA tonic and BHA cleanser instead of pairing them in one session.",
  },
];