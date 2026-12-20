import type { Table } from "../config";

/**
 * The Our Locations page.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 * Addresses and the names of cities and shops are not translated, so they have no row.
 */
export const LOCATIONS: Table = {
  "Our locations — 3 countries": ["我們的門店 — 3 個國家", "Nuestras tiendas — 3 países", "Nos boutiques — 3 pays", "店舗 — 3か国"],
  "Find your nearest Teapresso.": ["找到離你最近的 Teapresso。", "Encuentra tu Teapresso más cercano.", "Trouvez le Teapresso le plus proche.", "お近くの Teapresso を探す。"],
  Open: ["營業中", "Abiertas", "Ouvertes", "営業中"],
  "Opening soon": ["即將開業", "Próxima apertura", "Ouverture prochaine", "近日オープン"],

  // Countries
  "01 — United Kingdom": ["01 — 英國", "01 — Reino Unido", "01 — Royaume-Uni", "01 — イギリス"],
  "02 — Canada": ["02 — 加拿大", "02 — Canadá", "02 — Canada", "02 — カナダ"],
  "03 — USA": ["03 — 美國", "03 — EE. UU.", "03 — États-Unis", "03 — アメリカ"],
  "4 open · 3 opening soon": ["4 家營業中 · 3 家即將開業", "4 abiertas · 3 próximamente", "4 ouvertes · 3 à venir", "営業中 4 · 近日オープン 3"],
  "1 open · 1 opening soon": ["1 家營業中 · 1 家即將開業", "1 abierta · 1 próximamente", "1 ouverte · 1 à venir", "営業中 1 · 近日オープン 1"],
  "2 opening soon": ["2 家即將開業", "2 próximamente", "2 à venir", "近日オープン 2"],

  // Hours
  "Mon–Sun": ["週一至週日", "Lun–Dom", "Lun–Dim", "月〜日"],
  "Mon–Sat 10:00–18:00": ["週一至週六 10:00–18:00", "Lun–Sáb 10:00–18:00", "Lun–Sam 10:00–18:00", "月〜土 10:00–18:00"],
  "Sun 11:00–17:00": ["週日 11:00–17:00", "Dom 11:00–17:00", "Dim 11:00–17:00", "日 11:00–17:00"],
  "Sun–Thu 11:00–23:00": ["週日至週四 11:00–23:00", "Dom–Jue 11:00–23:00", "Dim–Jeu 11:00–23:00", "日〜木 11:00–23:00"],
  "Fri–Sat 11:00–00:00": ["週五、週六 11:00–24:00", "Vie–Sáb 11:00–00:00", "Ven–Sam 11:00–00:00", "金・土 11:00–24:00"],
  "Hours to follow": ["營業時間待公布", "Horario por confirmar", "Horaires à venir", "営業時間は後日お知らせ"],
  "Address to follow": ["地址待公布", "Dirección por confirmar", "Adresse à venir", "住所は後日お知らせ"],
  "Get directions": ["查看路線", "Cómo llegar", "Itinéraire", "道順を見る"],

  // The two other lines
  "New drinks are developed and tested here first.": [
    "新品先在這裡研發與測試。",
    "Las bebidas nuevas se crean y se prueban primero aquí.",
    "Les nouvelles boissons sont créées et testées ici en premier.",
    "新しいドリンクは、まずここで開発しテストします。",
  ],
  "A counter for the matcha series. Every Teapresso shop serves the series too.": [
    "專為抹茶系列而設的吧台。每家 Teapresso 門店同樣供應抹茶系列。",
    "Una barra dedicada a la serie matcha. Todas las tiendas Teapresso también la sirven.",
    "Un comptoir consacré à la gamme matcha. Toutes les boutiques Teapresso la servent aussi.",
    "抹茶シリーズのためのカウンター。抹茶シリーズは Teapresso の全店でもお出ししています。",
  ],

  // Order strip
  "Order ahead, collect at the counter.": ["先點單，到櫃檯取。", "Pide con antelación y recoge en el mostrador.", "Commandez à l'avance, récupérez au comptoir.", "事前に注文して、カウンターで受け取り。"],
  "Order now": ["立即點單", "Pedir ahora", "Commander", "注文する"],
};
