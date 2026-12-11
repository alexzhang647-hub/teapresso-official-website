import type { Table } from "../config";

/**
 * The two enquiry forms: Contact Us and Franchising.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 *
 * Only what the visitor reads is translated. What the form sends, and the email the team receives,
 * stay in English whatever the language of the page.
 */
export const FORMS: Table = {
  "Fields marked * are required.": ["標有 * 的欄位為必填。", "Los campos marcados con * son obligatorios.", "Les champs marqués d'un * sont obligatoires.", "* の付いた項目は必須です。"],
  "Full name *": ["姓名 *", "Nombre completo *", "Nom complet *", "お名前 *"],
  "Email address *": ["電子郵件 *", "Correo electrónico *", "Adresse e-mail *", "メールアドレス *"],
  Phone: ["電話", "Teléfono", "Téléphone", "電話番号"],
  "City or area": ["城市或地區", "Ciudad o zona", "Ville ou secteur", "都市または地域"],
  "Enquiry type *": ["詢問類型 *", "Tipo de consulta *", "Type de demande *", "お問い合わせの種類 *"],
  "General enquiry": ["一般詢問", "Consulta general", "Demande générale", "一般的なお問い合わせ"],
  "Press & media": ["媒體", "Prensa y medios", "Presse et médias", "プレス・メディア"],
  Events: ["活動", "Eventos", "Événements", "イベント"],
  Feedback: ["意見回饋", "Opiniones", "Avis", "ご意見・ご感想"],
  "Franchise opportunity": ["加盟合作", "Oportunidad de franquicia", "Opportunité de franchise", "フランチャイズ加盟"],
  "Shop (optional)": ["門店（選填）", "Tienda (opcional)", "Boutique (facultatif)", "店舗（任意）"],
  "Not about a shop": ["與特定門店無關", "No es sobre una tienda", "Ne concerne pas une boutique", "特定の店舗に関するものではない"],
  "Funds available": ["可投入資金", "Fondos disponibles", "Fonds disponibles", "ご用意できる資金"],
  "Choose one": ["請選擇", "Elige una opción", "Choisissez", "選択してください"],
  "Under £100,000": ["£100,000 以下", "Menos de £100,000", "Moins de 100 000 £", "£100,000 未満"],
  "Over £200,000": ["£200,000 以上", "Más de £200,000", "Plus de 200 000 £", "£200,000 超"],
  "Message *": ["訊息 *", "Mensaje *", "Message *", "メッセージ *"],
  "Send message": ["送出訊息", "Enviar mensaje", "Envoyer le message", "送信する"],

  // What the form says after it is sent
  "Thank you. Your message has been sent.": ["謝謝。你的訊息已送出。", "Gracias. Tu mensaje se ha enviado.", "Merci. Votre message a bien été envoyé.", "ありがとうございます。メッセージを送信しました。"],
  "Your message could not be sent. Please try again in a moment.": [
    "訊息未能送出，請稍後再試。",
    "No se ha podido enviar tu mensaje. Inténtalo de nuevo en un momento.",
    "Votre message n'a pas pu être envoyé. Merci de réessayer dans un instant.",
    "メッセージを送信できませんでした。しばらくしてからもう一度お試しください。",
  ],
};
