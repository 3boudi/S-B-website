import type { AbstractIntlMessages } from "next-intl";

export const LAYOUT_NAMESPACES = [
  "nav",
  "footer",
  "buyModal",
  "demoBar",
] as const;

export const HOME_NAMESPACES = [
  "nav",
  "footer",
  "buyModal",
  "demoBar",
  "hero",
  "whatsNewV2",
  "dashboard",
  "features",
  "howItWorks",
  "pricing",
  "faq",
  "cta",
] as const;

export function pickMessages(
  allMessages: AbstractIntlMessages,
  namespaces: readonly string[]
): AbstractIntlMessages {
  const picked: AbstractIntlMessages = {};
  for (const ns of namespaces) {
    if (ns in allMessages) {
      picked[ns] = allMessages[ns];
    }
  }
  return picked;
}
