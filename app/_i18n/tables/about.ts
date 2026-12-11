import type { Table } from "../config";

/**
 * The About Us page.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 *
 * Two things are never translated and so have no row: "Modern Beverage Shop", and the line
 * "Extract essence and taste nature", which is quoted in English inside the translated sentence.
 * Matcha is never described as extracted: only tea lattes and frappes are.
 */
export const ABOUT: Table = {
  // Top
  "About us — Modern Beverage Shop": ["關於我們 — Modern Beverage Shop", "Nosotros — Modern Beverage Shop", "À propos — Modern Beverage Shop", "私たちについて — Modern Beverage Shop"],
  "Tea, extracted.": ["茶，萃取而成。", "Té, extraído.", "Le thé, extrait.", "お茶を、抽出する。"],
  "Teapresso is a modern beverage shop. We take the tools of espresso and point them at tea.": [
    "Teapresso 野萃是一家 Modern Beverage Shop，用做濃縮咖啡的方法來做茶。",
    "Teapresso es una tienda de bebidas moderna. Tomamos las herramientas del espresso y las aplicamos al té.",
    "Teapresso est une boutique de boissons moderne. Nous prenons les outils de l'espresso et les appliquons au thé.",
    "Teapresso はモダンなドリンクショップです。エスプレッソの道具と技術を、お茶に向けました。",
  ],
  "Design rendering of the Teapresso Lab shop front in Manchester: a glass front under a grey fascia with the Teapresso wordmark and a green Lab tag": [
    "曼徹斯特 Teapresso Lab 門面設計效果圖：灰色門頭下的玻璃立面，門頭上有 Teapresso 字標與綠色的 Lab 標記",
    "Render de diseño de la fachada de Teapresso Lab en Manchester: un frente de cristal bajo un rótulo gris con el logotipo de Teapresso y una etiqueta verde Lab",
    "Rendu de la façade de Teapresso Lab à Manchester : une devanture vitrée sous un bandeau gris portant le logo Teapresso et une étiquette verte Lab",
    "マンチェスターの Teapresso Lab 店舗正面のデザインパース：グレーの看板の下にガラスのファサード、Teapresso のロゴと緑の Lab タグ",
  ],
  "Design rendering": ["設計效果圖", "Render de diseño", "Rendu de conception", "デザインパース"],

  // 01 About
  "01 — About": ["01 — 關於", "01 — Nosotros", "01 — À propos", "01 — 私たちについて"],
  "A tea shop built": ["一家茶飲店，", "Una tienda de té hecha", "Une boutique de thé pensée", "コーヒーバーのようにつくった、"],
  "like a coffee bar.": ["做得像咖啡吧。", "como una barra de café.", "comme un bar à café.", "お茶の店。"],
  "Teapresso opened its first shop in Manchester in 2024. Our house teas are ground, weighed and pulled through a pressure extraction machine, one cup at a time, the way a barista pulls a shot.": [
    "Teapresso 的第一家店於 2024 年在曼徹斯特開業。我們的茶經過研磨、秤重，再以高壓萃取機一杯一杯萃取，就像咖啡師沖煮一份濃縮咖啡。",
    "Teapresso abrió su primera tienda en Manchester en 2024. Nuestros tés se muelen, se pesan y pasan por una máquina de extracción a presión, taza a taza, como un barista saca un espresso.",
    "Teapresso a ouvert sa première boutique à Manchester en 2024. Nos thés sont moulus, pesés et passés dans une machine d'extraction sous pression, une tasse à la fois, comme un barista tire un espresso.",
    "Teapresso は 2024 年、マンチェスターに1号店を開きました。お茶は挽き、量り、圧力抽出マシンで一杯ずつ抽出します。バリスタがエスプレッソを淹れるのと同じです。",
  ],
  "What comes out has the body of coffee and the clarity of the leaf. We build our tea lattes and frappes on it, and serve them beside matcha, coffee and seasonal drinks in shops that are calm, bright and unhurried.": [
    "萃出來的茶，有咖啡般的厚度，也有茶葉本身的清澈。我們以它為底，做出茶拿鐵與雪頂，並與抹茶、咖啡和季節限定飲品一起，在安靜、明亮、從容的門店裡供應。",
    "Lo que sale tiene el cuerpo del café y la claridad de la hoja. Con ello preparamos nuestros tea lattes y frappés, y los servimos junto al matcha, el café y las bebidas de temporada en tiendas tranquilas, luminosas y sin prisa.",
    "Ce qui en sort a le corps du café et la clarté de la feuille. Nous en faisons la base de nos tea lattes et de nos frappés, servis aux côtés du matcha, du café et des boissons de saison, dans des boutiques calmes, lumineuses et sans hâte.",
    "抽出されたお茶には、コーヒーのようなボディと、茶葉そのものの澄んだ味わいがあります。これをベースにティーラテとフラッペをつくり、抹茶やコーヒー、季節のドリンクとともに、静かで明るく、ゆったりとした店でお出ししています。",
  ],
  "UK · Canada · USA": ["英國 · 加拿大 · 美國", "Reino Unido · Canadá · EE. UU.", "Royaume-Uni · Canada · États-Unis", "イギリス · カナダ · アメリカ"],

  // 02 The name
  "02 — The name": ["02 — 名字", "02 — El nombre", "02 — Le nom", "02 — 名前"],
  "Yě Cuì, the Chinese name of Teapresso, in its own lettering": [
    "Teapresso 的中文名「野萃」，以專屬字形呈現",
    "Yě Cuì, el nombre chino de Teapresso, en su propia rotulación",
    "Yě Cuì, le nom chinois de Teapresso, dans son lettrage propre",
    "Teapresso の中国語名「野萃（イエ・ツイ）」の専用レタリング",
  ],
  "Wild, extracted.": ["野，萃。", "Silvestre, extraído.", "Sauvage, extrait.", "野生を、抽出する。"],
  Yě: ["野", "Yě", "Yě", "野（Yě）"],
  "Wild. Leaves as they grow, flavour as nature made it.": [
    "野。茶葉自然生長的樣子，風味如大自然所賦予。",
    "Silvestre. Las hojas tal como crecen, el sabor tal como lo hizo la naturaleza.",
    "Sauvage. Les feuilles telles qu'elles poussent, le goût tel que la nature l'a fait.",
    "野。育ったままの茶葉、自然がつくったままの風味。",
  ],
  Cuì: ["萃", "Cuì", "Cuì", "萃（Cuì）"],
  "Essence, drawn out. What the machine does to the leaf.": [
    "萃。把精華引出來，正是機器對茶葉所做的事。",
    "Esencia, extraída. Lo que la máquina hace con la hoja.",
    "L'essence, révélée. Ce que la machine fait à la feuille.",
    "萃。エッセンスを引き出すこと。マシンが茶葉にしていることです。",
  ],
  "Together they read as our line: Extract essence and taste nature.": [
    "合在一起，就是我們的那句話：Extract essence and taste nature。",
    "Juntos forman nuestro lema: Extract essence and taste nature.",
    "Ensemble, ils donnent notre devise : Extract essence and taste nature.",
    "合わせると、私たちの言葉になります：Extract essence and taste nature.",
  ],

  // 03 The craft
  "03 — The craft": ["03 — 工藝", "03 — El oficio", "03 — Le savoir-faire", "03 — つくり方"],
  "Six steps, every cup.": ["六個步驟，每一杯都是。", "Seis pasos, en cada vaso.", "Six étapes, pour chaque tasse.", "六つの工程を、一杯ごとに。"],
  "Watch the film": ["觀看影片", "Ver el vídeo", "Voir le film", "映像を見る"],
  "Whole tea leaves poured into the grinder": ["原葉茶倒入研磨機", "Hojas de té enteras cayendo en el molino", "Des feuilles de thé entières versées dans le moulin", "茶葉をグラインダーに入れる様子"],
  Grind: ["研磨", "Moler", "Moudre", "挽く"],
  "A measured dose of ground tea being poured": ["倒出秤好的一份茶粉", "Una dosis medida de té molido al verterse", "Une dose mesurée de thé moulu que l'on verse", "量った茶葉の粉を入れる様子"],
  Dose: ["秤重", "Dosificar", "Doser", "量る"],
  "Ground tea in the extraction basket": ["萃取濾杯中的茶粉", "Té molido en el portafiltro", "Du thé moulu dans le panier d'extraction", "抽出バスケットに入った茶葉の粉"],
  Tamp: ["壓粉", "Prensar", "Tasser", "押し固める"],
  "Tea running from the steel spout into a beaker": ["茶從不鏽鋼出水口流入量杯", "Té que cae del pico de acero a un vaso medidor", "Du thé qui coule du bec en acier dans un bécher", "ステンレスの注ぎ口からビーカーへ流れるお茶"],
  Extract: ["萃取", "Extraer", "Extraire", "抽出する"],
  "Extracted tea poured from the beaker into a cup": ["將萃取好的茶從量杯倒入杯中", "Té extraído vertido del vaso medidor a un vaso", "Du thé extrait versé du bécher dans un gobelet", "抽出したお茶をビーカーからカップへ注ぐ様子"],
  Pour: ["注入", "Verter", "Verser", "注ぐ"],
  "A finished summer cup set down on the counter": ["完成的一杯夏季杯放在櫃檯上", "Un vaso de verano terminado sobre el mostrador", "Un gobelet d'été terminé, posé sur le comptoir", "仕上がった夏のカップをカウンターに置く様子"],
  Finish: ["完成", "Terminar", "Finir", "仕上げる"],

  // 04 Matcha
  "04 — Matcha · In every shop": ["04 — 抹茶 · 每家門店都有", "04 — Matcha · En todas las tiendas", "04 — Matcha · Dans toutes les boutiques", "04 — 抹茶 · 全店で"],
  "Our other green.": ["我們的另一種綠。", "Nuestro otro verde.", "Notre autre vert.", "もうひとつの緑。"],
  "Next to extracted tea, matcha is the other half of our menu. We pour it in layers over milk, fruit and brown sugar: strawberry, mango, pistachio, a matcha tiramisu, a cloud of matcha cream.": [
    "在萃取茶之外，抹茶是我們菜單的另一半。我們把它一層層倒在鮮奶、水果與黑糖之上：草莓、芒果、開心果、抹茶提拉米蘇，還有一朵抹茶雪頂。",
    "Junto al té extraído, el matcha es la otra mitad de nuestro menú. Lo vertemos en capas sobre leche, fruta y azúcar moreno: fresa, mango, pistacho, un tiramisú de matcha, una nube de crema de matcha.",
    "À côté du thé extrait, le matcha est l'autre moitié de notre carte. Nous le versons en couches sur du lait, des fruits et du sucre brun : fraise, mangue, pistache, un tiramisu au matcha, un nuage de crème au matcha.",
    "抽出するお茶と並んで、抹茶はメニューのもう半分です。ミルクやフルーツ、黒糖の上に、層になるよう注ぎます。いちご、マンゴー、ピスタチオ、抹茶ティラミス、ふんわりとした抹茶クリーム。",
  ],
  "Each one is built to be seen through the cup before it is tasted. Every Teapresso shop serves the series.": [
    "每一杯都先讓你透過杯子看見層次，再入口。每家 Teapresso 門店都供應這個系列。",
    "Cada uno está hecho para verse a través del vaso antes de probarlo. Todas las tiendas Teapresso sirven la serie.",
    "Chacun est conçu pour être vu à travers le gobelet avant d'être goûté. Toutes les boutiques Teapresso servent la gamme.",
    "どの一杯も、味わう前にカップ越しに楽しめるようつくっています。このシリーズは Teapresso の全店でお出ししています。",
  ],
  Strawberry: ["草莓", "Fresa", "Fraise", "いちご"],
  "Mango coconut": ["芒果椰子", "Mango y coco", "Mangue coco", "マンゴーココナッツ"],
  "Sea salt caramel pistachio": ["海鹽焦糖開心果", "Caramelo con sal marina y pistacho", "Caramel au sel de mer et pistache", "塩キャラメルピスタチオ"],
  Tiramisu: ["提拉米蘇", "Tiramisú", "Tiramisu", "ティラミス"],

  // 05 The menu
  "05 — The menu": ["05 — 菜單", "05 — El menú", "05 — La carte", "05 — メニュー"],
  "Built on tea.": ["以茶為本。", "Hecho sobre el té.", "Bâtie sur le thé.", "お茶を土台に。"],
  "Extracted tea lattes, layered matcha, brown sugar boba, frappes, yoghurt smoothies, lemon teas and a short coffee list.": [
    "現萃茶拿鐵、分層抹茶、黑糖珍珠、雪頂、酸奶奶昔、檸檬茶，以及一份精簡的咖啡單。",
    "Tea lattes de té extraído, matcha en capas, boba de azúcar moreno, frappés, batidos de yogur, tés con limón y una breve lista de cafés.",
    "Tea lattes au thé extrait, matcha en couches, perles au sucre brun, frappés, smoothies au yaourt, thés au citron et une courte carte de cafés.",
    "抽出したお茶のティーラテ、層になった抹茶、黒糖タピオカ、フラッペ、ヨーグルトスムージー、レモンティー、そして厳選したコーヒー。",
  ],
  "The menu turns with the year. Limited drinks arrive with each season and leave with it.": [
    "菜單隨著四季更替。限定飲品隨每一季而來，也隨它而去。",
    "El menú cambia con el año. Las bebidas de edición limitada llegan con cada estación y se van con ella.",
    "La carte suit l'année. Les boissons en édition limitée arrivent avec chaque saison et repartent avec elle.",
    "メニューは一年とともに移り変わります。限定ドリンクは季節とともに現れ、季節とともに去ります。",
  ],
  "View the menu": ["查看菜單", "Ver el menú", "Voir la carte", "メニューを見る"],

  // 06 The cups
  "06 — The cups": ["06 — 杯子", "06 — Los vasos", "06 — Les gobelets", "06 — カップ"],
  "A cup for": ["每個季節，", "Un vaso para", "Un gobelet pour", "季節ごとに、"],
  "every season.": ["都有一個杯子。", "cada estación.", "chaque saison.", "ひとつのカップ。"],
  "Spring, Summer, Autumn, Winter and Snow, with Sunrise, Moon and Rose alongside. One structure, eight colours: a mark above, the wordmark below.": [
    "春、夏、秋、冬、雪，另有日出、月與玫瑰。同一個結構，八種顏色：上方是圖案，下方是字標。",
    "Primavera, Verano, Otoño, Invierno y Nieve, junto a Amanecer, Luna y Rosa. Una estructura, ocho colores: un motivo arriba, el logotipo abajo.",
    "Printemps, Été, Automne, Hiver et Neige, avec Aurore, Lune et Rose. Une structure, huit couleurs : un motif en haut, le logo en bas.",
    "春、夏、秋、冬、雪。そして日の出、月、バラ。構成はひとつ、色は八つ。上にマーク、下にロゴ。",
  ],
  "The green Spring cup": ["綠色的春季杯", "El vaso verde de Primavera", "Le gobelet vert Printemps", "緑の春カップ"],
  Spring: ["春", "Primavera", "Printemps", "春"],
  "The pink Summer cup": ["桃紅色的夏季杯", "El vaso rosa de Verano", "Le gobelet rose Été", "ピンクの夏カップ"],
  Summer: ["夏", "Verano", "Été", "夏"],
  "The gold Autumn cup": ["金色的秋季杯", "El vaso dorado de Otoño", "Le gobelet doré Automne", "金の秋カップ"],
  Autumn: ["秋", "Otoño", "Automne", "秋"],
  "The silver Winter cup": ["銀色的冬季杯", "El vaso plateado de Invierno", "Le gobelet argenté Hiver", "銀の冬カップ"],
  Winter: ["冬", "Invierno", "Hiver", "冬"],
  "The white Snow cup": ["白色的雪杯", "El vaso blanco de Nieve", "Le gobelet blanc Neige", "白の雪カップ"],
  Snow: ["雪", "Nieve", "Neige", "雪"],
  "The red Sunrise cup": ["紅色的日出杯", "El vaso rojo Amanecer", "Le gobelet rouge Aurore", "赤の日の出カップ"],
  Sunrise: ["日出", "Amanecer", "Aurore", "日の出"],
  "The blue Moon cup": ["藍色的月杯", "El vaso azul Luna", "Le gobelet bleu Lune", "青の月カップ"],
  Moon: ["月", "Luna", "Lune", "月"],
  "The black Rose cup": ["黑色的玫瑰杯", "El vaso negro Rosa", "Le gobelet noir Rose", "黒のバラカップ"],
  Rose: ["玫瑰", "Rosa", "Rose", "バラ"],

  // 07 The shops
  "07 — The shops": ["07 — 門店", "07 — Las tiendas", "07 — Les boutiques", "07 — 店舗"],
  "Calm rooms.": ["安靜的空間。", "Espacios tranquilos.", "Des lieux calmes.", "静かな空間。"],
  "Our shops are made for the slower half of the day. We open at eleven, for the afternoon and the evening. Simple, dark fronts with the name in light. Inside, pale timber and a long bar.": [
    "我們的門店，為一天中較慢的那一半而設。十一點開門，迎接下午與夜晚。門面簡潔深色，店名以燈光呈現。店內是淺色木材與一條長吧台。",
    "Nuestras tiendas están hechas para la mitad más lenta del día. Abrimos a las once, para la tarde y la noche. Fachadas sencillas y oscuras, con el nombre en luz. Dentro, madera clara y una barra larga.",
    "Nos boutiques sont faites pour la moitié la plus lente de la journée. Nous ouvrons à onze heures, pour l'après-midi et la soirée. Des façades simples et sombres, le nom en lumière. À l'intérieur, du bois clair et un long comptoir.",
    "私たちの店は、一日のうちゆっくりとした後半のためにあります。開店は 11 時。午後と夜のための店です。シンプルで暗い色のファサードに、光で浮かぶ店名。中には、淡い色の木と長いバーカウンター。",
  ],
  "Different rooms, one language: pale timber, mineral plaster, brushed steel and a black frame, with one line of light running through the room. Each new shop answers to its street.": [
    "空間各異，語言一致：淺色木材、礦物塗料、拉絲不鏽鋼與黑色框架，一道光線貫穿整個空間。每一家新店，都回應它所在的街道。",
    "Espacios distintos, un mismo lenguaje: madera clara, estuco mineral, acero cepillado y un marco negro, con una línea de luz que recorre el espacio. Cada tienda nueva responde a su calle.",
    "Des lieux différents, un même langage : bois clair, enduit minéral, acier brossé et cadre noir, avec une ligne de lumière qui traverse l'espace. Chaque nouvelle boutique répond à sa rue.",
    "空間はそれぞれ違っても、言葉はひとつ。淡い色の木、ミネラルプラスター、ヘアライン仕上げのステンレス、黒いフレーム。そして一本の光が空間を貫きます。新しい店はどれも、その通りに応えるようにつくられます。",
  ],
  "Our locations": ["我們的門店", "Nuestras tiendas", "Nos boutiques", "店舗一覧"],

  // 08 Also from Teapresso
  "08 — Also from Teapresso": ["08 — Teapresso 的其他產品線", "08 — También de Teapresso", "08 — Aussi chez Teapresso", "08 — Teapresso のほかのライン"],
  "A separate line, with its own menu and its own room.": [
    "獨立的產品線，有自己的菜單和自己的空間。",
    "Una línea aparte, con su propio menú y su propio espacio.",
    "Une ligne à part, avec sa propre carte et son propre lieu.",
    "独立したライン。独自のメニューと、独自の空間があります。",
  ],
  "City Tower, Manchester · Opening soon": ["City Tower, Manchester · 即將開業", "City Tower, Manchester · Próxima apertura", "City Tower, Manchester · Ouverture prochaine", "City Tower, Manchester · 近日オープン"],
  "Matcha, out in the open. A line given to matcha: a kiosk of its own, with a green fascia and a garden around the bar.": [
    "抹茶，走進開放的空間。一條專屬於抹茶的產品線：獨立的售賣亭，綠色門頭，吧台四周是一片花園。",
    "Matcha, a la vista. Una línea dedicada al matcha: un quiosco propio, con frente verde y un jardín alrededor de la barra.",
    "Le matcha, en pleine vue. Une ligne consacrée au matcha : un kiosque à part, avec une enseigne verte et un jardin autour du comptoir.",
    "抹茶を、開かれた場所へ。抹茶のためのライン。緑のファサードを持つ独立したキオスクで、バーのまわりには庭があります。",
  ],
  "Victoria Gate, Leeds · Opening soon": ["Victoria Gate, Leeds · 即將開業", "Victoria Gate, Leeds · Próxima apertura", "Victoria Gate, Leeds · Ouverture prochaine", "Victoria Gate, Leeds · 近日オープン"],
};
