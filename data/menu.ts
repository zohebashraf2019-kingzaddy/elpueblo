import type { Lang } from "@/lib/i18n";

export type Category = "pan-dulce" | "pasteles" | "tortas" | "temporada";
/**
 * ask         = call to check today's selection
 * order       = made to order, send an inquiry
 * unavailable = shown greyed out
 * Items with a `season` ignore this outside their dates and show "Out of season".
 */
export type Availability = "ask" | "order" | "unavailable";

export type MenuItem = {
  id: string;
  category: Category;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  image?: string;
  /** e.g. "$2.50". Leave out to show "Call for pricing". */
  price?: string;
  availability: Availability;
  /** Repeats every year, "MM-DD". May run over New Year. */
  season?: { from: string; to: string };
  /** Shown in "What to try first" on the home page */
  favorite?: boolean;
};

/** To add a product, copy a block, change the id, and put its photo in /public/images. */
export const menu: MenuItem[] = [
  {
    id: "conchas", category: "pan-dulce", image: "/images/conchas.jpg", availability: "ask", favorite: true,
    name: { en: "Conchas", es: "Conchas" },
    description: { en: "Soft sweet rolls under a crisp sugar shell, scored like a seashell.", es: "Pan suave con costra de azúcar crujiente, marcada como una concha." },
  },
  {
    id: "polvorones", category: "pan-dulce", availability: "ask", favorite: true,
    name: { en: "Pink polvorones", es: "Polvorones rosas" },
    description: { en: "Tender, crumbly cookies, lightly sweet, that melt as you bite.", es: "Galletas suaves que se deshacen en la boca, con el dulzor justo." },
  },
  {
    id: "bolillo", category: "pan-dulce", availability: "ask", favorite: true,
    name: { en: "Bolillo", es: "Bolillo" },
    description: { en: "The everyday roll: crusty outside, soft inside. Good for tortas or on its own.", es: "El pan de todos los días: crujiente por fuera y suave por dentro. Para tortas o solito." },
  },
  {
    id: "donas", category: "pan-dulce", image: "/images/donuts.jpg", availability: "ask",
    name: { en: "Donuts", es: "Donas" },
    description: { en: "Glazed rings, lined up in the case next to the pan dulce.", es: "Donas glaseadas, en la vitrina junto al pan dulce." },
  },
  {
    id: "mantecadas", category: "pan-dulce", image: "/images/display-case.jpg", availability: "ask",
    name: { en: "Mantecadas", es: "Mantecadas" },
    description: { en: "Golden Mexican muffins baked in paper cups.", es: "Doraditas, horneadas en su capacillo." },
  },
  {
    id: "churro-cheesecake", category: "pan-dulce", image: "/images/churro-cheesecake.jpg", availability: "ask",
    name: { en: "Churro cheesecake", es: "Churro cheesecake" },
    description: { en: "Squares of creamy cheesecake between layers of cinnamon sugar.", es: "Cuadritos de cheesecake cremoso entre capas de canela y azúcar." },
  },
  {
    id: "tres-leches", category: "pasteles", availability: "ask", favorite: true,
    name: { en: "Tres leches cake", es: "Pastel de tres leches" },
    description: { en: "Soft cake soaked in three kinds of milk. Creamy, and not too sweet.", es: "Pan suave bañado en tres leches. Cremoso y no muy dulce." },
  },
  {
    id: "birthday-cake", category: "pasteles", image: "/images/cake-birthday.jpg", availability: "order",
    name: { en: "Birthday cakes", es: "Pasteles de cumpleaños" },
    description: { en: "Decorated by hand in the colors you choose.", es: "Decorados a mano con los colores que tú elijas." },
  },
  {
    id: "custom-cake", category: "pasteles", image: "/images/cake-floral.jpg", availability: "order",
    name: { en: "Custom tiered cakes", es: "Pasteles de varios pisos" },
    description: { en: "For weddings, quinceañeras and big parties. Bring us your idea.", es: "Para bodas, quinceañeras y fiestas grandes. Tráenos tu idea." },
  },
  {
    id: "torta-queso-puerco", category: "tortas", image: "/images/torta.jpg", availability: "ask",
    name: { en: "Queso de puerco & ham torta", es: "Torta de queso de puerco con jamón" },
    description: { en: "Head cheese and ham with cheese, avocado, tomato, lettuce and pickled jalapeño.", es: "Con queso, aguacate, jitomate, lechuga y rajas de jalapeño." },
  },
  {
    id: "torta-fria", category: "tortas", image: "/images/torta-poster.jpg", availability: "ask",
    name: { en: "Ham or turkey torta", es: "Torta de jamón o pavo" },
    description: { en: "Cold tortas made at the bakery counter.", es: "Tortas frías preparadas en el mostrador de la panadería." },
  },
  {
    id: "rosca", category: "temporada", image: "/images/rosca-boxes.jpg", availability: "ask", season: { from: "12-20", to: "01-06" },
    name: { en: "Rosca de Reyes", es: "Rosca de Reyes" },
    description: { en: "Three Kings bread, plain or filled with pineapple, coconut or nut.", es: "Sin relleno o rellena de piña, coco o nuez." },
  },
  {
    id: "pan-de-muerto", category: "temporada", image: "/images/pan-de-muerto.jpg", availability: "ask", season: { from: "10-15", to: "11-02" },
    name: { en: "Pan de muerto", es: "Pan de muerto" },
    description: { en: "Round loaves with bread “bones” on top, dusted in pink sugar for Día de los Muertos.", es: "Con sus huesitos y espolvoreado con azúcar rosa para el Día de los Muertos." },
  },
];
