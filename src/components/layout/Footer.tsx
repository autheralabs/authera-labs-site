import React from "react";
import Link from "next/link";
import { AutheraLogo } from "@/components/ui/AutheraLogo";
import { COMMERCIAL_EMAIL, WHATSAPP_NUMBER } from "@/data/siteContent";

export function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Vim pelo site da Authera Labs e gostaria de falar com a equipe."
  )}`;

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">
          {/* Coluna Marca */}
          <div className="lg:col-span-4 space-y-4">
            <AutheraLogo size="md" variant="light" showTagline />
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Engenharia de segurança, governança corporativa de Inteligência
              Artificial e criptografia pós-quântica para organizações que
              operam dados críticos.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#agendar-demo"
                className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition"
              >
                Solicitar Demo
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-xs font-semibold text-slate-800 border border-slate-300 hover:border-slate-400 transition"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Coluna Plataforma */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Plataforma
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a href="#ecossistema" className="hover:text-indigo-600 transition">
                  Authera AI Gateway
                </a>
              </li>
              <li>
                <a href="#ecossistema" className="hover:text-indigo-600 transition">
                  Authera CyberGuard
                </a>
              </li>
              <li>
                <a href="#ecossistema" className="hover:text-indigo-600 transition">
                  Authera Sign (PQC)
                </a>
              </li>
              <li>
                <a href="#arquitetura" className="hover:text-indigo-600 transition">
                  Arquitetura & Fluxo
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna Governança & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Confiança & Privacidade
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/privacidade" className="hover:text-indigo-600 transition">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-indigo-600 transition">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <a
                  href="mailto:privacidade@autheralabs.com.br"
                  className="hover:text-indigo-600 transition"
                >
                  Canal do DPO / Privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna Contato & Redes */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Institucional
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href={`mailto:${COMMERCIAL_EMAIL}`}
                  className="hover:text-indigo-600 transition break-all"
                >
                  {COMMERCIAL_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/authera-labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-600 transition"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/autheralabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-600 transition"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Faixa Inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Authera Labs. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacidade" className="hover:text-slate-900 transition">
              Privacidade
            </Link>
            <Link href="/termos" className="hover:text-slate-900 transition">
              Termos de Uso
            </Link>
            <span>autheralabs.com.br</span>
          </div>
        </div>
      </div>
    </footer>
  );
}