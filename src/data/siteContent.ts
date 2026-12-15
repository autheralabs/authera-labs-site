export type ProductId = "gateway" | "cyberguard" | "sign";
export type SolutionId = "lgpd" | "engenharia" | "juridico";

export interface ProductTab {
  id: ProductId;
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  description: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  highlights: string[];
  ctaLabel: string;
}

export interface SolutionTab {
  id: SolutionId;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  photoCaption: string;
  outcomes: string[];
  recommendedModules: string[];
}

export const NAV_MEGA_MENU = {
  plataforma: [
    {
      id: "gateway" as ProductId,
      title: "Authera AI Gateway",
      subtitle: "Governança, DLP e bloqueio de dados sensíveis em prompts de IA.",
      href: "#ecossistema",
    },
    {
      id: "cyberguard" as ProductId,
      title: "Authera CyberGuard",
      subtitle: "Painel único, alertas com instruções e equipe acompanhando com a TI.",
      href: "#ecossistema",
    },
    {
      id: "sign" as ProductId,
      title: "Authera Sign",
      subtitle: "Assinatura digital e integridade documental com criptografia pós-quântica.",
      href: "#ecossistema",
    },
  ],
  solucoes: [
    {
      id: "lgpd" as SolutionId,
      title: "Governança e LGPD",
      subtitle: "Evite vazamento de CPFs, contratos e segredos corporativos em LLMs.",
      href: "#solucoes",
    },
    {
      id: "engenharia" as SolutionId,
      title: "Segurança para Times de Engenharia",
      subtitle: "Proteção de chaves de API, repositórios e agentes autônomos.",
      href: "#solucoes",
    },
    {
      id: "juridico" as SolutionId,
      title: "Contratos e assinatura",
      subtitle: "Validação criptográfica preparada para ameaças quânticas futuras.",
      href: "#solucoes",
    },
  ],
};

export const SOLUTIONS_TABS: SolutionTab[] = [
  {
    id: "lgpd",
    tabLabel: "Governança & LGPD",
    badge: "Compliance, DPO e risco",
    title: "Visibilidade e controle para diretoria, jurídico e DPO.",
    description:
      "Mapeie quais áreas utilizam modelos generativos, impeça o envio acidental de dados pessoais e mantenha evidências técnicas prontas para auditorias regulatórias.",
    image: "/images/team-governance.webp",
    imageAlt: "Comitê executivo revisando indicadores de governança e conformidade LGPD",
    photoCaption: "Registros de acesso que ajudam a demonstrar as medidas do Art. 46 da LGPD",
    outcomes: [
      "Inventário contínuo de modelos e ferramentas de IA acessados na organização",
      "Mascaramento automático de CPF, CNPJ, e-mails e chaves de acesso",
      "Relatórios executivos de conformidade exportáveis para comitês de risco",
    ],
    recommendedModules: ["Authera AI Gateway", "Authera CyberGuard"],
  },
  {
    id: "engenharia",
    tabLabel: "Engenharia & Segurança",
    badge: "DevSecOps, APIs e agentes",
    title: "Proteção em tempo de execução sem frear o ritmo de entrega.",
    description:
      "Evite que tokens, strings de conexão e trechos proprietários de código vazem em assistentes de desenvolvimento ou fluxos automatizados com agentes de IA.",
    image: "/images/team-engineering.webp",
    imageAlt: "Equipe de engenharia analisando arquitetura e telemetria de segurança",
    photoCaption: "Inspeção de baixa latência integrada ao fluxo de desenvolvimento",
    outcomes: [
      "Bloqueio preventivo de chaves de API, segredos AWS/GCP e credenciais internas",
      "Aviso quando um repositório no Bitbucket fica público e quando surgem novos acessos",
      "Políticas por perfil técnico sem exigir troca de IDE ou ferramentas da equipe",
    ],
    recommendedModules: ["Authera AI Gateway", "Authera CyberGuard"],
  },
  {
    id: "juridico",
    tabLabel: "Contratos & PQC",
    badge: "Integridade e criptografia pós-quântica",
    title: "Documentos assinados hoje que continuem verificáveis daqui a décadas.",
    description:
      "Assine acordos, laudos e registros críticos com algoritmos resistentes à computação quântica, para que a integridade possa ser verificada no futuro.",
    image: "/images/team-consulting.webp",
    imageAlt: "Especialistas validando assinatura digital e integridade contratual",
    photoCaption: "Validação híbrida com algoritmos resistentes à computação quântica",
    outcomes: [
      "Assinaturas digitais baseadas nos padrões NIST (ML-DSA / CRYSTALS-Dilithium)",
      "Verificação pública instantânea de integridade e carimbo de tempo auditável",
      "Integração via API com fluxos internos de aprovação e gestão contratual",
    ],
    recommendedModules: ["Authera Sign", "Authera AI Gateway"],
  },
];

export const PRODUCTS_DATA: ProductTab[] = [
  {
    id: "gateway",
    name: "Authera AI Gateway",
    shortName: "AI Gateway",
    badge: "Governança e DLP para IA",
    tagline: "Veja e controle o que a equipe envia às ferramentas de IA.",
    description:
      "Atua como camada intermediária entre sua equipe e os modelos de IA, identificando e mascarando dados pessoais (PII), credenciais e propriedade intelectual antes que saiam do perímetro da empresa.",
    accentColor: "text-indigo-600",
    accentBg: "bg-indigo-50",
    accentBorder: "border-indigo-200",
    highlights: [
      "Detecção e anonimização automática de CPF, CNPJ, chaves de API e tokens",
      "Trilhas de auditoria completas por usuário, departamento e modelo acessado",
      "Políticas granulares de bloqueio ou alerta sem interromper a produtividade",
    ],
    ctaLabel: "Testar AI Gateway no sandbox",
  },
  {
    id: "cyberguard",
    name: "Authera CyberGuard",
    shortName: "CyberGuard",
    badge: "Serviço gerenciado",
    tagline: "Um painel, alertas com instruções e uma equipe ao lado da TI.",
    description:
      "Reúne os registros de contas, e-mail, computadores, rede, Jira e Bitbucket num único painel. A plataforma avisa quando algo foge do padrão, e a equipe da Authera investiga e acompanha a TI até a solução.",
    accentColor: "text-sky-700",
    accentBg: "bg-sky-50",
    accentBorder: "border-sky-200",
    highlights: [
      "Alerta automático nos casos críticos, a qualquer hora, já com o que fazer primeiro",
      "Visibilidade do uso de IA: quais ferramentas, em quais computadores, aprovadas ou não",
      "Começa só observando; a gestão decide quando alertar ou bloquear",
    ],
    ctaLabel: "Conhecer o CyberGuard",
  },
  {
    id: "sign",
    name: "Authera Sign",
    shortName: "Authera Sign",
    badge: "Criptografia pós-quântica",
    tagline: "Assinatura e carimbo de tempo preparados para o longo prazo.",
    description:
      "Garante autenticidade, não-repúdio e integridade para contratos e fluxos críticos utilizando algoritmos resistentes à computação quântica alinhados aos padrões NIST.",
    accentColor: "text-violet-600",
    accentBg: "bg-violet-50",
    accentBorder: "border-violet-200",
    highlights: [
      "Assinaturas híbridas com algoritmos pós-quânticos (ML-DSA / CRYSTALS-Dilithium)",
      "Verificação pública instantânea de integridade e carimbo de tempo",
      "API simples para incorporar validação criptográfica aos sistemas internos",
    ],
    ctaLabel: "Explorar o Authera Sign",
  },
];

export const ARCHITECTURE_TABS = [
  {
    id: "inspecao",
    title: "Inspeção antes do envio",
    summary:
      "Cada requisição passa pela detecção de dados sensíveis antes de chegar ao provedor de IA.",
    steps: [
      "O colaborador envia o prompt ou o documento pelo fluxo de trabalho de sempre",
      "O motor de DLP identifica dados pessoais, financeiros e credenciais",
      "Os dados críticos são trocados por marcadores reversíveis ou bloqueados",
    ],
    flow: [
      { label: "1. Origem", name: "Colaborador ou aplicativo" },
      { label: "2. Authera", name: "Detecção e política" },
      { label: "3. Registro", name: "Auditoria" },
      { label: "4. Destino", name: "Modelo de IA" },
    ],
  },
  {
    id: "auditoria",
    title: "Registros e evidências",
    summary:
      "Fica registrado quem acessou qual modelo e quais políticas foram acionadas, com relatórios para auditoria.",
    steps: [
      "Logs estruturados que apoiam a demonstração das medidas de segurança (Art. 46 da LGPD)",
      "Painel com a adoção de IA por área",
      "Exportação para comitês de risco, jurídico e DPO",
    ],
    flow: [
      { label: "1. Origem", name: "Uso de IA por área" },
      { label: "2. Authera", name: "Políticas acionadas" },
      { label: "3. Registro", name: "Logs estruturados" },
      { label: "4. Entrega", name: "Painel e relatório" },
    ],
  },
  {
    id: "pqc",
    title: "Assinatura pós-quântica",
    summary:
      "Proteção de longo prazo contra o ataque de “colher agora e decifrar depois” em documentos críticos.",
    steps: [
      "Geração de chaves assimétricas resistentes a algoritmos quânticos",
      "Assinatura verificável por qualquer parte, com algoritmos públicos",
      "Adoção gradual, compatível com a infraestrutura existente",
    ],
    flow: [
      { label: "1. Origem", name: "Documento" },
      { label: "2. Authera", name: "Chave e assinatura" },
      { label: "3. Registro", name: "Carimbo de tempo" },
      { label: "4. Verificação", name: "Qualquer parte" },
    ],
  },
];

export const ONBOARDING_STEPS = [
  {
    step: "Etapa 01",
    title: "Diagnóstico",
    when: "3 a 4 semanas",
    detail:
      "Revisamos contas, e-mail, acessos remotos, repositórios e o uso de IA. Você recebe um relatório de riscos em ordem de prioridade e um plano de ação.",
  },
  {
    step: "Etapa 02",
    title: "Implantação em duas ondas",
    when: "Piloto primeiro, empresa inteira depois",
    detail:
      "Começamos com um grupo piloto e só avançamos quando a TI considera o volume de alertas adequado.",
  },
  {
    step: "Etapa 03",
    title: "Operação",
    when: "Plataforma 24 h, equipe em dias úteis",
    detail:
      "Os alertas críticos chegam à TI a qualquer hora. A equipe revisa os demais, atua nos incidentes e apresenta um relatório mensal à gestão.",
  },
];

export const ONBOARDING_COMMITMENTS = [
  "Começa só observando. Bloquear é uma decisão da gestão, caso a caso.",
  "No CyberGuard, não lemos o conteúdo de e-mails, conversas ou arquivos.",
  "Os controles reduzem o risco de incidentes, sem prometer eliminá-lo.",
];

export const WHATSAPP_NUMBER = "5583998691917"; 
export const COMMERCIAL_EMAIL = "comercial@autheralabs.com.br";