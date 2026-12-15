"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  EyeOff,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const NARRATIVE_SLIDES = [
  {
    step: "O cenário",
    title: "A adoção de IA cresceu mais rápido que os controles de segurança.",
    description:
      "Colaboradores já utilizam assistentes generativos diariamente para resumir contratos, analisar planilhas e escrever código — muitas vezes sem que a área de TI ou Compliance tenha visibilidade.",
    highlight:
      "Sem saber quais ferramentas estão em uso, não há como definir uma regra.",
    badge: "Sem visibilidade de prompts",
    glowColor: "rgba(20, 184, 166, 0.18)",
    icon: <EyeOff className="w-5 h-5 text-teal-300" />,
  },
  {
    step: "O risco",
    title: "Um único prompt sem filtro pode expor CPFs, contratos e credenciais.",
    description:
      "Quando informações confidenciais são enviadas sem sanitização para modelos externos, a empresa perde rastreabilidade e fica exposta a incidentes regulatórios perante a LGPD.",
    highlight:
      "Firewall e VPN registram a conexão, mas não mostram o que foi colado no prompt.",
    badge: "Risco regulatório e vazamento de PII",
    glowColor: "rgba(56, 189, 248, 0.18)",
    icon: <AlertTriangle className="w-5 h-5 text-sky-300" />,
  },
  {
    step: "Nossa abordagem",
    title: "Mostrar o uso primeiro, bloquear só o que a gestão decidir.",
    description:
      "Bloquear tudo costuma levar a equipe para contas pessoais, fora da vista da TI. A Authera começa mostrando o que acontece e deixa a gestão decidir, caso a caso, entre acompanhar, alertar ou bloquear.",
    highlight:
      "A equipe continua usando IA, com regras que a TI consegue verificar.",
    badge: "Controle granular + produtividade",
    glowColor: "rgba(16, 185, 129, 0.18)",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-300" />,
  },
];

export function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = NARRATIVE_SLIDES[activeIndex];

  const prevSlide = () =>
    setActiveIndex((prev) =>
      prev === 0 ? NARRATIVE_SLIDES.length - 1 : prev - 1
    );

  const nextSlide = () =>
    setActiveIndex((prev) =>
      prev === NARRATIVE_SLIDES.length - 1 ? 0 : prev + 1
    );

  return (
    <section className="relative overflow-hidden bg-[#0B101E] text-white py-24 lg:py-32">
      {/* Iluminação radial centralizada (não toca as bordas superior nem inferior) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-[background] duration-700"
        style={{
          background: `radial-gradient(ellipse 56% 48% at 34% 50%, ${current.glowColor} 0%, rgba(99, 102, 241, 0.08) 45%, transparent 75%)`,
        }}
      />

      {/* Grafismo geométrico no fundo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        fill="none"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[680px] h-[520px] opacity-30"
      >
        <defs>
          <radialGradient id="problem-mesh-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0B101E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="480" cy="300" r="260" stroke="url(#problem-mesh-grad)" strokeWidth="1.5" />
        <circle cx="480" cy="300" r="195" stroke="url(#problem-mesh-grad)" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="480" cy="300" r="130" stroke="url(#problem-mesh-grad)" strokeWidth="1.5" />
        <line x1="180" y1="300" x2="780" y2="300" stroke="url(#problem-mesh-grad)" strokeWidth="1" />
        <line x1="480" y1="20" x2="480" y2="580" stroke="url(#problem-mesh-grad)" strokeWidth="1" />
      </svg>

      {/* Dissolução suave nas extremidades para evitar linha divisória */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B101E] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B101E] to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-teal-400" />
                    <span className="text-sm font-semibold text-teal-300">
                      {current.step}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                    {current.title}
                  </h2>

                  <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                    {current.description}
                  </p>

                  <p className="text-sm sm:text-base font-semibold text-teal-200 pt-1">
                    {current.highlight}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between max-w-2xl">
                <div className="flex items-center gap-2">
                  {NARRATIVE_SLIDES.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      aria-label={`Ir para etapa ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-8 bg-teal-400"
                          : "w-2 bg-white/25 hover:bg-white/45"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Anterior"
                    onClick={prevSlide}
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-slate-200 hover:border-teal-400 hover:bg-white/[0.12] transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Próximo"
                    onClick={nextSlide}
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-slate-200 hover:border-teal-400 hover:bg-white/[0.12] transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-900/65 backdrop-blur-md border border-white/12 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                    {current.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-teal-500/15 text-teal-200 border border-teal-400/30">
                    {current.badge}
                  </span>
                </div>

                <div className="space-y-2.5 pt-1">
                  {NARRATIVE_SLIDES.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-xs sm:text-sm font-medium transition ${
                        idx === activeIndex
                          ? "bg-teal-600/90 text-white border-teal-400/70 shadow-lg shadow-teal-900/40"
                          : "bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      {item.step}: {item.badge}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}