/**
 * Ancres du menu principal, dans l'ordre de la page d'accueil.
 * `base` vaut « / » sur les autres pages, pour que les liens ramènent à l'accueil.
 */
export function liensMenu(avecAgenda = true, base = "") {
  return [
    { href: `${base}#une`, libelle: "À la une" },
    { href: `${base}#programme`, libelle: "Programme" },
    // L'entrée disparaît quand aucun événement n'est à venir.
    ...(avecAgenda ? [{ href: `${base}#agenda`, libelle: "Agenda" }] : []),
    { href: `${base}#mois`, libelle: "Thème du mois" },
    { href: `${base}#devotionnel`, libelle: "Dévotionnel" },
    { href: `${base}#app`, libelle: "Alliance Connect" },
    { href: `${base}#contact`, libelle: "Contact" },
  ];
}
