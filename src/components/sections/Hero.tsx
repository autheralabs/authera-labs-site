"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Lock,
  CheckCircle2,
  Play,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const FALLBACK_HERO_IMAGE =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=85";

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
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-28 pb-20 lg:pt-32 lg:pb-28 border-b border-slate-200/70">
      {/* Brilho radial sutil no fundo claro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-indigo-100/50 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Coluna Esquerda: Mensagem B2B */}
          <MotionReveal className="lg:col-span-6 space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-950 leading-[1.12]">
              Use IA na empresa sem perder o controle dos dados.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              A Authera mostra quais ferramentas de IA a sua equipe usa, mascara
              dados sensíveis antes de chegarem ao modelo e acompanha o ambiente
              com uma equipe ao lado da TI.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#agendar-demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 transition"
              >
                Agendar demonstração
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ecossistema"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 transition"
              >
                <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                Testar o mascaramento
              </a>
            </div>

            {/* Indicadores de governança */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Apoio ao Art. 46 da LGPD
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Registros para auditoria
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Algoritmos padronizados pelo NIST
              </span>
            </div>
          </MotionReveal>

          {/* Coluna Direita: Presença Humana + Cards de Contexto */}
          <MotionReveal delay={0.12} className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-2xl shadow-slate-900/10 aspect-[4/3]">
                <img
                  ref={imgRef}
                  src={imgSrc}
                  onError={() => {
                    if (imgSrc !== FALLBACK_HERO_IMAGE) {
                      setImgSrc(FALLBACK_HERO_IMAGE);
                    }
                  }}
                  alt="Liderança corporativa utilizando inteligência artificial com governança Authera Labs"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent"
                />

                {/* Card Flutuante Superior: Bloqueio DLP */}
                <div className="absolute top-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-4 py-3 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                      <Lock className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900">
                        Dados sensíveis mascarados
                      </div>
                      <div className="text-xs font-mono text-slate-500">
                        CPF e chave de API substituídos antes do envio
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Flutuante Inferior: Resumo Executivo */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold text-indigo-600">
                        Authera AI Gateway
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-slate-800 mt-0.5">
                        Uso de IA por área, modelo e política
                      </p>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      Em tempo real
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}