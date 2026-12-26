export type Locale = "en" | "ar";

export const UI_COPY = {
  en: {
    nav: {
      shop: "Shop",
      routineBuilder: "Routine Builder",
      journal: "Journal",
      about: "About",
      switchLang: "عربي",
      switchLangAria: "Switch website language to Arabic",
    },
    hero: {
      line1: "Luxury,",
      line2: "Made For",
      line3: "Skin.",
      rating: "4.9/5",
      happyUsers: "Happy users",
      subtitle:
        "Thoughtfully crafted skincare for skin that feels as beautiful as it looks — guided by intelligent ingredient harmony.",
      shopCta: "Shop the Collection",
      routineCta: "Build Routine",
    },
    stories: {
      eyebrow: "The Arvela Journal",
      heading: "Everyday Skin Intelligence",
      cta: "Discover your ritual",
      items: [
        { eyebrow: "The Secret to Radiant Skin", title: "Everyday Skin Intelligence" },
        { eyebrow: "Calm · Repair · Protect", title: "Perfectly Cared For" },
        { eyebrow: "Botanical Actives", title: "Radiance in Every Drop" },
        { eyebrow: "Ritual Architecture", title: "Your Journey to Healthy" },
      ],
    },
    featured: {
      eyebrow: "Curated Essentials",
      heading: "Most-Loved Formulations",
      viewAll: "View All Essentials",
    },
    philosophy: {
      eyebrow: "Skin Safety Architecture",
      heading: "Not sure which actives belong together?",
      body:
        "Our Smart Routine Builder designs a morning and evening ritual tailored to your exact skin profile — while our live Ingredient Conflict Checker guards your bag against pairing harsh actives like Retinol with AHA or BHA.",
      feat1Title: "AM / PM Routine Engine",
      feat1Desc: "Personalized steps with one-click full ritual add-to-bag.",
      feat2Title: "Live Conflict Guard",
      feat2Desc: "Automatic alerts inside your bag when actives should be separated.",
      cta: "Start Smart Routine Builder",
    },
    product: {
      addToBag: "Add to Bag",
      backToCollection: "Back to Collection",
      step: "Step",
      reviews: "reviews",
      am: "Morning (AM)",
      pm: "Evening (PM)",
      both: "Morning & Evening",
      autoChecked: "Auto Conflict Checked in Bag",
      keyIngredients: "Key Active Ingredients",
      howToUse: "How to Use",
      bestFor: "Best Suited For",
      completeRitual: "Complete the Ritual",
    },
    catalog: {
      eyebrow: "The Collection",
      heading: "Skincare Essentials",
      countSingle: "Formulation",
      countPlural: "Formulations",
      all: "All",
      searchPlaceholder: "Search ingredient or product (e.g. Retinol)...",
      allConcerns: "All Concerns",
      allSkinTypes: "All Skin Types",
      clearAll: "Clear all filters",
      noMatchTitle: "No matching formulations",
      noMatchBody:
        "Try clearing one of your filters or searching for another active ingredient.",
      reset: "Reset Collection",
    },
    cart: {
      title: "Your Ritual Bag",
      emptyTitle: "Your bag is currently empty",
      emptyBody:
        "Discover our essentials or let our Smart Routine Builder craft your morning and evening ritual.",
      shopCta: "Shop Collection",
      buildCta: "Build Routine",
      conflictHeader: "Ingredient Check",
      noteSingular: "Note",
      notePlural: "Notes",
      separate: "Separate",
      tip: "AM / PM Tip",
      harmony: "Routine harmony verified — no active ingredient conflicts detected.",
      subtotal: "Subtotal",
      shippingNote: "Complimentary shipping on rituals over $85.",
      checkout: "Checkout (Demo)",
      thankYou: "Thank you",
      orderPlaced:
        "Your demo order has been placed safely. No real payment was charged.",
      continue: "Continue Exploring",
    },
    routine: {
      eyebrow: "Skin Intelligence Engine",
      heading: "Smart Routine Builder",
      subtitle:
        "Answer three quick questions and we will compose a balanced morning and evening ritual — automatically free from conflicting active ingredients.",
      stepOf: (step: number) => `Step ${step} of 3`,
      back: "Back",
      continue: "Continue",
      build: "Build My Routine",
      q1Title: "How does your skin feel most days?",
      q1Sub: "Select the profile that best fits you.",
      q2Title: "What would you love to target?",
      q2Sub: "Choose between 1 and 3 primary concerns.",
      q3Title: "How comfortable is your skin with active ingredients?",
      q3Sub:
        "This lets our engine safely schedule Retinol, Vitamin C, AHA, and BHA.",
      balancedTitle: "Balanced & Resilient",
      balancedDesc:
        "Open to targeted actives like Vitamin C, Retinol, AHA, or BHA safely separated between AM and PM.",
      sensitiveTitle: "Sensitive & Barrier-First",
      sensitiveDesc:
        "Skip strong retinoids and exfoliating acids. Prioritize soothing Ceramides, Azelaic Acid, and Mineral SPF.",
      resultBadge: "Conflict-Free Ritual Generated",
      resultTitle: "Your Personalized Arvela Regimen",
      completeSet: "Complete Set",
      productsLabel: "Products",
      addFull: "Add Full Routine to Bag",
      morningTitle: "Morning Ritual",
      morningSub: "Protect · Brighten · Hydrate",
      eveningTitle: "Evening Ritual",
      eveningSub: "Cleanse · Renew · Restore",
      retake: "Retake Skin Quiz",
      skinLabel: "Skin",
      sensitivityLabel: "Sensitivity",
      sensitiveWord: "Sensitive",
      balancedWord: "Balanced",
      errorConcern: "Please select at least 1 skin concern (up to 3).",
    },
    footer: {
      tagline:
        "Everyday skin intelligence. Thoughtfully crafted botanical actives designed to work in quiet harmony with your natural barrier.",
      explore: "Explore",
      allEssentials: "Shop All Essentials",
      serums: "Targeted Serums",
      builder: "Smart Routine Builder",
      safetyTitle: "Skin Safety Note",
      safetyBody:
        "Every Arvela bag automatically checks active ingredients — including Retinol, Vitamin C, AHA, and BHA — and guides safe AM/PM separation.",
      rights: "Arvela Organic Skincare. Portfolio Demo.",
      builtWith: "Crafted with Next.js & TypeScript",
    },
  },
  ar: {
    nav: {
      shop: "المتجر",
      routineBuilder: "صانع الروتين",
      journal: "المجلة",
      about: "عن أرفيلا",
      switchLang: "EN",
      switchLangAria: "التبديل إلى اللغة الإنجليزية",
    },
    hero: {
      line1: "فخامةٌ",
      line2: "صُنعت",
      line3: "لبشرتكِ.",
      rating: "4.9/5",
      happyUsers: "عميلة راضية",
      subtitle:
        "عناية بالبشرة مصمّمة بعناية فائقة لبشرة تشعرين بجمالها كما ترينه — بتناغم ذكي بين المكونات الفعالة.",
      shopCta: "تسوّقي المجموعة",
      routineCta: "اصنعي روتينكِ",
    },
    stories: {
      eyebrow: "مجلة أرفيلا",
      heading: "ذكاء البشرة اليومي",
      cta: "اكتشفي روتينكِ",
      items: [
        { eyebrow: "سر الإشراقة الطبيعية", title: "ذكاء البشرة اليومي" },
        { eyebrow: "هدوء · ترميم · حماية", title: "عناية متكاملة ببشرتكِ" },
        { eyebrow: "مكونات نباتية فعالة", title: "إشراقة في كل قطرة" },
        { eyebrow: "هندسة الروتين", title: "رحلتكِ لبشرة صحية" },
      ],
    },
    featured: {
      eyebrow: "مختاراتنا الأساسية",
      heading: "التركيبات الأكثر حباً",
      viewAll: "عرض جميع المنتجات",
    },
    philosophy: {
      eyebrow: "هندسة أمان البشرة",
      heading: "لستِ متأكدة أي المكونات تجتمع معاً بأمان؟",
      body:
        "يصمّم لكِ صانع الروتين الذكي طقوساً صباحية ومسائية مفصّلة على طبيعة بشرتكِ — بينما يحرس فاحص التعارض المباشر حقيبتكِ من دمج مكونات قوية مثل الريتينول مع أحماض AHA أو BHA.",
      feat1Title: "محرّك الروتين الصباحي والمسائي",
      feat1Desc: "خطوات مخصصة مع إضافة الروتين الكامل للحقيبة بنقرة واحدة.",
      feat2Title: "حارس التعارض المباشر",
      feat2Desc: "تنبيهات فورية داخل حقيبتكِ عند الحاجة للفصل بين المكونات.",
      cta: "ابدئي صانع الروتين الذكي",
    },
    product: {
      addToBag: "أضيفي للحقيبة",
      backToCollection: "العودة للمجموعة",
      step: "الخطوة",
      reviews: "تقييم",
      am: "صباحاً (AM)",
      pm: "مساءً (PM)",
      both: "صباحاً ومساءً",
      autoChecked: "يُفحص تلقائياً ضد التعارض في الحقيبة",
      keyIngredients: "المكونات الفعالة الرئيسية",
      howToUse: "طريقة الاستخدام",
      bestFor: "الأنسب لأنواع البشرة",
      completeRitual: "أكملي طقوس عنايتكِ",
    },
    catalog: {
      eyebrow: "المجموعة الكاملة",
      heading: "أساسيات العناية بالبشرة",
      countSingle: "تركيبة",
      countPlural: "تركيبات",
      all: "الكل",
      searchPlaceholder: "ابحثي عن مكوّن أو منتج (مثل Retinol)...",
      allConcerns: "كل المشاكل",
      allSkinTypes: "كل أنواع البشرة",
      clearAll: "مسح جميع الفلاتر",
      noMatchTitle: "لا توجد منتجات مطابقة",
      noMatchBody: "جرّبي إزالة أحد الفلاتر أو البحث عن مكوّن فعّال آخر.",
      reset: "إعادة ضبط المجموعة",
    },
    cart: {
      title: "حقيبة روتينكِ",
      emptyTitle: "حقيبتكِ فارغة حالياً",
      emptyBody:
        "اكتشفي مستحضراتنا الأساسية أو دعي صانع الروتين الذكي يبتكر لكِ روتينكِ الصباحي والمسائي.",
      shopCta: "تسوّقي المجموعة",
      buildCta: "اصنعي روتينكِ",
      conflictHeader: "فحص المكونات",
      noteSingular: "ملاحظة",
      notePlural: "ملاحظات",
      separate: "يُفضّل الفصل",
      tip: "نصيحة صباحاً/مساءً",
      harmony: "تناغم الروتين مؤكد — لا يوجد أي تعارض بين المكونات الفعالة.",
      subtotal: "المجموع الفرعي",
      shippingNote: "شحن مجاني للطلبات فوق 85 دولاراً.",
      checkout: "إتمام الطلب (تجريبي)",
      thankYou: "شكراً لكِ",
      orderPlaced: "تم تسجيل طلبكِ التجريبي بنجاح. لم يتم خصم أي مبلغ حقيقي.",
      continue: "متابعة التصفح",
    },
    routine: {
      eyebrow: "محرّك ذكاء البشرة",
      heading: "صانع الروتين الذكي",
      subtitle:
        "أجيبي عن ثلاثة أسئلة سريعة وسننسّق لكِ روتيناً صباحياً ومسائياً متوازناً — خالياً تلقائياً من أي تعارض بين المكونات الفعالة.",
      stepOf: (step: number) => `الخطوة ${step} من 3`,
      back: "السابق",
      continue: "متابعة",
      build: "ابتكري روتيني الآن",
      q1Title: "كيف تشعرين ببشرتكِ في معظم الأيام؟",
      q1Sub: "اختاري الوصف الأقرب لطبيعة بشرتكِ.",
      q2Title: "ما أكثر ما ترغبين بتحسينه؟",
      q2Sub: "اختاري من مشكلة واحدة إلى 3 مشاكل أساسية.",
      q3Title: "ما مدى تقبّل بشرتكِ للمكونات الفعالة؟",
      q3Sub:
        "يساعدنا هذا الاختيار على جدولة الريتينول وفيتامين C و AHA و BHA بأمان.",
      balancedTitle: "متوازنة ومتكيّفة",
      balancedDesc:
        "تتحمّل المكونات المركّزة مثل فيتامين C والريتينول و AHA و BHA عند فصلها بأمان بين الصباح والمساء.",
      sensitiveTitle: "حساسة وترميم الحاجز أولاً",
      sensitiveDesc:
        "تجنّب الريتينول والأحماض المقشرة القوية، والتركيز على السيراميد وحمض الأزيليك والواقي المعدني.",
      resultBadge: "تم توليد روتين خالٍ من التعارض",
      resultTitle: "روتينكِ الشخصي من أرفيلا",
      completeSet: "المجموعة الكاملة",
      productsLabel: "منتجات",
      addFull: "أضيفي الروتين الكامل للحقيبة",
      morningTitle: "الروتين الصباحي",
      morningSub: "حماية · إشراقة · ترطيب",
      eveningTitle: "الروتين المسائي",
      eveningSub: "تنظيف · تجديد · ترميم",
      retake: "إعادة الاختبار",
      skinLabel: "البشرة",
      sensitivityLabel: "الحساسية",
      sensitiveWord: "حساسة",
      balancedWord: "متوازنة",
      errorConcern: "يرجى اختيار مشكلة واحدة على الأقل (حتى 3 مشاكل).",
    },
    footer: {
      tagline:
        "ذكاء البشرة اليومي. تركيبات نباتية فعالة مصمّمة لتتناغم بهدوء مع حاجز بشرتكِ الطبيعي.",
      explore: "اكتشفي",
      allEssentials: "جميع المنتجات",
      serums: "السيرومات المركّزة",
      builder: "صانع الروتين الذكي",
      safetyTitle: "ملاحظة أمان البشرة",
      safetyBody:
        "تفحص حقيبة أرفيلا تلقائياً المكونات الفعالة — مثل الريتينول وفيتامين C و AHA و BHA — وتوجّهكِ للفصل الآمن بين الصباح والمساء.",
      rights: "أرفيلا للعناية العضوية بالبشرة. مشروع عرض أعمال.",
      builtWith: "مبني بـ Next.js و TypeScript",
    },
  },
} as const;

export const LABEL_AR: Record<string, string> = {
  dry: "جافة",
  oily: "دهنية",
  combination: "مختلطة",
  sensitive: "حساسة",
  normal: "عادية",
  acne: "حب الشباب",
  dryness: "الجفاف",
  hyperpigmentation: "التصبغات",
  aging: "علامات التقدم بالعمر",
  redness: "الاحمرار",
  dullness: "البهتان",
  cleanser: "غسول",
  treatment: "معالج / تونر",
  serum: "سيروم",
  moisturizer: "مرطب",
  sunscreen: "واقي شمس",
  featured: "الأكثر تميزاً",
  "price-asc": "السعر: من الأقل للأعلى",
  "price-desc": "السعر: من الأعلى للأقل",
  "rating-desc": "الأعلى تقييماً",
  "Best Seller": "الأكثر مبيعاً",
  New: "جديد",
  "Dermatologist Pick": "اختيار الأطباء",
  Essential: "أساسي",
  Cleanse: "تنظيف",
  Treat: "علاج",
  Hydrate: "ترطيب",
  Restore: "ترميم",
  Protect: "حماية",
};

export const PRODUCT_AR: Record<
  string,
  { name: string; subtitle: string; description: string; howToUse: string }
> = {
  "arv-cln-01": {
    name: "غسول الشوفان المخملي",
    subtitle: "حليب جل مهدئ وآمن لحاجز البشرة",
    description:
      "غسول يومي ناعم وخالٍ من العطور ينقّي البشرة بلطف دون سحب رطوبتها الأساسية. قاعدة مثالية هادئة لكل روتين.",
    howToUse: "دلّكيه على بشرة رطبة لمدة 60 ثانية صباحاً ومساءً ثم اشطفي بماء فاتر.",
  },
  "arv-cln-02": {
    name: "غسول BHA المنقّي",
    subtitle: "غسول نباتي لتنقية المسام",
    description:
      "تركيبة متوازنة من حمض الساليسيليك (BHA) والنياسيناميد لتنقية المسام بلطف والحفاظ على صفاء البشرة الدهنية والمختلطة.",
    howToUse: "ارغي كمية صغيرة على راحة اليد مع التركيز على منطقة الـ T-zone واشطفي جيداً.",
  },
  "arv-trt-01": {
    name: "تونيك AHA لتجديد الإشراقة",
    subtitle: "لوشن ليلي لطيف لتنعيم الملمس",
    description:
      "مزيج راقٍ من أحماض الجليكوليك واللاكتيك مع النياسيناميد لتنعيم الملمس الباهت واستعادة الإشراقة الطبيعية أثناء النوم.",
    howToUse: "امسحي به على بشرة نظيفة وجافة 2–3 مساءً أسبوعياً مع استخدام واقي شمس صباحاً.",
  },
  "arv-srm-01": {
    name: "سيروم التجديد الليلي",
    subtitle: "ريتينول مغلّف + ببتيدات",
    description:
      "إكسيرنا الليلي المميز يجمع بين الريتينول بطيء الإطلاق والببتيدات لتنعيم الخطوط الدقيقة وتوحيد الملمس بنعومة حريرية.",
    howToUse: "ربّتي 2–3 قطرات على بشرة جافة مساءً قبل المرطب، وابدئي بمرتين أسبوعياً.",
  },
  "arv-srm-02": {
    name: "إكسير فيتامين C المشرق",
    subtitle: "سيروم إشراقة مستقر بنسبة 15%",
    description:
      "سيروم صباحي حريري مضاد للأكسدة يوقظ البشرة الباهتة ويخفف التصبغات ويمنحكِ توهّجاً ناعماً تحت واقي الشمس.",
    howToUse: "ضعي 3 قطرات على بشرة نظيفة كل صباح قبل المرطب وواقي الشمس.",
  },
  "arv-mst-01": {
    name: "كريم السحابة لترميم الحاجز",
    subtitle: "مرطب غني بالسيراميد بملمس كشميري",
    description:
      "تركيبة مخفوقة بالسيراميد وحمض الهيالورونيك والببتيدات لاحتواء البشرة المجهدة وحبس الرطوبة طوال اليوم.",
    howToUse: "دفّئي مقدار حبة لؤلؤ بين أطراف الأصابع وربّتيه بلطف على الوجه والرقبة صباحاً ومساءً.",
  },
  "arv-mst-02": {
    name: "مستحلب الأزيليك المتوازن",
    subtitle: "مرطب خفيف مهدئ للاحمرار",
    description:
      "جل-كريم قابل للتنفس بقوة 10% من حمض الأزيليك والنياسيناميد لتهدئة الاحمرار والشوائب وتوحيد اللون بلطف.",
    howToUse: "وزّعي طبقة متجانسة بعد السيروم. آمن تماماً للبشرة الحساسة والمعرّضة للاحمرار.",
  },
  "arv-spf-01": {
    name: "واقي شمس معدني SPF 50",
    subtitle: "سيروم حماية يومي غير مرئي",
    description:
      "حماية واسعة الطيف بأكسيد الزنك ممزوجة بالنياسيناميد بلمسة ساتان ناعمة دون أي أثر أبيض على جميع ألوان البشرة.",
    howToUse: "ضعي كمية كافية كآخر خطوة في روتين الصباح وأعيدي التطبيق كل ساعتين بالخارج.",
  },
};

export function translateLabel(slug: string, locale: Locale): string {
  if (locale === "ar") {
    return LABEL_AR[slug] ?? slug;
  }
  return slug
    .split("-")
    .map((word) => (word.length > 0 ? word[0]?.toUpperCase() + word.slice(1) : ""))
    .join(" ");
}