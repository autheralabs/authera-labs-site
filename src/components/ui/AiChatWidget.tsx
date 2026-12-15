"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/siteContent";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Olá! Sou o assistente da Authera Labs. Pergunte sobre o AI Gateway, o CyberGuard ou o Authera Sign, ou agende uma conversa técnica com a equipe.",
};

const QUICK_QUESTIONS = [
  "Como funciona o AI Gateway?",
  "Vocês atendem à LGPD?",
  "O que é assinatura pós-quântica?",
];

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Estava conversando com o assistente no site e gostaria de falar com a equipe da Authera Labs."
  )}`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((m) => m.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "Não foi possível obter resposta agora."
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply as string,
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Erro ao conectar com o assistente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const hasUserInteraction = messages.length > 1;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Assistente Authera"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] max-h-[78vh] flex flex-col rounded-3xl bg-[#0F1629]/95 backdrop-blur-xl border border-white/15 text-white shadow-2xl overflow-hidden"
        >
          {/* Cabeçalho limpo sem foto */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-sky-400" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white">
                  Assistente Authera
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>IA online</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Fechar assistente"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Barra discreta de ação rápida */}
          <div className="px-5 py-2.5 border-b border-white/10 bg-indigo-500/[0.07] flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              Quer falar direto com a engenharia?
            </span>
            <a
              href="#agendar-demo"
              onClick={() => setIsOpen(false)}
              className="font-semibold text-sky-400 hover:text-sky-300 whitespace-nowrap inline-flex items-center gap-0.5"
            >
              Agendar PoC
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Lista de mensagens */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[220px] max-h-[380px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-md"
                      : "bg-white/[0.06] border border-white/10 text-slate-200 rounded-bl-md"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md bg-white/[0.06] border border-white/10 px-3.5 py-2.5 text-xs text-slate-300">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
                  <span>Elaborando resposta...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-3.5 py-2.5 text-xs text-rose-200 space-y-1.5">
                <p>{errorMsg}</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-white underline"
                >
                  Falar pelo WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Perguntas rápidas antes da primeira interação */}
            {!hasUserInteraction && !isLoading && (
              <div className="pt-2 space-y-2">
                {QUICK_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-indigo-500/15 border border-white/12 hover:border-indigo-400/40 text-xs font-medium text-indigo-200 transition"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Campo de entrada */}
          <form
            onSubmit={handleSubmit}
            className="p-3.5 border-t border-white/10 bg-slate-950/60 space-y-2"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Faça uma pergunta..."
                className="flex-1 rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Enviar mensagem"
                className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white flex items-center justify-center shrink-0 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-400 text-center leading-snug">
              Não insira dados sensíveis ou confidenciais. Consulte nossa{" "}
              <Link
                href="/privacidade"
                onClick={() => setIsOpen(false)}
                className="text-slate-300 underline hover:text-white"
              >
                Política de Privacidade
              </Link>
              .
            </p>
          </form>
        </div>
      )}

      {/* Botão flutuante */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fechar chat" : "Abrir assistente Authera"}
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm shadow-2xl shadow-black/40 border border-slate-200 hover:bg-slate-100 transition"
      >
        {isOpen ? (
          <X className="w-4 h-4" />
        ) : (
          <>
            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <span>Authera IA</span>
          </>
        )}
      </button>
    </div>
  );
}