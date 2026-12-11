import type { Table } from "../config";

/**
 * The rotating menu and the film on the Home page.
 * Each row: English, then Traditional Chinese, Spanish, French, Japanese.
 * The names of the series and of the drinks stay in English, as they are on the cups and at the till.
 */
export const HERO: Table = {
  "Drink series": ["飲品系列", "Series de bebidas", "Gammes de boissons", "ドリンクシリーズ"],
  "Tap a cup or swipe to turn": ["點一下杯子，或左右滑動來轉動", "Toca un vaso o desliza para girar", "Touchez un gobelet ou balayez pour tourner", "カップをタップ、またはスワイプで回転"],
  Series: ["系列", "Serie", "Gamme", "シリーズ"],
  Shown: ["圖中", "En la foto", "En photo", "写真"],
  "Order now": ["立即點單", "Pedir ahora", "Commander", "注文する"],
  "View our menu": ["查看菜單", "Ver el menú", "Voir la carte", "メニューを見る"],
  "Previous series": ["上一個系列", "Serie anterior", "Gamme précédente", "前のシリーズ"],
  "Next series": ["下一個系列", "Serie siguiente", "Gamme suivante", "次のシリーズ"],
  "{series} series, in front now": ["{series} 系列，目前在前方", "Serie {series}, ahora al frente", "Gamme {series}, actuellement devant", "{series} シリーズ（現在表示中）"],
  "Turn to the {series} series": ["轉到 {series} 系列", "Girar a la serie {series}", "Tourner vers la gamme {series}", "{series} シリーズへ回す"],

  // One line for each series
  "Whole-leaf tea, extracted by the cup, with fresh milk.": [
    "原葉茶，一杯一萃，加入鮮奶。",
    "Té de hoja entera, extraído taza a taza, con leche fresca.",
    "Du thé en feuilles entières, extrait à la tasse, avec du lait frais.",
    "茶葉を一杯ずつ抽出し、フレッシュミルクと合わせます。",
  ],
  "Uji matcha with milk, in every Teapresso shop: with strawberry, mango and coconut, ube, or over brown sugar boba.": [
    "宇治抹茶加鮮奶，每家 Teapresso 門店都有：可搭配草莓、芒果椰子、Ube 紫薯，或加在黑糖珍珠上。",
    "Matcha de Uji con leche, en todas las tiendas Teapresso: con fresa, mango y coco, ube o sobre boba de azúcar moreno.",
    "Du matcha d'Uji au lait, dans toutes les boutiques Teapresso : à la fraise, à la mangue et à la noix de coco, à l'ube ou sur des perles au sucre brun.",
    "宇治抹茶とミルク。Teapresso の全店でご用意しています。いちご、マンゴーココナッツ、ウベ、黒糖タピオカと合わせて。",
  ],
  "Extracted tea and fresh milk, finished with a cream top.": [
    "現萃茶與鮮奶，最後加上雪頂。",
    "Té extraído y leche fresca, terminado con una capa de crema.",
    "Thé extrait et lait frais, terminés par un nuage de crème.",
    "抽出したお茶とフレッシュミルクに、クリームをのせて仕上げます。",
  ],
  "Brown sugar boba with fresh milk.": ["黑糖珍珠加鮮奶。", "Boba de azúcar moreno con leche fresca.", "Perles au sucre brun et lait frais.", "黒糖タピオカとフレッシュミルク。"],
  "Natural yoghurt blended with fruit, served in a can.": [
    "原味酸奶與水果打成奶昔，裝在罐子裡。",
    "Yogur natural batido con fruta, servido en lata.",
    "Yaourt nature mixé avec des fruits, servi en canette.",
    "プレーンヨーグルトとフルーツをブレンドし、缶でご提供します。",
  ],
  "Tea and lemon over ice.": ["茶與檸檬，加冰。", "Té y limón con hielo.", "Thé et citron sur glace.", "お茶とレモンを氷の上に。"],
  "A medium-roast blend, ground fresh. Classic and signature lattes, hot or cold.": [
    "中焙綜合豆，現磨。經典與特調拿鐵，冷熱皆可。",
    "Una mezcla de tueste medio, recién molida. Lattes clásicos y de la casa, calientes o fríos.",
    "Un assemblage de torréfaction moyenne, fraîchement moulu. Lattes classiques et signatures, chauds ou froids.",
    "中煎りブレンドを挽きたてで。クラシックとシグネチャーのラテを、ホットでもアイスでも。",
  ],

  // The film
  "Teapresso film: a tea frappe made at the bar, from grinding the leaves to the finished cup": [
    "Teapresso 影片：在吧台製作一杯茶雪頂，從研磨茶葉到完成。",
    "Vídeo de Teapresso: un frappé de té preparado en la barra, desde la molienda de las hojas hasta el vaso terminado",
    "Film Teapresso : un frappé au thé préparé au comptoir, du broyage des feuilles au gobelet terminé",
    "Teapresso の映像：茶葉を挽くところから仕上げまで、バーでティーフラッペを作る様子",
  ],
};
