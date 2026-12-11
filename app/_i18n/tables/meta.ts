import type { Table } from "../config";

/**
 * Page titles and descriptions: what a browser tab, a search result and a shared link show.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 * The Home page's title, "Teapresso — Modern Beverage Shop", is the same in every language and has no row.
 */
export const META: Table = {
  // Titles
  Menu: ["菜單", "Menú", "Carte", "メニュー"],
  "Our Locations": ["門店", "Tiendas", "Boutiques", "店舗"],
  "About Us": ["關於我們", "Nosotros", "À propos", "私たちについて"],
  "Contact Us": ["聯絡我們", "Contacto", "Contact", "お問い合わせ"],
  Franchising: ["加盟", "Franquicias", "Franchise", "フランチャイズ"],
  "Click & Collect": ["預訂自取", "Pedir y recoger", "Click & Collect", "モバイルオーダー"],

  // Descriptions
  "Tea, extracted by the cup. Whole-leaf tea lattes, a full matcha series and coffee, in Manchester, Leeds, Glasgow and Toronto.": [
    "茶，一杯一萃。原葉茶拿鐵、完整的抹茶系列與咖啡，在曼徹斯特、里茲、格拉斯哥與多倫多。",
    "Té, extraído taza a taza. Tea lattes de hoja entera, una serie completa de matcha y café, en Manchester, Leeds, Glasgow y Toronto.",
    "Le thé, extrait à la tasse. Tea lattes en feuilles entières, une gamme complète de matcha et du café, à Manchester, Leeds, Glasgow et Toronto.",
    "お茶を、一杯ずつ抽出。茶葉から淹れるティーラテ、抹茶シリーズ、コーヒーを、マンチェスター、リーズ、グラスゴー、トロントで。",
  ],
  "The Teapresso menu: tea lattes, tea frappes, matcha, brown sugar boba, yoghurt smoothies, iced lemon tea and coffee.": [
    "Teapresso 菜單：茶拿鐵、雪頂、抹茶、黑糖珍珠、酸奶奶昔、冰檸檬茶與咖啡。",
    "El menú de Teapresso: tea lattes, frappés de té, matcha, boba de azúcar moreno, batidos de yogur, té helado con limón y café.",
    "La carte Teapresso : tea lattes, frappés au thé, matcha, perles au sucre brun, smoothies au yaourt, thé glacé au citron et café.",
    "Teapresso のメニュー：ティーラテ、ティーフラッペ、抹茶、黒糖タピオカ、ヨーグルトスムージー、アイスレモンティー、コーヒー。",
  ],
  "Find your nearest Teapresso: Manchester, Leeds, Glasgow and Toronto, with new shops opening soon. Open daily from 11:00.": [
    "找到離你最近的 Teapresso：曼徹斯特、里茲、格拉斯哥與多倫多，更多新店即將開業。每天 11:00 開始營業。",
    "Encuentra tu Teapresso más cercano: Manchester, Leeds, Glasgow y Toronto, con nuevas tiendas próximamente. Abierto todos los días desde las 11:00.",
    "Trouvez le Teapresso le plus proche : Manchester, Leeds, Glasgow et Toronto, et de nouvelles boutiques bientôt. Ouvert tous les jours dès 11 h.",
    "お近くの Teapresso を探す：マンチェスター、リーズ、グラスゴー、トロント。新店舗も近日オープン。毎日 11:00 から営業。",
  ],
  "Teapresso is a modern beverage shop. We take the tools of espresso and point them at tea.": [
    "Teapresso 野萃是一家 Modern Beverage Shop，用做濃縮咖啡的方法來做茶。",
    "Teapresso es una tienda de bebidas moderna. Tomamos las herramientas del espresso y las aplicamos al té.",
    "Teapresso est une boutique de boissons moderne. Nous prenons les outils de l'espresso et les appliquons au thé.",
    "Teapresso はモダンなドリンクショップです。エスプレッソの道具と技術を、お茶に向けました。",
  ],
  "Send Teapresso a message: questions, press, events, feedback or franchising.": [
    "傳訊息給 Teapresso：一般詢問、媒體、活動、意見回饋或加盟。",
    "Envía un mensaje a Teapresso: consultas, prensa, eventos, opiniones o franquicias.",
    "Envoyez un message à Teapresso : questions, presse, événements, avis ou franchise.",
    "Teapresso へのお問い合わせ：ご質問、プレス、イベント、ご意見、フランチャイズについて。",
  ],
  "Open a Teapresso shop: franchise details, site guidelines, the process and an enquiry form.": [
    "開一家 Teapresso：加盟詳情、選址準則、流程與洽詢表單。",
    "Abre una tienda Teapresso: detalles de la franquicia, criterios de ubicación, el proceso y un formulario de consulta.",
    "Ouvrez une boutique Teapresso : détails de la franchise, critères d'emplacement, démarche et formulaire de contact.",
    "Teapresso を開く：加盟の詳細、立地の基準、加盟までの流れ、お問い合わせフォーム。",
  ],
  "Order ahead and collect at the counter. Choose your Teapresso shop to start ordering.": [
    "先點單，到櫃檯取。選擇你的 Teapresso 門店開始點單。",
    "Pide con antelación y recoge en el mostrador. Elige tu tienda Teapresso para empezar.",
    "Commandez à l'avance et récupérez au comptoir. Choisissez votre boutique Teapresso pour commencer.",
    "事前に注文して、カウンターで受け取り。Teapresso の店舗を選んで注文を始めましょう。",
  ],

  // The picture shown when a page is shared
  "Inside a Teapresso shop": ["Teapresso 門店內部", "Interior de una tienda Teapresso", "Intérieur d'une boutique Teapresso", "Teapresso の店内"],
};
