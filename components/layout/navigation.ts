/** Ancres du menu principal, dans l'ordre de la page. */
export function liensMenu(annee: number) {
  return [
    { href: "#une", libelle: "À la une" },
    { href: "#programme", libelle: "Programme" },
    { href: "#colonnes", libelle: `Thème ${annee}` },
    { href: "#mois", libelle: "Thème du mois" },
    { href: "#devotionnel", libelle: "Dévotionnel" },
    { href: "#app", libelle: "Alliance Connect" },
    { href: "#contact", libelle: "Contact" },
  ];
}
