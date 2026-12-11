import Link from "next/link";
import LanguageSelect from "./LanguageSelect";
import { localePath, translator, type Lang } from "../_i18n/config";
import { COMMON } from "../_i18n/tables/common";

const NAV = [
  { href: "/locations", label: "Our Locations" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/click-collect", label: "Click & Collect" },
  { href: "/menu", label: "Menu" },
  { href: "/franchising", label: "Franchising" },
];

type Props = {
  /** Route of the page being shown, e.g. "/menu". Its link is underlined. */
  current?: string;
  /** Home only: the header sits on the hero's grey ground instead of white. */
  tint?: boolean;
  /** The language of the page. English when left out. */
  lang?: Lang;
};

export default function Header({ current, tint = false, lang = "en" }: Props) {
  const t = translator(lang, COMMON);
  return (
    <header
      style={{
        background: tint ? "transparent" : "#ffffff",
        padding: "0 clamp(20px, 5vw, 64px)",
        borderBottom: tint ? "1px solid rgba(17, 17, 17, 0.12)" : "1px solid #dcdcd8",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          minHeight: "72px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4px 32px",
          padding: "10px 0",
          boxSizing: "border-box",
        }}
      >
        {/* The padding makes the logo a 44px tap target; the negative margin keeps the header the same height. */}
        <Link href={localePath(lang, "/")} aria-label={t("Teapresso home")} style={{ display: "block", lineHeight: "0", padding: "11px 0", margin: "-11px 0" }}>
          <img src="/brand/wordmark.svg" alt="Teapresso" style={{ height: "22px", width: "auto" }} />
        </Link>
        <nav
          aria-label={t("Main")}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0 24px",
            fontFamily: "var(--font-jost), sans-serif",
            fontWeight: "500",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          {NAV.map((item) =>
            item.href === current ? (
              <Link
                key={item.href}
                href={localePath(lang, item.href)}
                aria-current="page"
                style={{ color: "#111111", textDecoration: "underline", textUnderlineOffset: "6px", padding: "14px 0" }}
              >
                {t(item.label)}
              </Link>
            ) : (
              <Link key={item.href} href={localePath(lang, item.href)} style={{ color: "#111111", textDecoration: "none", padding: "14px 0" }}>
                {t(item.label)}
              </Link>
            )
          )}
          {/* On a page with no translation, such as the Privacy Policy, the menu leads to the home page in that language. */}
          <LanguageSelect lang={lang} path={current ?? "/"} label={t("Language")} />
        </nav>
      </div>
    </header>
  );
}
