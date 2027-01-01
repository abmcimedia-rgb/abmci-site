# Prompt Claude Code — Nouveau site abmci.com (Proposition 2, « cinématique »)

Copie ce fichier et le dossier `abmci-proposition2/` à la racine d'un dépôt vide, ouvre Claude Code dans ce dépôt, puis colle tout ce qui suit la ligne ci-dessous.

---

## Ta mission

Tu construis la nouvelle page d'accueil du site de l'Église ABMCI-MONDE (Alliance Biblique Missionnaire, Abidjan), destinée à remplacer celle de https://abmci.com. La maquette est validée par le responsable de la communication. Ton travail est de la reproduire fidèlement en code de production, puis de la rendre facile à mettre à jour chaque mois par une équipe non technique.

Le niveau attendu est celui d'une agence de communication haut de gamme : sombre, doré, très épuré, avec des animations lentes et maîtrisées. En cas de doute entre « plus d'effets » et « plus de sobriété », choisis la sobriété.

## Ce que contient le dossier `abmci-proposition2/`

| Chemin | Contenu | Usage |
|---|---|---|
| `maquette/reference-statique.html` | La maquette complète, ouvrable dans un navigateur | **Référence visuelle principale.** Ouvre-la et compare en continu. |
| `maquette/capture-desktop.jpg`, `capture-mobile.jpg` | Captures pleine page à 1440 px et 390 px | Vue d'ensemble rapide |
| `maquette/Proposition2.dc.html` | Source de la maquette (gabarit + logique) | Valeurs exactes : couleurs, tailles, espacements, états interactifs |
| `public/images/` | Toutes les images prêtes à l'emploi | À copier tel quel dans `public/images/` du projet |
| `content/*.json` | Tous les textes et données de la page | À utiliser comme source de contenu, sans rien réécrire |
| `sources/` | Documents d'origine (affiches, PDF du dévotionnel, guide de l'application) | Consultation seulement |

Les styles de la maquette sont écrits en ligne, élément par élément : ce sont eux qui font foi pour les valeurs. Ne réinterprète pas le design, ne change ni les textes ni l'ordre des sections.

## Pile technique

- Next.js (App Router, dernière version stable), TypeScript strict, Tailwind CSS.
- Polices via `next/font/google` : **Instrument Serif** (titres, normal et italique) et **Manrope** (texte, 400 à 800).
- Images via `next/image`, avec tailles et `alt` explicites (les `alt` sont dans la maquette).
- Pas de bibliothèque d'animation ni de composants : CSS et un peu de React suffisent. Pas de CMS à ce stade.
- Composants serveur par défaut ; composants client uniquement pour les trois éléments interactifs (colonnes, extrait du dévotionnel, menu mobile).
- Le site doit se déployer sans configuration particulière sur Vercel ou Railway.

## Identité visuelle

| Rôle | Valeur |
|---|---|
| Fond général | `#07080C` |
| Texte clair | `#F4EFE3` |
| Texte secondaire | `#B8B4A6` |
| Or clair / or | `#F6D98B` / `#E2B657` |
| Dégradé des boutons dorés | `linear-gradient(135deg, #F6D98B, #C9962E)`, texte `#171105` |
| Filets | `#2A2C36` et `#1E2029` |
| Section pastorale | `#0D1634` |
| Section thème du mois | `#102A17`, accent `#E9C877` |
| Section application | `linear-gradient(160deg, #1B1464, #2A1C8C 55%, #4A2BC2)` |
| Papier du dévotionnel | `#F4EFE3` et `#EAE2CF`, texte `#1A1712` |
| Les sept couleurs | `#2148C0`, `#1F9A46`, `#23252E`, `#E2B657`, `#C22A26`, `#7A3BC0`, `#A56A32` |

Déclare ces valeurs une seule fois comme jetons du thème Tailwind. Largeur de contenu : 1240 px maximum, marges latérales de 24 px. Les titres utilisent `clamp()` comme dans la maquette.

Le liseré aux sept couleurs (sous l'ouverture et au-dessus du pied de page) est la signature du site : fais-en un composant réutilisable.

## Les sections, dans l'ordre

1. **Ouverture.** Visuel 2027 en plein écran, zoomé depuis le bas (le bandeau de texte en haut de l'image doit rester hors champ), avec un lent zoom aller-retour de 30 s. Voile sombre en dégradé plus un halo sombre derrière le titre. Menu en pilule translucide. Titre « Sagesse divine » en dégradé doré qui scintille lentement. Deux boutons.
2. **Bandeau défilant** du programme, en boucle continue.
3. **À la une.** Dernière vidéo de la chaîne YouTube (voir plus bas), grande carte de lecture avec bouton doré pulsant, puis les trois vidéos précédentes.
4. **Nos rendez-vous.** Les cinq rendez-vous du programme, en lignes.
5. **Un mot du Pasteur.** Citation à gauche, photo du couple pastoral à droite dans un cadre simple aux coins arrondis en haut. **Pas d'arche ni de liseré doré autour de la photo** : le client l'a explicitement refusé.
6. **Les sept colonnes** (thème de l'année). Sept colonnes cliquables ; la colonne choisie s'élève à 100 % de la hauteur et s'illumine, les autres restent à 74 % et à 72 % d'opacité. Le panneau de droite affiche le nom, le sens et la référence de la colonne choisie. La colonne dorée (4) est sélectionnée au départ.
7. **Thème du mois.** Bannière sur toute la largeur de l'écran, puis titre, introduction et les cinq semaines en cartes.
8. **Dévotionnel du mois.** Sélecteur de jours en forme de **pages de calendrier** (bandeau « JANV » en haut, chiffre en dessous ; le jour actif est clair avec bandeau doré). Carte « livre ouvert » : page de gauche (date, titre, verset, couverture), page de droite (méditation, prière, déclaration). Bouton d'achat.
9. **Collection.** Les douze couvertures en bande horizontale défilante avec accroche magnétique.
10. **Alliance Connect.** Promotion de l'application mobile, deux écrans de téléphone qui flottent doucement.
11. **Soutenir l'œuvre**, puis **pied de page**.

## Comportements à respecter

- **Mouvement réduit.** Sous `prefers-reduced-motion: reduce`, aucune animation : pas de zoom, pas de scintillement, pas de défilement automatique du bandeau, pas de flottement. Chaque élément doit être lisible dans son état final sans animation.
- **Clavier et lecteurs d'écran.** Les colonnes et les jours sont de vrais `<button>` avec `aria-pressed` et un `aria-label` complet (présents dans la maquette). La bande de la collection doit être défilable au clavier. Un seul `<h1>` : « Sagesse divine ».
- **Contraste.** Garde les couleurs de texte de la maquette ; elles ont été choisies pour rester lisibles sur fond sombre.
- **Cibles tactiles** d'au moins 44 px.

## Corrections à apporter par rapport à la maquette

La maquette a trois défauts connus. Corrige-les, ne les reproduis pas :

1. **Menu sur téléphone.** Sous 900 px, la pilule du menu se replie mal. Remplace les liens par un bouton qui ouvre un panneau plein écran ; garde le logo et « Faire un don » visibles.
2. **Bande de la collection.** Sur grand écran, la première couverture doit s'aligner sur le bord gauche du contenu (1240 px), pas sur le bord de la fenêtre. Sur téléphone, elle démarre à 24 px.
3. **Carte vidéo.** Dans la maquette c'est un lecteur dessiné. En production, affiche la vraie miniature YouTube en fond de carte (sous un voile sombre), et ouvre la vidéo au clic.

## Dernière prédication (YouTube)

- Chaîne : `@EGLISEABMCI`, identifiant `UCi2WIBsPCQycQK2NYwKA61Q` (dans `content/site.json`).
- Récupère côté serveur le flux `https://www.youtube.com/feeds/videos.xml?channel_id=…`, sans clé d'API, avec une revalidation toutes les 15 minutes. La première entrée va à la une, les trois suivantes en dessous.
- Si `youtube.playlistPredications` est renseigné dans `site.json`, utilise le flux de cette playlist (`?playlist_id=…`) à la place du flux de la chaîne. Le client n'a pas encore tranché entre « dernière vidéo » et « dernière prédication » : les deux doivent marcher sans toucher au code.
- Ignore les diffusions programmées qui n'ont pas encore eu lieu.
- Le flux ne donne pas la durée : ne l'affiche que si tu l'obtiens autrement, sinon retire-la proprement.
- Si le flux est indisponible, affiche le contenu de `content/predications-exemple.json` plutôt qu'une section vide ou une erreur.
- Miniature : `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`, avec repli sur `hqdefault.jpg`. Autorise ce domaine dans la configuration des images.

## Modèle de contenu (mise à jour mensuelle)

L'équipe change chaque mois le thème, la bannière et le dévotionnel. Elle ne doit jamais avoir à modifier un composant.

- Garde les fichiers de `content/` comme source unique, typés par des interfaces TypeScript et validés au chargement (une erreur claire vaut mieux qu'une page cassée).
- Le mois affiché se déduit de la date du jour (fuseau `Africa/Abidjan`) : la page charge `theme-mois-AAAA-MM.json` et `devotionnel-AAAA-MM.json`. Si le fichier du mois n'existe pas encore, elle garde le dernier mois disponible.
- Le libellé du bandeau des pages de calendrier (« JANV ») se déduit du mois.
- Dans la collection, le volume du mois en cours est mis en évidence.
- Rédige un `README.md` court, en français, qui explique à une personne non technique comment publier un nouveau mois : quels fichiers dupliquer, quelles images déposer, à quelles dimensions.

## Points en attente — ne rien inventer

Ces informations ne sont pas encore fournies. Garde les valeurs `null` de `site.json`, et fais en sorte que l'élément concerné se masque ou se désactive proprement tant que la valeur manque.

- **Lien Google Play** de l'application (`liens.googlePlay`). Tant qu'il est vide, le bouton affiche « Bientôt disponible » et n'est pas cliquable.
- **Playlist des prédications** (`youtube.playlistPredications`).
- **Adresse e-mail de contact** : `contact@abmci.com` est à confirmer.
- **Programme** : repris d'une affiche titrée « Programmes 2026 », à confirmer pour 2027.
- **Textes du dévotionnel** : seuls les jours 1 à 7 sont publiés, comme extrait gratuit. Ne publie pas les autres jours, même s'ils figurent dans le PDF du dossier `sources/`.
- **Couvertures des volumes 2 à 12** : ce sont des recadrages de basse définition. Prévois qu'elles soient remplacées par des fichiers définitifs de même nom.

## Qualité attendue

- Fidélité à la maquette à 1440 px, 1024 px, 768 px et 390 px. Aucun défilement horizontal de la page.
- Lighthouse mobile : performance ≥ 90, accessibilité ≥ 95, bonnes pratiques ≥ 95, SEO ≥ 95. L'image d'ouverture est chargée en priorité, tout le reste en différé.
- Métadonnées complètes en français : titre, description, Open Graph avec le visuel 2027, données structurées `Church` (nom, adresse, téléphone, horaires), `sitemap.xml`, `robots.txt`, favicon tiré du logo.
- `lang="fr"`, HTML sémantique (`header`, `nav`, `main`, `section`, `footer`), ancres du menu fonctionnelles avec défilement doux.
- Aucun texte en dur dans les composants quand il existe dans `content/`.

## Méthode de travail

1. Lis d'abord `maquette/reference-statique.html` en entier et ouvre les deux captures. Présente-moi ensuite ton plan : arborescence, liste des composants, schéma des contenus. Attends mon accord avant de coder.
2. Mets en place le projet, les jetons du thème, les polices et le chargement des contenus.
3. Construis les sections une par une, dans l'ordre de la page. Après chacune, compare avec la maquette à 1440 px et 390 px et corrige les écarts avant de passer à la suivante.
4. Branche le flux YouTube, avec son repli.
5. Termine par l'accessibilité, le mouvement réduit, les métadonnées et le `README.md`.
6. Lance `npm run build` et le lint : zéro erreur, zéro avertissement. Donne-moi un compte rendu court : ce qui est fait, ce qui reste en attente, et tout écart volontaire par rapport à la maquette.

Ne déploie rien et ne pousse rien sur un dépôt distant sans que je te le demande. Cette livraison ne couvre que la page d'accueil ; les pages internes (Thème 2027, Dévotionnels, Alliance Connect, Médias) viendront ensuite, donc organise les composants pour qu'ils soient réutilisables.
