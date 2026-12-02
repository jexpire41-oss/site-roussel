# Plan de corrections SEO – Fleurs Roussel

Complément de `audit-seo.md`. Chaque correction renvoie aux constats de l'audit (colonne `#`). Règles du mémo appliquées : titre de 60 caractères maximum, unique par page, avec la requête visée au début ; meta description unique de 120 à 155 caractères ; un seul `<h1>` par page ; titres sans niveau sauté. Un commit par correction.

| Réf. | Correction | Fichiers | Constats | Priorité |
|---|---|---|---|---|
| A | Titres `<title>` uniques | 6 pages | 4, 5, 6 | 2 |
| B | Meta descriptions uniques | 6 pages | 7 | 2 |
| C | Un seul `<h1>` par page | 6 pages | 9, 10 | 2 |
| D | Niveaux de titres sans niveau sauté | `index.html`, `livraison.html`, `js/catalogue.js` | 16, 17, 18 | 2 |
| E | Image de l'accueil allégée, avec `alt`, `width`, `height` | `index.html`, `images/` | 11, 12 | 2 |
| F | Textes de liens explicites | `index.html`, `livraison.html` | 13 | 2 |
| G | Numéro de téléphone unique | pieds de page, `contact.html`, `ateliers.html` | 15 | 2 |
| H | Balises Open Graph | 6 pages | 8 | 2 |
| I | `sitemap.xml` et déclaration dans `robots.txt` | racine | 19 | 3 |
| J | Données structurées JSON-LD `Florist` | `index.html` | 20 | 3 |
| K | Canonical sur chaque page | 5 pages | 21 | 3 |

## A. Titres

| Page | Titre proposé | Longueur |
|---|---|---|
| `index.html` | Fleuriste à Blois : bouquets de saison \| Fleurs Roussel | 55 |
| `bouquets.html` | Bouquets à Blois : obsèques, fête des mères \| Fleurs Roussel | 60 |
| `livraison.html` | Livraison de fleurs à Blois et alentours \| Fleurs Roussel | 57 |
| `ateliers.html` | Atelier de composition florale à Blois \| Fleurs Roussel | 55 |
| `contact.html` | Contact et horaires, fleuriste à Blois \| Fleurs Roussel | 55 |
| `mentions-legales.html` | Mentions légales \| Fleurs Roussel | 33 |

Justification : un titre par page, la requête visée au début (fleuriste Blois, bouquet obsèques, livraison de fleurs, atelier composition florale), le nom du site à la fin.
Commit : `fix(seo): titres uniques avec la requête visée sur les 6 pages`

## B. Meta descriptions

| Page | Description proposée | Longueur |
|---|---|---|
| `index.html` | Fleurs Roussel, artisan fleuriste à Blois depuis 1998 : bouquets de saison composés à la main, livraison le jour même et ateliers de composition florale. | 153 |
| `bouquets.html` | Bouquets de saison composés à la main à Blois : obsèques, fête des mères, anniversaire, mariage. Choisissez selon l'occasion et commandez en ligne. | 147 |
| `livraison.html` | Livraison de fleurs à Blois (6 €) et dans cinq communes voisines (9 €), du mardi au samedi. Commande avant midi : livraison le jour même. | 137 |
| `ateliers.html` | Un samedi par mois, atelier de composition florale à Blois : six participants maximum, 45 € par personne, fleurs et outils fournis. Sur réservation. | 148 |
| `contact.html` | Fleurs Roussel, 12 rue du Commerce à Blois, à cinq minutes du château. Ouvert du mardi au samedi, de 9 h 30 à 19 h. Téléphone et courriel. | 138 |
| `mentions-legales.html` | Mentions légales du site Fleurs Roussel, fleuriste à Blois : éditeur de la publication, hébergeur, données personnelles et crédits des illustrations. | 149 |

Justification : chaque description résume le contenu réel de la page (prix, zones, horaires repris du site) et remplace la phrase identique de 40 caractères.
Commit : `fix(seo): meta descriptions uniques sur les 6 pages`

## C. Un seul `<h1>` par page

L'en-tête de chaque page place le nom du site dans un `<h1>`. Il passe en `<p>` avec les mêmes classes, donc sans changement d'apparence. Sur l'accueil, « Les bouquets de la semaine » passe en `<h2>`. Le `<h1>` de chaque page est alors son vrai sujet.
Commit : `fix(seo): un seul h1 par page`

## D. Niveaux de titres

- `index.html` : ordre `h1`, `h2`, `h3` ×3, `h2`, `h3` ×3, `h2`, sans `<h3>` avant un `<h2>`.
- `livraison.html` : les trois `<h4>` (« Zones et tarifs », « Délais », « Une autre commune ? ») passent en `<h2>`.
- `js/catalogue.js` : les noms de bouquets générés passent de `<h3>` à `<h2>`.

Commit : `fix(seo): hiérarchie des titres h1, h2, h3 sans niveau sauté`

## E. Image de l'accueil

`images/accueil.jpg` : 4000 × 4000 pixels, 3,9 Mo. Redimensionnée à 1200 × 1200 (objectif : moins de 200 Ko), avec un `alt` descriptif et les attributs `width` et `height`.
Commit : `perf(seo): alléger l'image de l'accueil et renseigner alt, width, height`

## F. Textes de liens

| Fichier | Avant | Après |
|---|---|---|
| `index.html` l. 125 | en savoir plus | les conditions de livraison |
| `index.html` l. 148 | cliquez ici | consultez la page des ateliers |
| `livraison.html` l. 60 | cliquez ici | contactez la boutique |

Commit : `fix(seo): textes de liens explicites`

## G. Numéro de téléphone

Le site affiche `02 54 00 00 00` (pieds de page, `ateliers.html`) et `02 54 78 12 30` (`contact.html`). Un seul numéro, celui de la boutique, est conservé partout, dans le texte et dans `href="tel:…"`.
Commit : `fix(seo): numéro de téléphone identique sur tout le site`

## H. Open Graph

Dans le `<head>` de chaque page : `og:type`, `og:title`, `og:description`, `og:url` (adresse de la page, identique au canonical) et `og:image`, avec le titre et la description des corrections A et B.
Commit : `feat(seo): balises Open Graph sur les 6 pages`

## I. Sitemap

`sitemap.xml` à la racine avec les 6 pages, et ligne `Sitemap: https://fleurs-roussel.fr/sitemap.xml` ajoutée à `robots.txt`.
Commit : `feat(seo): sitemap.xml et déclaration dans robots.txt`

## J. Données structurées

Bloc JSON-LD de type `Florist` dans `index.html` : nom, adresse, téléphone, horaires, adresse du site, identiques au pied de page (correction G faite avant). Test avec l'outil de test des résultats enrichis de Google.
Commit : `feat(seo): données structurées Florist sur l'accueil`

## K. Canonical

Une balise `rel="canonical"` vers l'adresse de production sur chacune des 5 autres pages.
Commit : `feat(seo): canonical sur les pages secondaires`

## Vérification finale

Relance de Lighthouse sur les 6 pages et report des scores « après » dans la section 3 de `audit-seo.md`.
