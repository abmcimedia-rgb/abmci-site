/** Ancres du menu principal, dans l'ordre de la page. */
export function liensMenu(annee: number, avecAgenda = true) {
  return [
    { href: "#une", libelle: "À la une" },
    { href: "#programme", libelle: "Programme" },
    // L'entrée disparaît quand aucun événement n'est à venir.
    ...(avecAgenda ? [{ href: "#agenda", libelle: "Agenda" }] : []),
    { href: "#colonnes", libelle: `Thème ${annee}` },
    { href: "#mois", libelle: "Thème du mois" },
    { href: "#devotionnel", libelle: "Dévotionnel" },
    { href: "#app", libelle: "Alliance Connect" },
    { href: "#contact", libelle: "Contact" },
  ];
}
