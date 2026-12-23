import type { Lang } from "@/lib/i18n";

/** Super Tortas El Pueblo, the food truck in the bakery's lot. TO CONFIRM with the owner: full menu, hours, phone, catering. */
export const truck = {
  name: "Super Tortas El Pueblo",
  phone: "(775) 409-2317",
  tel: "+17754092317",
  doordash: "https://www.doordash.com/store/super-tortas-el-pueblo-reno-1463524/1990063/",
  menu: [
    { name: { en: "Tortas", es: "Tortas" }, items: { en: "Super Torta, Torta del Chavo del 8, milanesa, carne asada", es: "Super Torta, Torta del Chavo del 8, milanesa, carne asada" } },
    { name: { en: "Tacos", es: "Tacos" }, items: { en: "Asada, al pastor, carnitas, chicken, chorizo", es: "Asada, al pastor, carnitas, pollo, chorizo" } },
    { name: { en: "Quesabirrias", es: "Quesabirrias" }, items: { en: "Crisp, cheesy birria tacos", es: "Tacos de birria con queso, bien doraditos" } },
    { name: { en: "Burritos", es: "Burritos" }, items: { en: "With your choice of meat, plus breakfast burritos", es: "Con la carne que elijas, y también burritos de desayuno" } },
    { name: { en: "Quesadillas & kids' menu", es: "Quesadillas y menú infantil" }, items: { en: "Something for the little ones too", es: "También hay para los más pequeños" } },
  ] satisfies { name: Record<Lang, string>; items: Record<Lang, string> }[],
};
