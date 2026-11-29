import Anthropic from "@anthropic-ai/sdk";
import { getCatalog } from "@/lib/catalog";
import { advisorSystemPrompt } from "@/lib/advisor/prompt";
import { getVercelOidcToken } from "@vercel/oidc";
import { advisorProvider, anthropicKey } from "@/lib/advisor/config";

/** Beauty advisor chat: streams Claude's answer as plain text. */

// Claude Haiku 5.5: fast and low-cost (~$0.10 / $0.50 per million tokens)
const MODEL = { anthropic: "claude-haiku-5-5", gateway: "anthropic/claude-haiku-5.5" } as const;
const GATEWAY_URL = "https://ai-gateway.vercel.sh";
const MAX_MESSAGES = 24; // per conversation
const MAX_CHARS = 1200; // per customer message
const WINDOW_MS = 10 * 60_000;
const MAX_REQUESTS = 25; // per visitor per 10 minutes (per server instance)

type ChatMessage = { role: "user" | "assistant"; text: string };

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_REQUESTS;
}

function parse(body: unknown): ChatMessage[] | null {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_MESSAGES) return null;
  const msgs: ChatMessage[] = [];
  for (const [i, m] of list.entries()) {
    const role = (m as ChatMessage)?.role;
    const text = (m as ChatMessage)?.text;
    if ((role !== "user" && role !== "assistant") || typeof text !== "string") return null;
    if (role !== (i % 2 === 0 ? "user" : "assistant")) return null; // strict alternation, starts with the customer
    const t = text.trim().slice(0, role === "user" ? MAX_CHARS : 4000);
    if (!t) return null;
    msgs.push({ role, text: t });
  }
  return msgs.at(-1)?.role === "user" ? msgs : null;
}

/** Development only, without an API key: a canned answer so the chat UI can be tested. */
function demoStream(lang: string) {
  const text =
    lang === "ar"
      ? "مرحبا! أنا نور، مستشارة أركانيستا (وضع تجريبي). لبشرة جافة أنصحك بزيت الأركان التجميلي مساءً.\n[[p:huile-argan-cosmetique-bio]]"
      : "Bonjour, je suis Nour, la conseillère Arganista (mode démo, sans clé API). Pour une peau sèche, je vous conseille l'**huile d'argan cosmétique** le soir, 2 à 3 gouttes sur le visage.\n[[p:huile-argan-cosmetique-bio]]\nVous voulez que je vous propose une routine complète ?";
  const enc = new TextEncoder();
  return new ReadableStream({
    async start(c) {
      for (const word of text.split(/(?<= )/)) {
        c.enqueue(enc.encode(word));
        await new Promise((r) => setTimeout(r, 25));
      }
      c.close();
    },
  });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) return new Response("Trop de messages : réessayez dans quelques minutes.", { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Requête invalide.", { status: 400 });
  }
  const messages = parse(body);
  if (!messages) return new Response("Conversation invalide ou trop longue.", { status: 400 });
  const lang = String((body as { lang?: string }).lang ?? "fr").slice(0, 2);

  const provider = advisorProvider();
  if (!provider) {
    if (process.env.NODE_ENV === "development") return new Response(demoStream(lang), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    return new Response("La conseillère n'est pas disponible pour le moment.", { status: 503 });
  }

  const catalog = await getCatalog();
  const client =
    provider === "anthropic"
      ? new Anthropic({ apiKey: anthropicKey(), maxRetries: 1 })
      : new Anthropic({ apiKey: process.env.AI_GATEWAY_API_KEY || (await getVercelOidcToken()), baseURL: GATEWAY_URL, maxRetries: 1 });

  const stream = client.messages.stream({
    model: MODEL[provider],
    max_tokens: 2000, // thinking counts toward this; effort "low" keeps it short
    output_config: { effort: "medium" }, // understands Darija and mixed languages better; still fast and cheap with Haiku
    system: [
      { type: "text", text: advisorSystemPrompt(catalog), cache_control: { type: "ephemeral" } },
      // site language as a hint (the customer's own language wins)
      { type: "text", text: `Langue du site pour cette cliente : ${lang}. Réponds dans la langue de son dernier message.` },
    ],
    messages: messages.map((m) => ({ role: m.role, content: m.text })),
  });

  // Wait for the first event: if the provider refuses the request itself (no credit, auth, quota),
  // tell the widget to switch to the free guided advisor instead of showing an error.
  const events = stream[Symbol.asyncIterator]();
  let first: IteratorResult<Anthropic.MessageStreamEvent>;
  try {
    first = await events.next();
  } catch (err) {
    const status = err instanceof Anthropic.APIError ? err.status : undefined;
    console.error("[advisor] unavailable", provider, status, err instanceof Error ? err.message : err);
    return new Response("La conseillère n'est pas disponible pour le moment.", { status: 503, headers: { "x-advisor-fallback": "guided" } });
  }

  const enc = new TextEncoder();
  const body$ = new ReadableStream({
    async start(controller) {
      let wrote = false;
      const rest = { [Symbol.asyncIterator]: () => events };
      try {
        for await (const event of (async function* () {
          if (!first.done) yield first.value;
          yield* rest;
        })()) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            wrote = true;
            controller.enqueue(enc.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal" && !wrote) {
          controller.enqueue(enc.encode("Je ne peux pas répondre à cette demande. Pour toute question, notre équipe est disponible sur WhatsApp.\n[[whatsapp]]"));
        }
      } catch (err) {
        console.error("[advisor]", provider, err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : err);
        controller.enqueue(enc.encode(wrote ? "\n\n…" : "Désolée, je rencontre un petit souci technique. Réessayez dans un instant, ou écrivez-nous sur WhatsApp.\n[[whatsapp]]"));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body$, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
