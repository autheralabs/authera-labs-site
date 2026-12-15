"use client";

import React, { useEffect, useState } from "react";
import {
  Cpu,
  ShieldCheck,
  FileSignature,
  CheckCircle2,
  ArrowRight,
  Eye,
  Lock,
  AlertCircle,
} from "lucide-react";
import { PRODUCTS_DATA, ProductId } from "@/data/siteContent";
import { MotionReveal } from "@/components/ui/MotionReveal";

const TAB_ICONS: Record<ProductId, React.ReactNode> = {
  gateway: <Cpu className="w-5 h-5" />,
  cyberguard: <ShieldCheck className="w-5 h-5" />,
  sign: <FileSignature className="w-5 h-5" />,
};

const TAB_THEMES: Record<
  ProductId,
  {
    sectionBg: string;
    patternStroke: string;
    cardBorder: string;
    activeTab: string;
    badge: string;
    highlightText: string;
    panelBg: string;
  }
> = {
  gateway: {
    sectionBg: "bg-gradient-to-b from-indigo-50/75 via-white to-indigo-50/40",
    patternStroke: "rgba(79, 70, 229, 0.08)",
    cardBorder: "border-indigo-200/90 shadow-indigo-950/5",
    activeTab: "bg-indigo-600 text-white border-indigo-600 shadow-sm",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    highlightText: "text-indigo-600",
    panelBg: "bg-indigo-50/50 border-indigo-100",
  },
  cyberguard: {
    sectionBg: "bg-gradient-to-b from-sky-50/80 via-white to-cyan-50/40",
    patternStroke: "rgba(2, 132, 199, 0.09)",
    cardBorder: "border-sky-200/90 shadow-sky-950/5",
    activeTab: "bg-sky-700 text-white border-sky-700 shadow-sm",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    highlightText: "text-sky-700",
    panelBg: "bg-sky-50/50 border-sky-100",
  },
  sign: {
    sectionBg: "bg-gradient-to-b from-violet-50/75 via-white to-purple-50/40",
    patternStroke: "rgba(124, 58, 237, 0.08)",
    cardBorder: "border-violet-200/90 shadow-violet-950/5",
    activeTab: "bg-violet-600 text-white border-violet-600 shadow-sm",
    badge: "bg-violet-50 text-violet-700 border-violet-200",
    highlightText: "text-violet-600",
    panelBg: "bg-violet-50/50 border-violet-100",
  },
};

const GATEWAY_SCENARIOS = [
  {
    label: "Contrato & Dados Críticos",
    prompt:
      "Resuma os prazos deste contrato de prestação de serviços (CPF 123.456.789-00, CNPJ 12.345.678/0001-90, chave API sk-live-987654).",
  },
  {
    label: "Código & Credenciais",
    prompt:
      "Refatore esta conexão PostgreSQL: postgres://admin:SenhaForte2026@db.interno.corp:5432/clientes e valide o token Bearer eyJhbGciOiJIUzI1NiJ9.",
  },
  {
    label: "Dados de RH & Folha",
    prompt:
      "Analise a faixa salarial do colaborador de matrícula 48213 (CPF 987.654.321-11, e-mail m.costa@empresa.com.br) para a revisão anual.",
  },
];

function sanitizePrompt(raw: string): { output: string; count: number } {
  let count = 0;
  let masked = raw;

  const rules: Array<[RegExp, string]> = [
    [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, "[CPF_PROTEGIDO]"],
    [/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g, "[CNPJ_PROTEGIDO]"],
    [/\b(sk-[a-zA-Z0-9_-]{4,}|eyJ[a-zA-Z0-9._-]+)\b/g, "[CREDENCIAL_BLOQUEADA]"],
    [/postgres:\/\/[^\s]+/g, "[STRING_CONEXAO_PROTEGIDA]"],
    [/\b[\w.-]+@[\w.-]+\.\w{2,}\b/g, "[EMAIL_PROTEGIDO]"],
  ];

  for (const [regex, replacement] of rules) {
    masked = masked.replace(regex, () => {
      count += 1;
      return replacement;
    });
  }

  return { output: masked, count };
}

export function EcosystemTabs() {
  const [activeTab, setActiveTab] = useState<ProductId>("gateway");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [promptInput, setPromptInput] = useState(GATEWAY_SCENARIOS[0].prompt);
  const [protectionEnabled, setProtectionEnabled] = useState(true);
  const [verifiedDoc, setVerifiedDoc] = useState(true);

  useEffect(() => {
    const listener = (event: Event) => {
      const custom = event as CustomEvent<ProductId>;
      if (custom.detail) {
        setActiveTab(custom.detail);
      }
    };
    window.addEventListener("authera:select-product", listener);
    return () => window.removeEventListener("authera:select-product", listener);
  }, []);

  const currentProduct =
    PRODUCTS_DATA.find((p) => p.id === activeTab) ?? PRODUCTS_DATA[0];
  const theme = TAB_THEMES[activeTab];

  const { output: protectedOutput, count: detectedCount } =
    sanitizePrompt(promptInput);

  return (
    <section
      id="ecossistema"
      className={`relative overflow-hidden py-20 lg:py-28 border-y border-slate-200/80 transition-colors duration-500 ${theme.sectionBg}`}
    >
      {/* Textura geométrica sutil no fundo */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <pattern
            id="ecosystem-grid-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ecosystem-grid-pattern)" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-3xl">
          <span className={`text-sm font-semibold ${theme.highlightText}`}>
            Ecossistema Authera Labs
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Governar o uso de IA, monitorar o ambiente e assinar com segurança.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Escolha um produto para ver como ele funciona. O sandbox do AI Gateway roda
            no seu navegador, com dados de exemplo.
          </p>
        </MotionReveal>

        {/* Abas Horizontais Coloridas por Produto */}
        <MotionReveal delay={0.08} className="mt-10">
          <div
            role="tablist"
            aria-label="Produtos Authera Labs"
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {PRODUCTS_DATA.map((product) => {
              const isSelected = product.id === activeTab;
              return (
                <button
                  key={product.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(product.id)}
                  className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-display font-bold border transition-all ${
                    isSelected
                      ? theme.activeTab
                      : "bg-white/90 text-slate-600 border-slate-200/90 hover:text-slate-950 hover:bg-white"
                  }`}
                >
                  <span>{TAB_ICONS[product.id]}</span>
                  <span>{product.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Card Principal Branco com Acento Dinâmico */}
          <div
            className={`mt-6 rounded-3xl bg-white border p-6 sm:p-10 lg:p-12 shadow-xl transition-colors duration-300 ${theme.cardBorder}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Coluna Esquerda: Detalhes do Produto */}
              <div className="lg:col-span-5 space-y-6">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${theme.badge}`}
                >
                  {currentProduct.badge}
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                    {currentProduct.name}
                  </h3>
                  <p className={`mt-2 text-base font-medium ${theme.highlightText}`}>
                    {currentProduct.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {currentProduct.description}
                </p>

                <ul className="space-y-3 pt-1">
                  {currentProduct.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.highlightText}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href="#agendar-demo"
                    className={`inline-flex items-center gap-2 text-sm font-semibold hover:opacity-80 ${theme.highlightText}`}
                  >
                    Agendar PoC de {currentProduct.shortName}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Coluna Direita: Sandbox / Painel Interativo */}
              <div className="lg:col-span-7">
                {activeTab === "gateway" && (
                  <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${theme.panelBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-indigo-200/60">
                      <div>
                        <span className="text-xs font-mono font-semibold text-slate-900">
                          authera-ai-gateway • sandbox interativo
                        </span>
                        <p className="text-xs text-slate-500">
                          Simulação local no navegador • dados ilustrativos
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setProtectionEnabled((prev) => !prev)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                          protectionEnabled
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            protectionEnabled ? "bg-emerald-500" : "bg-amber-500"
                          }`}
                        />
                        {protectionEnabled
                          ? "Proteção DLP Ativa"
                          : "Proteção Desativada"}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {GATEWAY_SCENARIOS.map((sc, idx) => (
                        <button
                          key={sc.label}
                          type="button"
                          onClick={() => {
                            setScenarioIdx(idx);
                            setPromptInput(sc.prompt);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                            scenarioIdx === idx
                              ? "bg-indigo-600 text-white border-indigo-600"
                              : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300"
                          }`}
                        >
                          {sc.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <label
                          htmlFor="sandbox-prompt"
                          className="font-semibold text-slate-700"
                        >
                          1. Prompt do colaborador (editável)
                        </label>
                        <span className="text-slate-500">Entrada original</span>
                      </div>
                      <textarea
                        id="sandbox-prompt"
                        rows={3}
                        value={promptInput}
                        onChange={(e) => setPromptInput(e.target.value)}
                        className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-800 focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-700">
                          <Eye className="w-3.5 h-3.5" />
                          2. Saída enviada ao modelo de IA
                        </span>
                        <span className="font-mono font-semibold text-emerald-700">
                          {protectionEnabled
                            ? `${detectedCount} dado(s) protegido(s)`
                            : "0 bloqueios (modo passivo)"}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-indigo-200 px-3.5 py-3 text-xs sm:text-sm font-mono text-slate-800 leading-relaxed min-h-[76px]">
                        {protectionEnabled ? protectedOutput : promptInput}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "cyberguard" && (
                  <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.panelBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-200/60">
                      <span className="text-xs font-semibold text-slate-900">
                        CyberGuard: painel de alertas
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white text-sky-700 border border-sky-200">
                        Exemplo com dados fictícios
                      </span>
                    </div>

                    <div className="space-y-3">
                      {[
                        {
                          severity: "Crítico",
                          title:
                            "Conta acessada de outro país criou regra de encaminhamento de e-mails para fora",
                          action:
                            "Alerta enviado à TI com os primeiros passos. A equipe acompanha o caso no dia útil seguinte.",
                          badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
                        },
                        {
                          severity: "Atenção",
                          title:
                            "Envio incomum de arquivos para fora por uma conta da equipe de projetos",
                          action:
                            "Revisado pela equipe Authera, com ajuste de regra sugerido à TI.",
                          badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
                        },
                        {
                          severity: "Informativo",
                          title:
                            "2 ferramentas de IA fora da lista aprovada, em uso em 34 computadores",
                          action:
                            "A gestão decide: acompanhar, alertar ou bloquear.",
                          badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
                        },
                      ].map((alert) => (
                        <div
                          key={alert.title}
                          className="rounded-xl bg-white border border-sky-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {alert.title}
                            </div>
                            <div className="text-xs text-slate-600 mt-1">
                              {alert.action}
                            </div>
                          </div>
                          <span
                            className={`self-start sm:self-center shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold border ${alert.badgeClass}`}
                          >
                            {alert.severity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "sign" && (
                  <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${theme.panelBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-violet-200/60">
                      <span className="text-xs font-semibold text-slate-900">
                        Authera Sign: validação pós-quântica
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white text-violet-700 border border-violet-200">
                        ML-DSA-65 (NIST FIPS 204)
                      </span>
                    </div>

                    <div className="rounded-xl bg-white border border-violet-100 p-4 space-y-3 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">
                          Documento assinado
                        </span>
                        <button
                          type="button"
                          onClick={() => setVerifiedDoc((prev) => !prev)}
                          className="text-xs font-semibold text-violet-600 hover:underline"
                        >
                          {verifiedDoc
                            ? "Simular alteração no arquivo"
                            : "Restaurar arquivo original"}
                        </button>
                      </div>

                      <div className="text-sm font-semibold text-slate-900">
                        Contrato_Fornecimento_Enterprise_2026.pdf
                      </div>

                      <div className="p-3 rounded-lg bg-violet-50/50 border border-violet-100 font-mono text-xs text-slate-700 break-all">
                        SHA3-512:{" "}
                        {verifiedDoc
                          ? "9f84c2a1e77b...d0418b3c9e12"
                          : "4a10b99e001f...ff9201c8a771 (HASH DIVERGENTE)"}
                      </div>

                      <div
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium ${
                          verifiedDoc
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                            : "bg-rose-50 border-rose-200 text-rose-800"
                        }`}
                      >
                        {verifiedDoc ? (
                          <>
                            <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>
                              Assinatura pós-quântica íntegra e verificada com carimbo
                              de tempo.
                            </span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            <span>
                              Integridade violada: o hash atual não corresponde à
                              assinatura registrada.
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}