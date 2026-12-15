import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade | Authera Labs",
  description:
    "Política de Privacidade e proteção de dados pessoais da Authera Labs em conformidade com a LGPD (Lei nº 13.709/2018).",
};

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 py-16 lg:py-24">
        <article className="max-w-3xl mx-auto px-6 space-y-6 text-slate-700 leading-relaxed">
          <div className="border-b border-slate-200 pb-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-600">
              Governança & Conformidade LGPD
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950">
              Política de Privacidade
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              Última atualização: Dezembro de 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              1. Compromisso com a Proteção de Dados
            </h2>
            <p>
              A <strong>Authera Labs</strong> trata dados pessoais em
              conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº
              13.709/2018 — LGPD), adotando medidas técnicas e administrativas
              aptas a proteger as informações contra acessos não autorizados,
              vazamentos ou destruição acidental.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Dados Coletados e Finalidade
            </h2>
            <p>
              Em nosso site institucional, coletamos apenas os dados
              fornecidos voluntariamente por você em formulários de contato ou
              agendamento de demonstração (nome, e-mail corporativo e empresa),
              utilizados exclusivamente para atendimento comercial e técnico.
            </p>
            <p>
              As simulações realizadas no sandbox interativo do{" "}
              <strong>Authera AI Gateway</strong> são executadas localmente no
              seu navegador, sem envio de prompts para servidores externos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Direitos do Titular e Contato do Encarregado (DPO)
            </h2>
            <p>
              Você pode solicitar confirmação de tratamento, acesso, correção ou
              eliminação de seus dados pessoais a qualquer momento pelo canal
              oficial:{" "}
              <a
                href="mailto:privacidade@autheralabs.com.br"
                className="font-medium text-indigo-600 hover:underline"
              >
                privacidade@autheralabs.com.br
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}