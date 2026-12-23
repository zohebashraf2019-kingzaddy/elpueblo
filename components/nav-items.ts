import type { Dict } from "@/lib/i18n";
export const navItems = (n: Dict["nav"]) => [
  ["", n.home], ["our-bakery", n.bakery], ["menu", n.menu], ["cakes", n.cakes], ["food-truck", n.truck], ["gallery", n.gallery], ["contact", n.contact],
] as const;
