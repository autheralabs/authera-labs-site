"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Play, ShieldCheck } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const FALLBACK_HERO_IMAGE =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=85";

export function Hero() {
  const [imgSrc, setImgSrc] = useState("/images/hero-executive.webp");
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgSrc(FALLBACK_HERO_IMAGE);
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0B101E] text-white min-h-[88vh] flex items-center pt-32 pb-20 lg:pt-36 lg:pb-24">
      {/* Plano de fundo completo com a fotografia integrada à direita */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          ref={imgRef}
          src={imgSrc}
          onError={() => {
            if (imgSrc !== FALLBACK_HERO_IMAGE) {
              setImgSrc(FALLBACK_HERO_IMAGE);
            }
          }}
          alt=""
          className="w-full h-full object-cover object-[72%_25%] opacity-75"
        />

        {/* Desfoque progressivo na esquerda para transição orgânica da foto */}
        <div
          className="absolute inset-0 backdrop-blur-md bg-[#0B101E]/35"
          style={{
            maskImage:
              "linear-gradient(to right, black 26%, rgba(0,0,0,0.65) 48%, transparent 74%)",
            WebkitMaskImage:
              "linear-gradient(to right, black 26%, rgba(0,0,0,0.65) 48%, transparent 74%)",
          }}
        />

        {/* Degradê direcional para contraste do texto à esquerda e foto nítida à direita */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B101E] via-[#0B101E]/85 to-[#0B101E]/55 lg:bg-gradient-to-r lg:from-[#0B101E] lg:via-[#0B101E]/88 lg:to-[#0B101E]/25" />

        {/* Ondas luminosas sutis na identidade Authera */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-45"
        >
          <defs>
            <linearGradient id="hero-wave-grad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
              <stop offset="45%" stopColor="#6366F1" stopOpacity="0.65" />
              <stop offset="85%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 14, 28, 42, 56, 70].map((offset) => (
            <path
              key={offset}
              d={`M -60 ${560 + offset} C 340 ${380 - offset}, 680 ${640 + offset}, 1500 ${260 - offset}`}
              stroke="url(#hero-wave-grad)"
              strokeWidth="1.25"
            />
          ))}
        </svg>

        {/* Brilho radial índigo atrás do título */}
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-indigo-600/20 blur-3xl" />

        {/* Suavização longa na base para emendar sem linha com a segunda tela */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B101E] via-[#0B101E]/80 to-transparent" />
      </div>

      {/* Conteúdo Flutuante à Esquerda */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Authera AI Gateway • Governança e DLP</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.1]">
            Use IA na empresa sem perder o controle dos dados.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            A Authera mostra quais ferramentas de IA a sua equipe usa, mascara
            dados sensíveis antes de chegarem ao modelo e acompanha o ambiente
            com uma equipe ao lado da TI.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#agendar-demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition"
            >
              Agendar demonstração
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#ecossistema"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-white/[0.07] hover:bg-white/[0.14] border border-white/20 backdrop-blur-xs transition"
            >
              <Play className="w-3.5 h-3.5 text-sky-400 fill-sky-400" />
              Testar o mascaramento
            </a>
          </div>

          <div className="pt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-400" />
              Apoio ao Art. 46 da LGPD
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-400" />
              Registros para auditoria
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-400" />
              Algoritmos padronizados pelo NIST
            </span>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}