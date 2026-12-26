import { getProductById } from "@/data/queries";
import type {
  GeneratedRoutine,
  Product,
  RoutinePreferences,
  RoutineStepItem,
} from "@/domain/types/skincare";

function requireProduct(id: string): Product {
  const product = getProductById(id);
  if (!product) {
    throw new Error(`Product catalog integrity error: missing product "${id}"`);
  }
  return product;
}

export function buildSmartRoutine(preferences: RoutinePreferences): GeneratedRoutine {
  const { skinType, concerns, sensitivityLevel } = preferences;
  const isSensitive = sensitivityLevel === "high" || skinType === "sensitive";
  const hasConcern = (target: (typeof concerns)[number]): boolean =>
    concerns.includes(target);

  const velvetCleanser = requireProduct("arv-cln-01");
  const bhaCleanser = requireProduct("arv-cln-02");
  const ahaTonic = requireProduct("arv-trt-01");
  const retinolSerum = requireProduct("arv-srm-01");
  const vitaminCSerum = requireProduct("arv-srm-02");
  const barrierCream = requireProduct("arv-mst-01");
  const azelaicFluid = requireProduct("arv-mst-02");
  const mineralSpf = requireProduct("arv-spf-01");

  // --- بناء الروتين الصباحي (AM) ---
  const morningDraft: Omit<RoutineStepItem, "stepNumber">[] = [
    {
      label: "Cleanse",
      product: velvetCleanser,
      reason: "A calm, barrier-safe morning cleanse prepares skin without stripping lipids.",
    },
  ];

  // فيتامين C فقط إذا كانت البشرة تتحمل المواد الفعالة وتحتاج إشراقة أو توحيد لون
  const wantsBrightening =
    hasConcern("hyperpigmentation") || hasConcern("dullness") || hasConcern("aging");

  if (!isSensitive && wantsBrightening) {
    morningDraft.push({
      label: "Treat",
      product: vitaminCSerum,
      reason: "Stabilized Vitamin C targets uneven tone and boosts antioxidant protection under SPF.",
    });
  }

  const prefersLightMoisturizer =
    skinType === "oily" || hasConcern("acne") || hasConcern("redness");

  const morningMoisturizer = prefersLightMoisturizer ? azelaicFluid : barrierCream;
  morningDraft.push({
    label: "Hydrate",
    product: morningMoisturizer,
    reason: prefersLightMoisturizer
      ? "Azelaic Acid + Niacinamide calm redness and keep pores refined without heaviness."
      : "Biomimetic Ceramides seal in supple, cushiony hydration all day.",
  });

  morningDraft.push({
    label: "Protect",
    product: mineralSpf,
    reason: "Daily broad-spectrum Mineral SPF preserves your results and prevents premature aging.",
  });

  // --- بناء الروتين المسائي (PM) بدون أي تعارض مكونات ---
  const eveningDraft: Omit<RoutineStepItem, "stepNumber">[] = [];

  const useBhaCleanserPm =
    !isSensitive &&
    (skinType === "oily" || skinType === "combination") &&
    hasConcern("acne") &&
    !hasConcern("aging");

  eveningDraft.push({
    label: "Cleanse",
    product: useBhaCleanserPm ? bhaCleanser : velvetCleanser,
    reason: useBhaCleanserPm
      ? "Salicylic Acid gently decongests oily, blemish-prone pores at the end of the day."
      : "Removes daily SPF and impurities while keeping your skin barrier peaceful.",
  });

  // نمنع وضع Retinol أو AHA مع غسول BHA في نفس المساء لتفادي تهيّج البشرة
  let usesStrongPmActive = false;

  if (!isSensitive && !useBhaCleanserPm) {
    if (hasConcern("aging") || hasConcern("hyperpigmentation") || hasConcern("acne")) {
      eveningDraft.push({
        label: "Treat",
        product: retinolSerum,
        reason: "Slow-release Retinol + Peptides renew skin texture overnight safely.",
      });
      usesStrongPmActive = true;
    } else if (hasConcern("dullness")) {
      eveningDraft.push({
        label: "Treat",
        product: ahaTonic,
        reason: "Gentle AHAs lift dull surface cells 2–3 evenings weekly for renewed radiance.",
      });
      usesStrongPmActive = true;
    }
  }

  // بعد Retinol أو AHA نستخدم دائماً مرطب الحاجز (Barrier Cloud Cream) لحماية البشرة
  const eveningMoisturizer =
    usesStrongPmActive || skinType === "dry" || isSensitive
      ? barrierCream
      : azelaicFluid;

  eveningDraft.push({
    label: "Restore",
    product: eveningMoisturizer,
    reason: usesStrongPmActive
      ? "Buffers active treatments overnight with Ceramides and Peptides to prevent dryness."
      : "Replenishes moisture and soothes skin while you rest.",
  });

  const morning: RoutineStepItem[] = morningDraft.map((item, idx) => ({
    stepNumber: idx + 1,
    ...item,
  }));

  const evening: RoutineStepItem[] = eveningDraft.map((item, idx) => ({
    stepNumber: idx + 1,
    ...item,
  }));

  // حساب السعر الإجمالي مع إزالة تكرار المنتجات المشتركة بين الصباح والمساء
  const uniqueProducts = new Map<string, Product>();
  for (const step of [...morning, ...evening]) {
    uniqueProducts.set(step.product.id, step.product);
  }

  let totalPrice = 0;
  for (const product of uniqueProducts.values()) {
    totalPrice += product.price;
  }

  const note = isSensitive
    ? "Gentle, barrier-first ritual selected — free from harsh retinoids or exfoliating acids."
    : useBhaCleanserPm
      ? "Retinol and AHA were intentionally paused in this evening slot to prevent over-exfoliation alongside BHA."
      : wantsBrightening && usesStrongPmActive
        ? "Your Vitamin C and evening active are automatically split between AM and PM to prevent conflict."
        : "Balanced morning and evening layers tailored to your selected skin profile.";

  return {
    morning,
    evening,
    totalPrice,
    note,
  };
}