"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { ONBOARDING_COMMITMENTS, ONBOARDING_STEPS } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

const STEP_THEMES = [
  {
    headerBg: "from-sky-500/20 via-sky-500/10 to-transparent border-sky-400/25",
    stepColor: "text-sky-300",
    cardHover: "hover:border-sky-400/40",
  },
  {
    headerBg: "from-indigo-500/20 via-indigo-500/10 to-transparent border-indigo-400/25",
    stepColor: "text-indigo-300",
    cardHover: "hover:border-indigo-400/40",
  },
  {
    headerBg: "from-emerald-500/20 via-emerald-500/10 to-transparent border-emerald-400/25",
    stepColor: "text-emerald-300",
    cardHover: "hover:border-emerald-400/40",
  },
];

export function MetricsSection() {
  return (
    <section
      id="como-comecamos"
      className="relative overflow-hidden bg-[#0B101E] text-white py-24 lg:py-32"
    >
      {/* Papel de parede geométrico com iluminação centralizada (sem cortes nas bordas) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 48% at 45% 48%, rgba(99, 102, 241, 0.2) 0%, rgba(56, 189, 248, 0.1) 42%, transparent 74%)",
          }}
        />

        <svg
          viewBox="0 0 1200 600"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-25"
        >
          <defs>
            <linearGradient id="onboarding-grid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <line x1="0" y1="160" x2="1200" y2="160" stroke="url(#onboarding-grid-grad)" strokeWidth="1" />
          <line x1="0" y1="340" x2="1200" y2="340" stroke="url(#onboarding-grid-grad)" strokeWidth="1" strokeDasharray="6 8" />
          <line x1="0" y1="500" x2="1200" y2="500" stroke="url(#onboarding-grid-grad)" strokeWidth="1" />
          <circle cx="960" cy="240" r="185" stroke="url(#onboarding-grid-grad)" strokeWidth="1.25" />
          <circle cx="960" cy="240" r="115" stroke="url(#onboarding-grid-grad)" strokeWidth="1.25" strokeDasharray="4 6" />
        </svg>

        {/* Dissolução suave no topo e na base */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B101E] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B101E] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-indigo-400" />
            <span className="text-sm font-semibold text-sky-400">
              Como começamos
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Implantação gradual, sem virar a operação de cabeça para baixo.
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Estruturamos a entrada da plataforma em três fases previsíveis,
            começando por visibilidade antes de aplicar qualquer bloqueio.
          </p>
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {ONBOARDING_STEPS.map((item, idx) => {
            const theme = STEP_THEMES[idx % STEP_THEMES.length];
            return (
              <MotionReveal key={item.title} delay={idx * 0.08}>
                <div
                  className={`h-full flex flex-col justify-between rounded-2xl border border-white/12 bg-slate-900/70 backdrop-blur-md p-6 shadow-2xl transition ${theme.cardHover}`}
                >
                  <div>
                    <div
                      className={`rounded-xl bg-gradient-to-r border p-4 flex items-center justify-between gap-3 ${theme.headerBg}`}
                    >
                      <span className={`font-mono text-xs font-bold uppercase ${theme.stepColor}`}>
                        {item.step}
                      </span>
                      <span className="text-xs font-medium text-slate-200 text-right">
                        {item.when}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 text-xs font-medium text-slate-400">
                    Acompanhamento junto à TI
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        <MotionReveal delay={0.18} className="mt-10">
          <div className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/12 p-6 sm:p-8">
            <div className="text-sm font-display font-bold text-white mb-4">
              Compromissos de transparência operacional
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ONBOARDING_COMMITMENTS.map((commitment) => (
                <div
                  key={commitment}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{commitment}</span>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}