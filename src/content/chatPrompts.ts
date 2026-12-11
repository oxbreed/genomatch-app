/** First-message suggestions. They fill the composer only; nothing is sent automatically. */
export const CHAT_PROMPTS = [
  'Do you know your genotype? When did you last check?',
  'Would you like to tell me when you last had it checked?',
  'I entered my genotype on my profile. What did you enter?',
] as const;

export type ChatPrompt = (typeof CHAT_PROMPTS)[number];
