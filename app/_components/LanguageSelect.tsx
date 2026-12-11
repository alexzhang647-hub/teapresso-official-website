"use client";

import type { ChangeEvent } from "react";
import { LANGUAGES, localePath, type Lang } from "../_i18n/config";

type Props = {
  /** The language of the page being shown. */
  lang: Lang;
  /** The page being shown, as its English address: "/menu". */
  path: string;
  /** What a screen reader calls the menu: "Language", in the page's language. */
  label: string;
};

/**
 * The language menu in the header. Choosing a language opens the same page in that language.
 * Each language is listed under its own name, so someone who cannot read the page can still find theirs.
 */
export default function LanguageSelect({ lang, path, label }: Props) {
  const change = (event: ChangeEvent<HTMLSelectElement>) => {
    window.location.assign(localePath(event.target.value as Lang, path));
  };

  return (
    <select
      aria-label={label}
      value={lang}
      onChange={change}
      style={{
        minHeight: "44px",
        padding: "0",
        border: "0",
        background: "transparent",
        color: "#111111",
        fontFamily: "inherit",
        fontWeight: "500",
        fontSize: "12px",
        letterSpacing: "0.06em",
        textTransform: "none",
        cursor: "pointer",
      }}
    >
      {LANGUAGES.map((language) => (
        <option key={language.lang} value={language.lang} lang={language.tag}>
          {language.name}
        </option>
      ))}
    </select>
  );
}
