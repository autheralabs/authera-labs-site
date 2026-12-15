import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Termos de Uso | Authera Labs",
  description: "Termos e condições de uso do site institucional da Authera Labs.",
};

export default function TermosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 py-16 lg:py-24">
        <article className="max-w-3xl mx-auto px-6 space-y-6 text-slate-700 leading-relaxed">
          <div className="border-b border-slate-200 pb-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600">
              Condições Gerais
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950">
              Termos de Uso
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              Última atualização: Dezembro de 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              1. Objeto
            </h2>
            <p>
              Este site tem caráter institucional e informativo sobre as
              soluções corporativas da <strong>Authera Labs</strong> (Authera AI
              Gateway, Authera CyberGuard e Authera Sign).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Propriedade Intelectual
            </h2>
            <p>
              Marcas, logotipos, interfaces, textos, diagramas e códigos
              disponibilizados neste portal pertencem à Authera Labs e são
              protegidos pela legislação aplicável de propriedade intelectual.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Uso Adequado
            </h2>
            <p>
              Ao utilizar os ambientes demonstrativos e canais de contato, o
              usuário compromete-se a não inserir informações confidenciais de
              terceiros sem autorização e a não realizar testes automatizados de
              carga sem acordo prévio por escrito.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}