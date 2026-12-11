/**
 * The languages the site is written in.
 *
 * English is the original. Its pages keep their addresses: /menu, /about.
 * Every other language has the same pages under its own prefix: /fr/menu, /ja/about.
 * The Privacy Policy exists in English only.
 *
 * To change a translation, edit the tables in this folder. Each row is the English text,
 * then that text in each language, always in the order of LOCALES below.
 * Text with no row is shown in English.
 */
export const LOCALES = ["zh-hant", "es", "fr", "ja"] as const;

export type Locale = (typeof LOCALES)[number];
export type Lang = "en" | Locale;

/** English text, then the same text in Traditional Chinese, Spanish, French and Japanese. */
export type Table = Record<string, readonly [zhHant: string, es: string, fr: string, ja: string]>;

/**
 * lang: the prefix in the address. tag: the language code browsers and search engines read.
 * name: what the language calls itself. short: the label on the language menu.
 */
export const LANGUAGES: readonly { lang: Lang; tag: string; name: string; short: string }[] = [
  { lang: "en", tag: "en-GB", name: "English", short: "EN" },
  { lang: "zh-hant", tag: "zh-Hant", name: "繁體中文", short: "繁中" },
  { lang: "es", tag: "es", name: "Español", short: "ES" },
  { lang: "fr", tag: "fr", name: "Français", short: "FR" },
  { lang: "ja", tag: "ja", name: "日本語", short: "日本語" },
];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** The language code for a page's lang attribute and for hreflang. */
export function languageTag(lang: Lang): string {
  return LANGUAGES.find((l) => l.lang === lang)?.tag ?? "en-GB";
}

/** Pages written in English only. A link to one never gets a language prefix. */
const ENGLISH_ONLY = ["/privacy"];

export function isEnglishOnly(path: string): boolean {
  return ENGLISH_ONLY.includes(path);
}

/** The address of a page in a language: localePath("fr", "/menu") is "/fr/menu". */
export function localePath(lang: Lang, path: string): string {
  if (lang === "en" || isEnglishOnly(path)) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * Returns the function a page uses to put its English text into a language.
 * It looks the text up in the tables given, in order. Text that has no row stays in English.
 */
export function translator(lang: Lang, ...tables: Table[]): (text: string) => string {
  if (lang === "en") return (text) => text;
  const column = LOCALES.indexOf(lang);
  return (text) => {
    for (const table of tables) {
      const row = table[text];
      if (row) return row[column];
    }
    return text;
  };
}
