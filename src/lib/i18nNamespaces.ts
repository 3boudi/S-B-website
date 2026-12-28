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
  "showcase3d",
] as const;

export const FEATURES_NAMESPACES = [
  "nav",
  "footer",
  "buyModal",
  "demoBar",
  "dashboard",
  "features",
  "cta",
] as const;

export const PRICING_NAMESPACES = [
  "nav",
  "footer",
  "buyModal",
  "demoBar",
  "howItWorks",
  "pricing",
] as const;

export const FAQ_NAMESPACES = [
  "nav",
  "footer",
  "buyModal",
  "demoBar",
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
