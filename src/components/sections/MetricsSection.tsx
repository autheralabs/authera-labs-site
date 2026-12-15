"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { ONBOARDING_COMMITMENTS, ONBOARDING_STEPS } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

const CARD_ACCENTS = [
  "from-indigo-50 via-violet-50/70 to-white border-indigo-100 text-indigo-600",
  "from-sky-50 via-indigo-50/60 to-white border-sky-100 text-sky-700",
  "from-violet-50 via-fuchsia-50/50 to-white border-violet-100 text-violet-600",
];

export function MetricsSection() {
  return (
    <section id="como-comecamos" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-2xl">
          <span className="text-sm font-semibold text-indigo-600">
            Como começamos
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Implantação gradual, sem virar a operação de cabeça para baixo.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Estruturamos a entrada da plataforma em três fases previsíveis,
            começando por visibilidade antes de aplicar qualquer bloqueio.
          </p>
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {ONBOARDING_STEPS.map((item, idx) => (
            <MotionReveal key={item.title} delay={idx * 0.08}>
              <div className="h-full flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-indigo-200 transition">
                <div>
                  <div
                    className={`rounded-xl bg-gradient-to-r border p-4 flex items-center justify-between gap-3 ${
                      CARD_ACCENTS[idx % CARD_ACCENTS.length]
                    }`}
                  >
                    <span className="font-mono text-xs font-bold uppercase">
                      {item.step}
                    </span>
                    <span className="text-xs font-medium text-slate-700 text-right">
                      {item.when}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  Acompanhamento junto à TI
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* Compromissos operacionais */}
        <MotionReveal delay={0.18} className="mt-10">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-6 sm:p-8">
            <div className="text-sm font-display font-bold text-slate-950 mb-4">
              Compromissos de transparência operacional
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ONBOARDING_COMMITMENTS.map((commitment) => (
                <div
                  key={commitment}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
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