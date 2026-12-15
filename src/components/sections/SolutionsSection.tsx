"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Scale,
  Code2,
  Lock,
  CheckCircle2,
  ArrowRight,
  Layers,
} from "lucide-react";
import { SOLUTIONS_TABS, SolutionId } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

const SOLUTION_TAB_ICONS: Record<SolutionId, React.ReactNode> = {
  lgpd: <Scale className="w-4 h-4" />,
  engenharia: <Code2 className="w-4 h-4" />,
  juridico: <Lock className="w-4 h-4" />,
};

export function SolutionsSection() {
  const [activeId, setActiveId] = useState<SolutionId>("lgpd");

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

  const current =
    SOLUTIONS_TABS.find((tab) => tab.id === activeId) ?? SOLUTIONS_TABS[0];

  return (
    <section
      id="solucoes"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600">
              Soluções por Área
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Proteção desenhada para cada frente da operação.
            </h2>
          </div>

          {/* Seletor de Abas Horizontais com Sublinhado */}
          <div
            role="tablist"
            aria-label="Soluções por área"
            className="flex flex-wrap items-center gap-2 sm:gap-4 border-b border-slate-200"
          >
            {SOLUTIONS_TABS.map((tab) => {
              const isSelected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-3 py-3 text-sm font-display font-bold transition ${
                    isSelected
                      ? "text-indigo-600"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {SOLUTION_TAB_ICONS[tab.id]}
                  <span>{tab.tabLabel}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="solutions-tab-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Painel Imersivo com Foto Humana no Fundo (Estilo Palo Alto Solutions) */}
        <MotionReveal delay={0.08} className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-950 shadow-2xl shadow-slate-950/12 min-h-[520px] flex items-center"
            >
              {/* Fotografia Humana ocupando o fundo todo */}
              <img
                src={current.image}
                alt={current.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Gradiente direcional: legibilidade total à esquerda, cena humana visível à direita */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 lg:via-slate-950/82 to-slate-950/30"
              />

              {/* Conteúdo sobreposto */}
              <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-6">
                  <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/25 text-indigo-200 border border-indigo-400/35 backdrop-blur-xs">
                    {current.badge}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                    {current.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                    {current.description}
                  </p>

                  <ul className="space-y-3 pt-1">
                    {current.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-300">
                        <Layers className="w-3.5 h-3.5 text-sky-400" />
                        Módulos:
                      </span>
                      {current.recommendedModules.map((mod) => (
                        <span
                          key={mod}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white/15 backdrop-blur-md border border-white/20 text-white"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#agendar-demo"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 transition"
                    >
                      Falar com especialista
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Legenda Flutuante no Canto Direito */}
                <div className="lg:col-span-5 flex lg:justify-end">
                  <div className="max-w-xs rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 p-4">
                    <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-400">
                      {current.tabLabel}
                    </div>
                    <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                      {current.photoCaption}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </MotionReveal>
      </div>
    </section>
  );
}