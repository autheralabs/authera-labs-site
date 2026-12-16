"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Send, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/siteContent";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Olá! Sou a Vera, da Authera Labs. Você está avaliando formas de proteger dados sensíveis no uso corporativo de IA, fortalecer a defesa cibernética ou implantar assinatura pós-quântica? Me conte um pouco sobre o seu cenário atual.",
};

const QUICK_QUESTIONS = [
  "Como funciona o AI Gateway?",
  "Vocês atendem à LGPD?",
  "Assinatura pós-quântica",
];

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(0);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Estava conversando com a Vera no site e gostaria de falar com a equipe da Authera Labs."
  )}`;

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isOpen) return;

    const isNearBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < 140;
    if (isNearBottom) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const animateAssistantReply = (fullText: string) => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
    }

    const replyId = nextId("assistant");
    // Divide preservando espaços e quebras de linha para manter a formatação exata
    const tokens = fullText.split(/(\n+|\s+)/).filter((t) => t.length > 0);
    let tokenIndex = 0;

    setIsTyping(true);
    setMessages((prev) => [
      ...prev,
      { id: replyId, role: "assistant", content: "", isStreaming: true },
    ]);

    const step = () => {
      const currentToken = tokens[tokenIndex] ?? "";
      tokenIndex += 1;

      const partial = tokens.slice(0, tokenIndex).join("");
      const done = tokenIndex >= tokens.length;

      setMessages((prev) =>
        prev.map((m) =>
          m.id === replyId
            ? {
                ...m,
                content: done ? fullText : partial,
                isStreaming: !done,
              }
            : m
        )
      );

      if (done) {
        typingTimerRef.current = null;
        setIsTyping(false);
        return;
      }

      // Ritmo calibrado para leitura confortável, com pausa leve em pontuação e parágrafos
      let delayMs = 68;
      if (/\n/.test(currentToken)) {
        delayMs = 210;
      } else if (/[.!?…]$/.test(currentToken.trim())) {
        delayMs = 150;
      } else if (/[,;:]$/.test(currentToken.trim())) {
        delayMs = 95;
      }

      typingTimerRef.current = setTimeout(step, delayMs);
    };

    typingTimerRef.current = setTimeout(step, 80);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading || isTyping) return;

    const userMessage: Message = {
      id: nextId("user"),
      role: "user",
      content: trimmed,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setErrorMsg(null);
    setIsLoading(true);

    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    });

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

      setIsLoading(false);
      animateAssistantReply(data.reply);
    } catch (err) {
      setIsLoading(false);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Erro ao conectar com o atendimento."
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const busy = isLoading || isTyping;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Atendimento com Vera — Authera Labs"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[385px] max-h-[82vh] flex flex-col rounded-2xl bg-[#0D1322] border border-white/12 text-slate-100 shadow-2xl shadow-black/60 overflow-hidden"
        >
          {/* Cabeçalho minimalista estilo Palo Alto Networks */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 shrink-0">
                <img
                  src="/images/vera-avatar.webp.png"
                  alt="Vera — Especialista de Soluções"
                  className="w-10 h-10 rounded-full object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0D1322]"
                />
              </div>
              <div>
                <div className="font-display text-[15px] font-semibold text-white leading-tight tracking-tight">
                  Vera
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Especialista de Soluções
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Fechar atendimento"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Área de conversa sem janelas nas respostas da Vera */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-5 min-h-[250px] max-h-[390px]"
          >
            {messages.map((msg) =>
              msg.role === "assistant" ? (
                <div
                  key={msg.id}
                  className="text-[13.5px] sm:text-sm text-slate-200 leading-[1.65] whitespace-pre-line pr-2"
                >
                  {msg.content}
                  {msg.isStreaming && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-1.5 h-4 ml-1 align-middle bg-sky-400/80 animate-pulse"
                    />
                  )}
                </div>
              ) : (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[82%] rounded-xl bg-white/[0.08] px-3.5 py-2.5 text-[13.5px] sm:text-sm text-white leading-relaxed">
                    {msg.content}
                  </div>
                </div>
              )
            )}

            {isLoading && (
              <div className="flex items-center gap-1.5 py-1 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl bg-rose-500/10 border border-rose-400/25 px-3.5 py-2.5 text-xs text-rose-200 space-y-1.5">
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
          </div>

          {/* Chips discretos de sugestão acima do input */}
          <div className="px-4 pt-2 pb-1.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {QUICK_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={busy}
                  onClick={() => void sendMessage(question)}
                  className="shrink-0 px-2.5 py-1 rounded-md bg-sky-500/10 hover:bg-sky-500/18 text-[11.5px] font-medium text-sky-300 transition disabled:opacity-45"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Campo de entrada estilo Palo Alto */}
          <form onSubmit={handleSubmit} className="px-4 pb-3.5 pt-1 space-y-2.5">
            <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2 focus-within:border-sky-400/70 transition">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={busy}
                placeholder="Pergunte algo para a Vera..."
                className="flex-1 bg-transparent text-[13.5px] text-white placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Enviar mensagem"
                className="w-7 h-7 rounded-lg bg-white/[0.08] hover:bg-sky-500 text-slate-300 hover:text-slate-950 disabled:opacity-35 flex items-center justify-center shrink-0 transition"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 px-0.5">
              <span>
                Consulte nossa{" "}
                <Link
                  href="/privacidade"
                  onClick={() => setIsOpen(false)}
                  className="underline hover:text-slate-200"
                >
                  Política de Privacidade
                </Link>
              </span>
              <a
                href="#agendar-demo"
                onClick={() => setIsOpen(false)}
                className="font-medium text-sky-400 hover:text-sky-300 inline-flex items-center gap-0.5"
              >
                Agendar PoC
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </form>
        </div>
      )}

      {/* Botão flutuante com foto circular */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fechar atendimento" : "Falar com a Vera"}
        className="inline-flex items-center gap-3 pl-2.5 pr-4 py-2 rounded-full bg-[#0D1322] hover:bg-[#131B30] text-white border border-white/15 hover:border-sky-400/50 shadow-2xl shadow-black/50 transition"
      >
        {isOpen ? (
          <span className="inline-flex items-center gap-2 px-1.5 py-1 text-xs font-semibold">
            <X className="w-4 h-4" />
            <span>Fechar</span>
          </span>
        ) : (
          <>
            <span className="relative w-9 h-9 shrink-0">
              <img
                src="/images/vera-avatar.webp.png"
                alt="Vera"
                className="w-9 h-9 rounded-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0D1322]"
              />
            </span>
            <div className="text-left">
              <div className="text-xs font-semibold text-white leading-tight">
                Fale com a Vera
              </div>
              <div className="text-[11px] text-slate-400 leading-tight">
                Especialista de Soluções
              </div>
            </div>
          </>
        )}
      </button>
    </div>
  );
}