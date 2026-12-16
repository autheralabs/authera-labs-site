"use client";

import React from "react";
import Link from "next/link";
import { AutheraLogo } from "@/components/ui/AutheraLogo";
import { COMMERCIAL_EMAIL, WHATSAPP_NUMBER } from "@/data/siteContent";

export function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Gostaria de falar com a equipe da Authera Labs."
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#0B101E] text-slate-300">
      {/* Atmosfera luminosa no padrão da plataforma */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 50% 90%, rgba(99, 102, 241, 0.16) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 78%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0B101E] to-transparent" />
      </div>

      {/* Linha divisória sutil em degradê */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-400/25 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna Marca + Dados Empresariais */}
          <div className="lg:col-span-4 space-y-5">
            <AutheraLogo size="md" variant="dark" />

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Engenharia de segurança, governança corporativa de Inteligência
              Artificial e criptografia pós-quântica para organizações que
              operam dados críticos.
            </p>

            <div className="text-xs text-slate-400 leading-relaxed space-y-1 pt-1">
              <p className="font-semibold text-slate-300">
                AUTHERA LABS INOVA SIMPLES — CNPJ: 66.419.793/0001-96
              </p>
              <p className="text-slate-400">
                Rua Dr. Ricardo Benetton Martins, 1.000 — Prédio 16, Parque II
                do Polo de Alta Tecnologia (Bosque das Palmeiras) — Campinas -
                SP, CEP: 13086-510
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#agendar-demo"
                className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition"
              >
                Solicitar Demo
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 transition"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Plataforma */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Plataforma
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#ecossistema"
                  className="text-slate-300 hover:text-white transition"
                >
                  Authera AI Gateway
                </a>
              </li>
              <li>
                <a
                  href="#ecossistema"
                  className="text-slate-300 hover:text-white transition"
                >
                  Authera CyberGuard
                </a>
              </li>
              <li>
                <a
                  href="#ecossistema"
                  className="text-slate-300 hover:text-white transition"
                >
                  Authera Sign (PQC)
                </a>
              </li>
              <li>
                <a
                  href="#arquitetura"
                  className="text-slate-300 hover:text-white transition"
                >
                  Arquitetura & Fluxo
                </a>
              </li>
            </ul>
          </div>

          {/* Confiança & Privacidade */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Confiança & Privacidade
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacidade"
                  className="text-slate-300 hover:text-white transition"
                >
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link
                  href="/termos"
                  className="text-slate-300 hover:text-white transition"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${COMMERCIAL_EMAIL}?subject=${encodeURIComponent(
                    "Solicitação DPO / Privacidade — Authera Labs"
                  )}`}
                  className="text-slate-300 hover:text-white transition"
                >
                  Canal do DPO / Privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* Institucional + Ícones Sociais */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Institucional
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${COMMERCIAL_EMAIL}`}
                  className="text-slate-300 hover:text-sky-300 transition whitespace-nowrap"
                >
                  {COMMERCIAL_EMAIL}
                </a>
              </li>
              <li className="pt-1 flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/company/147111719/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn da Authera Labs"
                  title="LinkedIn"
                  className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-indigo-500/20 border border-white/15 hover:border-sky-400/50 text-slate-300 hover:text-white flex items-center justify-center transition"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>

                <a
                  href="https://github.com/autheralabs/authera-labs-site"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub da Authera Labs"
                  title="GitHub"
                  className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-indigo-500/20 border border-white/15 hover:border-sky-400/50 text-slate-300 hover:text-white flex items-center justify-center transition"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 sm:pr-36">
          <p>
            © {new Date().getFullYear()} AUTHERA LABS INOVA SIMPLES. Todos os
            direitos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacidade" className="hover:text-white transition">
              Privacidade
            </Link>
            <Link href="/termos" className="hover:text-white transition">
              Termos de Uso
            </Link>
            <span className="text-slate-500">autheralabs.com.br</span>
          </div>
        </div>
      </div>
    </footer>
  );
}