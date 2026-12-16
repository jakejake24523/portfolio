export type BotLink = { label: string; href: string };

/** What the bot sends back. Anything besides `text` renders as a rich attachment. */
export type BotReply = {
  text: string;
  projects?: string[]; // project slugs → mini cards
  links?: BotLink[];
  resume?: boolean;
  chips?: string[]; // follow-up suggestions
};

/** Remembered between turns so follow-ups like "what tools did it use?" work. */
export type BotContext = {
  lastProject?: string;
};

export type ChatMessage =
  | { id: number; role: "user"; text: string }
  | ({ id: number; role: "bot" } & BotReply);
