"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionConfig,
  AnimatePresence,
} from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileSignature,
  EyeOff,
  Atom,
  MessageCircle,
  KeyRound,
  Radar,
  Plus,
  Minus,
  Network,
  Sparkles,
  ShieldAlert,
  Eye,
  Play,
  Pause,
  RotateCcw,
  FileCheck2,
  Cpu,
} from "lucide-react";
import { AutheraLogo } from "@/components/AutheraLogo";

const WHATSAPP_NUMBER = "5583996435093";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, equipe da Authera Labs! Vi o site e gostaria de agendar uma demonstração do AI Gateway e das soluções de segurança."
)}`;

const PROMPT_PRESETS = [
  {
    label: "Contrato & Dados Críticos",
    raw: "Resuma os prazos deste contrato de demonstração (CPF 123.456.789-00, chave API sk-demo-123456).",
  },
  {
    label: "Planilha RH / LGPD",
    raw: "Gere uma nota de RH para pessoa.exemplo@example.com (CPF 000.000.000-00) sobre uma alteração cadastral de demonstração.",
  },
  {
    label: "Código & Infraestrutura",
    raw: "Otimize esta query de demonstração do banco postgres://usuario_demo:senha_ficticia@192.0.2.1:5432/base_demo.",
  },
];

const GUIDED_DEMO_PROMPT =
  "Revise o contrato de demonstração: CPF 123.456.789-00 e contato teste@example.com.";

const CYBERGUARD_CYCLE = ["Registra", "Analisa", "Avisa", "Acompanha"];
const CYBERGUARD_MODES = ["Acompanhar", "Alertar", "Bloquear"];
const CYBERGUARD_CHANNELS = [
  "Shadow AI",
  "E-mail pessoal",
  "Mensageiros",
  "Dispositivos externos",
];

function sanitizePrompt(text: string) {
  let maskedCount = 0;
  let result = text;

  result = result.replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, () => {
    maskedCount++;
    return "[CPF_PROTEGIDO]";
  });

  result = result.replace(/R\$\s?[\d.,]+/g, () => {
    maskedCount++;
    return "[VALOR_CONFIDENCIAL]";
  });

  result = result.replace(/\b[\w.-]+@[\w.-]+\.\w{2,}\b/g, () => {
    maskedCount++;
    return "[EMAIL_ANONIMIZADO]";
  });

  result = result.replace(/(sk-[a-zA-Z0-9-]+|postgres:\/\/[^\s]+)/g, () => {
    maskedCount++;
    return "[CREDENCIAL_BLOQUEADA]";
  });

  return { result, maskedCount };
}

const PRODUCTS = [
  {
    id: "ai-gateway",
    badge: "SOLUÇÃO PRINCIPAL · GOVERNANÇA & DLP DE IA",
    tabTitle: "AI Gateway",
    name: "Authera AI Gateway",
    tagline:
      "Controle total sobre quais IAs sua empresa usa e blindagem automática contra vazamento de dados sensíveis.",
    description:
      "Equipes já utilizam Inteligência Artificial diariamente em projetos estratégicos — mas enviar contratos, CPFs, códigos ou dados de clientes para LLMs externos coloca contratos de alto valor e a conformidade LGPD em risco. O Authera AI Gateway inspeciona, regula e anonimiza cada interação em tempo real.",
    capabilities: [
      "Visibilidade completa de quais ferramentas de IA cada colaborador acessa",
      "Detecção e mascaramento automático (DLP) de CPF, dados pessoais, valores e segredos",
      "Bloqueio de upload de documentos confidenciais e credenciais em prompts",
      "Trilha de auditoria pronta para comprovar governança a clientes e órgãos reguladores",
    ],
    specs: [
      { k: "Atuação", v: "Proxy / API Inline em Tempo Real" },
      { k: "Proteção LGPD", v: "Mascaramento PII Automático" },
      { k: "Implantação", v: "Modular ou Integrado ao SIEM" },
    ],
  },
  {
    id: "cyberguard",
    badge: "SIEM · OPERAÇÃO ASSISTIDA",
    tabTitle: "CyberGuard",
    name: "Authera CyberGuard (SIEM + Operação Assistida)",
    tagline:
      "Governança de canais e acompanhamento de alertas em um ciclo operacional claro.",
    description:
      "O CyberGuard registra eventos, analisa sinais, avisa as equipes e acompanha a tratativa. As regras de canal ajudam a governar o uso de IA e o envio de informações por canais pessoais ou dispositivos externos.",
    capabilities: [
      "Correlaciona alertas para apoiar a análise e o acompanhamento operacional",
      "Aplica o modo de governança configurado: acompanhar, alertar ou bloquear",
    ],
    specs: [
      { k: "Ciclo", v: "Registra · Analisa · Avisa · Acompanha" },
      { k: "Governança", v: "Acompanhar · Alertar · Bloquear" },
      { k: "Regras de canal", v: "IA, e-mail, mensageiros e dispositivos" },
    ],
  },
  {
    id: "authera-sign",
    badge: "ASSINATURA DIGITAL PÓS-QUÂNTICA",
    tabTitle: "Authera Sign",
    name: "Authera Sign (PQC)",
    tagline:
      "Assinatura eletrônica de PDFs e contratos preparada para resistir à era da computação quântica.",
    description:
      "Enquanto assinadores tradicionais dependem apenas de criptografia vulnerável ao avanço quântico, o Authera Sign combina fluxo ágil de assinatura de documentos com primitivas pós-quânticas (NIST PQC) e trilha de integridade imutável.",
    capabilities: [
      "Assinatura digital de PDFs e contratos com algoritmos resistentes a quantum",
      "Verificação de identidade em múltiplas camadas e carimbo de tempo auditável",
      "Proteção de longo prazo para contratos corporativos, jurídicos e governamentais",
    ],
    specs: [
      { k: "Criptografia", v: "Híbrida + PQC (NIST)" },
      { k: "Formato", v: "PDF & Hash Imutável" },
      { k: "Assinatura", v: "Identity, verified." },
    ],
  },
  {
    id: "authera-pqc",
    badge: "P&D · CRIPTOGRAFIA DE NOVA GERAÇÃO",
    tabTitle: "Authera PQC Lab",
    name: "Authera PQC & Pesquisa Aplicada",
    tagline:
      "Engenharia de transição criptográfica contra ataques 'Harvest Now, Decrypt Later'.",
    description:
      "Nossa frente de pesquisa aplicada dedicada a diagnosticar exposição criptográfica e desenhar arquiteturas híbridas pós-quânticas para dados de longo ciclo de vida.",
    capabilities: [
      "Inventário criptográfico de sistemas e fluxos críticos",
      "Arquiteturas de cifragem híbrida alinhadas ao padrão NIST PQC",
      "Pilotos sob medida para instituições e infraestruturas sensíveis",
    ],
    specs: [
      { k: "Padrão", v: "NIST PQC" },
      { k: "Foco", v: "Dados Sigilosos" },
      { k: "Status", v: "P&D / Pilotos" },
    ],
  },
];

const ARCHITECTURE_LAYERS = [
  {
    id: "discovery",
    step: "ETAPA 01",
    title: "Descoberta & Controle de Acesso às IAs",
    subtitle: "Mapeamento de shadow AI e políticas por perfil",
    detail:
      "Identifica todas as plataformas de IA generativa acessadas pela rede corporativa, permitindo homologar modelos autorizados e bloquear ferramentas não conformes por departamento ou nível de projeto.",
    tags: ["Shadow AI Detection", "Políticas por Equipe", "SSO & MFA"],
    flowInput: "Requisição IA · Usuário #42",
    flowFilter: "Política Departamental Aplicada",
    flowOutput: "Modelo Homologado Autorizado",
  },
  {
    id: "dlp",
    step: "ETAPA 02",
    title: "Inspeção & Mascaramento Inline (DLP)",
    subtitle: "Anonimização em milissegundos antes do prompt sair",
    detail:
      "Analisa textos e anexos em tempo real antes de chegarem ao provedor de IA. CPFs, nomes, valores financeiros, chaves de acesso e termos sigilosos são substituídos por tokens seguros sem quebrar a produtividade.",
    tags: ["Detecção PII / CPF", "Bloqueio de Anexos", "Zero Vazamento"],
    flowInput: "Prompt + CPF / Contrato",
    flowFilter: "Sanitização & Tokenização PII",
    flowOutput: "Payload Anonimizado Seguro",
  },
  {
    id: "isolation",
    step: "ETAPA 03",
    title: "Isolamento & Governança de Infraestrutura",
    subtitle: "Proteção de servidores, clusters e fronteira de dados",
    detail:
      "Para ambientes internos e clusters de IA, aplica segmentação por níveis de sensibilidade, quarentena de entrada de dados e regras estritas de saída para evitar exfiltração de modelos ou bases.",
    tags: ["Portão de Fronteira", "Isolamento por Nível", "Quarentena LGPD"],
    flowInput: "Tráfego de Fronteira / GPU",
    flowFilter: "Quarentena & Regras por Nível",
    flowOutput: "Ambiente Isolado Verificado",
  },
  {
    id: "audit",
    step: "ETAPA 04",
    title: "Auditoria Contínua & Evidências para Clientes",
    subtitle: "Comprovação técnica para contratos B2B e LGPD",
    detail:
      "Gera relatórios executivos e trilhas de auditoria comprovando que os dados dos seus clientes não foram expostos nem usados para treinar modelos terceiros — transformando segurança em diferencial comercial.",
    tags: ["Relatórios Auditáveis", "LGPD Art. 46", "Confiança B2B"],
    flowInput: "Eventos & Logs Assinados",
    flowFilter: "Correlação & Trilha Imutável",
    flowOutput: "Relatório Executivo LGPD",
  },
];

const FAQS = [
  {
    q: "Como o Authera AI Gateway protege os dados quando a equipe usa ChatGPT, Claude ou outras IAs?",
    a: "O AI Gateway atua como uma camada inteligente de inspeção entre os colaboradores e os modelos de IA. Antes de qualquer prompt ou arquivo sair da rede, nosso motor detecta dados sensíveis (CPFs, nomes, contratos, chaves de API, valores) e aplica mascaramento automático ou bloqueio conforme a política da empresa.",
  },
  {
    q: "Isso atrapalha a produtividade dos desenvolvedores e analistas?",
    a: "Pelo contrário: a atuação ocorre em milissegundos e de forma transparente. O colaborador continua usando a IA para analisar documentos ou gerar código, mas os dados confidenciais do cliente são substituídos por placeholders seguros antes de chegarem ao modelo externo.",
  },
  {
    q: "Como o AI Gateway ajuda nossa empresa a fechar contratos maiores?",
    a: "Grandes contratantes (como indústrias, bancos e órgãos públicos) exigem garantias de que seus dados não estão sendo vazados em IAs públicas. A Authera entrega relatórios técnicos e trilhas de auditoria que comprovam a governança e conformidade com a LGPD.",
  },
  {
    q: "Como o AI Gateway se relaciona com o Authera CyberGuard?",
    a: "O AI Gateway inspeciona e governa as interações com IA. O CyberGuard (SIEM + Operação Assistida) registra e acompanha alertas e regras de canal; as soluções podem compor uma estratégia integrada de segurança.",
  },
];

export default function Home() {
  // Modo manual ou demonstração guiada no simulador principal
  const [sandboxMode, setSandboxMode] = useState<"manual" | "guided">("manual");
  const [heroTab, setHeroTab] = useState<"gateway" | "siem" | "sign">("gateway");
  const [guidedStep, setGuidedStep] = useState<0 | 1 | 2 | 3>(0);
  const [guidedPlaying, setGuidedPlaying] = useState(false);

  // Aba Gateway
  const [promptInput, setPromptInput] = useState(PROMPT_PRESETS[0].raw);
  const [gatewayActive, setGatewayActive] = useState(true);

  // Modo de governança selecionado na demonstração manual do CyberGuard
  const [cyberGuardMode, setCyberGuardMode] = useState("Acompanhar");

  // Aba Authera Sign (PQC)
  const [docSigned, setDocSigned] = useState(false);

  // 2. Calculadora Interativa de Exposição de IA
  const [teamSize, setTeamSize] = useState(80);
  const [promptsPerDay, setPromptsPerDay] = useState(12);

  // 3. Abas de Produtos, Arquitetura e FAQ
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeLayer, setActiveLayer] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 4. Formulário
  const [demoRequestUrl, setDemoRequestUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    empresa: "",
    interesse: "Authera AI Gateway (Governança & DLP de IA)",
  });

  useEffect(() => {
    if (!guidedPlaying || sandboxMode !== "guided" || guidedStep === 0 || guidedStep === 3) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (guidedStep === 1) {
        setGuidedStep(2);
      } else {
        setGuidedStep(3);
        setGuidedPlaying(false);
      }
    }, 3600);

    return () => window.clearTimeout(timer);
  }, [guidedPlaying, guidedStep, sandboxMode]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 0.25], [0, -24]);

  const { result: sanitizedOutput, maskedCount } = sanitizePrompt(promptInput);
  const {
    result: guidedProtectedOutput,
    maskedCount: guidedMaskedCount,
  } = sanitizePrompt(GUIDED_DEMO_PROMPT);

  // Cálculos ao vivo da calculadora
  const monthlyPrompts = teamSize * promptsPerDay * 22;
  const estimatedSensitivePrompts = Math.round(monthlyPrompts * 0.14);
  const heroTabs = ["gateway", "siem", "sign"] as const;

  const handleHeroTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = heroTabs.indexOf(heroTab);
    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % heroTabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + heroTabs.length) % heroTabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = heroTabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = heroTabs[nextIndex];
    setHeroTab(nextTab);
    document.getElementById(`hero-tab-${nextTab}`)?.focus();
  };

  const startGuidedDemo = () => {
    if (guidedPlaying) {
      setGuidedPlaying(false);
      return;
    }

    if (guidedStep === 0 || guidedStep === 3) {
      setGuidedStep(1);
    }
    setGuidedPlaying(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Olá, equipe da Authera Labs! Gostaria de solicitar uma demonstração técnica.",
      `Nome: ${formData.nome}`,
      `E-mail: ${formData.email}`,
      `Organização: ${formData.empresa}`,
      `Interesse: ${formData.interesse}`,
    ].join("\n");
    setDemoRequestUrl(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    );
  };

  const currentProduct = PRODUCTS[activeProduct];
  const currentLayer = ARCHITECTURE_LAYERS[activeLayer];

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#05060B] text-zinc-100 flex flex-col relative selection:bg-[#8B5CF6]/30 selection:text-cyan-200">
      {/* BARRA DE PROGRESSO DE SCROLL NO TOPO */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-cyan-200 origin-left z-[60]"
      />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#05060B]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" aria-label="Authera Labs">
            <AutheraLogo size="sm" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            <a href="#gateway-demo" className="hover:text-white transition-colors">
              Testar Plataforma
            </a>
            <a href="#calculadora" className="hover:text-white transition-colors">
              Simulador de Risco
            </a>
            <a href="#produtos" className="hover:text-white transition-colors">
              Ecossistema
            </a>
            <a href="#arquitetura" className="hover:text-white transition-colors">
              Arquitetura
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp
            </a>
            <a
              href="#demo"
              className="text-xs sm:text-sm font-medium px-4 py-2 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5"
            >
              Agendar Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. HERO EDITORIAL + CONSOLE INTERATIVO MULTI-PRODUTO COM TILT 3D */}
        <section className="relative overflow-hidden border-b border-white/[0.07]">
          <div className="max-w-6xl mx-auto px-6 pt-12 sm:pt-24 pb-16 sm:pb-24 relative">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Coluna Editorial Esquerda */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6 pt-2"
              >
                <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-md border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-xs font-mono text-cyan-200 mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>AUTHERA AI GATEWAY · GOVERNANÇA & DLP PARA IA</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                  Sua equipe já usa IA.{" "}
                  <span className="text-cyan-200">
                    Garanta que seus dados sigilosos não saiam junto.
                  </span>
                </h1>

                <p className="mt-6 text-base text-zinc-400 leading-relaxed">
                  O <strong className="text-zinc-200">Authera AI Gateway</strong>{" "}
                  ajuda a governar o uso corporativo de Inteligência Artificial: oferece
                  visibilidade sobre os modelos acessados, inspeciona prompts em busca de
                  CPFs, contratos e credenciais e registra trilhas de auditoria.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#demo"
                    className="px-5 py-3 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-medium text-sm hover:opacity-95 transition-opacity inline-flex items-center gap-2 shadow-[0_0_25px_rgba(139,92,246,0.3)]"
                  >
                    Solicitar Demonstração
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-lg border border-white/12 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-200 font-medium text-sm transition-colors inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    Falar no WhatsApp
                  </a>
                </div>

                <div className="hidden sm:grid mt-10 pt-6 border-t border-white/[0.07] grid-cols-3 gap-4">
                  <div>
                    <span className="block font-mono text-xs text-zinc-400">PROTEÇÃO PII</span>
                    <span className="text-sm font-semibold text-zinc-200">Tempo Real</span>
                  </div>
                  <div>
                    <span className="block font-mono text-xs text-zinc-400">AUDITORIA</span>
                    <span className="text-sm font-semibold text-zinc-200">LGPD Art. 46</span>
                  </div>
                  <div>
                    <span className="block font-mono text-xs text-zinc-400">ECOSSISTEMA</span>
                    <span className="text-sm font-semibold text-zinc-200">CyberGuard + PQC</span>
                  </div>
                </div>
              </motion.div>

              {/* Coluna interativa: simulador multi-produto */}
              <motion.div
                id="gateway-demo"
                style={{ y: heroParallaxY }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="lg:col-span-6"
              >
                <div className="rounded-xl border border-white/15 bg-[#090B12]">
                    {/* Header da janela */}
                    <div className="px-4 py-3 border-b border-white/[0.08] bg-white/[0.02] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="ml-2 text-[11px] font-mono text-zinc-400">
                          authera-suite · interactive-sandbox
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-cyan-300">
                        Simulação local · dados ilustrativos
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 border-b border-white/[0.08]">
                      <div
                        role="group"
                        aria-label="Modo do simulador"
                        className="flex w-full sm:w-auto rounded-lg border border-white/10 bg-[#05060B] p-1"
                      >
                        <button
                          type="button"
                          aria-pressed={sandboxMode === "manual"}
                          onClick={() => {
                            setSandboxMode("manual");
                            setGuidedPlaying(false);
                          }}
                          className={`min-h-9 flex-1 sm:flex-none rounded-md px-3 text-xs transition-colors ${
                            sandboxMode === "manual"
                              ? "bg-white/[0.1] text-white"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          Manual
                        </button>
                        <button
                          type="button"
                          aria-pressed={sandboxMode === "guided"}
                          onClick={() => {
                            setSandboxMode("guided");
                            setGuidedStep(0);
                            setGuidedPlaying(false);
                          }}
                          className={`min-h-9 flex-1 sm:flex-none rounded-md px-3 text-xs transition-colors ${
                            sandboxMode === "guided"
                              ? "bg-[#8B5CF6]/20 text-violet-200"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          Demonstração guiada · Auto-Play
                        </button>
                      </div>
                      {sandboxMode === "guided" && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-pressed={guidedPlaying}
                            onClick={startGuidedDemo}
                            className="min-h-9 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] px-3 text-xs font-medium text-white transition-opacity hover:opacity-90 inline-flex items-center gap-1.5"
                          >
                            {guidedPlaying ? (
                              <Pause className="h-3.5 w-3.5" />
                            ) : guidedStep === 3 ? (
                              <RotateCcw className="h-3.5 w-3.5" />
                            ) : (
                              <Play className="h-3.5 w-3.5" />
                            )}
                            {guidedPlaying
                              ? "Pausar"
                              : guidedStep === 3
                              ? "Repetir demonstração"
                              : guidedStep > 0
                              ? "Retomar"
                              : "Iniciar Auto-Play"}
                          </button>
                          {guidedStep > 0 && !guidedPlaying && (
                            <button
                              type="button"
                              onClick={() => setGuidedStep(0)}
                              aria-label="Reiniciar demonstração guiada"
                              className="min-h-9 rounded-lg border border-white/10 px-2.5 text-zinc-400 hover:text-white transition-colors"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {sandboxMode === "manual" ? (
                      <>
                    {/* 3 Abas dos Produtos na própria caixa */}
                    <div
                      role="tablist"
                      aria-label="Demonstrações da plataforma Authera"
                      onKeyDown={handleHeroTabKeyDown}
                      className="grid grid-cols-3 border-b border-white/[0.08] bg-[#07080E] text-xs font-mono"
                    >
                      <button
                        type="button"
                        role="tab"
                        id="hero-tab-gateway"
                        aria-selected={heroTab === "gateway"}
                        aria-controls="sandbox-panel"
                        tabIndex={heroTab === "gateway" ? 0 : -1}
                        onClick={() => setHeroTab("gateway")}
                        className={`min-h-11 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
                          heroTab === "gateway"
                            ? "border-[#8B5CF6] text-white bg-white/[0.04]"
                            : "border-transparent text-zinc-400 hover:text-zinc-300"
                        }`}
                      >
                        <EyeOff className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        <span>AI Gateway</span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        id="hero-tab-siem"
                        aria-selected={heroTab === "siem"}
                        aria-controls="sandbox-panel"
                        tabIndex={heroTab === "siem" ? 0 : -1}
                        onClick={() => setHeroTab("siem")}
                        className={`min-h-11 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
                          heroTab === "siem"
                            ? "border-[#38BDF8] text-white bg-white/[0.04]"
                            : "border-transparent text-zinc-400 hover:text-zinc-300"
                        }`}
                      >
                        <Radar className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>CyberGuard</span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        id="hero-tab-sign"
                        aria-selected={heroTab === "sign"}
                        aria-controls="sandbox-panel"
                        tabIndex={heroTab === "sign" ? 0 : -1}
                        onClick={() => setHeroTab("sign")}
                        className={`min-h-11 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
                          heroTab === "sign"
                            ? "border-cyan-300 text-white bg-white/[0.04]"
                            : "border-transparent text-zinc-400 hover:text-zinc-300"
                        }`}
                      >
                        <FileSignature className="w-3.5 h-3.5 text-cyan-300" />
                        <span>Authera Sign</span>
                      </button>
                    </div>

                    {/* Conteúdo dinâmico conforme a aba */}
                    <div
                      id="sandbox-panel"
                      role="tabpanel"
                      aria-labelledby={`hero-tab-${heroTab}`}
                      tabIndex={0}
                      className="p-5 sm:p-6 min-h-[370px] flex flex-col justify-between"
                    >
                      <AnimatePresence mode="wait">
                        {heroTab === "gateway" && (
                          <motion.div
                            key="tab-gateway"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-mono text-zinc-400">
                                CENÁRIOS DE DEMONSTRAÇÃO:
                              </span>
                              <button
                                onClick={() => setGatewayActive(!gatewayActive)}
                                type="button"
                                aria-pressed={gatewayActive}
                                className={`text-[11px] font-mono px-2.5 py-0.5 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${
                                  gatewayActive
                                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                                    : "border-rose-500/40 bg-rose-500/15 text-rose-300"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    gatewayActive
                                      ? "bg-emerald-400"
                                      : "bg-rose-400"
                                  }`}
                                />
                                {gatewayActive
                                  ? "Proteção simulada ATIVA"
                                  : "Simulação DESLIGADA"}
                              </button>
                            </div>

                            <label className="block text-[11px] font-mono text-zinc-400">
                              <span className="mb-1.5 block">CENÁRIO DO PROMPT</span>
                              <select
                                aria-label="Cenário do prompt de demonstração"
                                value={
                                  PROMPT_PRESETS.find(
                                    (preset) => preset.raw === promptInput
                                  )?.label ?? ""
                                }
                                onChange={(event) => {
                                  const preset = PROMPT_PRESETS.find(
                                    (item) => item.label === event.target.value
                                  );
                                  if (preset) setPromptInput(preset.raw);
                                }}
                                className="min-h-11 w-full rounded-lg border border-white/10 bg-[#05060B] px-3 text-xs text-zinc-200 focus:border-[#8B5CF6]"
                              >
                                <option value="" disabled>
                                  Texto personalizado
                                </option>
                                {PROMPT_PRESETS.map((preset) => (
                                  <option key={preset.label} value={preset.label}>
                                    {preset.label}
                                  </option>
                                ))}
                              </select>
                            </label>

                            <div>
                              <label
                                htmlFor="sandbox-prompt"
                                className="text-[11px] font-mono text-zinc-400 flex items-center justify-between mb-1.5"
                              >
                                <span>1. PROMPT DIGITADO PELO COLABORADOR</span>
                                <span className="text-zinc-400">Editável</span>
                              </label>
                              <textarea
                                id="sandbox-prompt"
                                rows={3}
                                value={promptInput}
                                onChange={(e) => setPromptInput(e.target.value)}
                                aria-describedby="sandbox-local-note"
                                className="w-full rounded-lg border border-white/10 bg-[#05060B] p-3 font-mono text-xs text-zinc-200 focus:border-[#8B5CF6] focus:outline-none resize-none leading-relaxed"
                              />
                            </div>

                            <div>
                              <div className="text-[11px] font-mono flex items-center justify-between mb-1.5">
                                <span className="text-cyan-300 flex items-center gap-1.5">
                                  <Eye className="w-3.5 h-3.5" />
                                  2. PRÉVIA DA SAÍDA PROTEGIDA
                                </span>
                                <span
                                  role="status"
                                  aria-live="polite"
                                  aria-atomic="true"
                                  className={
                                    gatewayActive && maskedCount > 0
                                      ? "text-emerald-300"
                                      : !gatewayActive && maskedCount > 0
                                      ? "text-rose-400"
                                      : "text-zinc-400"
                                  }
                                >
                                  {gatewayActive
                                    ? `${maskedCount} dado(s) protegido(s)`
                                    : `${maskedCount} dado(s) EXPOSTO(S)!`}
                                </span>
                              </div>

                              <div
                                className={`rounded-lg border p-3.5 font-mono text-xs leading-relaxed transition-colors ${
                                  gatewayActive
                                    ? "border-[#8B5CF6]/40 bg-[#8B5CF6]/[0.06] text-cyan-100"
                                    : "border-rose-500/40 bg-rose-500/[0.06] text-rose-200"
                                }`}
                              >
                                {gatewayActive ? sanitizedOutput : promptInput}
                              </div>
                            </div>
                            <p
                              id="sandbox-local-note"
                              className="text-[11px] leading-relaxed text-zinc-400"
                            >
                              Demonstração executada somente neste navegador. Nenhum prompt
                              é enviado a um modelo de IA. Ela mascara apenas CPFs, valores,
                              e-mails, tokens `sk-` e URLs PostgreSQL; nomes e outros dados
                              não são identificados por esta demonstração. Não cole dados
                              reais.
                            </p>
                          </motion.div>
                        )}

                        {heroTab === "siem" && (
                          <motion.div
                            key="tab-siem"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="flex flex-col justify-between h-full space-y-4"
                          >
                            <div>
                              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                                Authera CyberGuard · SIEM + Operação Assistida
                              </span>
                              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                                Um ciclo de governança para registrar eventos e acompanhar
                                alertas nos canais definidos pela organização.
                              </p>
                            </div>

                            <ol className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2">
                              {CYBERGUARD_CYCLE.map((stage, index) => (
                                <li key={stage} className="border-t border-white/15 pt-2">
                                  <span className="block font-mono text-[10px] text-cyan-300">
                                    0{index + 1}
                                  </span>
                                  <span className="mt-1 block text-xs font-medium text-zinc-200">
                                    {stage}
                                  </span>
                                </li>
                              ))}
                            </ol>

                            <div>
                              <p className="mb-2 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                                Modo de governança
                              </p>
                              <div
                                role="group"
                                aria-label="Modo de governança do CyberGuard"
                                className="flex flex-wrap gap-2"
                              >
                                {CYBERGUARD_MODES.map((mode) => (
                                  <button
                                    key={mode}
                                    type="button"
                                    aria-pressed={cyberGuardMode === mode}
                                    onClick={() => setCyberGuardMode(mode)}
                                    className={`min-h-9 rounded-md border px-3 text-xs transition-colors ${
                                      cyberGuardMode === mode
                                        ? "border-[#38BDF8]/50 bg-[#38BDF8]/10 text-cyan-100"
                                        : "border-white/10 text-zinc-400 hover:text-zinc-200"
                                    }`}
                                  >
                                    {mode}
                                  </button>
                                ))}
                              </div>
                              <p
                                role="status"
                                aria-live="polite"
                                className="mt-2 text-xs leading-relaxed text-zinc-300"
                              >
                                {cyberGuardMode === "Acompanhar"
                                  ? "Acompanhar: registrar sinais e seguir a tratativa."
                                  : cyberGuardMode === "Alertar"
                                  ? "Alertar: sinalizar a equipe para análise e resposta."
                                  : "Bloquear: barrar ações conforme as regras configuradas."}
                              </p>
                            </div>

                            <div className="border-t border-white/[0.07] pt-3">
                              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                                Regras de canal
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                                {CYBERGUARD_CHANNELS.join(" · ")}
                              </p>
                            </div>
                          </motion.div>
                        )}

                        {heroTab === "sign" && (
                          <motion.div
                            key="tab-sign"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="flex flex-col justify-between h-full space-y-4"
                          >
                            <div>
                              <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300 block mb-3">
                                Assinatura Digital Pós-Quântica · ML-DSA-65
                              </span>

                              <div className="rounded-lg border border-white/[0.08] bg-[#05060B] p-4 space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2.5">
                                    <FileCheck2 className="w-4 h-4 text-cyan-300" />
                                    <span className="font-mono text-xs text-zinc-200">
                                      Contrato_Fornecimento_Enterprise.pdf
                                    </span>
                                  </div>
                                  <span className="text-[11px] font-mono text-zinc-400">
                                    412 KB
                                  </span>
                                </div>

                                <div className="font-mono text-[11px] text-zinc-400 bg-white/[0.02] p-3 rounded border border-white/[0.06] break-all leading-relaxed">
                                  {docSigned
                                    ? "PQC-SIG (CRYSTALS-Dilithium): 8f4e91c0a7d3b2...99e1 · Timestamp UTC Verificado"
                                    : "SHA3-512: 9f84c2a1e7b0...44d9 · Aguardando assinatura pós-quântica"}
                                </div>

                                {docSigned ? (
                                  <div
                                    role="status"
                                    aria-live="polite"
                                    className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-200 flex items-center justify-between"
                                  >
                                    <span>
                                      Resultado demonstrativo — não é uma assinatura criptográfica real.
                                    </span>
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setDocSigned(true)}
                                    type="button"
                                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white text-xs font-medium hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                                  >
                                    <Play className="w-3.5 h-3.5" />
                                    Simular assinatura pós-quântica
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                              <span>Padrão NIST PQC · Longevidade jurídica</span>
                              {docSigned && (
                                <button
                                  onClick={() => setDocSigned(false)}
                                  type="button"
                                  className="text-zinc-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  Resetar
                                </button>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                      </>
                    ) : (
                      <div className="p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-mono uppercase tracking-wider text-violet-300">
                              Demonstração guiada · 3 etapas
                            </p>
                            <h2 className="mt-1 text-base font-semibold text-white">
                              Da proteção do prompt à resposta operacional
                            </h2>
                          </div>
                          <p className="text-[11px] text-zinc-400">
                            Cenário sintético · sem integrações reais
                          </p>
                        </div>

                        <ol
                          aria-label="Etapas da demonstração guiada"
                          className="mt-5 grid grid-cols-3 gap-2"
                        >
                          {["AI Gateway", "CyberGuard", "Authera Sign"].map(
                            (step, index) => {
                              const stepNumber = index + 1;
                              const isCurrent = guidedStep === stepNumber;
                              const isComplete = guidedStep > stepNumber;
                              return (
                                <li
                                  key={step}
                                  aria-current={isCurrent ? "step" : undefined}
                                  className={`border-t pt-2.5 transition-colors ${
                                    isCurrent
                                      ? "border-[#38BDF8] text-white"
                                      : isComplete
                                      ? "border-[#8B5CF6]/70 text-zinc-200"
                                      : "border-white/15 text-zinc-400"
                                  }`}
                                >
                                  <span className="block font-mono text-[10px]">
                                    0{stepNumber}
                                  </span>
                                  <span className="mt-1 block text-xs font-medium">
                                    {step}
                                  </span>
                                </li>
                              );
                            }
                          )}
                        </ol>

                        <div
                          role="status"
                          aria-live="polite"
                          aria-atomic="true"
                          className="mt-4 min-h-8 text-xs text-zinc-400"
                        >
                          {guidedStep === 0
                            ? "Inicie para acompanhar o fluxo demonstrativo, etapa por etapa."
                            : guidedStep === 1
                            ? "Etapa 1 de 3: o Gateway mascara padrões sensíveis reconhecidos antes do envio."
                            : guidedStep === 2
                            ? "Etapa 2 de 3: o CyberGuard bloqueia canais fora da política e correlaciona os sinais."
                            : "Etapa 3 de 3: o Authera Sign conclui a simulação de assinatura pós-quântica."}
                          {guidedPlaying ? " Avançando automaticamente." : ""}
                        </div>

                        <AnimatePresence mode="wait">
                          {guidedStep > 0 && (
                            <motion.div
                              key={guidedStep}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18 }}
                              className="mt-3 border-t border-white/[0.08] pt-4"
                            >
                              {guidedStep === 1 && (
                                <div>
                                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                                    <EyeOff className="h-4 w-4 text-violet-300" />
                                    AI Gateway · DLP antes do envio
                                  </div>
                                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                                    Um colaborador cola texto sintético de um contrato. O
                                    simulador mostra os padrões que reconhece antes de
                                    qualquer envio.
                                  </p>
                                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                    <div className="rounded-lg border border-white/10 bg-[#05060B] p-3">
                                      <p className="font-mono text-[10px] text-zinc-400">
                                        TEXTO DE EXEMPLO
                                      </p>
                                      <p className="mt-1.5 break-words font-mono text-xs leading-relaxed text-zinc-200">
                                        {GUIDED_DEMO_PROMPT}
                                      </p>
                                    </div>
                                    <div className="rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/[0.06] p-3">
                                      <p className="font-mono text-[10px] text-cyan-200">
                                        PRÉVIA COM {guidedMaskedCount} PADRÕES MASCARADOS
                                      </p>
                                      <p className="mt-1.5 break-words font-mono text-xs leading-relaxed text-cyan-100">
                                        {guidedProtectedOutput}
                                      </p>
                                    </div>
                                  </div>
                                  <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                                    Exemplo local: o texto do contrato não é classificado
                                    por si só, e esta prévia não é enviada a um modelo.
                                  </p>
                                </div>
                              )}

                              {guidedStep === 2 && (
                                <div>
                                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                                    <ShieldAlert className="h-4 w-4 text-cyan-300" />
                                    CyberGuard · regras de canal e correlação
                                  </div>
                                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                                    Cenário ilustrativo: tentativas de enviar um arquivo
                                    corporativo para uma IA não homologada e para o
                                    WhatsApp pessoal são barradas e correlacionadas.
                                  </p>
                                  <ul className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                                    <li className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                                      <span className="text-zinc-200">
                                        Arquivo corporativo → IA fora da lista
                                      </span>
                                      <span className="font-mono text-rose-300">
                                        BLOQUEADO · DEMONSTRAÇÃO
                                      </span>
                                    </li>
                                    <li className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                                      <span className="text-zinc-200">
                                        Arquivo corporativo → WhatsApp pessoal
                                      </span>
                                      <span className="font-mono text-rose-300">
                                        BLOQUEADO · DEMONSTRAÇÃO
                                      </span>
                                    </li>
                                  </ul>
                                  <p className="mt-3 text-xs leading-relaxed text-cyan-100">
                                    Correlação ilustrativa: os dois sinais são associados
                                    à mesma tentativa para análise e acompanhamento.
                                  </p>
                                </div>
                              )}

                              {guidedStep === 3 && (
                                <div>
                                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                                    <FileSignature className="h-4 w-4 text-violet-300" />
                                    Authera Sign · assinatura pós-quântica
                                  </div>
                                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-white/[0.08] py-3 font-mono text-xs">
                                    <span className="text-zinc-200">
                                      Contrato de demonstração
                                    </span>
                                    <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
                                    <span className="text-cyan-200">
                                      Assinatura pós-quântica
                                    </span>
                                    <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
                                    <span className="text-emerald-300">
                                      Integridade conferida · simulação
                                    </span>
                                  </div>
                                  <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                                    Fluxo visual ilustrativo; não gera assinatura
                                    criptográfica nem altera um documento real.
                                  </p>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. CALCULADORA INTERATIVA DE EXPOSIÇÃO & GOVERNANÇA DE IA */}
        <section id="calculadora" className="py-24 border-b border-white/[0.07]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5"
              >
                <span className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider">
                  Simulador de Exposição Corporativa
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Qual o volume de dados saindo para IAs na sua empresa hoje?
                </h2>
                <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                  Ajuste o tamanho da sua equipe ao lado para estimar quantas interações
                  mensais ocorrem sem auditoria e quantos eventos críticos podem conter
                  CPFs, contratos ou segredos operacionais.
                </p>

                <div className="mt-6 space-y-2.5 text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>Sem gateway, cada prompt vira um ponto cego de LGPD</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>Com Authera AI Gateway, os envios podem ser auditados e filtrados conforme as políticas configuradas</span>
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-[#090B12] p-7 sm:p-9">
                  <div className="space-y-6">
                    {/* Slider 1 */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label
                          htmlFor="team-size"
                          className="text-zinc-300 font-medium"
                        >
                          Colaboradores usando IA no dia a dia
                        </label>
                        <span
                          className="font-mono text-base font-bold text-cyan-300"
                          aria-live="polite"
                        >
                          {teamSize} pessoas
                        </span>
                      </div>
                      <input
                        id="team-size"
                        type="range"
                        min={10}
                        max={500}
                        step={10}
                        value={teamSize}
                        onChange={(e) => setTeamSize(Number(e.target.value))}
                        className="h-8 w-full accent-[#8B5CF6] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1">
                        <span>10</span>
                        <span>250</span>
                        <span>500+</span>
                      </div>
                    </div>

                    {/* Slider 2 */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label
                          htmlFor="prompts-per-day"
                          className="text-zinc-300 font-medium"
                        >
                          Média de prompts / consultas por dia por pessoa
                        </label>
                        <span
                          className="font-mono text-base font-bold text-violet-300"
                          aria-live="polite"
                        >
                          {promptsPerDay} / dia
                        </span>
                      </div>
                      <input
                        id="prompts-per-day"
                        type="range"
                        min={5}
                        max={40}
                        step={1}
                        value={promptsPerDay}
                        onChange={(e) => setPromptsPerDay(Number(e.target.value))}
                        className="h-8 w-full accent-[#38BDF8] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1">
                        <span>5/dia</span>
                        <span>20/dia</span>
                        <span>40/dia</span>
                      </div>
                    </div>

                    {/* Métricas calculadas em tempo real */}
                    <dl
                      className="pt-5 border-t border-white/[0.08] grid sm:grid-cols-2 gap-5"
                      aria-live="polite"
                      aria-atomic="true"
                    >
                      <div>
                        <dt className="text-[11px] font-mono text-zinc-400">
                          INTERAÇÕES MENSAIS SEM AUDITORIA
                        </dt>
                        <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                          {monthlyPrompts.toLocaleString("pt-BR")}
                        </dd>
                        <p className="text-xs text-zinc-400">
                          prompts/mês fora do radar de TI
                        </p>
                      </div>

                      <div className="sm:border-l sm:border-white/[0.08] sm:pl-5">
                        <dt className="text-[11px] font-mono text-rose-300">
                          RISCO DE EXPOSIÇÃO PII / CONTRATOS
                        </dt>
                        <dd className="mt-1 font-display text-2xl sm:text-3xl font-bold text-rose-200">
                          ~{estimatedSensitivePrompts.toLocaleString("pt-BR")}
                        </dd>
                        <p className="text-xs text-zinc-400">
                          envios/mês com dados sensíveis potenciais
                        </p>
                      </div>
                    </dl>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      Estimativa ilustrativa com 22 dias úteis por mês e a premissa fixa
                      de que 14% das interações podem conter dados sensíveis. Não
                      representa uma medição do tráfego da sua empresa.
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-zinc-400">
                        Aplique políticas de proteção sem interromper o fluxo de trabalho.
                      </span>
                      <a
                        href="#demo"
                        className="px-4 py-2.5 rounded-lg bg-white text-zinc-950 font-medium text-xs hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
                      >
                        Blindar minha equipe
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ECOSSISTEMA DE PRODUTOS */}
        <section id="produtos" className="py-24 border-b border-white/[0.07] bg-[#080910]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
                  Ecossistema Authera Labs
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Governança de IA no centro, integrada ao CyberGuard e à criptografia
                  pós-quântica.
                </h2>
              </div>
              <p className="text-xs font-mono text-zinc-400">
                Selecione uma frente para explorar
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {PRODUCTS.map((prod, idx) => {
                const isActive = activeProduct === idx;
                return (
                  <button
                    key={prod.id}
                    onClick={() => setActiveProduct(idx)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer relative ${
                      isActive
                        ? "border-[#8B5CF6] bg-gradient-to-b from-[#8B5CF6]/18 to-[#0B0D16] shadow-[0_0_25px_rgba(139,92,246,0.18)]"
                        : "border-white/[0.08] bg-[#090B12] hover:border-white/25 hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className={isActive ? "text-cyan-300" : "text-zinc-400"}>
                        0{idx + 1}
                      </span>
                      {idx === 0 && <EyeOff className="w-4 h-4 text-[#38BDF8]" />}
                      {idx === 1 && <Radar className="w-4 h-4 text-[#8B5CF6]" />}
                      {idx === 2 && <FileSignature className="w-4 h-4 text-[#38BDF8]" />}
                      {idx === 3 && <Atom className="w-4 h-4 text-[#8B5CF6]" />}
                    </div>
                    <p className="font-semibold text-sm text-white">{prod.tabTitle}</p>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="mt-6 rounded-2xl border border-white/10 bg-[#090B12] p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300">
                    {currentProduct.badge}
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                    {currentProduct.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base font-medium text-cyan-300">
                    {currentProduct.tagline}
                  </p>
                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                    {currentProduct.description}
                  </p>

                  {currentProduct.id === "cyberguard" && (
                    <div className="mt-6 space-y-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          Ciclo de operação
                        </p>
                        <ol className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2">
                          {CYBERGUARD_CYCLE.map((stage, index) => (
                            <li
                              key={stage}
                              className="border-t border-[#38BDF8]/35 pt-2"
                            >
                              <span className="block font-mono text-[10px] text-cyan-300">
                                0{index + 1}
                              </span>
                              <span className="mt-1 block text-xs font-medium text-zinc-200">
                                {stage}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          Modos de governança
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-violet-200">
                          {CYBERGUARD_MODES.join(" · ")}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          Regras de canal
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                          Proteção contra {CYBERGUARD_CHANNELS.join(", ")}.
                        </p>
                      </div>
                    </div>
                  )}

                  <ul className="mt-6 space-y-2.5">
                    {currentProduct.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#demo"
                      className="px-5 py-2.5 rounded-lg bg-white text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors inline-flex items-center gap-2"
                    >
                      Solicitar demonstração
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-zinc-400 hover:text-cyan-300 transition-colors"
                    >
                      Falar com especialista →
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#05060B] p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                    <span className="text-xs font-mono text-zinc-400">
                      ARQUITETURA & ENTREGA
                    </span>
                    <KeyRound className="w-4 h-4 text-[#8B5CF6]" />
                  </div>

                  <dl className="divide-y divide-white/[0.08]">
                    {currentProduct.specs.map((spec) => (
                      <div
                        key={spec.k}
                        className="flex items-start justify-between gap-4 py-3"
                      >
                        <dt className="text-xs font-mono text-zinc-400">{spec.k}</dt>
                        <dd className="text-right text-xs sm:text-sm font-semibold text-white">
                          {spec.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 4. ARQUITETURA INTERATIVA COM DIAGRAMA DE FLUXO ANIMADO */}
        <section id="arquitetura" className="py-24 border-b border-white/[0.07]">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <span className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider">
                Fluxo de Governança & Defesa
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Como blindamos o uso de IA e a infraestrutura em 4 etapas.
              </h2>
            </motion.div>

            <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 space-y-3">
                {ARCHITECTURE_LAYERS.map((layer, idx) => {
                  const selected = activeLayer === idx;
                  return (
                    <button
                      key={layer.id}
                      onMouseEnter={() => setActiveLayer(idx)}
                      onClick={() => setActiveLayer(idx)}
                      className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        selected
                          ? "border-cyan-400/50 bg-gradient-to-r from-[#8B5CF6]/15 to-[#38BDF8]/10 translate-x-1"
                          : "border-white/[0.07] bg-[#090B12] hover:border-white/20"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[11px] text-cyan-300 block">
                          {layer.step}
                        </span>
                        <h3 className="text-base font-semibold text-white mt-0.5">
                          {layer.title}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1">{layer.subtitle}</p>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 shrink-0 transition-transform ${
                          selected ? "text-cyan-300 translate-x-1" : "text-zinc-400"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#090B12] p-8 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentLayer.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-violet-300 mb-4">
                      <Network className="w-4 h-4" />
                      <span>{currentLayer.step} · FLUXO EM TEMPO REAL</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {currentLayer.title}
                    </h3>
                    <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                      {currentLayer.detail}
                    </p>

                    {/* Diagrama de Fluxo Animado (Origem -> Filtro Authera -> Destino Limpo) */}
                    <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#05060B] p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400">ENTRADA</span>
                        <span className="px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/25 text-rose-200">
                          {currentLayer.flowInput}
                        </span>
                      </div>

                      <div className="flex items-center justify-center py-1">
                        <motion.div
                          animate={{ y: [0, 3, 0] }}
                          transition={{ repeat: Infinity, duration: 1.6 }}
                          className="text-[11px] font-mono text-violet-300 flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10"
                        >
                          <Cpu className="w-3.5 h-3.5" />
                          <span>{currentLayer.flowFilter}</span>
                        </motion.div>
                      </div>

                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400">SAÍDA</span>
                        <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-200">
                          {currentLayer.flowOutput}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {currentLayer.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-3 py-1 rounded-md border border-white/10 bg-white/[0.03] text-cyan-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>Selecione uma etapa para ver os detalhes</span>
                  <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FAQ INTERATIVO */}
        <section id="faq" className="py-24 border-b border-white/[0.07] bg-[#080910]">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center">
              <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
                Perguntas Frequentes
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Governança de IA, implantação e conformidade.
              </h2>
            </div>

            <div className="mt-12 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-white/[0.08] bg-[#090B12] overflow-hidden"
                  >
                    <button
                      id={`faq-trigger-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                    >
                      <span className="font-medium text-sm sm:text-base text-white">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-cyan-300 shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 text-zinc-400 shrink-0" />
                      )}
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${idx}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${idx}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05] pt-3.5">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. FORMULÁRIO DE CONTATO / DEMO */}
        <section id="demo" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="rounded-2xl border border-white/10 bg-[#090B12] p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                  Contato Técnico
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                  Proteja o uso de IA na sua organização hoje.
                </h2>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Agende uma sessão técnica com nossa engenharia para conhecer o AI
                  Gateway, o Authera CyberGuard (SIEM + Operação Assistida) ou a
                  assinatura digital pós-quântica.
                </p>

                <div className="mt-7">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-4 py-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 text-xs font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Iniciar conversa pelo WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                {demoRequestUrl ? (
                  <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-6 text-center">
                    <CheckCircle2 className="w-8 h-8 text-cyan-300 mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-white">
                      Solicitação pronta para envio
                    </h3>
                    <p role="status" className="mt-1.5 text-sm text-zinc-300">
                      Revise os dados no WhatsApp e toque em enviar para concluir o
                      contato. A solicitação ainda não foi enviada.
                    </p>
                    <a
                      href={demoRequestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#10B981] px-4 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-[#34D399]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Continuar no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setDemoRequestUrl(null)}
                      className="mt-4 block w-full text-xs font-mono text-zinc-400 hover:text-white underline cursor-pointer"
                    >
                      Editar dados
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-xs font-mono text-zinc-400 mb-1.5"
                      >
                        Nome completo
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        placeholder="Seu nome"
                        value={formData.nome}
                        onChange={(e) =>
                          setFormData({ ...formData, nome: e.target.value })
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="demo-email"
                          className="block text-xs font-mono text-zinc-400 mb-1.5"
                        >
                          E-mail corporativo
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          required
                          placeholder="voce@empresa.com.br"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#8B5CF6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="demo-company"
                          className="block text-xs font-mono text-zinc-400 mb-1.5"
                        >
                          Organização
                        </label>
                        <input
                          id="demo-company"
                          type="text"
                          required
                          placeholder="Nome da empresa"
                          value={formData.empresa}
                          onChange={(e) =>
                            setFormData({ ...formData, empresa: e.target.value })
                          }
                          className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#8B5CF6] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-interest"
                        className="block text-xs font-mono text-zinc-400 mb-1.5"
                      >
                        Frente de interesse
                      </label>
                      <select
                        id="demo-interest"
                        value={formData.interesse}
                        onChange={(e) =>
                          setFormData({ ...formData, interesse: e.target.value })
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                      >
                        <option>Authera AI Gateway (Governança & DLP de IA)</option>
                        <option>Authera CyberGuard (SIEM + Operação Assistida)</option>
                        <option>Authera Sign (Assinatura Pós-Quântica)</option>
                        <option>Segurança de Cluster de IA / LGPD</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg bg-white text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Solicitar Demonstração
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Ao continuar, os campos serão incluídos na mensagem do WhatsApp.
                      Revise-os antes de enviar.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ INSTITUCIONAL */}
      <footer className="border-t border-white/[0.07] bg-[#040509] py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <AutheraLogo showTagline size="sm" />
            <p className="mt-3 text-xs text-zinc-400 font-mono">
              Authera Labs · Identity, verified.
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              contato@autheralabs.com.br · (83) 99643-5093
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#gateway-demo" className="hover:text-white transition-colors">
              AI Gateway
            </a>
            <a href="#produtos" className="hover:text-white transition-colors">
              Soluções
            </a>
            <a href="#demo" className="hover:text-white transition-colors">
              Contato técnico
            </a>
            <span className="text-zinc-400">
              © 2026 Authera Labs. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DE WHATSAPP */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden sm:flex items-center gap-2 px-4 py-3 rounded-full bg-[#10B981] hover:bg-[#059669] text-zinc-950 font-semibold text-xs shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4 fill-zinc-950" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
    </MotionConfig>
  );
}