import type { Lang } from "@/lib/i18n";

/**
 * Seasonal banner on the home page. The first promotion that is `enabled` and inside
 * its dates (Reno time, inclusive) is shown. Expired ones disappear on their own.
 * Only rosca is on: the bakery advertises it. Turn on others after the owner approves.
 */
export type Promotion = {
  id: string;
  enabled: boolean;
  start: string;
  end: string;
  image?: { src: string; alt: Record<Lang, string> };
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  options?: Record<Lang, string[]>;
};

export const promotions: Promotion[] = [
  {
    id: "rosca",
    enabled: true,
    start: "2026-12-20",
    end: "2027-01-06",
    image: {
      src: "/images/rosca-close.jpg",
      alt: { en: "Rosca de Reyes topped with pink and yellow sugar paste and candied fruit", es: "Rosca de Reyes con costra rosa y amarilla y fruta cristalizada" },
    },
    title: { en: "Celebrate tradition with Rosca de Reyes", es: "Celebra la tradición con Rosca de Reyes" },
    text: {
      en: "Día de Reyes is January 6. Call the bakery to ask about yours, plain or filled.",
      es: "El Día de Reyes es el 6 de enero. Llama a la panadería para pedir informes sobre la tuya, sin relleno o rellena.",
    },
    options: { en: ["Plain", "Pineapple", "Coconut", "Nut"], es: ["Sin relleno", "Piña", "Coco", "Nuez"] },
  },
  {
    id: "valentines", enabled: false, start: "2027-02-01", end: "2027-02-14",
    title: { en: "Something sweet for Valentine's Day", es: "Algo dulce para el Día del Amor y la Amistad" },
    text: { en: "Call to ask what we're baking this week.", es: "Llama y pregunta qué estamos horneando esta semana." },
  },
  {
    id: "mothers-day", enabled: false, start: "2027-04-26", end: "2027-05-10",
    title: { en: "A cake for Mamá", es: "Un pastel para Mamá" },
    text: { en: "Mother's Day is close. Tell us about the cake you have in mind.", es: "Ya viene el Día de las Madres. Cuéntanos qué pastel tienes en mente." },
  },
  {
    id: "dia-de-muertos", enabled: false, start: "2027-10-15", end: "2027-11-02",
    image: { src: "/images/pan-de-muerto.jpg", alt: { en: "Pan de muerto with pink sugar", es: "Pan de muerto con azúcar rosa" } },
    title: { en: "Pan de muerto for your ofrenda", es: "Pan de muerto para tu ofrenda" },
    text: { en: "Call to ask when the next trays come out.", es: "Llama y pregunta cuándo salen las próximas charolas." },
  },
  {
    id: "thanksgiving", enabled: false, start: "2027-11-15", end: "2027-11-25",
    title: { en: "Bread and dessert for Thanksgiving", es: "Pan y postre para Acción de Gracias" },
    text: { en: "Call to ask about orders for your table.", es: "Llama para preguntar por pedidos para tu mesa." },
  },
  {
    id: "christmas", enabled: false, start: "2027-12-01", end: "2027-12-19",
    title: { en: "Baking for your posada", es: "Pan para tu posada" },
    text: { en: "Call to ask about pan dulce and cakes for Christmas.", es: "Llama para preguntar por pan dulce y pasteles para Navidad." },
  },
];
