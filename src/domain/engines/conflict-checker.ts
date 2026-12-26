import { INGREDIENT_CONFLICT_RULES, INGREDIENTS_MAP } from "@/data/ingredients";
import type { DetectedConflict, Product } from "@/domain/types/skincare";

export interface ConflictSummary {
  readonly conflicts: readonly DetectedConflict[];
  readonly total: number;
  readonly highCount: number;
  readonly mediumCount: number;
  readonly hasHighRisk: boolean;
}

export function detectIngredientConflicts(
  products: readonly Product[]
): readonly DetectedConflict[] {
  const uniqueMap = new Map<string, Product>();
  for (const product of products) {
    uniqueMap.set(product.id, product);
  }
  const uniqueProducts = Array.from(uniqueMap.values());

  if (uniqueProducts.length < 2) {
    return [];
  }

  const detected: DetectedConflict[] = [];
  const seenRuleIds = new Set<string>();

  for (let i = 0; i < uniqueProducts.length; i++) {
    const productA = uniqueProducts[i];
    if (!productA) continue;

    for (let j = i + 1; j < uniqueProducts.length; j++) {
      const productB = uniqueProducts[j];
      if (!productB) continue;

      for (const rule of INGREDIENT_CONFLICT_RULES) {
        if (seenRuleIds.has(rule.id)) continue;

        const [firstIng, secondIng] = rule.pair;

        const matchesForward =
          productA.keyIngredients.includes(firstIng) &&
          productB.keyIngredients.includes(secondIng);

        const matchesReverse =
          productA.keyIngredients.includes(secondIng) &&
          productB.keyIngredients.includes(firstIng);

        if (matchesForward || matchesReverse) {
          seenRuleIds.add(rule.id);

          detected.push({
            ruleId: rule.id,
            severity: rule.severity,
            title: rule.title,
            reason: rule.reason,
            resolution: rule.resolution,
            ingredients: [INGREDIENTS_MAP[firstIng], INGREDIENTS_MAP[secondIng]],
            productNames: matchesForward
              ? [productA.name, productB.name]
              : [productB.name, productA.name],
          });
        }
      }
    }
  }

  return detected.sort((a, b) => {
    if (a.severity === b.severity) return 0;
    return a.severity === "high" ? -1 : 1;
  });
}

export function getConflictSummary(products: readonly Product[]): ConflictSummary {
  const conflicts = detectIngredientConflicts(products);
  let highCount = 0;
  let mediumCount = 0;

  for (const conflict of conflicts) {
    if (conflict.severity === "high") {
      highCount += 1;
    } else {
      mediumCount += 1;
    }
  }

  return {
    conflicts,
    total: conflicts.length,
    highCount,
    mediumCount,
    hasHighRisk: highCount > 0,
  };
}