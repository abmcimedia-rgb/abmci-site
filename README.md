# Site abmci.com

Page d'accueil de l'Église ABMCI-MONDE. Tous les textes et toutes les données de la page sont dans le dossier `content/` : pour mettre le site à jour, on ne modifie jamais le code.

## Publier un nouveau mois

Le site affiche automatiquement le mois en cours, à l'heure d'Abidjan. Si les fichiers du mois n'existent pas encore, il garde le dernier mois publié. On peut donc préparer un mois à l'avance : il n'apparaîtra que le 1er.

Pour chaque mois, il faut **deux fichiers et une image**. Exemple pour février 2027 :

| À fournir | Emplacement | Détail |
|---|---|---|
| Thème du mois | `content/theme-mois-2027-02.json` | Titre, verset, introduction, semaines, couleurs |
| Dévotionnel | `content/devotionnel-2027-02.json` | Titre, prix, lien d'achat, jours 1 à 7 |
| Bannière du mois | `public/images/themes/2027-02-banniere.jpg` | 2560 × 1013 px, JPEG |

### Avec le kit des dévotionnels (recommandé)

Si le mois existe dans le kit SOAR Publishing (`contenu/02_fevrier.json`), une commande prépare les deux fichiers et la bannière :

```
npm run importer-mois -- "chemin/vers/contenu/02_fevrier.json" --banniere "chemin/vers/02_Février_2027_grand_ecran.jpg"
```

Il reste ensuite à ouvrir `content/theme-mois-2027-02.json` pour :

1. rédiger `introduction` (une ou deux phrases) ;
2. ajuster `couleurFond` et `couleurAccent` à la bannière du mois.

### À la main

1. Dupliquer les deux fichiers du mois précédent et les renommer avec le nouveau mois (`AAAA-MM`).
2. Remplacer les textes. Le champ `mois` doit correspondre au nom du fichier.
3. Déposer la bannière dans `public/images/themes/`.

### Règles à respecter

- **Extrait gratuit : jours 1 à 7 seulement.** Le site refuse un fichier qui en contient davantage.
- **Validation du Pasteur.** Ne publier les textes d'un mois qu'après son accord.
- **Vérifier avant de publier** : lancer `npm run build`. Si une information manque ou est mal écrite, le message indique le fichier et le champ à corriger.

## Les autres contenus

| Fichier | Contenu | Quand le modifier |
|---|---|---|
| `content/site.json` | Nom, adresse, téléphone, programme, bandeau défilant, liens, mot du Pasteur, application, verset du don | Dès qu'une information change |
| `content/theme-annee-2027.json` | Thème de l'année, verset, sept colonnes | Une fois par an (créer `theme-annee-2028.json`) |
| `content/collection-2027.json` | Les douze volumes de la collection | Une fois par an |
| `content/predications-exemple.json` | Vidéos affichées si YouTube ne répond pas | Rarement |

Images des volumes : `public/images/devotionnels/vol01.jpg` à `vol12.jpg`, 752 × 1144 px. Pour remplacer une couverture, déposer un fichier du même nom.

### Informations en attente

Dans `site.json`, une valeur `null` masque ou désactive l'élément correspondant. Il suffit de la renseigner pour qu'il apparaisse.

| Champ | Effet tant qu'il vaut `null` |
|---|---|
| `liens.googlePlay` | Le bouton de l'application affiche « Bientôt disponible » |
| `youtube.playlistPredications` | La page affiche les dernières vidéos de la chaîne ; avec un identifiant de playlist, elle affiche les dernières vidéos de cette playlist |
| `email`, `liens.*`, `reseaux.*` | Le lien n'est pas affiché |

### Titres en italique doré

La fin de certains titres est mise en valeur automatiquement (les deux derniers mots). Pour choisir un autre passage, ajouter un champ `accent` contenant la fin exacte du titre, par exemple `"accent": "à Dieu"`.

### Dernière prédication

La section « À la une » lit la chaîne YouTube toutes les 15 minutes. Les Shorts, les diffusions programmées et les vidéos de moins de `youtube.dureeMinimaleMinutes` minutes (10 par défaut) sont ignorés.

## Pour les développeurs

```
npm install
npm run dev        # http://localhost:3000
npm run build      # vérifie les contenus et construit le site
npm run lint
```

- Next.js 16 (App Router), TypeScript strict, Tailwind CSS 4. Les couleurs et polices sont déclarées une seule fois dans `app/globals.css`.
- Les contenus sont validés par les schémas de `lib/contenu/schemas.ts`.
- Déploiement : `Dockerfile` (serveur autonome). Variables `SITE_URL` et `SITE_INDEXABLE`, voir `.env.example`. Le site n'est ouvert aux moteurs de recherche que si `SITE_INDEXABLE=true`.
- `abmci-proposition2/` contient la maquette validée, à titre de référence.

## Ajouter un événement à l'agenda

Ouvrir `content/agenda.json` et ajouter un bloc dans `evenements` :

```json
{
  "titre": "Conférence d’Abidjan",
  "debut": "2027-03-08",
  "fin": "2027-03-14",
  "lieu": null,
  "description": null,
  "lien": "https://ca.abmci.com",
  "libelleLien": "Site de la conférence"
}
```

- Les dates s'écrivent AAAA-MM-JJ. Pour un événement d'un seul jour, mettre la même date dans `debut` et `fin`.
- `lieu`, `description` et `lien` peuvent rester à `null` tant que l'information manque.
- Un événement disparaît tout seul le lendemain de sa date de fin. Quand l'agenda est vide, la rubrique et l'entrée du menu disparaissent aussi.

## Mettre en avant un autre site

Les cartes « Aller plus loin » (librairie, site du pasteur) se règlent dans `content/site.json`, rubrique `sites`.

## Back office et lecture biblique

- **Back office** : `https://admin.abmci.com` (Directus 11). Le site y lit les réglages, l'agenda, le thème du mois et le dévotionnel **publiés** ; un champ vide ou une fiche absente laisse la valeur des fichiers de `content/`. La variable `DIRECTUS_URL` vide désactive cette lecture.
- **Lecture du jour** : le bouton « Lire le passage » du dévotionnel affiche le texte de la référence indiquée dans le champ « lecture » (par exemple `Proverbes 3:1-10`, `Psaume 23`, `Genèse 1:1-2:3`). Le texte vient de `content/bible/lsg1910/` (Louis Segond 1910, domaine public). Si la référence n'est pas comprise, le bouton n'apparaît pas.
- **Page « Je suis nouveau »** (`/nouveaux`) : le formulaire enregistre une fiche dans le back office, rubrique « Nouveaux ». Le public peut seulement créer une fiche ; seuls l'administrateur et le rôle Responsable les lisent.
- **Vignette d'un événement** : dans le back office, ouvrir l'événement et déposer l'affiche ou le logo dans le champ « Image ».
