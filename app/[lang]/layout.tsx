import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, languageTag } from "../_i18n/config";

// Only the languages in LOCALES exist. Any other first segment is a page that does not exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/**
 * Wraps every translated page. The lang attribute tells browsers and screen readers which language
 * the page is in, and lets Chinese and Japanese text pick the right system font.
 */
export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <div lang={languageTag(lang)} className="tp-locale">
      {children}
    </div>
  );
}
