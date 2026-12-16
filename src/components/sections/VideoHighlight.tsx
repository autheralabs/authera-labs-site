"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function VideoHighlight() {
  return (
    <section
      id="destaque"
      className="relative overflow-hidden bg-[#0B101E] text-white py-24 lg:py-32"
    >
      {/* Vídeo de fundo integrado ao tema escuro */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-[72%_center] opacity-75"
        >
          <source src="/videos/video_2.mp4.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0 backdrop-blur-md bg-[#0B101E]/25"
          style={{
            maskImage:
              "linear-gradient(to right, black 22%, rgba(0,0,0,0.5) 45%, transparent 66%)",
            WebkitMaskImage:
              "linear-gradient(to right, black 22%, rgba(0,0,0,0.5) 45%, transparent 66%)",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0B101E] via-[#0B101E]/82 to-[#0B101E]/18" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B101E] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B101E] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-2xl space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Governança contínua</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.14]">
            Adote IA em escala com regras que a TI e o jurídico conseguem verificar.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/15">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-sky-400">
                Antes do envio
              </div>
              <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                CPF, e-mails e chaves de acesso são mascarados antes de sair da rede da empresa.
              </p>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-indigo-300">
                Art. 46
              </div>
              <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                Registros de acesso que ajudam a demonstrar as medidas de segurança da LGPD.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#agendar-demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 shadow-lg transition"
            >
              Agendar demonstração
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}