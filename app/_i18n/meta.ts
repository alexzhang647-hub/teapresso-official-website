import type { Metadata } from "next";
import { LANGUAGES, localePath, translator, type Lang } from "./config";
import { META } from "./tables/meta";

/**
 * The title and description of each translated page, in English. Other languages come from tables/meta.ts.
 * A page's title is followed by " — Teapresso" unless `whole` is set.
 * The Privacy Policy is in English only and sets its own title in app/privacy/page.tsx.
 */
const PAGES = {
  "/": {
    title: "Teapresso — Modern Beverage Shop",
    whole: true,
    description: "Tea, extracted by the cup. Whole-leaf tea lattes, a full matcha series and coffee, in Manchester, Leeds, Glasgow and Toronto.",
  },
  "/menu": {
    title: "Menu",
    description: "The Teapresso menu: tea lattes, tea frappes, matcha, brown sugar boba, yoghurt smoothies, iced lemon tea and coffee.",
  },
  "/locations": {
    title: "Our Locations",
    description: "Find your nearest Teapresso: Manchester, Leeds, Glasgow and Toronto, with new shops opening soon. Open daily from 11:00.",
  },
  "/about": {
    title: "About Us",
    description: "Teapresso is a modern beverage shop. We take the tools of espresso and point them at tea.",
  },
  "/contact": {
    title: "Contact Us",
    description: "Send Teapresso a message: questions, press, events, feedback or franchising.",
  },
  "/franchising": {
    title: "Franchising",
    description: "Open a Teapresso shop: franchise details, site guidelines, the process and an enquiry form.",
  },
  "/click-collect": {
    title: "Click & Collect",
    description: "Order ahead and collect at the counter. Choose your Teapresso shop to start ordering.",
  },
} as const;

export type PagePath = keyof typeof PAGES;

const SHARE_IMAGE = "/images/shops/glasgow-interior.jpg";
const SHARE_LOCALE: Record<Lang, string> = { en: "en_GB", "zh-hant": "zh_TW", es: "es_ES", fr: "fr_FR", ja: "ja_JP" };

/** The same page in every language, for search engines: English at its own address, the others under their prefix. */
export function languageLinks(path: string): Record<string, string> {
  const links: Record<string, string> = { "x-default": path };
  for (const language of LANGUAGES) links[language.lang === "en" ? "en" : language.tag] = localePath(language.lang, path);
  return links;
}

/** The title, description and language links of a page, in one language. */
export function pageMetadata(path: PagePath, lang: Lang = "en"): Metadata {
  const page = PAGES[path];
  const t = translator(lang, META);
  const title = t(page.title);
  const description = t(page.description);
  const whole = "whole" in page;
  const address = localePath(lang, path);

  const metadata: Metadata = {
    title: whole ? { absolute: title } : title,
    description,
    // The cast is needed because Next lists the language codes it knows by name; the links themselves are plain addresses.
    alternates: { canonical: address, languages: languageLinks(path) as NonNullable<Metadata["alternates"]>["languages"] },
  };

  // English pages keep the sharing card set in app/layout.tsx. A translated page gets one in its own language.
  if (lang !== "en") {
    const shareTitle = whole ? title : `${title} — Teapresso`;
    metadata.openGraph = {
      type: "website",
      siteName: "Teapresso",
      locale: SHARE_LOCALE[lang],
      url: address,
      title: shareTitle,
      description,
      images: [{ url: SHARE_IMAGE, width: 2000, height: 1139, alt: t("Inside a Teapresso shop") }],
    };
    metadata.twitter = { card: "summary_large_image", title: shareTitle, description, images: [SHARE_IMAGE] };
  }
  return metadata;
}
