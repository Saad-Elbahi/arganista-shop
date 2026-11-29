import "server-only";

/**
 * Beauty advisor mode:
 * - "guided" (default, free): tap-to-answer questions with fixed recommendations, no AI.
 * - "ai": Claude-powered chat, only when ANTHROPIC_API_KEY is configured (billed per conversation).
 */
/** The key as pasted in Vercel, without stray spaces, line breaks or quotes from copy-paste. */
export const anthropicKey = () => (process.env.ANTHROPIC_API_KEY ?? "").trim().replace(/^["']|["']$/g, "").trim();
export const advisorLive = () => Boolean(anthropicKey());
export const advisorMode = (): "ai" | "guided" => (advisorLive() ? "ai" : "guided");
