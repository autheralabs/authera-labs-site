"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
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
  SlidersHorizontal,
  Play,
  RotateCcw,
  FileCheck2,
  Activity,
  Cpu,
} from "lucide-react";
import { AutheraLogo } from "@/components/AutheraLogo";

const WHATSAPP_NUMBER = "5583998691917";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, equipe da Authera Labs! Vi o site e gostaria de agendar uma demonstração do AI Gateway e das soluções de segurança."
)}`;

const MARQUEE_ITEMS = [
  "AI GATEWAY · CORPORATE DLP & GOVERNANCE",
  "IDENTITY, VERIFIED.",
  "ZERO DATA LEAKAGE TO PUBLIC LLMS",
  "LGPD ART. 46 AUDITABLE TRAILS",
  "SIEM & AI AUTONOMOUS TRIAGE",
  "AUTHERA SIGN · POST-QUANTUM CRYPTOGRAPHY",
  "PROMPT SANITIZATION & PII MASKING",
  "NIST PQC STANDARDS",
];

const PROMPT_PRESETS = [
  {
    label: "Contrato & Dados Críticos",
    raw: "Resuma o cronograma técnico do projeto de R$ 240.000.000,00 para o Cliente Enterprise S.A., contato Eng. Roberto Almeida (CPF 418.902.314-09, chave API sk-live-99482a7f).",
  },
  {
    label: "Planilha RH / LGPD",
    raw: "Gere um e-mail para Mariana Costa (mariana.costa@empresa.com.br, CPF 089.441.220-11) informando o reajuste salarial de R$ 18.500,00 aprovado pelo conselho.",
  },
  {
    label: "Código & Infraestrutura",
    raw: "Otimize esta query de produção do banco postgres://admin:S3nhaF0rte!@10.24.18.9:5432/clientes_sigilosos antes do deploy.",
  },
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
    id: "siem-ai",
    badge: "DETECÇÃO & RESPOSTA AUTÔNOMA",
    tabTitle: "SIEM & AI Defense",
    name: "Plataforma Autônoma SIEM + IA",
    tagline:
      "Monitoramento contínuo 24/7, isolamento de infraestrutura crítica e triagem inteligente de incidentes.",
    description:
      "Conectamos telemetria de endpoints, servidores e clusters de GPUs a um motor de engenharia de dados e agentes de IA que filtram até 90% do ruído operacional e correlacionam ameaças com a matriz MITRE ATT&CK.",
    capabilities: [
      "Coleta contínua em servidores Linux, Windows, hipervisores e nós de GPU",
      "Deduplicação determinística antes da inferência por IA",
      "Isolamento por nível de sensibilidade e relatórios executivos mensais",
      "Alertas críticos imediatos com playbooks de contenção",
    ],
    specs: [
      { k: "Monitoramento", v: "24/7 Contínuo" },
      { k: "Framework", v: "MITRE ATT&CK / CIS" },
      { k: "Conformidade", v: "LGPD Art. 6º, 13 e 46" },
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
    q: "Podemos contratar apenas o AI Gateway ou integrar com o monitoramento SIEM?",
    a: "A arquitetura é totalmente modular. Você pode implantar o Authera AI Gateway de forma independente ou integrá-lo à nossa Plataforma SIEM + IA para ter visão unificada de endpoints, clusters e uso de Inteligência Artificial.",
  },
];

// Card interativo com efeito Spotlight seguindo o cursor
function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, rgba(139, 92, 246, 0.14), rgba(56, 189, 248, 0.06) 40%, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}

// Painel com efeito Tilt 3D sutil ao mover o mouse (sensação tátil de vidro/hardware)
function Tilt3DPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 200, damping: 24 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-normY * 4.5);
    rotateY.set(normX * 4.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        ref={panelRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function Home() {
  // 1. Estado do Sandbox Multi-Produto no Hero
  const [heroTab, setHeroTab] = useState<"gateway" | "siem" | "sign">("gateway");

  // Aba Gateway
  const [promptInput, setPromptInput] = useState(PROMPT_PRESETS[0].raw);
  const [gatewayActive, setGatewayActive] = useState(true);

  // Aba SIEM + IA (simulação passo a passo)
  const [siemStep, setSiemStep] = useState<0 | 1 | 2>(2);
  const [siemSimulating, setSiemSimulating] = useState(false);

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
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    empresa: "",
    interesse: "Authera AI Gateway (Governança & DLP de IA)",
  });

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 0.25], [0, -24]);

  const { result: sanitizedOutput, maskedCount } = sanitizePrompt(promptInput);

  // Cálculos ao vivo da calculadora
  const monthlyPrompts = teamSize * promptsPerDay * 22;
  const estimatedSensitivePrompts = Math.round(monthlyPrompts * 0.14);

  const runSiemSimulation = () => {
    if (siemSimulating) return;
    setSiemSimulating(true);
    setSiemStep(0);
    setTimeout(() => setSiemStep(1), 650);
    setTimeout(() => {
      setSiemStep(2);
      setSiemSimulating(false);
    }, 1350);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  const currentProduct = PRODUCTS[activeProduct];
  const currentLayer = ARCHITECTURE_LAYERS[activeLayer];

  return (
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
        <section className="relative overflow-hidden border-b border-white/[0.07] bg-authera-grid">
          <div className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[360px] bg-[#8B5CF6]/15 blur-[140px] rounded-full" />
          <div className="pointer-events-none absolute top-32 -left-24 w-[460px] h-[300px] bg-[#38BDF8]/12 blur-[140px] rounded-full" />

          <div className="max-w-6xl mx-auto px-6 pt-16 sm:pt-24 pb-24 relative">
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
                  <span className="authera-gradient-text">
                    Garanta que seus dados sigilosos não saiam junto.
                  </span>
                </h1>

                <p className="mt-6 text-base text-zinc-400 leading-relaxed">
                  O <strong className="text-zinc-200">Authera AI Gateway</strong>{" "}
                  regula 100% do uso corporativo de Inteligência Artificial: audita quais
                  modelos são acessados, intercepta CPFs, contratos e credenciais em tempo
                  real e gera trilhas comprováveis para clientes e LGPD.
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

                <div className="mt-10 pt-6 border-t border-white/[0.07] grid grid-cols-3 gap-4">
                  <div>
                    <span className="block font-mono text-xs text-zinc-500">PROTEÇÃO PII</span>
                    <span className="text-sm font-semibold text-zinc-200">Tempo Real</span>
                  </div>
                  <div>
                    <span className="block font-mono text-xs text-zinc-500">AUDITORIA</span>
                    <span className="text-sm font-semibold text-zinc-200">LGPD Art. 46</span>
                  </div>
                  <div>
                    <span className="block font-mono text-xs text-zinc-500">ECOSSISTEMA</span>
                    <span className="text-sm font-semibold text-zinc-200">SIEM + PQC</span>
                  </div>
                </div>
              </motion.div>

              {/* Coluna Interativa Direita — Sandbox Multi-Produto com Tilt 3D */}
              <motion.div
                id="gateway-demo"
                style={{ y: heroParallaxY }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="lg:col-span-6"
              >
                <Tilt3DPanel>
                  <SpotlightCard className="rounded-xl border border-white/15 bg-[#090B12] shadow-[0_20px_60px_-15px_rgba(139,92,246,0.22)]">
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
                        Experimente ao vivo
                      </span>
                    </div>

                    {/* 3 Abas dos Produtos na própria caixa */}
                    <div className="grid grid-cols-3 border-b border-white/[0.08] bg-[#07080E] text-xs font-mono">
                      <button
                        onClick={() => setHeroTab("gateway")}
                        className={`py-2.5 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
                          heroTab === "gateway"
                            ? "border-[#8B5CF6] text-white bg-white/[0.04]"
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <EyeOff className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        <span>AI Gateway</span>
                      </button>

                      <button
                        onClick={() => setHeroTab("siem")}
                        className={`py-2.5 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
                          heroTab === "siem"
                            ? "border-[#38BDF8] text-white bg-white/[0.04]"
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <Radar className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>SIEM + IA</span>
                      </button>

                      <button
                        onClick={() => setHeroTab("sign")}
                        className={`py-2.5 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
                          heroTab === "sign"
                            ? "border-cyan-300 text-white bg-white/[0.04]"
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <FileSignature className="w-3.5 h-3.5 text-cyan-300" />
                        <span>Authera Sign</span>
                      </button>
                    </div>

                    {/* Conteúdo dinâmico conforme a aba */}
                    <div className="p-5 sm:p-6 min-h-[370px] flex flex-col justify-between">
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
                                CENÁRIOS PRONTOS OU TEXTO LIVRE:
                              </span>
                              <button
                                onClick={() => setGatewayActive(!gatewayActive)}
                                className={`text-[11px] font-mono px-2.5 py-0.5 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${
                                  gatewayActive
                                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                                    : "border-rose-500/40 bg-rose-500/15 text-rose-300"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    gatewayActive
                                      ? "bg-emerald-400 animate-pulse"
                                      : "bg-rose-400"
                                  }`}
                                />
                                {gatewayActive ? "Gateway ATIVO" : "Gateway DESLIGADO"}
                              </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {PROMPT_PRESETS.map((preset) => (
                                <button
                                  key={preset.label}
                                  onClick={() => setPromptInput(preset.raw)}
                                  className="text-[11px] font-mono px-2.5 py-1 rounded border border-white/10 bg-white/[0.03] hover:border-[#8B5CF6]/50 hover:text-white text-zinc-300 transition-colors cursor-pointer"
                                >
                                  {preset.label}
                                </button>
                              ))}
                            </div>

                            <div>
                              <label className="text-[11px] font-mono text-zinc-400 flex items-center justify-between mb-1.5">
                                <span>1. PROMPT DIGITADO PELO COLABORADOR</span>
                                <span className="text-zinc-500">Editável</span>
                              </label>
                              <textarea
                                rows={3}
                                value={promptInput}
                                onChange={(e) => setPromptInput(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-[#05060B] p-3 font-mono text-xs text-zinc-200 focus:border-[#8B5CF6] focus:outline-none resize-none leading-relaxed"
                              />
                            </div>

                            <div>
                              <div className="text-[11px] font-mono flex items-center justify-between mb-1.5">
                                <span className="text-cyan-300 flex items-center gap-1.5">
                                  <Eye className="w-3.5 h-3.5" />
                                  2. SAÍDA ENVIADA AO MODELO DE IA
                                </span>
                                <span
                                  className={
                                    gatewayActive && maskedCount > 0
                                      ? "text-emerald-300"
                                      : !gatewayActive && maskedCount > 0
                                      ? "text-rose-400"
                                      : "text-zinc-500"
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
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                                Pipeline SIEM + Triagem Autônoma
                              </span>
                              <button
                                onClick={runSiemSimulation}
                                disabled={siemSimulating}
                                className="text-[11px] font-mono px-3 py-1 rounded bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                              >
                                <Play className="w-3 h-3" />
                                {siemSimulating
                                  ? "Processando..."
                                  : "Simular Ataque / Anomalia"}
                              </button>
                            </div>

                            <div className="space-y-2.5 font-mono text-xs">
                              <div
                                className={`p-3 rounded-lg border transition-all flex items-center justify-between ${
                                  siemStep >= 0
                                    ? "border-white/15 bg-[#05060B] opacity-100"
                                    : "opacity-30"
                                }`}
                              >
                                <span className="text-zinc-400">
                                  01. Telemetria coletada (15 min)
                                </span>
                                <span className="text-zinc-200">1.568 eventos</span>
                              </div>

                              <div
                                className={`p-3 rounded-lg border transition-all flex items-center justify-between ${
                                  siemStep >= 1
                                    ? "border-cyan-500/30 bg-[#05060B] opacity-100"
                                    : "border-white/5 bg-[#05060B]/40 opacity-30"
                                }`}
                              >
                                <span className="text-zinc-400">
                                  02. Ruído descartado na origem
                                </span>
                                <span className="text-cyan-300">1.567 (99,9%)</span>
                              </div>

                              <div
                                className={`p-3.5 rounded-lg border transition-all ${
                                  siemStep >= 2
                                    ? "border-rose-500/40 bg-rose-500/[0.07] opacity-100"
                                    : "border-white/5 bg-[#05060B]/40 opacity-30"
                                }`}
                              >
                                <div className="flex items-center justify-between text-rose-300 mb-1">
                                  <span>03. AMEAÇA ISOLADA · MITRE T1110</span>
                                  <span>Rule #92652</span>
                                </div>
                                <p className="text-zinc-300 font-sans text-xs leading-relaxed">
                                  Tentativa de acesso ao painel de gerência fora do grupo
                                  administrativo detectada. Sessão bloqueada
                                  automaticamente e relatório LGPD gerado.
                                </p>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                              <span>Tempo total de resposta: 1.4s</span>
                              <span className="text-emerald-300">Ambiente protegido</span>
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
                                  <span className="text-[11px] font-mono text-zinc-500">
                                    412 KB
                                  </span>
                                </div>

                                <div className="font-mono text-[11px] text-zinc-400 bg-white/[0.02] p-3 rounded border border-white/[0.06] break-all leading-relaxed">
                                  {docSigned
                                    ? "PQC-SIG (CRYSTALS-Dilithium): 8f4e91c0a7d3b2...99e1 · Timestamp UTC Verificado"
                                    : "SHA3-512: 9f84c2a1e7b0...44d9 · Aguardando assinatura pós-quântica"}
                                </div>

                                {docSigned ? (
                                  <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-200 flex items-center justify-between">
                                    <span>
                                      Assinado com selo pós-quântico verificável.
                                    </span>
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setDocSigned(true)}
                                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white text-xs font-medium hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                                  >
                                    <Play className="w-3.5 h-3.5" />
                                    Assinar PDF com Criptografia Pós-Quântica
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                              <span>Padrão NIST PQC · Longevidade jurídica</span>
                              {docSigned && (
                                <button
                                  onClick={() => setDocSigned(false)}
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
                  </SpotlightCard>
                </Tilt3DPanel>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAIXA CONTÍNUA (MARQUEE) */}
        <div className="border-b border-white/[0.07] bg-[#080A11] py-3.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div key={i} className="flex items-center gap-10 shrink-0">
                <span className="font-mono text-xs tracking-[0.18em] text-zinc-400">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rotate-45 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
              </div>
            ))}
          </div>
        </div>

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
                    <span>Com Authera AI Gateway, 100% dos envios são auditados e filtrados</span>
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7">
                <SpotlightCard className="rounded-2xl border border-white/10 bg-[#090B12] p-7 sm:p-9">
                  <div className="space-y-6">
                    {/* Slider 1 */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label className="text-zinc-300 font-medium">
                          Colaboradores usando IA no dia a dia
                        </label>
                        <span className="font-mono text-base font-bold text-cyan-300">
                          {teamSize} pessoas
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={500}
                        step={10}
                        value={teamSize}
                        onChange={(e) => setTeamSize(Number(e.target.value))}
                        className="w-full accent-[#8B5CF6] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] font-mono text-zinc-600 mt-1">
                        <span>10</span>
                        <span>250</span>
                        <span>500+</span>
                      </div>
                    </div>

                    {/* Slider 2 */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label className="text-zinc-300 font-medium">
                          Média de prompts / consultas por dia por pessoa
                        </label>
                        <span className="font-mono text-base font-bold text-violet-300">
                          {promptsPerDay} / dia
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={40}
                        step={1}
                        value={promptsPerDay}
                        onChange={(e) => setPromptsPerDay(Number(e.target.value))}
                        className="w-full accent-[#38BDF8] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] font-mono text-zinc-600 mt-1">
                        <span>5/dia</span>
                        <span>20/dia</span>
                        <span>40/dia</span>
                      </div>
                    </div>

                    {/* Métricas calculadas em tempo real */}
                    <div className="pt-5 border-t border-white/[0.08] grid sm:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-white/[0.07] bg-[#05060B] p-4">
                        <span className="text-[11px] font-mono text-zinc-500 block">
                          INTERAÇÕES MENSAIS SEM AUDITORIA
                        </span>
                        <span className="mt-1 block font-display text-2xl sm:text-3xl font-bold text-white">
                          {monthlyPrompts.toLocaleString("pt-BR")}
                        </span>
                        <span className="text-xs text-zinc-400">
                          prompts/mês fora do radar de TI
                        </span>
                      </div>

                      <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
                        <span className="text-[11px] font-mono text-rose-300 block">
                          RISCO DE EXPOSIÇÃO PII / CONTRATOS
                        </span>
                        <span className="mt-1 block font-display text-2xl sm:text-3xl font-bold text-rose-200">
                          ~{estimatedSensitivePrompts.toLocaleString("pt-BR")}
                        </span>
                        <span className="text-xs text-zinc-400">
                          envios/mês com dados sensíveis potenciais
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-zinc-400">
                        Bloqueie 100% desses vazamentos sem travar a equipe.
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
                </SpotlightCard>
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
                  Governança de IA no centro, integrada à defesa SIEM e pós-quântica.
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
                      <span className={isActive ? "text-cyan-300" : "text-zinc-500"}>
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

                  <div className="space-y-3">
                    {currentProduct.specs.map((spec) => (
                      <div
                        key={spec.k}
                        className="p-3.5 rounded-lg border border-white/[0.06] bg-white/[0.02] flex items-center justify-between"
                      >
                        <span className="text-xs font-mono text-zinc-500">{spec.k}</span>
                        <span className="text-xs sm:text-sm font-semibold text-white">
                          {spec.v}
                        </span>
                      </div>
                    ))}
                  </div>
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
                          selected ? "text-cyan-300 translate-x-1" : "text-zinc-600"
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

                <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Passe o mouse ou clique nas etapas ao lado</span>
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
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                    >
                      <span className="font-medium text-sm sm:text-base text-white">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-cyan-300 shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 text-zinc-500 shrink-0" />
                      )}
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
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
                  Agende uma sessão técnica com nossa engenharia para conhecer o Authera AI
                  Gateway, nossa plataforma SIEM + IA ou assinatura digital pós-quântica.
                </p>

                <div className="mt-7">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-4 py-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 text-xs font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chamar agora no WhatsApp: (83) 99869-1917
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                {formSent ? (
                  <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-6 text-center">
                    <CheckCircle2 className="w-8 h-8 text-cyan-300 mx-auto mb-3" />
                    <h3 className="text-base font-semibold text-white">
                      Solicitação recebida
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-300">
                      Nossa equipe retornará para{" "}
                      <span className="font-mono text-cyan-200">{formData.email}</span>{" "}
                      sobre <span className="font-medium">{formData.interesse}</span>.
                    </p>
                    <button
                      onClick={() => setFormSent(false)}
                      className="mt-4 text-xs font-mono text-zinc-400 hover:text-white underline cursor-pointer"
                    >
                      Enviar outra solicitação
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Nome completo
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Seu nome"
                        value={formData.nome}
                        onChange={(e) =>
                          setFormData({ ...formData, nome: e.target.value })
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                          E-mail corporativo
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="voce@empresa.com.br"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#8B5CF6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                          Organização
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Nome da empresa"
                          value={formData.empresa}
                          onChange={(e) =>
                            setFormData({ ...formData, empresa: e.target.value })
                          }
                          className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#8B5CF6] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Frente de interesse
                      </label>
                      <select
                        value={formData.interesse}
                        onChange={(e) =>
                          setFormData({ ...formData, interesse: e.target.value })
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#05060B] px-3.5 py-2.5 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                      >
                        <option>Authera AI Gateway (Governança & DLP de IA)</option>
                        <option>Plataforma SIEM + IA</option>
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

                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      Dados tratados conforme a LGPD (Lei nº 13.709/2018) exclusivamente
                      para retorno técnico e comercial.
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
            <p className="mt-3 text-xs text-zinc-500 font-mono">
              Authera Labs · CNPJ: 00.000.000/0001-00 · Conformidade LGPD
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              contato@autheralabs.com.br · (83) 99869-1917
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
              Privacidade & Termos
            </a>
            <span className="text-zinc-600">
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
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#10B981] hover:bg-[#059669] text-zinc-950 font-semibold text-xs shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4 fill-zinc-950" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}