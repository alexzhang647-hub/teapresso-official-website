import type { Table } from "../config";

/**
 * The Menu page.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 *
 * Drink and series names are not translated: they are shown in English in every language, as on the cups
 * and at the till. What a drink is made of is translated one ingredient at a time, so a new drink only needs
 * rows here for ingredients that are not listed yet.
 */
export const MENU: Table = {
  // Title and index
  "Teapresso — in every shop": ["Teapresso — 每家門店都有", "Teapresso — en todas las tiendas", "Teapresso — dans toutes les boutiques", "Teapresso — 全店で"],
  "Menu.": ["菜單。", "Menú.", "La carte.", "メニュー。"],
  Series: ["系列", "Series", "Gammes", "シリーズ"],
  "Toppings and extras": ["加料與客製", "Toppings y extras", "Garnitures et suppléments", "トッピングとカスタマイズ"],
  "Toppings and extras.": ["加料與客製。", "Toppings y extras.", "Garnitures et suppléments.", "トッピングとカスタマイズ。"],
  "Prices and today's availability are on each shop's ordering page.": [
    "價格與當日供應狀況，請見各門店的點單頁面。",
    "Los precios y la disponibilidad de hoy están en la página de pedidos de cada tienda.",
    "Les prix et les disponibilités du jour figurent sur la page de commande de chaque boutique.",
    "価格と本日の提供状況は、各店舗の注文ページでご確認ください。",
  ],
  "Order from your shop": ["向你的門店點單", "Pide en tu tienda", "Commander dans votre boutique", "お近くの店舗で注文する"],
  "08 — Make it yours": ["08 — 調成你的口味", "08 — Hazlo a tu gusto", "08 — À votre goût", "08 — お好みに合わせて"],

  // Notes beside each series
  "Hot or cold · Light or strong tea": ["冷熱皆可 · 茶味可選淡或濃", "Caliente o frío · Té suave o intenso", "Chaud ou froid · Thé léger ou corsé", "ホット／アイス · お茶は薄めまたは濃いめ"],
  "Served cold": ["僅供應冷飲", "Se sirve frío", "Servi froid", "アイスのみ"],
  "In every shop": ["每家門店都有", "En todas las tiendas", "Dans toutes les boutiques", "全店で"],
  "Hot drinks come in one size": ["熱飲僅有一種杯型", "Las bebidas calientes tienen un solo tamaño", "Les boissons chaudes existent en une seule taille", "ホットは1サイズのみ"],

  // What each series is
  "Whole-leaf tea, extracted by the cup, with fresh milk.": [
    "原葉茶，一杯一萃，加入鮮奶。",
    "Té de hoja entera, extraído taza a taza, con leche fresca.",
    "Du thé en feuilles entières, extrait à la tasse, avec du lait frais.",
    "茶葉を一杯ずつ抽出し、フレッシュミルクと合わせます。",
  ],
  "Extracted tea and fresh milk, finished with a cream top.": [
    "現萃茶與鮮奶，最後加上雪頂。",
    "Té extraído y leche fresca, terminado con una capa de crema.",
    "Thé extrait et lait frais, terminés par un nuage de crème.",
    "抽出したお茶とフレッシュミルクに、クリームをのせて仕上げます。",
  ],
  "Uji matcha with milk. On the menu at every Teapresso shop.": [
    "宇治抹茶加鮮奶。每家 Teapresso 門店的菜單上都有。",
    "Matcha de Uji con leche. En el menú de todas las tiendas Teapresso.",
    "Du matcha d'Uji au lait. À la carte de toutes les boutiques Teapresso.",
    "宇治抹茶とミルク。Teapresso の全店でお出ししています。",
  ],
  "Brown sugar boba with fresh milk.": ["黑糖珍珠加鮮奶。", "Boba de azúcar moreno con leche fresca.", "Perles au sucre brun et lait frais.", "黒糖タピオカとフレッシュミルク。"],
  "Natural yoghurt blended with fruit.": ["原味酸奶與水果打成奶昔。", "Yogur natural batido con fruta.", "Yaourt nature mixé avec des fruits.", "プレーンヨーグルトとフルーツをブレンド。"],
  "Tea and lemon over ice.": ["茶與檸檬，加冰。", "Té y limón con hielo.", "Thé et citron sur glace.", "お茶とレモンを氷の上に。"],
  "A medium-roast blend, ground fresh for each cup.": [
    "中焙綜合豆，每一杯都現磨。",
    "Una mezcla de tueste medio, recién molida para cada taza.",
    "Un assemblage de torréfaction moyenne, moulu à chaque tasse.",
    "中煎りブレンドを、一杯ごとに挽きたてで。",
  ],

  // Groups inside Coffee
  Classic: ["經典", "Clásicos", "Classiques", "クラシック"],
  Signature: ["特調咖啡", "De la casa", "Signatures", "シグネチャー"],
  "Not coffee": ["非咖啡", "Sin café", "Sans café", "コーヒー以外"],

  // How a drink is served
  Cold: ["冷", "Frío", "Froid", "アイス"],
  Hot: ["熱", "Caliente", "Chaud", "ホット"],
  "Cold or hot": ["冷／熱", "Frío o caliente", "Froid ou chaud", "アイス／ホット"],

  // Ingredients
  "Jasmine tea": ["茉莉茶", "Té de jazmín", "Thé au jasmin", "ジャスミン茶"],
  "Orchid green tea": ["蘭香綠茶", "Té verde de orquídea", "Thé vert à l'orchidée", "蘭香緑茶"],
  "Rose tea": ["玫瑰茶", "Té de rosa", "Thé à la rose", "ローズティー"],
  "Earl Grey tea": ["伯爵茶", "Té Earl Grey", "Thé Earl Grey", "アールグレイ"],
  "White peach oolong tea": ["白桃烏龍茶", "Té oolong de durazno blanco", "Thé oolong à la pêche blanche", "白桃烏龍茶"],
  "Osmanthus oolong": ["桂花烏龍", "Oolong de osmanto", "Oolong à l'osmanthe", "桂花烏龍茶"],
  "Rock oolong tea": ["岩茶烏龍", "Té oolong de roca", "Thé oolong de roche", "岩茶（烏龍茶）"],
  "Glutinous rice green tea": ["糯香玄米茶", "Té verde con aroma de arroz glutinoso", "Thé vert au parfum de riz gluant", "もち米香緑茶"],
  "Peach tea": ["白桃茶", "Té de durazno", "Thé à la pêche", "ピーチティー"],
  "Oolong tea": ["烏龍茶", "Té oolong", "Thé oolong", "烏龍茶"],
  "Uji matcha": ["宇治抹茶", "Matcha de Uji", "Matcha d'Uji", "宇治抹茶"],
  "Fresh milk": ["鮮奶", "Leche fresca", "Lait frais", "フレッシュミルク"],
  "Coconut milk": ["椰奶", "Leche de coco", "Lait de coco", "ココナッツミルク"],
  "Pistachio milk": ["開心果奶", "Leche de pistacho", "Lait de pistache", "ピスタチオミルク"],
  "Natural yoghurt": ["原味酸奶", "Yogur natural", "Yaourt nature", "プレーンヨーグルト"],
  Cream: ["奶油", "Crema", "Crème", "クリーム"],
  "Cream top": ["雪頂", "Capa de crema", "Nuage de crème", "クリームトップ"],
  "Strawberry cream top": ["草莓雪頂", "Capa de crema de fresa", "Nuage de crème à la fraise", "いちごクリームトップ"],
  "Cheese foam": ["奶蓋", "Espuma de queso", "Mousse au fromage", "チーズフォーム"],
  "Pistachio cream": ["開心果奶油", "Crema de pistacho", "Crème de pistache", "ピスタチオクリーム"],
  "Brown sugar boba": ["黑糖珍珠", "Boba de azúcar moreno", "Perles au sucre brun", "黒糖タピオカ"],
  "Brown sugar powder": ["黑糖粉", "Azúcar moreno en polvo", "Sucre brun en poudre", "黒糖パウダー"],
  Caramel: ["焦糖", "Caramelo", "Caramel", "キャラメル"],
  "Sea salt caramel": ["海鹽焦糖", "Caramelo con sal marina", "Caramel au sel de mer", "塩キャラメル"],
  "Chocolate butter": ["巧克力醬", "Crema de chocolate", "Crème au chocolat", "チョコレートバター"],
  "Cocoa powder": ["可可粉", "Cacao en polvo", "Cacao en poudre", "ココアパウダー"],
  Strawberry: ["草莓", "Fresa", "Fraise", "いちご"],
  "Fresh strawberry jam": ["鮮草莓果醬", "Mermelada fresca de fresa", "Confiture fraîche de fraise", "生いちごジャム"],
  "Fresh mango jam": ["鮮芒果果醬", "Mermelada fresca de mango", "Confiture fraîche de mangue", "生マンゴージャム"],
  Blueberry: ["藍莓", "Arándano", "Myrtille", "ブルーベリー"],
  Lychee: ["荔枝", "Lichi", "Litchi", "ライチ"],
  Banana: ["香蕉", "Plátano", "Banane", "バナナ"],
  Lemon: ["檸檬", "Limón", "Citron", "レモン"],
  "A whole avocado": ["一整顆牛油果", "Un aguacate entero", "Un avocat entier", "アボカドまるごと1個"],
  Ube: ["Ube 紫薯", "Ube", "Ube", "ウベ（紫いも）"],
  "Purple rice": ["紫米", "Arroz morado", "Riz violet", "紫米"],
  Phycocyanin: ["藻藍蛋白", "Ficocianina", "Phycocyanine", "フィコシアニン"],

  // Toppings and extras
  Toppings: ["加料", "Toppings", "Garnitures", "トッピング"],
  "Coconut jelly": ["椰果", "Gelatina de coco", "Gelée de coco", "ナタデココ"],
  "Pecan nuts": ["碧根果", "Nueces pecanas", "Noix de pécan", "ピーカンナッツ"],
  "Strawberry chews": ["草莓果丁", "Trocitos de fresa", "Morceaux de fraise", "いちご果肉"],
  Pearls: ["珍珠", "Perlas", "Perles", "タピオカ"],
  "Water chestnut popping": ["馬蹄爆爆珠", "Perlas explosivas de castaña de agua", "Perles éclatantes à la châtaigne d'eau", "くわいのポッピングボバ"],
  "For matcha": ["抹茶可加", "Para el matcha", "Pour le matcha", "抹茶に"],
  "Extra matcha": ["加抹茶", "Matcha extra", "Supplément de matcha", "抹茶増量"],
  "Matcha cloud topping": ["抹茶雪頂", "Nube de matcha", "Nuage de matcha", "抹茶クラウドトッピング"],
  "For coffee": ["咖啡可加", "Para el café", "Pour le café", "コーヒーに"],
  "Extra flavoured syrup": ["加風味糖漿", "Sirope de sabor extra", "Supplément de sirop aromatisé", "フレーバーシロップ追加"],
  "Extra espresso shot": ["加一份濃縮咖啡", "Shot extra de espresso", "Dose d'espresso supplémentaire", "エスプレッソショット追加"],
  Milk: ["奶", "Leche", "Lait", "ミルク"],
  "Oat milk or coconut milk, on request": ["可換成燕麥奶或椰奶", "Leche de avena o de coco, a petición", "Lait d'avoine ou lait de coco, sur demande", "ご希望でオーツミルクまたはココナッツミルクに変更できます"],
  Sweetness: ["甜度", "Dulzor", "Sucre", "甘さ"],
  Normal: ["正常", "Normal", "Normal", "普通"],
  None: ["無糖", "Sin azúcar", "Sans sucre", "無糖"],
  Allergens: ["過敏原", "Alérgenos", "Allergènes", "アレルゲン"],
  "If you have an allergy or a dietary requirement, please tell a member of staff before you order.": [
    "如有過敏或飲食上的需求，請在點單前告知店員。",
    "Si tienes alguna alergia o necesidad alimentaria, avisa a nuestro equipo antes de pedir.",
    "En cas d'allergie ou de régime particulier, merci de prévenir un membre de l'équipe avant de commander.",
    "アレルギーや食事制限のある方は、ご注文の前にスタッフにお知らせください。",
  ],
};

/**
 * The Chinese names the shops use, shown beside the English name on the Traditional Chinese menu.
 * They come from the shops' own ordering pages and Square catalogue. A drink with no row shows its English name alone.
 */
export const ZH_NAMES: Record<string, string> = {
  // Series
  "Tea Latte": "茶拿鐵",
  "Tea Frappe": "雪頂",
  Matcha: "抹茶",
  "Brown Sugar Boba": "珍珠奶茶",
  "Yoghurt Smoothie": "酸奶奶昔",
  "Iced Lemon Tea": "冰檸檬茶",
  Coffee: "咖啡",

  // Tea Latte
  "Jasmine Snow Tea Latte": "冷飛白［茉莉雪芽］",
  "Orchid Tea Latte": "幽蘭月［白芽奇蘭］",
  "Rose Tea Latte": "墨染玫［玫瑰普洱］",
  "Earl Grey Tea Latte": "落金烏",
  "Peach Tea Latte": "桃花仙［白桃烏龍］",
  "Osmanthus Tea Latte": "不待月［桂花烏龍］",
  "Oolong Tea Latte": "冬令時［大紅袍］",
  "Glutinous Rice Tea Latte": "觀自在［糯香玄米茶］",

  // Tea Frappe
  "Jasmine Snow Tea Frappe": "陽春白雪",
  "Rose Lychee Tea Frappe": "瑰姿豔荔",
  "Strawberry Peach Tea Frappe": "扶桃問夏",
  "Caramel Oolong Tea Frappe": "五陵年少",

  // Matcha
  "Ube Matcha Latte": "Ube 抹茶拿鐵",
  "Brown Sugar Boba Matcha Latte": "黑糖珍珠抹茶拿鐵",
  "Strawberry Matcha Latte": "草莓抹茶拿鐵",
  "Mango Coconut Matcha Latte": "椰椰芒芒抹茶拿鐵",
  "Sea Salt Caramel Pistachio Matcha Latte": "海鹽焦糖開心果抹茶拿鐵",
  "Tiramisu Matcha Latte": "提拉米蘇抹茶拿鐵",

  // Brown Sugar Boba
  "Brown Sugar Milk Boba": "黑糖珍珠鮮奶",
  "Roasted Brown Sugar Milk Boba": "烤黑糖珍珠牛乳",
  "Rose Brown Sugar Boba Milk Tea": "玫瑰黑糖珍珠奶茶",
  "Tiramisu Brown Sugar Milk Boba": "提拉米蘇珍珠鮮乳",
  "Ube Brown Sugar Milk Boba": "Ube 黑糖珍珠拿鐵",
  "Pistachio Brown Sugar Milk Boba": "開心果黑糖珍珠鮮乳",

  // Yoghurt Smoothie
  "Avocado Yoghurt Smoothie": "經典牛油果酸奶奶昔",
  "Earth Yoghurt Smoothie": "地球酸奶奶昔",
  "Berry Blast Yoghurt Smoothie": "草莓藍莓酸奶奶昔",
  "Purple Rice Yoghurt Smoothie": "紫米酸奶奶昔",

  // Iced Lemon Tea
  "Iced Oolong Lemon Tea": "大紅袍檸檬茶",

  // Coffee
  Americano: "美式",
  Latte: "拿鐵",
  Cappuccino: "卡布奇諾",
  Mocha: "摩卡",
  "Caramel Macchiato": "焦糖瑪奇朵",
  "Tiramisu Latte": "提拉米蘇拿鐵",
  "White Mocha Ube Latte": "Ube 白巧拿鐵",
  "Brown Sugar Latte": "黑糖拿鐵",
  "Sea Salt Caramel Pistachio Latte": "海鹽焦糖開心果拿鐵",
  "Caramel Oat Milk Latte": "焦糖燕麥拿鐵",
  "Iced Peach Tea": "桃子冰茶",
  "Matcha Latte": "抹茶拿鐵",
};
