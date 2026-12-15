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
  <Sparkles key="d" className="w-5 h-5 text-emerald-400" />,
];

export function Architecture() {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_TABS[0].id);

  const activeTab =
    ARCHITECTURE_TABS.find((t) => t.id === selectedId) ?? ARCHITECTURE_TABS[0];

  return (
    <section
      id="arquitetura"
      className="relative overflow-hidden bg-[#0B101E] text-white py-24 lg:py-32"
    >
      {/* Brilho radial índigo e linhas diagonais sutis */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[480px] rounded-full bg-indigo-600/20 blur-3xl" />

        <svg className="absolute inset-0 w-full h-full opacity-20">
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
                stroke="rgba(99, 102, 241, 0.35)"
                strokeWidth="1.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#arch-diagonal-lines)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-indigo-400" />
            <span className="text-sm font-semibold text-indigo-400">
              Arquitetura e fluxo operacional
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Como a Authera atua entre a operação e os modelos de IA.
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Integração por proxy ou API. A equipe continua usando as ferramentas de sempre.
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-2 space-y-1.5">
            {ARCHITECTURE_TABS.map((tab) => {
              const isActive = tab.id === selectedId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedId(tab.id)}
                  className={`w-full text-left px-4 py-4 rounded-xl transition border ${
                    isActive
                      ? "bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/25 font-bold"
                      : "bg-transparent text-slate-300 border-transparent hover:bg-white/[0.06] hover:text-white font-medium"
                  }`}
                >
                  <div className="text-sm font-display">{tab.title}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-3xl border border-indigo-400/20 bg-slate-950/75 backdrop-blur-md p-6 sm:p-10 shadow-2xl space-y-8">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {activeTab.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeTab.summary}
              </p>
            </div>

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
                    <div className="text-xs font-semibold text-indigo-400">
                      {node.label}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {node.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <ol className="space-y-3 pt-4 border-t border-white/10">
              {activeTab.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-slate-200"
                >
                  <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/35 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}