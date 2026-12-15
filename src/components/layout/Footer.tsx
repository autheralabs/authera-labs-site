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

      {/* Linha divisória sutil em degradê em vez de borda rígida */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-400/25 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna Marca */}
          <div className="lg:col-span-4 space-y-5">
            <AutheraLogo size="md" variant="dark" />

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Engenharia de segurança, governança corporativa de Inteligência
              Artificial e criptografia pós-quântica para organizações que
              operam dados críticos.
            </p>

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

          {/* Institucional */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Institucional
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${COMMERCIAL_EMAIL}`}
                  className="text-slate-300 hover:text-sky-300 transition whitespace-nowrap"
                >
                  {COMMERCIAL_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/autheralabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 sm:pr-36">
          <p>© {new Date().getFullYear()} Authera Labs. Todos os direitos reservados.</p>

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