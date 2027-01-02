"use server";

import { z } from "zod";
import { enregistrerNouveau } from "@/lib/contenu/directus";

export type EtatFormulaire = {
  statut: "initial" | "envoye" | "erreur";
  message?: string;
  /** Erreur par champ, pour l'afficher à côté du champ concerné. */
  erreurs?: Partial<Record<"nom" | "telephone" | "email", string>>;
  /** Ce que la personne avait saisi, pour ne rien lui faire retaper après une erreur. */
  valeurs?: Record<string, string>;
};

const court = z.string().trim().max(200);
const Fiche = z.object({
  nom: court.min(2, "Indiquez votre nom."),
  telephone: court,
  email: z.union([z.literal(""), z.email("Cette adresse e-mail n’est pas valide.")]),
  pays: court,
  ville: court,
  deja_chretien: z.enum(["", "oui", "non"]),
  eglise: court,
  souhaite_rejoindre: z.enum(["", "oui", "non", "ne_sait_pas"]),
  contact_prefere: z.enum(["", "appel", "message", "email"]),
  message: z.string().trim().max(3000),
});

const CHAMPS = Object.keys(Fiche.shape);

export async function envoyerFormulaireNouveau(_precedent: EtatFormulaire, donnees: FormData): Promise<EtatFormulaire> {
  const valeurs = Object.fromEntries(CHAMPS.map((champ) => [champ, String(donnees.get(champ) ?? "")]));

  // Champ invisible pour les personnes : seuls les robots le remplissent. On répond comme si tout allait bien.
  if (String(donnees.get("site_web") ?? "") !== "") return { statut: "envoye" };

  const resultat = Fiche.safeParse(valeurs);
  const erreurs: EtatFormulaire["erreurs"] = {};
  if (!resultat.success) {
    for (const probleme of resultat.error.issues) {
      const champ = probleme.path[0];
      if (champ === "nom" || champ === "telephone" || champ === "email") erreurs[champ] ??= probleme.message;
    }
  }
  if (valeurs.telephone?.trim() === "" && valeurs.email?.trim() === "") {
    erreurs.telephone = "Indiquez un numéro de téléphone ou une adresse e-mail, pour que nous puissions vous joindre.";
  }
  if (!resultat.success || Object.keys(erreurs).length > 0) {
    return { statut: "erreur", message: "Le formulaire n’a pas été envoyé : vérifiez les champs signalés.", erreurs, valeurs };
  }

  // Un champ laissé vide est enregistré comme absent, pas comme un texte vide.
  const fiche = Object.fromEntries(Object.entries(resultat.data).map(([champ, valeur]) => [champ, valeur === "" ? null : valeur]));
  if (!(await enregistrerNouveau(fiche))) {
    return {
      statut: "erreur",
      message: "Votre message n’a pas pu être enregistré. Réessayez dans un instant, ou appelez-nous au numéro indiqué sur cette page.",
      valeurs,
    };
  }
  return { statut: "envoye" };
}
