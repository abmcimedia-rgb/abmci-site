type Lien = { href: string; libelle: string; ecran?: "large" | "mobile" };

/**
 * Entrées du menu principal : les ancres de la page d'accueil, puis les pages de l'Église.
 * `base` vaut « / » sur les autres pages, pour que les ancres ramènent à l'accueil.
 * Sur grand écran, une seule entrée « L’Église » tient la place des trois pages ;
 * le menu mobile, qui a la place, les détaille.
 */
export function liensMenu(avecAgenda = true, base = ""): Lien[] {
  return [
    { href: `${base}#une`, libelle: "À la une" },
    { href: `${base}#programme`, libelle: "Programme" },
    // L'entrée disparaît quand aucun événement n'est à venir.
    ...(avecAgenda ? [{ href: `${base}#agenda`, libelle: "Agenda" }] : []),
    { href: `${base}#mois`, libelle: "Thème du mois" },
    { href: `${base}#devotionnel`, libelle: "Dévotionnel" },
    { href: `${base}#app`, libelle: "Alliance Connect" },
    { href: "/vision", libelle: "L’Église", ecran: "large" },
    { href: "/vision", libelle: "Notre vision", ecran: "mobile" },
    { href: "/ministeres", libelle: "Ministères", ecran: "mobile" },
    { href: "/traites", libelle: "Traités", ecran: "mobile" },
    { href: `${base}#contact`, libelle: "Contact" },
  ];
}
