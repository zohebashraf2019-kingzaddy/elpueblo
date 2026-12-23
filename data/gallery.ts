import type { Lang } from "@/lib/i18n";
export type Shot = { src: string; w: number; h: number; video?: string; alt: Record<Lang, string> };

export const gallery: Shot[] = [
  { src: "/images/cake-floral.jpg", w: 728, h: 1162, alt: { en: "Three-tier black cake with embroidery-style flowers and a red heart", es: "Pastel negro de tres pisos con flores estilo bordado y un corazón rojo" } },
  { src: "/images/conchas.jpg", w: 720, h: 1280, video: "/video/conchas.mp4", alt: { en: "Conchas just out of the oven", es: "Conchas recién salidas del horno" } },
  { src: "/images/display-case.jpg", w: 1121, h: 1006, alt: { en: "Display case with mantecadas, filled pastries and sprinkle cake", es: "Vitrina con mantecadas, pan relleno y pastel con chispas" } },
  { src: "/images/pan-de-muerto.jpg", w: 1016, h: 1326, alt: { en: "Tray of pan de muerto with pink sugar", es: "Charola de pan de muerto con azúcar rosa" } },
  { src: "/images/cake-birthday.jpg", w: 1120, h: 1222, alt: { en: "White birthday cake with orange, red and green buttercream flowers", es: "Pastel blanco de cumpleaños con flores de betún naranja, rojo y verde" } },
  { src: "/images/torta.jpg", w: 1098, h: 578, alt: { en: "Torta cut in half with ham, cheese, avocado and jalapeño", es: "Torta partida a la mitad con jamón, queso, aguacate y jalapeño" } },
  { src: "/images/vitrina-poster.jpg", w: 720, h: 1280, video: "/video/vitrina.mp4", alt: { en: "The bakery display case full of pan dulce", es: "La vitrina de la panadería llena de pan dulce" } },
  { src: "/images/churro-cheesecake.jpg", w: 980, h: 1007, alt: { en: "Box of churro cheesecake squares", es: "Caja con cuadritos de churro cheesecake" } },
  { src: "/images/cake-don-julio.jpg", w: 934, h: 1138, alt: { en: "Tequila-themed birthday cake with chocolate drip and strawberries", es: "Pastel temático de tequila con chocolate derretido y fresas" } },
  { src: "/images/rosca-boxes.jpg", w: 1400, h: 673, alt: { en: "Stacks of Rosca de Reyes boxes ready at the bakery", es: "Cajas de Rosca de Reyes listas en la panadería" } },
  { src: "/images/torta-poster.jpg", w: 360, h: 382, video: "/video/torta.mp4", alt: { en: "Making tortas at the bakery counter", es: "Preparando tortas en el mostrador" } },
];
