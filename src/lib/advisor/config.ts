import "server-only";

/**
 * Beauty advisor mode:
 * - "guided" (default, free): tap-to-answer questions with fixed recommendations, no AI.
 * - "ai": Claude-powered chat, only when ANTHROPIC_API_KEY is configured (billed per conversation).
 */
export const advisorLive = () => Boolean(process.env.ANTHROPIC_API_KEY);
export const advisorMode = (): "ai" | "guided" => (advisorLive() ? "ai" : "guided");
