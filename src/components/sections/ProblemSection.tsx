"use client";

import React, { useState } from "react";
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
    icon: <EyeOff className="w-6 h-6 text-indigo-600" />,
  },
  {
    step: "O risco",
    title: "Um único prompt sem filtro pode expor CPFs, contratos e credenciais.",
    description:
      "Quando informações confidenciais são enviadas sem sanitização para modelos externos, a empresa perde rastreabilidade e fica exposta a incidentes regulatórios perante a LGPD.",
    highlight:
      "Firewall e VPN registram a conexão, mas não mostram o que foi colado no prompt.",
    badge: "Risco regulatório e vazamento de PII",
    icon: <AlertTriangle className="w-6 h-6 text-amber-600" />,
  },
  {
    step: "Nossa abordagem",
    title: "Mostrar o uso primeiro, bloquear só o que a gestão decidir.",
    description:
      "Bloquear tudo costuma levar a equipe para contas pessoais, fora da vista da TI. A Authera começa mostrando o que acontece e deixa a gestão decidir, caso a caso, entre acompanhar, alertar ou bloquear.",
    highlight:
      "A equipe continua usando IA, com regras que a TI consegue verificar.",
    badge: "Controle granular + produtividade",
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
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
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <MotionReveal>
          <div className="relative rounded-3xl bg-gradient-to-br from-indigo-50/90 via-violet-50/60 to-sky-50/70 border border-indigo-100 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Texto narrativo */}
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-sm font-semibold text-indigo-600">
                  {current.step}
                </span>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight leading-tight">
                  {current.title}
                </h2>

                <p className="text-base text-slate-600 leading-relaxed">
                  {current.description}
                </p>

                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  {current.highlight}
                </p>
              </div>

              {/* Card visual lateral */}
              <div className="lg:col-span-5">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-indigo-100/90 p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                      {current.icon}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                      {current.badge}
                    </span>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {NARRATIVE_SLIDES.map((item, idx) => (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition ${
                          idx === activeIndex
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                            : "bg-slate-50/80 text-slate-700 border-slate-200/80 hover:bg-white"
                        }`}
                      >
                        {item.step}: {item.badge}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Controles inferiores */}
            <div className="mt-10 pt-6 border-t border-indigo-200/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {NARRATIVE_SLIDES.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    aria-label={`Ir para etapa ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-indigo-600"
                        : "w-2.5 bg-indigo-300/80 hover:bg-indigo-400"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Anterior"
                  onClick={prevSlide}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Próximo"
                  onClick={nextSlide}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}