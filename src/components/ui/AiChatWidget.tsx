"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  X,
  Send,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/siteContent";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  showHandoff?: boolean;
}

const QUICK_QUESTIONS = [
  "Como funciona o AI Gateway?",
  "Vocês atendem à LGPD?",
  "O que é assinatura pós-quântica?",
];

const FALLBACK_SPECIALIST_IMG =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80";

function generateReply(question: string): { text: string; showHandoff?: boolean } {
  const q = question.toLowerCase();

  if (q.includes("gateway") || q.includes("prompt") || q.includes("dlp") || /\bia\b/.test(q)) {
    return {
      text: "O Authera AI Gateway atua entre sua equipe e os modelos de IA, detectando e mascarando CPFs, CNPJs, chaves de API e dados confidenciais em tempo real antes do envio — mantendo trilhas completas de auditoria.",
      showHandoff: true,
    };
  }

  if (q.includes("lgpd") || q.includes("privacidade") || q.includes("auditoria") || q.includes("compliance")) {
    return {
      text: "A plataforma gera logs estruturados que ajudam a demonstrar as medidas de segurança previstas no Art. 46 da LGPD. A conformidade da empresa também depende de políticas e processos próprios.",
      showHandoff: true,
    };
  }

  if (q.includes("sign") || q.includes("pós-quântica") || q.includes("pos-quantica") || q.includes("assinatura") || q.includes("pqc")) {
    return {
      text: "O Authera Sign utiliza algoritmos criptográficos resistentes à computação quântica (padrão NIST ML-DSA) para garantir que contratos e documentos críticos permaneçam íntegros e verificáveis por décadas.",
      showHandoff: true,
    };
  }

  if (q.includes("cyberguard") || q.includes("monitoramento") || q.includes("ataque") || q.includes("risco")) {
    return {
      text: "O CyberGuard reúne num painel os registros de contas, e-mail, computadores, rede e repositórios. A plataforma avisa a TI quando algo foge do padrão e a equipe da Authera acompanha os casos.",
      showHandoff: true,
    };
  }

  if (q.includes("preço") || q.includes("valor") || q.includes("poc") || q.includes("demo") || q.includes("contratar")) {
    return {
      text: "Trabalhamos com implantação sob medida e Prova de Conceito (PoC) guiada para o tamanho da sua operação. Você pode agendar direto pelo formulário da página ou falar agora com nossa equipe no WhatsApp.",
      showHandoff: true,
    };
  }

  return {
    text: "Posso ajudar com dúvidas sobre o Authera AI Gateway (governança e DLP para IA), CyberGuard (painel e acompanhamento com a TI), Authera Sign (assinatura pós-quântica) ou requisitos da LGPD. Qual módulo você gostaria de explorar?",
    showHandoff: true,
  };
}

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [specialistImg, setSpecialistImg] = useState("/images/team-consulting.webp");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Olá! Sou o assistente automático do site. Pergunte sobre o AI Gateway, o CyberGuard ou o Authera Sign, ou fale direto com a equipe.",
    },
  ]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setSpecialistImg(FALLBACK_SPECIALIST_IMG);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const reply = generateReply(trimmed);
    const aiMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: "ai",
      text: reply.text,
      showHandoff: reply.showHandoff,
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Estava conversando com o assistente no site da Authera Labs e gostaria de falar com um especialista."
  )}`;

  const hasUserInteracted = messages.length > 1;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Janela do Chat Executiva */}
      {isOpen && (
        <div className="mb-3 w-[370px] max-w-[calc(100vw-2.5rem)] rounded-2xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.18)] overflow-hidden flex flex-col">
          {/* Cabeçalho Branco Limpo */}
          <div className="px-5 pt-4 pb-3 bg-white flex items-start justify-between">
            <div>
              <div className="font-display text-sm font-bold text-slate-950">
                Assistente Authera
              </div>
              <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Respostas automáticas</span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Fechar assistente"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Área de Conteúdo */}
          <div className="px-5 pb-3 max-h-[380px] overflow-y-auto space-y-4 bg-white">
            {/* Cartão Visual do Especialista */}
            {!hasUserInteracted && (
              <div className="relative rounded-xl overflow-hidden border border-slate-200/80 h-32 bg-slate-100">
                <img
                  ref={imgRef}
                  src={specialistImg}
                  onError={() => {
                    if (specialistImg !== FALLBACK_SPECIALIST_IMG) {
                      setSpecialistImg(FALLBACK_SPECIALIST_IMG);
                    }
                  }}
                  alt="Especialista Authera Labs"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
                />
                <a
                  href="#agendar-demo"
                  onClick={() => setIsOpen(false)}
                  className="absolute bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md bg-white/95 hover:bg-white text-indigo-700 text-xs font-semibold shadow-sm border border-slate-200/80 transition whitespace-nowrap"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Agendar PoC guiada
                </a>
              </div>
            )}

            {/* Mensagens */}
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  {msg.sender === "user" ? (
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-indigo-600 text-white px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="text-[13px] text-slate-700 leading-relaxed">
                      {msg.text}
                    </div>
                  )}

                  {msg.showHandoff && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Falar no WhatsApp
                      </a>
                      <a
                        href="#agendar-demo"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition"
                      >
                        Solicitar Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Botões Empilhados de Ação Rápida */}
            {!hasUserInteracted && (
              <div className="space-y-2 pt-1">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="w-full py-2 px-3 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50/70 text-indigo-700 text-xs font-medium text-center transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Campo de Pergunta */}
          <div className="px-5 pt-2 pb-4 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-1.5 focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-600/15 transition"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Faça uma pergunta..."
                className="flex-1 bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-1"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem"
                className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-indigo-600 text-slate-600 hover:text-white flex items-center justify-center shrink-0 transition"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <p className="mt-2.5 text-xs text-slate-500 leading-normal text-center">
              Não insira dados sensíveis ou confidenciais. Consulte nossa{" "}
              <Link href="/privacidade" className="underline hover:text-slate-700">
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      {/* Botão Flutuante */}
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/90 shadow-lg shadow-slate-950/12 transition"
        >
          <span className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs sm:text-sm font-display font-bold text-slate-900">
            Tirar uma dúvida
          </span>
        </button>
      ) : (
        <button
          type="button"
          aria-label="Minimizar chat"
          onClick={() => setIsOpen(false)}
          className="w-11 h-11 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 shadow-lg shadow-slate-950/12 flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}