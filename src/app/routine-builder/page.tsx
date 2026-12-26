import type { Metadata } from "next";
import { RoutineWizard } from "@/components/routine/RoutineWizard";

export const metadata: Metadata = {
  title: "Smart Routine Builder",
  description:
    "Build a personalized, conflict-free morning and evening skincare ritual tailored to your skin type and concerns.",
};

export default function RoutineBuilderPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10 lg:pt-32">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-olive">
          Skin Intelligence Engine
        </p>
        <h1 className="mt-2 font-serif text-5xl font-light text-espresso sm:text-6xl">
          Smart Routine Builder
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
          Answer three quick questions and we will compose a balanced morning and
          evening ritual — automatically free from conflicting active ingredients.
        </p>
      </div>

      <RoutineWizard />
    </div>
  );
}