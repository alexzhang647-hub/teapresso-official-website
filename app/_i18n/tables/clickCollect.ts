import type { Table } from "../config";

/**
 * The Click & Collect page.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 * Drink names and city names stay in English and have no row.
 */
export const CLICK_COLLECT: Table = {
  // Hero and order panel
  "Order ahead. Collect at the counter.": ["先點單。到櫃檯取。", "Pide con antelación. Recoge en el mostrador.", "Commandez à l'avance. Récupérez au comptoir.", "事前に注文。カウンターで受け取り。"],
  "Order your favourite drinks online, then collect them from your shop when it suits you.": [
    "在線上點好你喜歡的飲品，方便的時候再到門店取。",
    "Pide tus bebidas favoritas en línea y recógelas en tu tienda cuando te venga bien.",
    "Commandez vos boissons préférées en ligne, puis récupérez-les dans votre boutique quand cela vous convient.",
    "お好きなドリンクをオンラインで注文し、ご都合のよいときに店舗でお受け取りください。",
  ],
  "Step 1 of 2": ["步驟 1／2", "Paso 1 de 2", "Étape 1 sur 2", "ステップ 1／2"],
  "Select your location": ["選擇門店", "Elige tu tienda", "Choisissez votre boutique", "店舗を選ぶ"],
  "Leeds, UK — The Headrow": ["Leeds，英國 — The Headrow", "Leeds, Reino Unido — The Headrow", "Leeds, Royaume-Uni — The Headrow", "Leeds（イギリス）— The Headrow"],
  "Manchester, UK — Oxford Rd": ["Manchester，英國 — Oxford Rd", "Manchester, Reino Unido — Oxford Rd", "Manchester, Royaume-Uni — Oxford Rd", "Manchester（イギリス）— Oxford Rd"],
  "Glasgow, UK — Byres Road": ["Glasgow，英國 — Byres Road", "Glasgow, Reino Unido — Byres Road", "Glasgow, Royaume-Uni — Byres Road", "Glasgow（イギリス）— Byres Road"],
  "Toronto, Canada — Thornhill": ["Toronto，加拿大 — Thornhill", "Toronto, Canadá — Thornhill", "Toronto, Canada — Thornhill", "Toronto（カナダ）— Thornhill"],
  "Start ordering": ["開始點單", "Empezar a pedir", "Commander", "注文を始める"],
  "Or go straight to your shop": ["或直接前往你的門店", "O ve directo a tu tienda", "Ou allez directement à votre boutique", "または店舗を直接選ぶ"],

  // Three reasons
  "Made fresh for you": ["為你現做", "Hecho al momento", "Préparé pour vous", "ご注文ごとにおつくりします"],
  "We make each order when it comes in, not before.": [
    "每一單都在收到後才製作，不會提前做好。",
    "Preparamos cada pedido cuando llega, no antes.",
    "Nous préparons chaque commande à son arrivée, pas avant.",
    "ご注文をいただいてからおつくりします。つくり置きはしません。",
  ],
  "The full menu": ["完整菜單", "El menú completo", "Toute la carte", "フルメニュー"],
  "Milk teas, matcha, frappes, boba, smoothies and specialty coffee.": [
    "奶茶、抹茶、雪頂、珍珠、奶昔與精品咖啡。",
    "Tés con leche, matcha, frappés, boba, batidos y café de especialidad.",
    "Thés au lait, matcha, frappés, boba, smoothies et café de spécialité.",
    "ミルクティー、抹茶、フラッペ、タピオカ、スムージー、スペシャルティコーヒー。",
  ],
  "Skip the queue": ["不用排隊", "Sin hacer fila", "Sans faire la queue", "並ばずに受け取り"],
  "Collect at the counter when it is ready.": ["做好後到櫃檯取。", "Recoge en el mostrador cuando esté listo.", "Récupérez au comptoir quand c'est prêt.", "できあがったらカウンターでお受け取りください。"],

  // Four frames
  "Tea making process — 04 frames": ["製茶過程 — 04 個畫面", "El proceso — 04 imágenes", "La préparation — 04 images", "お茶ができるまで — 04 カット"],
  "From your order to your hand.": ["從你下單，到交到你手上。", "De tu pedido a tu mano.", "De votre commande à votre main.", "ご注文から、お手元まで。"],
  "Leaves going into the grinder": ["茶葉倒入研磨機", "Hojas entrando en el molino", "Des feuilles versées dans le moulin", "グラインダーに入る茶葉"],
  "01 · Order in": ["01 · 收到訂單", "01 · Pedido recibido", "01 · Commande reçue", "01 · 注文を受ける"],
  "Your order reaches the bar and we start.": ["你的訂單傳到吧台，我們就開始製作。", "Tu pedido llega a la barra y empezamos.", "Votre commande arrive au comptoir et nous commençons.", "ご注文がバーに届き、すぐにつくり始めます。"],
  "Tea extracting into a beaker": ["茶萃取進量杯", "Té extrayéndose en un vaso medidor", "Du thé en cours d'extraction dans un bécher", "ビーカーに抽出されるお茶"],
  "02 · Extracted": ["02 · 萃取", "02 · Extracción", "02 · Extraction", "02 · 抽出"],
  "Ground and extracted for your cup.": ["為你的這一杯現磨、現萃。", "Molido y extraído para tu vaso.", "Moulu et extrait pour votre gobelet.", "あなたの一杯のために挽き、抽出します。"],
  "Tea poured into the cup": ["茶倒入杯中", "Té vertido en el vaso", "Du thé versé dans le gobelet", "カップに注がれるお茶"],
  "03 · Finished": ["03 · 完成", "03 · Terminado", "03 · Finition", "03 · 仕上げ"],
  "Poured, topped and sealed.": ["注入、加料、封口。", "Servido, coronado y sellado.", "Versé, garni et scellé.", "注ぎ、トッピングをのせ、封をします。"],
  "A finished cup on the counter": ["櫃檯上完成的一杯", "Un vaso terminado sobre el mostrador", "Un gobelet terminé sur le comptoir", "カウンターに置かれた完成の一杯"],
  "04 · Collect": ["04 · 取杯", "04 · Recogida", "04 · Retrait", "04 · 受け取り"],
  "Ready for you at the counter.": ["在櫃檯等你來取。", "Listo para ti en el mostrador.", "Prêt pour vous au comptoir.", "カウンターでお待ちしています。"],

  // Featured menu
  "Our featured menu": ["精選菜單", "Nuestra selección", "Notre sélection", "おすすめメニュー"],
  "Discover more.": ["看看更多。", "Descubre más.", "Découvrez-en plus.", "もっと見る。"],
  "Check out our menu": ["查看菜單", "Ver el menú", "Voir la carte", "メニューを見る"],

  // Last panel
  "Ready to order?": ["準備好點單了嗎？", "¿Listo para pedir?", "Prêt à commander ?", "注文の準備はできましたか。"],
  "Order ahead, collect at the counter.": ["先點單，到櫃檯取。", "Pide con antelación y recoge en el mostrador.", "Commandez à l'avance, récupérez au comptoir.", "事前に注文して、カウンターで受け取り。"],
};
