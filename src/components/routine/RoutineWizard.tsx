"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Moon,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
} from "lucide-react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { buildSmartRoutine } from "@/domain/engines/routine-builder";
import { RoutinePreferencesSchema } from "@/domain/schemas/validation";
import {
  SKIN_CONCERNS,
  SKIN_TYPES,
  type GeneratedRoutine,
  type RoutineStepItem,
  type SkinConcern,
  type SkinType,
} from "@/domain/types/skincare";
import { useStore } from "@/store/useStore";
import { cn, formatLabel, formatPrice } from "@/lib/utils";

const SKIN_TYPE_DESC: Record<SkinType, string> = {
  dry: "Feels tight, flaky, or craves rich moisture.",
  oily: "Noticeable shine or enlarged pores by midday.",
  combination: "Oily T-zone with normal or drier cheeks.",
  sensitive: "Reacts easily to fragrance, acids, or weather.",
  normal: "Generally balanced with minimal oil or dryness.",
};

const CONCERN_DESC: Record<SkinConcern, string> = {
  acne: "Breakouts & congested pores",
  dryness: "Dehydration & barrier tightness",
  hyperpigmentation: "Dark spots & uneven tone",
  aging: "Fine lines & loss of firmness",
  redness: "Visible flushing & irritation",
  dullness: "Tired, lackluster texture",
};

function RoutineColumn({
  title,
  subtitle,
  icon,
  steps,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  steps: readonly RoutineStepItem[];
}) {
  return (
    <div className="rounded-3xl border border-sand bg-cream p-6 sm:p-8">
      <div className="flex items-center gap-3 border-b border-sand/70 pb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-beige text-olive">
          {icon}
        </div>
        <div>
          <h3 className="font-serif text-3xl font-light text-espresso">{title}</h3>
          <p className="text-xs uppercase tracking-[0.16em] text-taupe">{subtitle}</p>
        </div>
      </div>

      <ol className="mt-6 space-y-4">
        {steps.map((step) => (
          <li
            key={`${title}-${step.product.id}`}
            className="flex gap-4 rounded-2xl border border-sand/60 bg-beige/40 p-4"
          >
            <Link
              href={`/products/${step.product.slug}`}
              className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-cream"
            >
              <EditorialImage
                src={step.product.image}
                alt={step.product.imageAlt}
                sizes="80px"
                fallbackLabel="A"
              />
            </Link>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">
                  Step {step.stepNumber} · {step.label}
                </p>
                <span className="text-xs font-medium text-espresso">
                  {formatPrice(step.product.price)}
                </span>
              </div>
              <Link
                href={`/products/${step.product.slug}`}
                className="mt-0.5 block font-serif text-xl leading-snug text-espresso hover:underline"
              >
                {step.product.name}
              </Link>
              <p className="mt-1 text-xs leading-relaxed text-taupe">{step.reason}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RoutineWizard() {
  const addMultipleToCart = useStore((s) => s.addMultipleToCart);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [skinType, setSkinType] = useState<SkinType>("combination");
  const [concerns, setConcerns] = useState<SkinConcern[]>(["dullness"]);
  const [sensitivityLevel, setSensitivityLevel] = useState<"low" | "high">("low");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [routine, setRoutine] = useState<GeneratedRoutine | null>(null);

  const toggleConcern = (target: SkinConcern) => {
    setErrorMsg(null);
    setConcerns((prev) => {
      if (prev.includes(target)) {
        return prev.filter((item) => item !== target);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, target];
    });
  };

  const handleGenerate = () => {
    const validation = RoutinePreferencesSchema.safeParse({
      skinType,
      concerns,
      sensitivityLevel,
    });

    if (!validation.success) {
      setErrorMsg("Please select at least 1 skin concern (up to 3).");
      setStep(2);
      return;
    }

    setErrorMsg(null);
    setRoutine(buildSmartRoutine(validation.data));
    setStep(4);
  };

  const handleAddFullRoutine = () => {
    if (!routine) return;
    const uniqueIds = Array.from(
      new Set([...routine.morning, ...routine.evening].map((s) => s.product.id))
    );
    addMultipleToCart(uniqueIds);
  };

  const handleReset = () => {
    setRoutine(null);
    setErrorMsg(null);
    setStep(1);
  };

  if (step === 4 && routine) {
    const uniqueCount = new Set(
      [...routine.morning, ...routine.evening].map((s) => s.product.id)
    ).size;

    return (
      <div className="space-y-8">
        {/* ملخص الأمان والتخصيص */}
        <div className="rounded-3xl border border-olive/30 bg-olive/10 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-olive">
                <ShieldCheck className="h-4 w-4" />
                Conflict-Free Ritual Generated
              </div>
              <h2 className="mt-2 font-serif text-4xl font-light text-espresso">
                Your Personalized Arvela Regimen
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-espresso/85">{routine.note}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-taupe">
                <span className="rounded-full bg-cream px-3 py-1">
                  Skin: <strong className="text-espresso">{formatLabel(skinType)}</strong>
                </span>
                {concerns.map((c) => (
                  <span key={c} className="rounded-full bg-cream px-3 py-1">
                    {formatLabel(c)}
                  </span>
                ))}
                <span className="rounded-full bg-cream px-3 py-1">
                  Sensitivity:{" "}
                  <strong className="text-espresso">
                    {sensitivityLevel === "high" ? "Sensitive" : "Balanced"}
                  </strong>
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <div className="lg:text-right">
                <p className="text-xs uppercase tracking-[0.16em] text-taupe">
                  Complete Set · {uniqueCount} Products
                </p>
                <p className="font-serif text-4xl text-espresso">
                  {formatPrice(routine.totalPrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddFullRoutine}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
              >
                <ShoppingBag className="h-4 w-4" />
                Add Full Routine to Bag
              </button>
            </div>
          </div>
        </div>

        {/* عمود الصباح والمساء */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RoutineColumn
            title="Morning Ritual"
            subtitle="Protect · Brighten · Hydrate"
            icon={<Sun className="h-5 w-5" strokeWidth={1.6} />}
            steps={routine.morning}
          />
          <RoutineColumn
            title="Evening Ritual"
            subtitle="Cleanse · Renew · Restore"
            icon={<Moon className="h-5 w-5" strokeWidth={1.6} />}
            steps={routine.evening}
          />
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full border border-espresso/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-espresso transition hover:bg-cream"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake Skin Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-sand bg-cream p-7 sm:p-10">
      {/* شريط التقدم */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-taupe">
          <span>Step {step} of 3</span>
          <span>{Math.round((step / 3) * 100)}%</span>
        </div>
        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-sand/70">
          <div
            className="h-full rounded-full bg-espresso transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {errorMsg && (
        <p className="mb-5 rounded-xl bg-terracotta/10 px-4 py-3 text-xs text-terracotta">
          {errorMsg}
        </p>
      )}

      {/* الخطوة 1: نوع البشرة */}
      {step === 1 && (
        <div>
          <h2 className="font-serif text-4xl font-light text-espresso">
            How does your skin feel most days?
          </h2>
          <p className="mt-2 text-sm text-taupe">Select the profile that best fits you.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {SKIN_TYPES.map((type) => {
              const selected = skinType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSkinType(type)}
                  className={cn(
                    "rounded-2xl border p-5 text-left transition",
                    selected
                      ? "border-espresso bg-espresso text-cream"
                      : "border-sand bg-beige/40 text-espresso hover:border-espresso/40"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl">{formatLabel(type)}</span>
                    {selected && <CheckCircle2 className="h-4 w-4 text-cream" />}
                  </div>
                  <p
                    className={cn(
                      "mt-1 text-xs leading-relaxed",
                      selected ? "text-cream/80" : "text-taupe"
                    )}
                  >
                    {SKIN_TYPE_DESC[type]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* الخطوة 2: مشاكل البشرة */}
      {step === 2 && (
        <div>
          <h2 className="font-serif text-4xl font-light text-espresso">
            What would you love to target?
          </h2>
          <p className="mt-2 text-sm text-taupe">Choose between 1 and 3 primary concerns.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {SKIN_CONCERNS.map((concern) => {
              const selected = concerns.includes(concern);
              const disabled = !selected && concerns.length >= 3;
              return (
                <button
                  key={concern}
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleConcern(concern)}
                  className={cn(
                    "rounded-2xl border p-5 text-left transition",
                    selected
                      ? "border-espresso bg-espresso text-cream"
                      : disabled
                        ? "cursor-not-allowed border-sand/50 bg-beige/20 text-taupe/60"
                        : "border-sand bg-beige/40 text-espresso hover:border-espresso/40"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl">{formatLabel(concern)}</span>
                    {selected && <CheckCircle2 className="h-4 w-4 text-cream" />}
                  </div>
                  <p
                    className={cn(
                      "mt-1 text-xs",
                      selected ? "text-cream/80" : "text-taupe"
                    )}
                  >
                    {CONCERN_DESC[concern]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* الخطوة 3: مستوى الحساسية */}
      {step === 3 && (
        <div>
          <h2 className="font-serif text-4xl font-light text-espresso">
            How comfortable is your skin with active ingredients?
          </h2>
          <p className="mt-2 text-sm text-taupe">
            This lets our engine safely schedule Retinol, Vitamin C, AHA, and BHA.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setSensitivityLevel("low")}
              className={cn(
                "rounded-2xl border p-6 text-left transition",
                sensitivityLevel === "low"
                  ? "border-espresso bg-espresso text-cream"
                  : "border-sand bg-beige/40 text-espresso hover:border-espresso/40"
              )}
            >
              <span className="font-serif text-2xl">Balanced &amp; Resilient</span>
              <p
                className={cn(
                  "mt-2 text-xs leading-relaxed",
                  sensitivityLevel === "low" ? "text-cream/80" : "text-taupe"
                )}
              >
                Open to targeted actives like Vitamin C, Retinol, AHA, or BHA safely
                separated between AM and PM.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSensitivityLevel("high")}
              className={cn(
                "rounded-2xl border p-6 text-left transition",
                sensitivityLevel === "high"
                  ? "border-espresso bg-espresso text-cream"
                  : "border-sand bg-beige/40 text-espresso hover:border-espresso/40"
              )}
            >
              <span className="font-serif text-2xl">Sensitive &amp; Barrier-First</span>
              <p
                className={cn(
                  "mt-2 text-xs leading-relaxed",
                  sensitivityLevel === "high" ? "text-cream/80" : "text-taupe"
                )}
              >
                Skip strong retinoids and exfoliating acids. Prioritize soothing
                Ceramides, Azelaic Acid, and Mineral SPF.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* أزرار التنقل */}
      <div className="mt-10 flex items-center justify-between border-t border-sand/70 pt-6">
        <button
          type="button"
          onClick={() => setStep((prev) => (prev === 2 ? 1 : prev === 3 ? 2 : 1))}
          disabled={step === 1}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition",
            step === 1
              ? "cursor-not-allowed text-taupe/40"
              : "text-espresso hover:bg-beige"
          )}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        {step < 3 ? (
          <button
            type="button"
            onClick={() => {
              if (step === 2 && concerns.length === 0) {
                setErrorMsg("Please choose at least 1 skin concern.");
                return;
              }
              setErrorMsg(null);
              setStep((prev) => (prev === 1 ? 2 : 3));
            }}
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso/90"
          >
            <Sparkles className="h-4 w-4" />
            Build My Routine
          </button>
        )}
      </div>
    </div>
  );
}