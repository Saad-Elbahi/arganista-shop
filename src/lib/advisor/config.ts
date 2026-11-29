import "server-only";

/**
 * Beauty advisor mode:
 * - "guided" (default, free): tap-to-answer questions with fixed recommendations, no AI.
 * - "ai": Claude Haiku chat, billed per conversation, through one of two providers:
 *     • "gateway": Vercel AI Gateway, authenticated automatically on Vercel (no key to copy).
 *       Only when ADVISOR_PROVIDER=gateway is set; billed on the Vercel account.
 *     • "anthropic": the Claude API directly, with ANTHROPIC_API_KEY (sk-ant-…).
 */

/** The key as pasted in Vercel, without stray spaces, line breaks or quotes from copy-paste. */
export const anthropicKey = () => (process.env.ANTHROPIC_API_KEY ?? "").trim().replace(/^["']|["']$/g, "").trim();

export type AdvisorProvider = "anthropic" | "gateway";

export function advisorProvider(): AdvisorProvider | null {
  if (/^sk-ant-[\w-]{20,}$/.test(anthropicKey())) return "anthropic";
  if (process.env.ADVISOR_PROVIDER === "off") return null;
  // Vercel AI Gateway only when explicitly chosen (it needs a card on the Vercel account).
  if (process.env.ADVISOR_PROVIDER === "gateway" || process.env.AI_GATEWAY_API_KEY) return "gateway";
  return null;
}

export const advisorLive = () => advisorProvider() !== null;
export const advisorMode = (): "ai" | "guided" => (advisorLive() ? "ai" : "guided");
