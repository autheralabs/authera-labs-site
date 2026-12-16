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
              1. Identificação da Controladora
            </h2>
            <p>
              A controladora dos dados pessoais tratados neste portal é a{" "}
              <strong>AUTHERA LABS INOVA SIMPLES</strong> (&ldquo;Authera
              Labs&rdquo;), inscrita no CNPJ sob o nº{" "}
              <strong>66.419.793/0001-96</strong>, com sede na Rua Dr. Ricardo
              Benetton Martins, 1.000 — Prédio 16, Parque II do Polo de Alta
              Tecnologia (Bosque das Palmeiras), Campinas/SP, CEP 13086-510, em
              conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº
              13.709/2018 — LGPD).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Dados Coletados, Finalidades e Bases Legais
            </h2>
            <p>
              Coletamos apenas os dados fornecidos voluntariamente por você nos
              canais de contato ou agendamento de demonstração (como nome,
              e-mail corporativo, empresa e mensagem), tratados com fundamento
              na execução de procedimentos preliminares relacionados a contrato
              (art. 7º, V, da LGPD) e no legítimo interesse para resposta
              comercial e segurança da aplicação (art. 7º, IX, da LGPD).
            </p>
            <p>
              As simulações realizadas no sandbox interativo do{" "}
              <strong>Authera AI Gateway</strong> são executadas localmente no
              seu navegador. No canal de atendimento virtual (Vera), apenas as
              mensagens enviadas na sessão são processadas para gerar a resposta
              técnica, sem armazenamento permanente de histórico no servidor.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Operadores Tecnológicos e Retenção
            </h2>
            <p>
              Para viabilizar a hospedagem, entrega segura e atendimento deste
              portal, contamos com operadores de infraestrutura e comunicação
              sob obrigações contratuais de segurança e confidencialidade,
              incluindo Cloudflare (hospedagem e roteamento de API), Groq
              (processamento de linguagem natural no atendimento virtual),
              Google Workspace (comunicação corporativa) e WhatsApp Business
              (quando o contato é iniciado pelo titular).
            </p>
            <p>
              Os dados de contato comercial são mantidos apenas pelo período
              necessário ao atendimento da solicitação e ao cumprimento de
              eventuais obrigações legais ou regulatórias. Não utilizamos
              cookies de rastreamento publicitário de terceiros.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">
              4. Direitos do Titular e Canal de Privacidade
            </h2>
            <p>
              Você pode solicitar confirmação de tratamento, acesso, correção,
              anonimização ou eliminação de seus dados pessoais a qualquer
              momento pelo canal oficial:{" "}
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