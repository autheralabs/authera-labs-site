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
              1. Objeto e Identificação
            </h2>
            <p>
              Este portal é mantido por{" "}
              <strong>AUTHERA LABS INOVA SIMPLES</strong> (&ldquo;Authera
              Labs&rdquo;), inscrita no CNPJ sob o nº{" "}
              <strong>66.419.793/0001-96</strong>, com sede na Rua Dr. Ricardo
              Benetton Martins, 1.000 — Prédio 16, Parque II do Polo de Alta
              Tecnologia (Bosque das Palmeiras), Campinas/SP, CEP 13086-510, e
              tem caráter institucional e informativo sobre as soluções
              corporativas Authera AI Gateway, Authera CyberGuard e Authera
              Sign.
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
              3. Uso Adequado e Atendimento Automatizado
            </h2>
            <p>
              Ao utilizar os ambientes demonstrativos, o atendimento virtual
              (Vera) e os canais de contato, o usuário compromete-se a não
              inserir dados pessoais sensíveis ou informações confidenciais de
              terceiros sem autorização, bem como a não realizar testes
              automatizados de carga sem acordo prévio por escrito. As
              informações prestadas no atendimento automatizado têm caráter
              informativo e devem ser validadas com nossa equipe técnica antes
              de contratações ou implantações em produção.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              4. Foro
            </h2>
            <p>
              Estes Termos são regidos pelas leis da República Federativa do
              Brasil, ficando eleito o foro da Comarca de Campinas/SP para
              dirimir eventuais controvérsias decorrentes de sua interpretação.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}