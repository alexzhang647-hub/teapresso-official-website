import Link from "next/link";
import Header from "../_components/Header";
import Footer from "../_components/Footer";
import { localePath, translator, type Lang } from "../_i18n/config";
import { COMMON } from "../_i18n/tables/common";
import { LOCATIONS } from "../_i18n/tables/locations";

export default function LocationsView({ lang }: { lang: Lang }) {
  const t = translator(lang, LOCATIONS, COMMON);
  const to = (path: string) => localePath(lang, path);
  return (
    <div style={{ width: "100%", background: "#ffffff", color: "#111111", fontFamily: "var(--font-jost), system-ui, sans-serif" }}>
      <Header lang={lang} current="/locations" />
      {/* Title */}
      <section style={{ padding: "clamp(56px, 8vw, 120px) clamp(20px, 5vw, 64px) clamp(40px, 5vw, 72px)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 64px" }}>
          <div style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
              {t("Our locations — 3 countries")}
            </span>
            <h1 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "clamp(44px, 5.8vw, 88px)", lineHeight: "1", letterSpacing: "-0.02em" }}>
              {t("Find your nearest Teapresso.")}
            </h1>
          </div>
          <div style={{ display: "flex", gap: "32px", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontSize: "40px", letterSpacing: "0", color: "#111111" }}>05</span>
              <span style={{ color: "#5c5c5a" }}>{t("Open")}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontSize: "40px", letterSpacing: "0", color: "#111111" }}>06</span>
              <span style={{ color: "#5c5c5a" }}>{t("Opening soon")}</span>
            </div>
          </div>
        </div>
      </section>
      {/* United Kingdom */}
      <section style={{ padding: "0 clamp(20px, 5vw, 64px) clamp(56px, 7vw, 96px)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", padding: "16px 0", borderTop: "1px solid #111111", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            <span style={{ color: "#111111" }}>{t("01 — United Kingdom")}</span>
            <span style={{ color: "#5c5c5a" }}>{t("4 open · 3 opening soon")}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px" }}>{t("Manchester")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Oxford Rd")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("149–153 Oxford Rd")}
              <br />
              {t("Manchester M1 7EE")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("Mon–Sun")}
              <br />
              11:00–22:00
            </p>
            <a href="https://www.google.com/maps/search/?api=1&query=149-153+Oxford+Rd+Manchester+M1+7EE" style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px solid #111111", color: "#111111", textDecoration: "none", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Get directions")}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px" }}>{t("Leeds")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("The Headrow")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("61 The Headrow")}
              <br />
              {t("Leeds LS1 6LR")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("Mon–Sun")}
              <br />
              11:00–22:00
            </p>
            <a href="https://www.google.com/maps/search/?api=1&query=61+The+Headrow+Leeds+LS1+6LR" style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px solid #111111", color: "#111111", textDecoration: "none", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Get directions")}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px" }}>{t("Glasgow")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Byres Road")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("100 Byres Rd")}
              <br />
              {t("Glasgow G12 8TB")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("Mon–Sun")}
              <br />
              11:00–22:00
            </p>
            <a href="https://www.google.com/maps/search/?api=1&query=100+Byres+Rd+Glasgow+G12+8TB" style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px solid #111111", color: "#111111", textDecoration: "none", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Get directions")}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px" }}>{t("Leeds")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Teapresso Matcha Bar")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("Victoria Gate, Leeds")}
              <br />
              {t("A counter for the matcha series. Every Teapresso shop serves the series too.")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("Mon–Sat 10:00–18:00")}
              <br />
              {t("Sun 11:00–17:00")}
            </p>
            <a href="https://www.google.com/maps/search/?api=1&query=Victoria+Gate+Leeds" style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px solid #111111", color: "#111111", textDecoration: "none", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Get directions")}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px", color: "#5c5c5a" }}>{t("Manchester")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Teapresso Lab")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>
              {t("City Tower, Manchester")}
              <br />
              {t("New drinks are developed and tested here first.")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Hours to follow")}</p>
            <span style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px dashed #b5b5b0", color: "#5c5c5a", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Opening soon")}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px", color: "#5c5c5a" }}>{t("Cardiff")}</h2>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>
              {t("91 Queen St")}
              <br />
              {t("Cardiff CF10 2BG")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Hours to follow")}</p>
            <span style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px dashed #b5b5b0", color: "#5c5c5a", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Opening soon")}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px", color: "#5c5c5a" }}>{t("Edinburgh")}</h2>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>
              {t("12 Clerk St")}
              <br />
              {t("Edinburgh EH8 9HX")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Hours to follow")}</p>
            <span style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px dashed #b5b5b0", color: "#5c5c5a", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Opening soon")}
            </span>
          </div>
        </div>
      </section>
      {/* Canada */}
      <section style={{ padding: "0 clamp(20px, 5vw, 64px) clamp(56px, 7vw, 96px)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", padding: "16px 0", borderTop: "1px solid #111111", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            <span style={{ color: "#111111" }}>{t("02 — Canada")}</span>
            <span style={{ color: "#5c5c5a" }}>{t("1 open · 1 opening soon")}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px" }}>{t("Toronto (GTA)")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Thornhill")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("505 Hwy 7 #16")}
              <br />
              {t("Thornhill, ON L3T 7T1")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3a3a38" }}>
              {t("Sun–Thu 11:00–23:00")}
              <br />
              {t("Fri–Sat 11:00–00:00")}
            </p>
            <a href="https://www.google.com/maps/search/?api=1&query=505+Highway+7+East+Unit+16+Thornhill+ON" style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px solid #111111", color: "#111111", textDecoration: "none", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Get directions")}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px", color: "#5c5c5a" }}>{t("Vancouver")}</h2>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Address to follow")}</p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Hours to follow")}</p>
            <span style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px dashed #b5b5b0", color: "#5c5c5a", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Opening soon")}
            </span>
          </div>
        </div>
      </section>
      {/* USA */}
      <section style={{ padding: "0 clamp(20px, 5vw, 64px) clamp(72px, 9vw, 128px)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", padding: "16px 0", borderTop: "1px solid #111111", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            <span style={{ color: "#111111" }}>{t("03 — USA")}</span>
            <span style={{ color: "#5c5c5a" }}>{t("2 opening soon")}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px", color: "#5c5c5a" }}>{t("Lexington")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Kentucky")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>
              {t("401–407 S Limestone St")}
              <br />
              {t("Lexington, KY")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Hours to follow")}</p>
            <span style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px dashed #b5b5b0", color: "#5c5c5a", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Opening soon")}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 32px", borderTop: "1px solid #dcdcd8", borderBottom: "1px solid #dcdcd8", padding: "28px 0" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "34px", color: "#5c5c5a" }}>{t("Orlando")}</h2>
              <span style={{ fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5c5a" }}>
                {t("Florida")}
              </span>
            </div>
            <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>
              {t("4214 E Plaza Dr")}
              <br />
              {t("Orlando, FL 32816")}
            </p>
            <p style={{ flex: "0 0 200px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5c5c5a" }}>{t("Hours to follow")}</p>
            <span style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", border: "1px dashed #b5b5b0", color: "#5c5c5a", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {t("Opening soon")}
            </span>
          </div>
        </div>
      </section>
      {/* Order strip */}
      <section style={{ background: "#f3f3f1", color: "#111111", padding: "clamp(56px, 7vw, 96px) clamp(20px, 5vw, 64px)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px 48px" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "clamp(28px, 3vw, 44px)", lineHeight: "1.1" }}>
            {t("Order ahead, collect at the counter.")}
          </h2>
          <Link href={to("/click-collect")} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", background: "#111111", color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-jost), sans-serif", fontWeight: "500", fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            {t("Click & Collect")}
          </Link>
        </div>
      </section>
      <Footer lang={lang} />
    </div>
  );
}
