"use client";

import { useActionState } from "react";
import { envoyerFormulaireNouveau, type EtatFormulaire } from "./actions";

const INITIAL: EtatFormulaire = { statut: "initial" };

const classeChamp =
  "min-h-12 w-full rounded-xl border border-solid border-[#B9AE93] bg-white px-4 text-base text-papier-encre placeholder:text-[#8A8270]";
const classeLibelle = "text-[14.5px] font-bold";

function Champ({
  nom,
  libelle,
  etat,
  type = "text",
  requis = false,
  autoComplete,
  aide,
}: {
  nom: "nom" | "telephone" | "email" | "pays" | "ville" | "eglise";
  libelle: string;
  etat: EtatFormulaire;
  type?: string;
  requis?: boolean;
  autoComplete?: string;
  aide?: string;
}) {
  const erreur = etat.erreurs?.[nom as "nom" | "telephone" | "email"];
  return (
    <div className="flex flex-[1_1_240px] flex-col gap-1.5">
      <label htmlFor={nom} className={classeLibelle}>
        {libelle}
        {requis && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={nom}
        name={nom}
        type={type}
        required={requis}
        autoComplete={autoComplete}
        defaultValue={etat.valeurs?.[nom] ?? ""}
        aria-invalid={erreur ? true : undefined}
        aria-describedby={erreur ? `${nom}-erreur` : aide ? `${nom}-aide` : undefined}
        className={classeChamp}
      />
      {aide && !erreur && (
        <span id={`${nom}-aide`} className="text-[13px] text-[#5C5648]">
          {aide}
        </span>
      )}
      {erreur && (
        <span id={`${nom}-erreur`} className="text-[13.5px] font-bold text-[#9B1C1C]">
          {erreur}
        </span>
      )}
    </div>
  );
}

function Choix({
  nom,
  legende,
  options,
  etat,
}: {
  nom: string;
  legende: string;
  options: [valeur: string, libelle: string][];
  etat: EtatFormulaire;
}) {
  return (
    <fieldset className="m-0 flex min-w-0 flex-[1_1_240px] flex-col gap-1.5 border-0 p-0">
      <legend className={`${classeLibelle} p-0 pb-1.5`}>{legende}</legend>
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {options.map(([valeur, libelle]) => (
          <label key={valeur} className="flex min-h-11 items-center gap-2.5 text-[15.5px]">
            <input
              type="radio"
              name={nom}
              value={valeur}
              defaultChecked={etat.valeurs?.[nom] === valeur}
              className="size-5 accent-[#7A5A0A]"
            />
            {libelle}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Formulaire « Faisons connaissance » : la fiche arrive dans le back office, rubrique « Nouveaux ». */
export function Formulaire() {
  const [etat, envoyer, enCours] = useActionState(envoyerFormulaireNouveau, INITIAL);

  if (etat.statut === "envoye") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-[28px] bg-papier p-[clamp(28px,4.4vw,52px)] text-papier-encre">
        <h2 className="font-serif text-[clamp(34px,4vw,48px)] leading-[1.05]">Merci, nous avons bien reçu votre message.</h2>
        <p className="text-[17px] leading-[1.7]">
          Un membre de l’équipe d’accueil prendra contact avec vous. Soyez le bienvenu dans la famille ABMCI.
        </p>
      </div>
    );
  }

  return (
    <form action={envoyer} className="flex flex-col gap-6 rounded-[28px] bg-papier p-[clamp(24px,4.4vw,52px)] text-papier-encre">
      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-[clamp(34px,4vw,48px)] leading-[1.05]">Faisons connaissance</h2>
        <p className="text-[14.5px] text-[#5C5648]">
          Seul votre nom est obligatoire, avec un numéro de téléphone ou une adresse e-mail pour vous joindre.
        </p>
      </div>

      {etat.statut === "erreur" && etat.message && (
        <p role="alert" className="rounded-xl border border-solid border-[#E0B4B4] bg-[#FDF1F1] px-4 py-3 text-[15px] font-bold text-[#9B1C1C]">
          {etat.message}
        </p>
      )}

      <div className="flex flex-wrap gap-x-5 gap-y-5">
        <Champ nom="nom" libelle="Votre nom" etat={etat} requis autoComplete="name" />
        <Champ nom="telephone" libelle="Numéro de téléphone (WhatsApp)" etat={etat} type="tel" autoComplete="tel" aide="Avec l’indicatif du pays, par exemple +225." />
        <Champ nom="email" libelle="Adresse e-mail" etat={etat} type="email" autoComplete="email" />
        <Champ nom="pays" libelle="Pays de résidence" etat={etat} autoComplete="country-name" />
        <Champ nom="ville" libelle="Ville ou quartier" etat={etat} autoComplete="address-level2" />
        <Champ nom="eglise" libelle="Votre église actuelle, si vous en avez une" etat={etat} />
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-5">
        <Choix nom="deja_chretien" legende="Êtes-vous déjà chrétien ?" etat={etat} options={[["oui", "Oui"], ["non", "Non"]]} />
        <Choix
          nom="souhaite_rejoindre"
          legende="Souhaitez-vous rejoindre une église ABMCI ?"
          etat={etat}
          options={[["oui", "Oui"], ["non", "Non"], ["ne_sait_pas", "Je ne sais pas encore"]]}
        />
        <Choix
          nom="contact_prefere"
          legende="Comment préférez-vous être contacté ?"
          etat={etat}
          options={[["appel", "Appel"], ["message", "Message ou WhatsApp"], ["email", "E-mail"]]}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className={classeLibelle}>
          Un sujet de prière ou un message à nous laisser ?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={3000}
          defaultValue={etat.valeurs?.message ?? ""}
          className={`${classeChamp} py-3 leading-[1.6]`}
        />
      </div>

      {/* Piège à robots : invisible et hors du parcours clavier. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Ne pas remplir
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={enCours}
          className="min-h-12 rounded-full border-0 bg-fond px-8 text-[15px] font-extrabold text-clair disabled:opacity-60"
        >
          {enCours ? "Envoi en cours…" : "Envoyer"}
        </button>
        <span className="max-w-[420px] text-[13.5px] leading-[1.55] text-[#5C5648]">
          Vos coordonnées servent à vous accueillir, à rester en contact et à prier avec vous.
        </span>
      </div>
    </form>
  );
}
