# Audit SEO — Fleurs Roussel (Blois)

> Site : fleurs-roussel.fr · Auditeur : Christophe Leroy · Date de début : 2 décembre 2026

## 1. Requêtes visées

Ce que tapent les clients de Madame Roussel : des gens de Blois et des communes voisines, qui cherchent un fleuriste, une livraison, un bouquet pour une occasion, ou un atelier.

| # | Requête tapée | Intention du client | Page visée | D'où ça vient |
|---|---|---|---|---|
| 1 | fleuriste Blois | trouver une boutique proche | `index.html` | la requête sur laquelle la nouvelle boutique passe devant |
| 2 | livraison de fleurs Blois | faire livrer à quelqu'un | `livraison.html` | citée dans le message : beaucoup de clientes appellent après l'avoir tapée |
| 3 | bouquet obsèques Blois | besoin urgent, occasion triste | `bouquets.html` | les obsèques font partie de ses ventes |
| 4 | bouquet fête des mères Blois | acheter pour une occasion précise | `bouquets.html` | la fête des mères fait partie de ses occasions |
| 5 | atelier composition florale Blois | apprendre à composer un bouquet | `ateliers.html` | les ateliers du samedi plaisent, elle veut en proposer plus |

## 2. Constats

| # | Page | Constat | Preuve | Priorité | Correction apportée |
|---|---|---|---|---|---|
| 1 | index.html | La page demande de ne pas être indexée (`noindex, nofollow`) | `index.html` l. 8 : `<meta name="robots" content="noindex, nofollow">` | 1 | Ligne 8 supprimée : la page est de nouveau indexable |
| 2 | Tout le site | `robots.txt` interdit l'exploration de toutes les pages (consigne de préproduction) | `robots.txt` l. 1-3 : `Disallow: /` pour `User-agent: *` | 1 | `Disallow:` laissé vide, ligne de commentaire retirée : tout le site peut être exploré |
| 3 | index.html | Le canonical désigne l'adresse de préproduction comme version de référence | `index.html` l. 9 : `href="https://preprod.fleurs-roussel.fr/"` | 1 | Adresse remplacée par `https://fleurs-roussel.fr/` |
| 4 | index.html | Titre trop générique, sans la requête visée (7 caractères) | `index.html` l. 6 : `<title>Accueil</title>` | 2 | Titre réécrit : « Fleuriste à Blois : bouquets de saison \| Fleurs Roussel » (55 caractères, requête visée au début) |
| 5 | bouquets, ateliers, livraison | Même titre sur trois pages, qui ne les distingue pas (14 caractères) | l. 6 de chaque page : `<title>Fleurs Roussel</title>` | 2 | Un titre distinct par page avec la requête visée (bouquets, livraison de fleurs, atelier composition florale), 55 à 60 caractères |
| 6 | contact, mentions-legales | Titres très courts, sans mot-clé ni nom du site | `<title>Contact</title>` ; `<title>Mentions légales</title>` | 3 | Titres complétés : « Contact et horaires, fleuriste à Blois » et « Mentions légales \| Fleurs Roussel » |
| 7 | Les 6 pages | Même meta description sur toutes les pages, trop courte (40 caractères au lieu de 120 à 155) | l. 7 de chaque page : `Bienvenue sur le site de Fleurs Roussel.` | 2 | Six descriptions uniques de 137 à 153 caractères, reprenant le contenu réel de chaque page |
| 8 | Les 6 pages | Pas de balises Open Graph (aperçu de partage sans titre, description ni image) | Aucune balise `og:` dans le `<head>` des 6 pages | 2 | Balises `og:type`, `og:site_name`, `og:locale`, `og:title`, `og:description`, `og:url` et `og:image` ajoutées dans le `<head>` des 6 pages |
| 9 | index.html | 3 balises `<h1>` sur la page (le mémo en demande une seule) | `index.html` l. 22 (nom du site), l. 44 (titre principal), l. 61 (« Les bouquets de la semaine ») | 2 | Un seul `<h1>` sur l'accueil (ligne 42) ; « Les bouquets de la semaine » passe en `<h2>` (ligne 59) |
| 10 | Les 5 autres pages | 2 balises `<h1>` par page : le nom du site, repris dans l'en-tête, puis le titre de la page | l. 20 (nom du site) et l. 40 ou 41 (titre de la page) dans chaque fichier | 2 | Le nom du site dans l'en-tête passe en `<p>` (mêmes classes) : un seul `<h1>` par page |
| 11 | index.html | Image principale sans texte alternatif | `index.html` l. 55 : `<img src="images/accueil.jpg" class="w-full rounded-3xl">` (sans `alt`) | 2 | `alt` ajouté (« Illustration d'un bouquet de fleurs colorées… ») sur l'image principale |
| 12 | index.html | Image principale trop lourde et sans dimensions (provoque des décalages à l'affichage) | `images/accueil.jpg` : 3,9 Mo ; pas de `width` ni de `height` l. 55 ; Performances 71 | 2 | Image redimensionnée de 4000 × 4000 (3,9 Mo) à 1200 × 1200 (52 Ko), `width` et `height` renseignés |
| 13 | index.html, livraison.html | Liens au texte peu explicite (« en savoir plus », « cliquez ici ») | `index.html` l. 125 et l. 148 ; `livraison.html` l. 60 | 2 | Liens renommés : « les conditions de livraison » (`index.html`), « consultez la page des ateliers » (`index.html`), « contactez la boutique » (`livraison.html`) |
| 14 | bouquets.html | La liste des bouquets est vide dans le HTML : elle est ajoutée par JavaScript | `bouquets.html` l. 48 : `<ul id="liste-bouquets"></ul>` rempli par `js/catalogue.js` à partir de `data/bouquets.json` | 2 | Cartes écrites directement dans `bouquets.html` (12 `<li>` visibles sans JavaScript) ; `js/catalogue.js` ne fait plus que masquer ou afficher les cartes selon le filtre ; boutons de filtre aussi écrits dans le HTML. Vérifié avec JavaScript désactivé (DevTools) : les 12 cartes sont affichées avec leurs descriptions, seuls les filtres ne fonctionnent pas. Lighthouse sur `/bouquets` : Performances 74 à 78 avant, 99 après |
| 15 | Boutique (toutes les pages) | Deux numéros de téléphone différents pour la même boutique | Pied de page : `02 54 00 00 00` (ex. `index.html` l. 165, `contact.html` l. 70) ; page contact : `02 54 78 12 30` (`contact.html` l. 52) | 2 | Numéro unique `02 54 00 00 00` (celui du message de la cliente) sur tout le site : page contact corrigée, texte et lien `tel:` |
| 16 | index.html | Hiérarchie des titres incohérente : des `<h3>` apparaissent avant tout `<h2>`, puis la page repasse en `<h2>` puis `<h3>` | l. 69, 82, 95 (`<h3>` des trois bouquets, sans `<h2>` au-dessus) ; l. 111 `<h2>` ; l. 117, 124, 131 `<h3>` ; l. 143 `<h2>` | 2 | Ordre h1, h2, h3, h2, h3, h2 sur l'accueil : plus de `<h3>` avant un `<h2>` |
| 17 | livraison.html | Les sous-titres sont des `<h4>` directement sous le `<h1>` (niveaux `<h2>` et `<h3>` sautés) | `livraison.html` l. 45, 56, 59 : « Zones et tarifs », « Délais », « Une autre commune ? » | 2 | Les trois `<h4>` (l. 45, 56, 59) passent en `<h2>` |
| 18 | bouquets.html | Les noms de bouquets sont des `<h3>` ajoutés par JavaScript sous un `<h1>`, sans `<h2>` intermédiaire | `js/catalogue.js` l. 18 : `<h3>${bouquet.nom}</h3>` | 3 | `<h3>` du nom de bouquet passé en `<h2>` dans `js/catalogue.js` (l. 18) |
| 19 | Tout le site | Pas de `sitemap.xml` | Aucun fichier `sitemap.xml` à la racine du projet | 3 | `sitemap.xml` créé à la racine (6 pages) et ligne `Sitemap:` ajoutée à `robots.txt` |
| 20 | Tout le site | Pas de données structurées (JSON-LD, type `Florist`) | Aucune balise `application/ld+json` dans les 6 pages | 3 | Bloc JSON-LD `Florist` ajouté dans le `<head>` de l'accueil (nom, adresse, téléphone et horaires identiques au pied de page) |
| 21 | Les 5 autres pages | Pas de balise canonical | Aucune balise `rel="canonical"` dans le `<head>` de ces pages | 3 | Canonical ajouté sur les 5 autres pages, vers leur adresse de production |
| 22 | Tout le site | Polices chargées depuis Google Fonts : requêtes externes qui bloquent l'affichage | Lighthouse (page bouquets) : « Render-blocking requests », 850 ms estimées pour `fonts.googleapis.com` ; liens `preconnect` et `googleapis` dans le `<head>` des 6 pages | 3 | Inter (400, 500, 600) et Playfair Display (600, 700) hébergées dans `fonts/`, `@font-face` dans `src/input.css`, liens Google Fonts retirés, `preload` de deux polices. Contrôle Lighthouse (page bouquets) : la requête Google Fonts a disparu, blocage estimé réduit de 700 ms à 450 ms (il reste `dist/output.css`, 300 ms), score Performances inchangé à 78 |
| 23 | bouquets.html, data/bouquets.json | Les 12 bouquets n'ont ni description ni texte alternatif : les champs `description` et `alt` du JSON sont vides | `data/bouquets.json` : `"description": ""` et `"alt": ""` pour chaque bouquet | 2 | Textes rédigés par l'IA à partir des notes de la cliente puis vérifiés (voir `prompts/descriptions.md`), ajoutés au JSON et aux cartes |
| 24 | data/bouquets.json | Le fichier, accessible depuis le site, contient les notes internes de la cliente (nom d'une cliente, offre terminée) | `data/bouquets.json`, champ `notes` des bouquets « Roses anciennes » et « Douceur de maman » | 2 | Notes non reprises dans le HTML. Fichier non modifié : à signaler à la cliente (retirer le champ `notes` du fichier publié) |

Priorités : **1** = empêche l'indexation · **2** = nuit au classement ou à l'aperçu · **3** = amélioration.

## 3. Scores Lighthouse (mobile)

| Page | SEO avant | SEO après | Accessibilité avant | Accessibilité après | Performances avant | Performances après |
|---|---|---|---|---|---|---|
| `/` (accueil) | 58 | 100 | 91 | 100 | 71 | 99 |
| `/bouquets` | 66 | 100 | 98 | 100 | 78 | 99 |
| `/ateliers` | 66 | 100 | 100 | 100 | 100 | 100 |
| `/livraison` | 66 | 100 | 98 | 100 | 100 | 100 |
| `/contact` | 66 | 100 | 100 | 100 | 100 | 100 |
| `/mentions-legales` | 66 | 100 | 100 | 100 | 100 | 100 |

Mesures « après » faites le 2 décembre 2026 en navigation privée, après toutes les corrections. Le SEO et l'accessibilité sont à 100 sur les six pages, et les performances de 99 à 100. La page bouquets, mesurée entre 74 et 78 tant que ses cartes étaient ajoutées par JavaScript, passe à 99 une fois les cartes écrites dans le HTML (constat 14).

Rapports exportés : `audit/lighthouse-avant-*.html` et `audit/lighthouse-apres-*.html`.

## 4. Plan de corrections

Le détail de chaque correction (textes proposés, fichiers concernés, messages de commit) est dans `audit/plan-corrections-seo.md`. Priorité 1 : constats 1 à 3, corrigés. Priorité 2 : corrections A à H. Priorité 3 : corrections I à K. La colonne « Correction apportée » de la section 2 est complétée au fur et à mesure des commits.
