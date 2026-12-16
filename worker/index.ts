// Ajuste o caminho e o nome da constante conforme o arquivo que você salvou em src/data/
import { CHAT_SYSTEM_PROMPT } from "../src/data/chatPrompt";

interface Env {
  GROQ_API_KEY: string;
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface GroqResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
  };
}

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "openai/gpt-oss-20b";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/_(.*?)_/g, "$1")
    .replace(/`{1,3}([^`]+)`{1,3}/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*•]\s+/gm, "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function handleChat(request: Request, env: Env): Promise<Response> {
  if (!env.GROQ_API_KEY) {
    return jsonResponse(
      { error: "Chave GROQ_API_KEY não configurada no ambiente." },
      500
    );
  }

  let payload: { messages?: unknown };
  try {
    payload = (await request.json()) as { messages?: unknown };
  } catch {
    return jsonResponse({ error: "Corpo da requisição inválido." }, 400);
  }

  if (!Array.isArray(payload.messages) || payload.messages.length === 0) {
    return jsonResponse({ error: "Envie ao menos uma mensagem." }, 400);
  }

  // Sanitiza e limita o histórico às últimas 10 mensagens para controle de custo e segurança
  const sanitizedHistory: ChatMessage[] = payload.messages
    .filter(
      (m): m is ChatMessage =>
        typeof m === "object" &&
        m !== null &&
        ((m as ChatMessage).role === "user" ||
          (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string" &&
        (m as ChatMessage).content.trim().length > 0
    )
    .slice(-10)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 2000),
    }));

  if (sanitizedHistory.length === 0) {
    return jsonResponse({ error: "Nenhuma mensagem válida encontrada." }, 400);
  }

  try {
    const groqRes = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.3,
        max_completion_tokens: 1024,
        messages: [
          { role: "system", content: CHAT_SYSTEM_PROMPT },
          ...sanitizedHistory,
        ],
      }),
    });

    const data = (await groqRes.json()) as GroqResponse;

    if (!groqRes.ok) {
      return jsonResponse(
        {
          error:
            data.error?.message ||
            "Não foi possível consultar o atendimento no momento.",
        },
        groqRes.status
      );
    }

    const rawReply = data.choices?.[0]?.message?.content?.trim();

    if (!rawReply) {
      return jsonResponse(
        { error: "O atendimento retornou uma resposta vazia. Tente reformular." },
        502
      );
    }

    const reply = stripMarkdown(rawReply);

    return jsonResponse({ reply });
  } catch {
    return jsonResponse(
      { error: "Falha de comunicação com o serviço de atendimento." },
      502
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }
      if (request.method === "POST") {
        return handleChat(request, env);
      }
      return jsonResponse({ error: "Método não permitido." }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};