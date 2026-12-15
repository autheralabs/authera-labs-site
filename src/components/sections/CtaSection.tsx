"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { COMMERCIAL_EMAIL, WHATSAPP_NUMBER } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function CtaSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("Authera AI Gateway");
  const [submitted, setSubmitted] = useState(false);

  const buildMessage = () =>
    `Olá! Me chamo ${name || "visitante"} (${
      company || "empresa"
    }) e gostaria de agendar uma demonstração da solução ${interest} da Authera Labs. Meu e-mail corporativo é ${
      email || "não informado"
    }.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildMessage()
  )}`;

  const mailtoUrl = `mailto:${COMMERCIAL_EMAIL}?subject=${encodeURIComponent(
    `Solicitação de Demo — ${interest} (${company || "Authera Labs"})`
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <section
      id="agendar-demo"
      className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-indigo-50/40 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Coluna Esquerda: Proposta de Valor Comercial */}
          <MotionReveal className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Prova de conceito e diagnóstico</span>
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-tight">
              Converse com a equipe técnica antes de decidir qualquer coisa.
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              Agende uma sessão técnica de 25 minutos com nossa equipe de
              engenharia para avaliar o cenário de uso de IA da sua empresa e
              estruturar um piloto controlado.
            </p>

            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Demonstração ao vivo de bloqueio de PII e auditoria</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Mapeamento de requisitos LGPD e arquitetura de rede</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Escopo de PoC sob medida sem impacto no ambiente atual</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
              <a
                href={`mailto:${COMMERCIAL_EMAIL}`}
                className="inline-flex items-center gap-2 font-medium text-slate-800 hover:text-indigo-600 transition"
              >
                <Mail className="w-4 h-4 text-indigo-600" />
                {COMMERCIAL_EMAIL}
              </a>
            </div>
          </MotionReveal>

          {/* Coluna Direita: Formulário B2B */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-lg shadow-slate-900/5">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      Solicitar demonstração
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Preencha os dados abaixo para falar diretamente com nosso
                      time comercial e técnico.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Seu nome *
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Mariana Silva"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-company"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Empresa *
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nome da organização"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        E-mail corporativo *
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@empresa.com.br"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-interest"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Solução prioritária
                      </label>
                      <select
                        id="demo-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600"
                      >
                        <option value="Authera AI Gateway">
                          Authera AI Gateway (DLP e IA)
                        </option>
                        <option value="Authera CyberGuard">
                          Authera CyberGuard (Serviço gerenciado)
                        </option>
                        <option value="Authera Sign">
                          Authera Sign (Assinatura Pós-Quântica)
                        </option>
                        <option value="Ecossistema Completo">
                          Ecossistema Completo
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition"
                    >
                      Escolher como enviar
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-slate-800 border border-slate-300 hover:bg-slate-50 transition"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      WhatsApp Direto
                    </a>
                  </div>
                </form>
              ) : (
                <div className="space-y-5 py-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      Solicitação preparada, {name}!
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Escolha abaixo o canal preferido para concluir o envio com
                      os dados da <strong>{company}</strong> já preenchidos:
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Enviar pelo WhatsApp
                    </a>
                    <a
                      href={mailtoUrl}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-slate-800 border border-slate-300 hover:bg-slate-50 transition"
                    >
                      <Mail className="w-4 h-4 text-indigo-600" />
                      Enviar por E-mail
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-medium text-slate-500 hover:text-indigo-600"
                  >
                    Editar dados preenchidos
                  </button>
                </div>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}