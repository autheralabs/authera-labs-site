"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function VideoHighlight() {
  return (
    <section
      id="destaque"
      className="py-16 lg:py-24 bg-slate-50/70 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <MotionReveal>
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-950 shadow-xl shadow-slate-900/10 min-h-[420px] flex items-center">
            {/* Camada visual com fotografia corporativa e gradiente direcional */}
            <img
              src="/images/team-governance.webp"
              alt="Equipe executiva revisando políticas de governança de IA"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-indigo-950/70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 w-[440px] h-[440px] rounded-full bg-indigo-500/20 blur-3xl"
            />

            {/* Card de conteúdo sobreposto */}
            <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16">
              <div className="max-w-2xl rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/15 p-6 sm:p-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  <span>Governança contínua</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                  Adote IA em escala com regras que a TI e o jurídico conseguem verificar.
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-white/10">
                  <div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-sky-400">
                      Antes do envio
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      CPF, e-mails e chaves de acesso são mascarados antes de sair da rede da empresa.
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-indigo-300">
                      Art. 46
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      Registros de acesso que ajudam a demonstrar as medidas de segurança da LGPD.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#agendar-demo"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 transition"
                  >
                    Agendar demonstração
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}