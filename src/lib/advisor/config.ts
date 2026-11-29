import "server-only";

/** The beauty advisor is shown only when an Anthropic API key is configured (or in local development, as a demo). */
export const advisorEnabled = () => Boolean(process.env.ANTHROPIC_API_KEY) || process.env.NODE_ENV === "development";
export const advisorLive = () => Boolean(process.env.ANTHROPIC_API_KEY);
