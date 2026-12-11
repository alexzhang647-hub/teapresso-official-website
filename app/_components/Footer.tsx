import Link from "next/link";
import { localePath, translator, type Lang } from "../_i18n/config";
import { COMMON } from "../_i18n/tables/common";

const LABEL = {
  fontFamily: "var(--font-jost), sans-serif",
  fontWeight: "500",
  fontSize: "10px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#5c5c5a",
} as const;

// Links are 44px tall so they are easy to tap on a phone.
const TAP = { display: "inline-flex", alignItems: "center", minHeight: "44px" } as const;

const LINK = { ...TAP, alignSelf: "flex-start", color: "#111111", textDecoration: "none", fontSize: "15px", lineHeight: "1.3" } as const;

const COLUMNS = [
  {
    title: "Visit",
    links: [
      { href: "/locations", label: "Our Locations" },
      { href: "/click-collect", label: "Click & Collect" },
      { href: "/menu", label: "Menu" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/franchising", label: "Franchising" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

type Props = {
  /** The line at the bottom left. The Franchising page names the franchising company here. */
  legal?: string;
  /** The language of the page. English when left out. */
  lang?: Lang;
};

export default function Footer({ legal = "© 2026 Teapresso", lang = "en" }: Props) {
  const t = translator(lang, COMMON);
  return (
    <footer
      style={{
        background: "#ffffff",
        color: "#111111",
        borderTop: "1px solid #dcdcd8",
        padding: "clamp(56px, 7vw, 96px) clamp(20px, 5vw, 64px) 32px",
      }}
    >
      <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px" }}>
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img src="/brand/wordmark.svg" alt="Teapresso" style={{ height: "30px", width: "auto", alignSelf: "flex-start" }} />
            <span style={{ ...LABEL, fontSize: "11px" }}>Modern Beverage Shop</span>
          </div>
          <div
            style={{
              flex: "2 1 560px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "28px",
            }}
          >
            {COLUMNS.map((column) => (
              <div key={column.title} style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ ...LABEL, marginBottom: "6px" }}>{t(column.title)}</span>
                {column.links.map((link) => (
                  <Link key={link.href} href={localePath(lang, link.href)} style={LINK}>
                    {t(link.label)}
                  </Link>
                ))}
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ ...LABEL, marginBottom: "6px" }}>{t("Follow")}</span>
              <a href="https://www.instagram.com/teapresso.uk/" target="_blank" rel="noopener noreferrer" style={LINK}>
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            ...LABEL,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0 12px",
            borderTop: "1px solid #dcdcd8",
            paddingTop: "8px",
          }}
        >
          <span>{legal}</span>
          {/* The Privacy Policy is in English only; in other languages the link says so. */}
          <Link href="/privacy" style={{ ...TAP, color: "#5c5c5a", textDecoration: "none" }}>
            {t("Privacy Policy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
