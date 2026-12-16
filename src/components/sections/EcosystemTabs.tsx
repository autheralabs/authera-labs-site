"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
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
    glowBg: string;
    emblemStroke: string;
    eyebrowText: string;
    tabActiveText: string;
    tabUnderline: string;
    badge: string;
    taglineText: string;
    checkIcon: string;
    ctaButton: string;
    glassBorder: string;
    scenarioActive: string;
  }
> = {
  gateway: {
    glowBg: "bg-sky-500/20",
    emblemStroke: "#38BDF8",
    eyebrowText: "text-sky-400",
    tabActiveText: "text-sky-400",
    tabUnderline: "bg-sky-400",
    badge: "bg-sky-500/15 text-sky-200 border-sky-400/30",
    taglineText: "text-sky-300",
    checkIcon: "text-sky-400",
    ctaButton:
      "bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold shadow-lg shadow-sky-500/25",
    glassBorder: "border-sky-400/25",
    scenarioActive: "bg-sky-500 text-slate-950 border-sky-400 font-semibold",
  },
  cyberguard: {
    glowBg: "bg-emerald-500/20",
    emblemStroke: "#10B981",
    eyebrowText: "text-emerald-400",
    tabActiveText: "text-emerald-400",
    tabUnderline: "bg-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
    taglineText: "text-emerald-300",
    checkIcon: "text-emerald-400",
    ctaButton:
      "bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/25",
    glassBorder: "border-emerald-400/25",
    scenarioActive:
      "bg-emerald-500 text-slate-950 border-emerald-400 font-semibold",
  },
  sign: {
    glowBg: "bg-violet-600/25",
    emblemStroke: "#A855F7",
    eyebrowText: "text-violet-400",
    tabActiveText: "text-violet-400",
    tabUnderline: "bg-violet-500",
    badge: "bg-violet-500/15 text-violet-200 border-violet-400/30",
    taglineText: "text-violet-300",
    checkIcon: "text-violet-400",
    ctaButton:
      "bg-violet-600 hover:bg-violet-500 text-white font-semibold shadow-lg shadow-violet-600/25",
    glassBorder: "border-violet-400/25",
    scenarioActive: "bg-violet-600 text-white border-violet-400 font-semibold",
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeTab, setActiveTab] = useState<ProductId>("gateway");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [promptInput, setPromptInput] = useState(GATEWAY_SCENARIOS[0].prompt);
  const [protectionEnabled, setProtectionEnabled] = useState(true);
  const [verifiedDoc, setVerifiedDoc] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const emblemScale = useTransform(
    scrollYProgress,
    [0.15, 0.5, 0.88],
    [0.94, 1.06, 0.96]
  );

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

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = PRODUCTS_DATA.length;
    if (total === 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (index + 1) % total;
      setActiveTab(PRODUCTS_DATA[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex = (index - 1 + total) % total;
      setActiveTab(PRODUCTS_DATA[prevIndex].id);
      tabRefs.current[prevIndex]?.focus();
    }
  };

  const currentProduct =
    PRODUCTS_DATA.find((p) => p.id === activeTab) ?? PRODUCTS_DATA[0];
  const theme = TAB_THEMES[activeTab];

  const { output: protectedOutput, count: detectedCount } =
    sanitizePrompt(promptInput);

  return (
    <section
      ref={sectionRef}
      id="ecossistema"
      className="relative overflow-x-clip bg-[#0B101E] text-white py-24 lg:py-32"
    >
      {/* Camada de fundo ancorada (sticky) com o emblema geométrico dinâmico */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div
            className={`absolute -top-24 right-10 w-[560px] h-[560px] rounded-full blur-3xl transition-colors duration-700 ${theme.glowBg}`}
          />

          <motion.svg
            style={{ scale: emblemScale }}
            viewBox="0 0 800 800"
            className="absolute -right-16 top-1/2 -translate-y-1/2 w-[720px] h-[720px] opacity-40 transition-colors duration-700"
          >
            <defs>
              <pattern
                id="palo-stripes-pattern"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="8"
                  x2="16"
                  y2="8"
                  stroke={theme.emblemStroke}
                  strokeWidth="5"
                />
              </pattern>
              <mask id="palo-emblem-mask">
                <rect width="800" height="800" fill="black" />
                <circle cx="400" cy="400" r="330" fill="white" />
                <circle cx="400" cy="400" r="145" fill="black" />
                <rect x="388" y="40" width="24" height="720" fill="black" />
              </mask>
            </defs>
            <rect
              width="800"
              height="800"
              fill="url(#palo-stripes-pattern)"
              mask="url(#palo-emblem-mask)"
            />
          </motion.svg>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <MotionReveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className={`h-px w-8 transition-colors duration-500 ${theme.tabUnderline}`} />
            <span className={`text-sm font-semibold transition-colors duration-500 ${theme.eyebrowText}`}>
              Ecossistema Authera Labs
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Governar o uso de IA, monitorar o ambiente e assinar com segurança.
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Escolha um produto para ver como ele funciona. O sandbox do AI Gateway roda
            no seu navegador, com dados de exemplo.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08} className="mt-10">
          <div
            role="tablist"
            aria-label="Produtos Authera Labs"
            className="flex flex-wrap items-center gap-6 sm:gap-10 border-b border-white/10"
          >
            {PRODUCTS_DATA.map((product, index) => {
              const isSelected = product.id === activeTab;
              return (
                <button
                  key={product.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`ecosystem-tab-${product.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`ecosystem-panel-${product.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(product.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative pb-4 inline-flex items-center gap-2.5 text-sm sm:text-base font-display font-bold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className={isSelected ? theme.tabActiveText : "text-slate-500"}>
                    {TAB_ICONS[product.id]}
                  </span>
                  <span>{product.shortName}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="ecosystem-tab-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${theme.tabUnderline}`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              id={`ecosystem-panel-${activeTab}`}
              aria-labelledby={`ecosystem-tab-${activeTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 space-y-6">
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold border backdrop-blur-xs ${theme.badge}`}
                >
                  {currentProduct.badge}
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {currentProduct.name}
                  </h3>
                  <p className={`mt-2.5 text-base sm:text-lg font-medium ${theme.taglineText}`}>
                    {currentProduct.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {currentProduct.description}
                </p>

                <ul className="space-y-3.5 pt-1">
                  {currentProduct.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${theme.checkIcon}`}
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <a
                    href="#agendar-demo"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm transition ${theme.ctaButton}`}
                  >
                    Agendar PoC de {currentProduct.shortName}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                {activeTab === "gateway" && (
                  <div
                    className={`rounded-2xl bg-slate-900/75 backdrop-blur-md border p-5 sm:p-7 space-y-5 shadow-2xl ${theme.glassBorder}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-white/10">
                      <div>
                        <span className="text-xs font-mono font-semibold text-white">
                          authera-ai-gateway • sandbox interativo
                        </span>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Simulação local no navegador • dados ilustrativos
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setProtectionEnabled((prev) => !prev)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                          protectionEnabled
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                            : "bg-slate-500/20 text-slate-200 border-slate-400/30"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            protectionEnabled ? "bg-emerald-400" : "bg-slate-400"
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
                              ? theme.scenarioActive
                              : "bg-white/[0.05] text-slate-300 border-white/15 hover:bg-white/[0.1]"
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
                          className="font-semibold text-slate-200"
                        >
                          1. Prompt do colaborador (editável)
                        </label>
                        <span className="text-slate-400">Entrada original</span>
                      </div>
                      <textarea
                        id="sandbox-prompt"
                        rows={3}
                        value={promptInput}
                        onChange={(e) => setPromptInput(e.target.value)}
                        className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-100 focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-sky-300">
                          <Eye className="w-3.5 h-3.5" />
                          2. Saída enviada ao modelo de IA
                        </span>
                        <span className="font-mono font-semibold text-emerald-400">
                          {protectionEnabled
                            ? `${detectedCount} dado(s) protegido(s)`
                            : "0 bloqueios (modo passivo)"}
                        </span>
                      </div>
                      <div className="rounded-xl bg-sky-950/40 border border-sky-400/30 px-3.5 py-3 text-xs sm:text-sm font-mono text-sky-100 leading-relaxed min-h-[76px]">
                        {protectionEnabled ? protectedOutput : promptInput}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "cyberguard" && (
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                      <span className="text-xs font-semibold text-emerald-300">
                        CyberGuard: painel de alertas
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-200 border border-emerald-400/25">
                        Exemplo com dados fictícios
                      </span>
                    </div>

                    {[
                      {
                        severity: "Crítico",
                        title:
                          "Conta acessada de outro país criou regra de encaminhamento de e-mails para fora",
                        action:
                          "Alerta enviado à TI com os primeiros passos. A equipe acompanha o caso no dia útil seguinte.",
                        badgeClass:
                          "bg-rose-500/15 text-rose-300 border-rose-400/30",
                      },
                      {
                        severity: "Atenção",
                        title:
                          "Envio incomum de arquivos para fora por uma conta da equipe de projetos",
                        action:
                          "Revisado pela equipe Authera, com ajuste de regra sugerido à TI.",
                        badgeClass:
                          "bg-sky-500/15 text-sky-200 border-sky-400/30",
                      },
                      {
                        severity: "Informativo",
                        title:
                          "2 ferramentas de IA fora da lista aprovada, em uso em 34 computadores",
                        action:
                          "A gestão decide: acompanhar, alertar ou bloquear.",
                        badgeClass:
                          "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
                      },
                    ].map((alert) => (
                      <div
                        key={alert.title}
                        className="rounded-2xl bg-slate-900/75 backdrop-blur-md border border-emerald-400/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl"
                      >
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {alert.title}
                          </div>
                          <div className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                            {alert.action}
                          </div>
                        </div>
                        <span
                          className={`self-start sm:self-center shrink-0 px-3 py-1 rounded-full text-xs font-semibold border ${alert.badgeClass}`}
                        >
                          {alert.severity}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "sign" && (
                  <div
                    className={`rounded-2xl bg-slate-900/75 backdrop-blur-md border p-6 sm:p-7 space-y-5 shadow-2xl ${theme.glassBorder}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/10">
                      <span className="text-xs font-semibold text-white">
                        Authera Sign: validação pós-quântica
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-violet-500/15 text-violet-200 border border-violet-400/30">
                        ML-DSA-65 (NIST FIPS 204)
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-400">
                          Documento assinado
                        </span>
                        <button
                          type="button"
                          onClick={() => setVerifiedDoc((prev) => !prev)}
                          className="text-xs font-semibold text-violet-300 hover:text-violet-200 hover:underline"
                        >
                          {verifiedDoc
                            ? "Simular alteração no arquivo"
                            : "Restaurar arquivo original"}
                        </button>
                      </div>

                      <div className="text-base font-semibold text-white">
                        Contrato_Fornecimento_Enterprise_2026.pdf
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-violet-400/25 font-mono text-xs text-violet-200 break-all">
                        SHA3-512:{" "}
                        {verifiedDoc
                          ? "9f84c2a1e77b...d0418b3c9e12"
                          : "4a10b99e001f...ff9201c8a771 (HASH DIVERGENTE)"}
                      </div>

                      <div
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs font-medium ${
                          verifiedDoc
                            ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-200"
                            : "bg-rose-500/15 border-rose-400/30 text-rose-200"
                        }`}
                      >
                        {verifiedDoc ? (
                          <>
                            <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>
                              Assinatura pós-quântica íntegra e verificada com carimbo
                              de tempo.
                            </span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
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
            </motion.div>
          </AnimatePresence>
        </MotionReveal>
      </div>
    </section>
  );
}