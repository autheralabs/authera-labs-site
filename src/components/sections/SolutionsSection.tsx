"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Scale,
  Code2,
  Lock,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { SOLUTIONS_TABS, SolutionId } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

const SOLUTION_ICONS: Record<SolutionId, React.ReactNode> = {
  lgpd: <Scale className="w-5 h-5" />,
  engenharia: <Code2 className="w-5 h-5" />,
  juridico: <Lock className="w-5 h-5" />,
};

const SOLUTION_ACCENTS: Record<
  SolutionId,
  {
    line: string;
    eyebrow: string;
    indicator: string;
    iconActive: string;
    badge: string;
    arrow: string;
    pill: string;
  }
> = {
  lgpd: {
    line: "bg-emerald-400",
    eyebrow: "text-emerald-300",
    indicator: "bg-emerald-400",
    iconActive: "text-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
    arrow: "text-emerald-400",
    pill: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
  },
  engenharia: {
    line: "bg-sky-400",
    eyebrow: "text-sky-300",
    indicator: "bg-sky-400",
    iconActive: "text-sky-400",
    badge: "bg-sky-500/15 text-sky-200 border-sky-400/30",
    arrow: "text-sky-400",
    pill: "bg-sky-500/15 text-sky-200 border-sky-400/30",
  },
  juridico: {
    line: "bg-violet-400",
    eyebrow: "text-violet-300",
    indicator: "bg-violet-400",
    iconActive: "text-violet-400",
    badge: "bg-violet-500/15 text-violet-200 border-violet-400/30",
    arrow: "text-violet-400",
    pill: "bg-violet-500/15 text-violet-200 border-violet-400/30",
  },
};

const FALLBACK_SOLUTION_IMAGE =
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=85";

export function SolutionsSection() {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeId, setActiveId] = useState<SolutionId>("lgpd");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const listener = (event: Event) => {
      const custom = event as CustomEvent<SolutionId>;
      if (custom.detail) {
        setActiveId(custom.detail);
      }
    };
    window.addEventListener("authera:select-solution", listener);
    return () => window.removeEventListener("authera:select-solution", listener);
  }, []);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = SOLUTIONS_TABS.length;
    if (total === 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (index + 1) % total;
      setActiveId(SOLUTIONS_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex = (index - 1 + total) % total;
      setActiveId(SOLUTIONS_TABS[prevIndex].id);
      tabRefs.current[prevIndex]?.focus();
    }
  };

  const current =
    SOLUTIONS_TABS.find((tab) => tab.id === activeId) ?? SOLUTIONS_TABS[0];
  const accent = SOLUTION_ACCENTS[activeId];

  const currentImageSrc = failedImages[current.id]
    ? FALLBACK_SOLUTION_IMAGE
    : current.image;

  return (
    <section
      id="solucoes"
      className="relative overflow-hidden bg-[#0B101E] text-white py-24 lg:py-32"
    >
      {/* Foto em tela cheia com alta nitidez à direita e desfoque suave à esquerda */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            src={currentImageSrc}
            alt={current.imageAlt}
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [current.id]: true }))
            }
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 0.9, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-[74%_center]"
          />
        </AnimatePresence>

        {/* Desfoque contido na faixa esquerda, liberando nitidez total à direita */}
        <div
          className="absolute inset-0 backdrop-blur-md bg-[#0B101E]/25"
          style={{
            maskImage:
              "linear-gradient(to right, black 18%, rgba(0,0,0,0.45) 40%, transparent 62%)",
            WebkitMaskImage:
              "linear-gradient(to right, black 18%, rgba(0,0,0,0.45) 40%, transparent 62%)",
          }}
        />

        {/* Degradê escuro para leitura à esquerda e quase transparente à direita */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B101E] via-[#0B101E]/80 to-[#0B101E]/10" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B101E] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B101E] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className={`h-px w-8 transition-colors duration-500 ${accent.line}`} />
            <span className={`text-sm font-semibold transition-colors duration-500 ${accent.eyebrow}`}>
              Soluções por área
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            Proteção desenhada para cada frente da operação.
          </h2>
        </MotionReveal>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div
            role="tablist"
            aria-label="Frentes de atuação Authera Labs"
            className="lg:col-span-4 space-y-2 border-l border-white/15 pl-4"
          >
            {SOLUTIONS_TABS.map((tab, index) => {
              const isSelected = tab.id === activeId;
              const tabAccent = SOLUTION_ACCENTS[tab.id];
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`solutions-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`solutions-panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative w-full text-left py-3.5 px-3 rounded-xl flex items-center gap-3.5 transition-all ${
                    isSelected
                      ? "text-white font-semibold bg-white/[0.08] backdrop-blur-xs"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.04] font-medium"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="solutions-vertical-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute -left-[17px] top-2 bottom-2 w-0.5 rounded-full ${tabAccent.indicator}`}
                    />
                  )}
                  <span className={isSelected ? tabAccent.iconActive : "text-slate-400"}>
                    {SOLUTION_ICONS[tab.id]}
                  </span>
                  <span className="font-display text-base">{tab.tabLabel}</span>
                </button>
              );
            })}

            <div className="pt-4 pl-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                {current.photoCaption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                id={`solutions-panel-${current.id}`}
                aria-labelledby={`solutions-tab-${current.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                <div className="max-w-2xl space-y-3">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-xs ${accent.badge}`}
                  >
                    {current.badge}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug drop-shadow-xs">
                    {current.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed drop-shadow-xs">
                    {current.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/20">
                  {current.outcomes.map((outcome) => (
                    <div key={outcome} className="space-y-2.5">
                      <CheckCircle2 className={`w-5 h-5 ${accent.iconActive}`} />
                      <p className="text-sm text-white leading-relaxed font-medium drop-shadow-xs">
                        {outcome}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-200 mr-1">
                      Módulos envolvidos:
                    </span>
                    {current.recommendedModules.map((mod) => (
                      <span
                        key={mod}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-xs ${accent.pill}`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {mod}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#agendar-demo"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:opacity-80 transition"
                  >
                    Agendar conversa técnica
                    <ArrowRight className={`w-4 h-4 ${accent.arrow}`} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}