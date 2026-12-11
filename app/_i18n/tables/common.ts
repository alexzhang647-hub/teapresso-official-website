import type { Table } from "../config";

/**
 * The header and footer: the words on every page.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 * "Modern Beverage Shop" and the names of shops and drinks are not translated, so they have no row.
 */
export const COMMON: Table = {
  // Header
  "Teapresso home": ["Teapresso 首頁", "Inicio de Teapresso", "Accueil Teapresso", "Teapresso ホーム"],
  Main: ["主選單", "Principal", "Navigation principale", "メインメニュー"],
  "Our Locations": ["門店", "Tiendas", "Boutiques", "店舗"],
  "About Us": ["關於我們", "Nosotros", "À propos", "私たちについて"],
  "Contact Us": ["聯絡我們", "Contacto", "Contact", "お問い合わせ"],
  "Click & Collect": ["預訂自取", "Pedir y recoger", "Click & Collect", "モバイルオーダー"],
  Menu: ["菜單", "Menú", "Carte", "メニュー"],
  Franchising: ["加盟", "Franquicias", "Franchise", "フランチャイズ"],
  Language: ["語言", "Idioma", "Langue", "言語"],

  // Footer
  Visit: ["到店", "Visítanos", "Venir nous voir", "ご来店"],
  Company: ["公司", "Empresa", "Entreprise", "会社情報"],
  Follow: ["追蹤我們", "Síguenos", "Nous suivre", "フォロー"],
  // The Privacy Policy is in English only, and the link says so.
  "Privacy Policy": ["隱私權政策（英文）", "Política de privacidad (en inglés)", "Politique de confidentialité (en anglais)", "プライバシーポリシー（英語）"],
};
