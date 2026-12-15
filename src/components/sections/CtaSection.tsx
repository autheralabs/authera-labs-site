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
      className="relative overflow-hidden bg-[#0B101E] text-white py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 55% 50%, rgba(99, 102, 241, 0.2) 0%, rgba(56, 189, 248, 0.1) 45%, transparent 75%)",
          }}
        />

        <svg
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-30"
        >
          <defs>
            <linearGradient
              id="cta-wave-grad"
              x1="0%"
              y1="50%"
              x2="100%"
              y2="50%"
            >
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {[0, 18, 36, 54].map((offset) => (
            <path
              key={offset}
              d={`M -40 ${480 + offset} C 380 ${320 - offset}, 920 ${540 + offset}, 1480 ${240 - offset}`}
              stroke="url(#cta-wave-grad)"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        {/* Dissolução suave no topo e na base */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B101E] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B101E] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <MotionReveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Prova de conceito e diagnóstico</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.14]">
              Converse com a equipe técnica antes de decidir qualquer coisa.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Agende uma sessão técnica de 25 minutos com nossa equipe de
              engenharia para avaliar o cenário de uso de IA da sua empresa e
              estruturar um piloto controlado.
            </p>

            <ul className="space-y-3.5 text-sm text-slate-200 pt-1">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Demonstração ao vivo de bloqueio de PII e auditoria</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Mapeamento de requisitos LGPD e arquitetura de rede</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Escopo de PoC sob medida sem impacto no ambiente atual</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <a
                href={`mailto:${COMMERCIAL_EMAIL}`}
                className="inline-flex items-center gap-2 font-medium text-slate-200 hover:text-sky-300 transition"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                {COMMERCIAL_EMAIL}
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl bg-slate-900/75 backdrop-blur-md border border-white/12 p-6 sm:p-10 shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Solicitar demonstração
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Preencha os dados abaixo para falar diretamente com nosso
                      time comercial e técnico.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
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
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-company"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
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
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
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
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-interest"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Solução prioritária
                      </label>
                      <select
                        id="demo-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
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
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 transition"
                    >
                      Escolher como enviar
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      WhatsApp Direto
                    </a>
                  </div>
                </form>
              ) : (
                <div className="space-y-5 py-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Solicitação preparada, {name}!
                    </h3>
                    <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                      Escolha abaixo o canal preferido para concluir o envio com
                      os dados da <strong className="text-white">{company}</strong> já preenchidos:
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Enviar pelo WhatsApp
                    </a>
                    <a
                      href={mailtoUrl}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition"
                    >
                      <Mail className="w-4 h-4 text-sky-400" />
                      Enviar por E-mail
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-medium text-slate-400 hover:text-indigo-300 transition"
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