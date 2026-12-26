"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const INTRO_SESSION_KEY = "arvela_intro_seen";

type IntroPhase = "playing" | "fading" | "done";

const emptySubscribe = () => () => {};

function getIntroAlreadySeen(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function SplashIntro() {
  // قراءة sessionStorage بطريقة React 19 الصحيحة بدون setState داخل useEffect
  const alreadySeen = useSyncExternalStore(
    emptySubscribe,
    getIntroAlreadySeen,
    () => false
  );

  const [phase, setPhase] = useState<IntroPhase>("playing");
  const [imageMissing, setImageMissing] = useState(false);

  useEffect(() => {
    if (alreadySeen) return;

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // المتابعة بشكل طبيعي إذا كان sessionStorage معطلاً
    }
const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 3100);

    const removeTimer = window.setTimeout(() => {
      setPhase("done");
    }, 3950);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [alreadySeen]);

  if (alreadySeen || phase === "done") return null;

  return (
    <div
      role="status"
      aria-label="Welcome to Arvela Organic Skincare"
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#C8AA8F] via-[#D8BFA8] to-[#98775E] transition-opacity duration-700 ease-out",
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      )}
    >
      {!imageMissing && (
        <Image
         src="/images/splash.webp"
          alt="Arvela glowing skincare texture"
          fill
          priority
          sizes="100vw"
          onError={() => setImageMissing(true)}
          className="arvela-photo animate-arvela-zoom object-cover object-center"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-[#1E1B18]/20 via-[#1E1B18]/30 to-[#1E1B18]/45" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1 className="animate-arvela-reveal font-serif text-7xl font-normal tracking-[0.04em] text-white drop-shadow-sm sm:text-8xl md:text-9xl">
          Arvela
        </h1>
        <p className="animate-arvela-subtitle mt-3 font-sans text-xs font-light uppercase tracking-[0.42em] text-white/95 sm:text-sm">
          Organic Skincare
        </p>
      </div>

      <button
        type="button"
        onClick={() => setPhase("fading")}
        className="absolute bottom-8 right-8 z-10 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:bg-white/25"
      >
        Skip
      </button>
    </div>
  );
}