import type { Table } from "../config";

/**
 * The Franchising page, apart from the form (see forms.ts).
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 * Figures such as "£157,000 – £233,000", "4% + 1%" and "50 m²" are the same in every language and have no row.
 */
export const FRANCHISING: Table = {
  // Top
  "Franchising — UK": ["加盟 — 英國", "Franquicias — Reino Unido", "Franchise — Royaume-Uni", "フランチャイズ — イギリス"],
  "Open a Teapresso.": ["開一家 Teapresso。", "Abre un Teapresso.", "Ouvrez un Teapresso.", "Teapresso を開く。"],
  "Want to run a tea and coffee shop of your own, or add a modern beverage concept to a portfolio you already operate? Start here.": [
    "想經營一家屬於自己的茶飲與咖啡店，或是在現有的事業版圖中加入一個現代飲品概念？從這裡開始。",
    "¿Quieres llevar tu propia tienda de té y café, o sumar un concepto moderno de bebidas a un portafolio que ya operas? Empieza aquí.",
    "Vous souhaitez tenir votre propre boutique de thé et de café, ou ajouter un concept de boissons moderne à un portefeuille que vous exploitez déjà ? Commencez ici.",
    "ご自身のティー＆コーヒーショップを経営したい方、またはすでに運営されている事業にモダンなドリンクのコンセプトを加えたい方へ。ここから始まります。",
  ],
  "Inquire to be a franchisee": ["洽詢加盟", "Quiero ser franquiciado", "Devenir franchisé", "加盟について問い合わせる"],
  "Franchise details": ["加盟詳情", "Detalles de la franquicia", "Détails de la franchise", "加盟の詳細"],

  "Design rendering of the Glasgow shop interior: a black bar and ceiling, a timber beam carrying the Teapresso wordmark, a row of round shelves on a pale wall": [
    "格拉斯哥門店室內設計效果圖：黑色吧台與天花板，木樑上有 Teapresso 字標，淺色牆面上一排圓形層架",
    "Render de diseño del interior de la tienda de Glasgow: barra y techo negros, una viga de madera con el logotipo de Teapresso y una fila de estantes redondos sobre una pared clara",
    "Rendu de l'intérieur de la boutique de Glasgow\u00a0: comptoir et plafond noirs, une poutre en bois portant le logo Teapresso, une rangée d'étagères rondes sur un mur clair",
    "グラスゴー店の内装デザインパース：黒いバーカウンターと天井、Teapresso のロゴが入った木の梁、淡い色の壁に並ぶ丸い棚",
  ],

  // 01 Why Teapresso
  "01 — Why Teapresso": ["01 — 為什麼選 Teapresso", "01 — Por qué Teapresso", "01 — Pourquoi Teapresso", "01 — Teapresso を選ぶ理由"],
  "A system already running, not a blank page.": ["一套已經在運轉的系統，而不是一張白紙。", "Un sistema que ya funciona, no una página en blanco.", "Un système qui tourne déjà, pas une page blanche.", "白紙からではなく、すでに動いている仕組みを。"],
  "Recipes, SOPs, supply and training, taken from shops already trading in the UK and Canada.": [
    "配方、SOP、供應鏈與培訓，全都來自已在英國和加拿大營運的門店。",
    "Recetas, procedimientos, suministro y formación, tomados de tiendas que ya operan en el Reino Unido y Canadá.",
    "Recettes, procédures, approvisionnement et formation, issus de boutiques déjà en activité au Royaume-Uni et au Canada.",
    "レシピ、SOP、サプライ、研修。すべて、イギリスとカナダですでに営業している店舗から生まれたものです。",
  ],
  Training: ["培訓", "Formación", "Formation", "研修"],
  "Two weeks to a month in your own shop, then up to ten working days of our team on site when you open.": [
    "在你自己的門店內培訓兩週至一個月；開業時，我們的團隊到場支援最多十個工作天。",
    "De dos semanas a un mes en tu propia tienda, y hasta diez días laborables de nuestro equipo en el local cuando abras.",
    "De deux semaines à un mois dans votre propre boutique, puis jusqu'à dix jours ouvrés de notre équipe sur place à l'ouverture.",
    "ご自身の店舗で2週間〜1か月の研修。開業時には、当社チームが最長10営業日、現地でサポートします。",
  ],
  Supply: ["供應", "Suministro", "Approvisionnement", "サプライ"],
  "Tea, core ingredients, equipment and packaging from us. Milk and fresh fruit are bought locally.": [
    "茶葉、核心原料、設備與包材由我們供應。牛奶與新鮮水果在當地採購。",
    "Té, ingredientes principales, equipos y envases, de nuestra parte. La leche y la fruta fresca se compran localmente.",
    "Thé, ingrédients principaux, équipements et emballages fournis par nous. Le lait et les fruits frais sont achetés localement.",
    "茶葉、主要な原材料、設備、包材は当社から供給します。牛乳と生のフルーツは現地で調達します。",
  ],
  "Shop design": ["門店設計", "Diseño de la tienda", "Conception de la boutique", "店舗デザイン"],
  "Drawings and a fit-out specification from the design team behind our own shops.": [
    "由打造我們自家門店的設計團隊，提供圖面與裝修規格。",
    "Planos y especificaciones de acondicionamiento del equipo de diseño de nuestras propias tiendas.",
    "Plans et cahier des charges d'aménagement par l'équipe de design de nos propres boutiques.",
    "直営店を手がけるデザインチームが、図面と内装仕様をご用意します。",
  ],
  Systems: ["系統", "Sistemas", "Systèmes", "システム"],
  "Point of sale and self-order kiosks: Square in the UK, Chowbus in Canada and the US. Delivery on Uber Eats and local platforms.": [
    "收銀系統與自助點單機：英國使用 Square，加拿大與美國使用 Chowbus。外送透過 Uber Eats 與當地平台。",
    "Punto de venta y quioscos de autopedido: Square en el Reino Unido, Chowbus en Canadá y EE. UU. Entrega a domicilio con Uber Eats y plataformas locales.",
    "Caisse et bornes de commande : Square au Royaume-Uni, Chowbus au Canada et aux États-Unis. Livraison via Uber Eats et des plateformes locales.",
    "POS とセルフオーダーキオスク：イギリスは Square、カナダとアメリカは Chowbus。デリバリーは Uber Eats と現地のプラットフォームで。",
  ],
  "Launch and marketing": ["開業與行銷", "Lanzamiento y marketing", "Lancement et marketing", "開業とマーケティング"],
  "Our operations and marketing teams plan your opening with you, and run brand campaigns across the network.": [
    "我們的營運與行銷團隊會與你一起規劃開業，並在整個門店網絡推行品牌活動。",
    "Nuestros equipos de operaciones y marketing planifican la apertura contigo y llevan las campañas de marca en toda la red.",
    "Nos équipes opérations et marketing préparent votre ouverture avec vous et mènent les campagnes de marque sur tout le réseau.",
    "当社の運営チームとマーケティングチームが、開業の計画を一緒に立て、ネットワーク全体でブランドキャンペーンを展開します。",
  ],
  Finance: ["融資", "Financiación", "Financement", "資金調達"],
  "High street banks have lent to Teapresso franchisees.": [
    "英國主要銀行已向 Teapresso 加盟商提供貸款。",
    "Bancos comerciales del Reino Unido han concedido préstamos a franquiciados de Teapresso.",
    "Des banques de détail britanniques ont accordé des prêts à des franchisés Teapresso.",
    "イギリスの大手銀行が、Teapresso の加盟店に融資を行っています。",
  ],

  // 02 Franchise details
  "02 — Franchise details": ["02 — 加盟詳情", "02 — Detalles de la franquicia", "02 — Détails de la franchise", "02 — 加盟の詳細"],
  "The format and the numbers.": ["模式與數字。", "El formato y las cifras.", "Le format et les chiffres.", "形態と数字。"],
  "Type of operation": ["經營類型", "Tipo de negocio", "Type d'activité", "業態"],
  "Modern beverage shop: freshly extracted milk tea and specialty coffee for dine-in, takeaway and delivery, in compact units.": [
    "Modern Beverage Shop：現萃奶茶與精品咖啡，提供內用、外帶與外送，店面精巧。",
    "Tienda de bebidas moderna: té con leche recién extraído y café de especialidad para tomar en el local, para llevar y a domicilio, en locales compactos.",
    "Boutique de boissons moderne : thé au lait fraîchement extrait et café de spécialité, sur place, à emporter et en livraison, dans des locaux compacts.",
    "モダンなドリンクショップ：抽出したてのミルクティーとスペシャルティコーヒーを、イートイン、テイクアウト、デリバリーで。コンパクトな店舗で展開します。",
  ],
  "Number of employees": ["員工人數", "Número de empleados", "Nombre d'employés", "従業員数"],
  "2–4 on shift": ["每班 2–4 人", "2–4 por turno", "2 à 4 par service", "1シフト 2〜4 名"],
  "Full-time and part-time team.": ["全職與兼職團隊。", "Equipo a tiempo completo y parcial.", "Équipe à temps plein et à temps partiel.", "フルタイムとパートタイムのチーム。"],
  "Project costs": ["總投資", "Inversión total", "Coût du projet", "総投資額"],
  "Depends on unit size, condition and location.": ["視店面大小、狀況與位置而定。", "Depende del tamaño, el estado y la ubicación del local.", "Selon la taille, l'état et l'emplacement du local.", "店舗の広さ、状態、立地によって変わります。"],
  "Ongoing fees": ["持續性費用", "Cuotas periódicas", "Redevances", "継続費用"],
  "Royalty and marketing contribution, of gross sales.": [
    "品牌使用費與行銷分攤，按營業總額計算。",
    "Regalía y aportación de marketing, sobre las ventas brutas.",
    "Redevance et contribution marketing, sur le chiffre d'affaires brut.",
    "ロイヤルティとマーケティング分担金（総売上に対して）。",
  ],
  Term: ["合約期限", "Plazo", "Durée", "契約期間"],
  "5 years, renewable for 5": ["5 年，可續約 5 年", "5 años, renovable por 5", "5 ans, renouvelable pour 5 ans", "5 年（さらに 5 年更新可）"],

  // 03 Site guidelines
  "03 — Site guidelines": ["03 — 選址準則", "03 — Criterios de ubicación", "03 — Critères d'emplacement", "03 — 立地の基準"],
  "Where we look.": ["我們看什麼樣的位置。", "Dónde buscamos.", "Où nous cherchons.", "私たちが探す場所。"],
  "Visible, busy locations that suit a modern beverage shop. We help you find and assess sites, and review terms before you sign.": [
    "顯眼、人流多、適合 Modern Beverage Shop 的位置。我們協助你尋找與評估店面，並在你簽約前審閱條款。",
    "Ubicaciones visibles y concurridas, adecuadas para una tienda de bebidas moderna. Te ayudamos a encontrar y evaluar locales, y revisamos las condiciones antes de que firmes.",
    "Des emplacements visibles et fréquentés, adaptés à une boutique de boissons moderne. Nous vous aidons à trouver et à évaluer les locaux, et nous relisons les conditions avant votre signature.",
    "人目につき、人通りの多い、モダンなドリンクショップにふさわしい立地。物件探しと評価をお手伝いし、ご契約前に条件を確認します。",
  ],
  "In-line or end-cap retail units": ["街邊連排或邊角店面", "Locales comerciales en línea o en esquina", "Locaux commerciaux en alignement ou en angle", "路面の並び店舗、または角地の店舗"],
  "Compact units in shopping centres, university districts, transport hubs and commercial areas": [
    "購物中心、大學區、交通樞紐與商業區內的精巧店面",
    "Locales compactos en centros comerciales, zonas universitarias, nodos de transporte y áreas comerciales",
    "Locaux compacts dans les centres commerciaux, les quartiers universitaires, les pôles de transport et les zones commerciales",
    "ショッピングセンター、大学エリア、交通の拠点、商業エリアにあるコンパクトな店舗",
  ],
  "Strong footfall through the afternoon and evening": ["下午與晚間人流充足", "Mucho paso de gente por la tarde y la noche", "Une forte fréquentation l'après-midi et en soirée", "午後から夜にかけて人通りが多いこと"],
  "Minimum size": ["最小面積", "Tamaño mínimo", "Surface minimale", "最小面積"],
  "about 540 sq ft": ["約 540 平方英尺", "unos 540 pies²", "environ 540 pi²", "約 540 平方フィート"],
  "Recommended size": ["建議面積", "Tamaño recomendado", "Surface recommandée", "推奨面積"],
  "about 800 sq ft": ["約 800 平方英尺", "unos 800 pies²", "environ 800 pi²", "約 800 平方フィート"],
  Frontage: ["門面", "Fachada", "Façade", "間口"],
  "Ground floor": ["一樓", "Planta baja", "Rez-de-chaussée", "1階"],
  "with street or mall visibility": ["臨街或在商場內清楚可見", "visible desde la calle o el centro comercial", "visible depuis la rue ou la galerie", "通りまたはモール内から見えること"],
  "Outdoor seating": ["戶外座位", "Terraza", "Terrasse", "屋外席"],
  Preferred: ["有更好", "Preferible", "Souhaitée", "あれば望ましい"],
  "not required": ["非必要", "no imprescindible", "non obligatoire", "必須ではありません"],

  // 04 Our process
  "04 — Our process": ["04 — 流程", "04 — Nuestro proceso", "04 — Notre démarche", "04 — 加盟までの流れ"],
  "From enquiry to opening day.": ["從洽詢到開業當天。", "De la consulta al día de la apertura.", "De la première demande au jour de l'ouverture.", "お問い合わせから、開業の日まで。"],
  Application: ["申請", "Solicitud", "Candidature", "お申し込み"],
  "Send your enquiry for review by our franchise team.": [
    "送出你的洽詢，由我們的加盟團隊審閱。",
    "Envía tu consulta para que la revise nuestro equipo de franquicias.",
    "Envoyez votre demande ; notre équipe franchise l'étudie.",
    "お問い合わせをお送りください。フランチャイズ担当チームが確認します。",
  ],
  "Leaves going into the grinder": ["茶葉倒入研磨機", "Hojas entrando en el molino", "Des feuilles versées dans le moulin", "グラインダーに入る茶葉"],
  "A finished cup on the counter": ["櫃檯上完成的一杯", "Un vaso terminado sobre el mostrador", "Un gobelet terminé sur le comptoir", "カウンターに置かれた完成の一杯"],
  "The tea extraction machine": ["茶萃取機", "La máquina de extracción de té", "La machine d'extraction du thé", "お茶の抽出マシン"],
  Interview: ["面談", "Entrevista", "Entretien", "面談"],
  "Meet our team to talk through your experience, goals and the numbers.": [
    "與我們的團隊見面，談談你的經驗、目標與數字。",
    "Reúnete con nuestro equipo para hablar de tu experiencia, tus objetivos y las cifras.",
    "Rencontrez notre équipe pour parler de votre expérience, de vos objectifs et des chiffres.",
    "当社チームと面談し、ご経験、目標、数字についてお話しします。",
  ],
  "Tea poured into a cup": ["茶倒入杯中", "Té vertido en un vaso", "Du thé versé dans un gobelet", "カップに注がれるお茶"],
  Approval: ["核准", "Aprobación", "Validation", "承認"],
  "We agree a site together and sign the franchise agreement.": [
    "我們一起確定店址，並簽署加盟合約。",
    "Acordamos juntos un local y firmamos el contrato de franquicia.",
    "Nous convenons ensemble d'un emplacement et signons le contrat de franchise.",
    "一緒に物件を決め、フランチャイズ契約を結びます。",
  ],
  "Grand opening": ["盛大開業", "Gran apertura", "Ouverture", "グランドオープン"],
  "Training in your shop, then opening day with our team beside you.": [
    "在你的門店內培訓，開業當天我們的團隊在你身旁。",
    "Formación en tu tienda y, después, el día de la apertura con nuestro equipo a tu lado.",
    "Formation dans votre boutique, puis jour d'ouverture avec notre équipe à vos côtés.",
    "ご自身の店舗で研修を行い、開業当日は当社チームがそばでサポートします。",
  ],

  // 05 The form
  "05 — Ready to start your journey?": ["05 — 準備好開始了嗎？", "05 — ¿Listo para empezar?", "05 — Prêt à vous lancer ?", "05 — 始める準備はできましたか。"],
  "Send us a message.": ["傳訊息給我們。", "Envíanos un mensaje.", "Envoyez-nous un message.", "メッセージをお送りください。"],
  "Fill out the form and our franchise team will get back to you.": [
    "填寫表單，我們的加盟團隊會與你聯絡。",
    "Rellena el formulario y nuestro equipo de franquicias se pondrá en contacto contigo.",
    "Remplissez le formulaire et notre équipe franchise vous recontactera.",
    "フォームにご記入ください。フランチャイズ担当チームからご連絡します。",
  ],
};
