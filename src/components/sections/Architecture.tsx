"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  UserCheck,
  Shield,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { ARCHITECTURE_TABS } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

const NODE_ICONS = [
  <UserCheck key="o" className="w-5 h-5 text-slate-200" />,
  <Shield key="a" className="w-5 h-5 text-indigo-400" />,
  <FileCheck2 key="g" className="w-5 h-5 text-sky-400" />,
  <Sparkles key="d" className="w-5 h-5 text-violet-400" />,
];

export function Architecture() {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_TABS[0].id);

  const activeTab =
    ARCHITECTURE_TABS.find((t) => t.id === selectedId) ?? ARCHITECTURE_TABS[0];

  return (
    <section
      id="arquitetura"
      className="relative overflow-hidden py-20 lg:py-28 bg-[#0B1120] text-white border-y border-slate-800"
    >
      {/* Papel de parede geométrico diagonal */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
      >
        <defs>
          <pattern
            id="arch-diagonal-lines"
            width="28"
            height="28"
            patternTransform="rotate(35 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="28"
              stroke="rgba(99, 102, 241, 0.22)"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arch-diagonal-lines)" />
      </svg>

      {/* Brilho radial índigo no canto superior direito */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-indigo-600/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-3xl">
          <span className="text-sm font-semibold text-sky-400">
            Arquitetura e fluxo operacional
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Como a Authera atua entre a operação e os modelos de IA.
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Integração por proxy ou API. A equipe continua usando as ferramentas de sempre.
          </p>
        </MotionReveal>

        <MotionReveal
          delay={0.08}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Coluna Esquerda: Abas Verticais */}
          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-2 space-y-1.5">
            {ARCHITECTURE_TABS.map((tab) => {
              const isActive = tab.id === selectedId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedId(tab.id)}
                  className={`w-full text-left px-4 py-4 rounded-xl transition border ${
                    isActive
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-950/40 font-semibold"
                      : "bg-transparent text-slate-300 border-transparent hover:bg-white/[0.06] hover:text-white font-medium"
                  }`}
                >
                  <div className="text-sm font-display">{tab.title}</div>
                </button>
              );
            })}
          </div>

          {/* Coluna Direita: Diagrama Dinâmico + Passos */}
          <div className="lg:col-span-8 rounded-3xl border border-white/12 bg-slate-900/80 backdrop-blur-md p-6 sm:p-10 shadow-2xl space-y-8">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {activeTab.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeTab.summary}
              </p>
            </div>

            {/* Fluxo Horizontal em 4 Nós Dinâmicos */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
              {activeTab.flow.map((node, index) => (
                <div
                  key={node.name}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-4 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                      {NODE_ICONS[index]}
                    </div>
                    {index < 3 && (
                      <ArrowRight className="hidden sm:block w-4 h-4 text-slate-500" />
                    )}
                  </div>
                  <div className="mt-4">
                    <div className="text-xs font-semibold text-sky-400">
                      {node.label}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {node.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Lista Numerada dos Passos */}
            <ol className="space-y-3 pt-4 border-t border-white/10">
              {activeTab.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-slate-200"
                >
                  <span className="w-6 h-6 rounded-full bg-indigo-500/25 text-indigo-200 border border-indigo-400/40 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}