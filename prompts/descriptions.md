# Descriptions et textes alternatifs des bouquets

## Contexte

Madame Roussel demande de « belles descriptions de bouquets » : ses notes dans `data/bouquets.json` (champ `notes`) ne s'affichent pas sur le site, et les champs `description` et `alt` des 12 bouquets étaient vides. Les textes ont été rédigés par l'IA à partir des notes, puis vérifiés un par un.

## Prompt utilisé

```
Tu rédiges les textes du catalogue de bouquets d'une fleuriste de Blois, Madame Roussel.
Pour chaque bouquet, à partir de ses notes (fichier data/bouquets.json), écris :
1. une description de 60 à 140 caractères, à la troisième personne, ton simple et chaleureux ;
2. un texte alternatif de 80 caractères maximum, qui décrit l'image (fleurs, couleurs), sans répéter le nom du bouquet ni commencer par « image de ».

Règles :
- n'utilise que des informations présentes dans les notes ; n'invente ni fleur, ni prix, ni promesse ;
- ne reprends jamais le nom d'une cliente ni une information sur une personne ;
- n'écris pas d'offre promotionnelle ni de date datée (opération de telle année) : elle sera périmée ;
- remplace la première personne (« je », « mon ») par une formulation neutre ;
- garde les périodes de disponibilité (saison) et les conditions de livraison utiles au client.
Donne le résultat sous forme de tableau : bouquet, description, texte alternatif.
```

## Tableau de vérification

Questions du mémo : chaque information vient-elle des données fournies ? est-elle encore vraie ? est-elle publiable ? la longueur est-elle respectée ? le ton est-il celui de la cliente ?

| Bouquet | Description produite | Informations venant des notes | Retiré ou modifié | Encore vrai ? | Publiable ? | Longueur (60 à 140) |
|---|---|---|---|---|---|---|
| Bouquet du marché | Renoncules, marguerites et brins de lavande, composés chaque semaine avec les fleurs de saison des producteurs de la région. | Renoncules, marguerites, lavande ; change chaque semaine ; producteurs | « Selon ce que je trouve » reformulé en « fleurs de saison » | Oui | Oui | 124 (Oui) |
| Roses anciennes | Roses parfumées d'un rosiériste de Touraine, en camaïeu de framboise et de rose pâle. | Roses parfumées, rosiériste de Touraine, camaïeu framboise | Nom d'une cliente et lieu de livraison habituelle retirés (vie privée) | Oui | Oui, après retrait | 85 (Oui) |
| Champêtre | Fleurs des champs, lavande et feuillages, comme une promenade en bord de Loire. | Fleurs des champs, lavande, feuillages, esprit bord de Loire | Aucune | Oui | Oui | 79 (Oui) |
| Douceur de maman | Un bouquet tout en rose pour la fête des mères, avec des pivoines roses si la saison le permet, sinon des renoncules roses. | Fête des mères ; pivoines roses si la saison le permet, sinon renoncules roses | Livraison offerte (opération de mai 2026) retirée : offre terminée | À confirmer pour la saison | Oui, après retrait | 123 (Oui) |
| Blanc pur | Roses blanches, lisianthus et eucalyptus : un bouquet blanc et vert, pensé pour les mariages. | Roses blanches, lisianthus, eucalyptus ; mariage | Remarque sur les chats retirée (conseil oral, non demandé) ; « pensé pour les mariages » déduit de l'occasion | Oui | Oui | 93 (Oui) |
| Le petit mot | Un petit bouquet rond pour dire merci, simple et à petit prix, avec des fleurs de saison. | Petit bouquet rond pour dire merci ; le moins cher | « Le moins cher de la boutique » remplacé par « simple et à petit prix » (reste vrai si les prix changent) ; « fleurs de saison » repris du texte de la page, qui l'affirme pour tous les bouquets | Oui | Oui | 89 (Oui) |
| Soleil d'automne | Tournesols, chrysanthèmes orangés et branches de baies, de septembre à novembre. | Tournesols, chrysanthèmes orangés, branches de baies ; de septembre à novembre | Aucune | Oui, mais hors saison en décembre : à signaler à la cliente | Oui | 80 (Oui) |
| Hommage | Gerbe pour les obsèques, en tons blancs et verts, livrée directement au funérarium de Blois. | Gerbe pour les obsèques, tons blancs et verts ; livraison au funérarium de Blois | Première personne retirée (« je la livre ») | À confirmer avec la cliente | Oui | 92 (Oui) |
| Bienvenue bébé | Roses et gypsophile en tons pastel pour accueillir un bébé. Livraison à la maternité possible, après accord du service. | Tons pastel, roses, gypsophile ; livraison à la maternité possible après accord du service | Aucune | À confirmer avec la cliente | Oui | 119 (Oui) |
| Pivoine poudrée | Pivoines roses, eucalyptus et gypsophile, uniquement en mai et en juin. | Pivoines roses, eucalyptus, gypsophile ; mai et juin | Aucune | Oui, mais hors saison en décembre : à signaler à la cliente | Oui | 71 (Oui) |
| Orchidée blanche | Orchidée blanche en pot avec cache-pot en zinc, à arroser une fois par semaine. | Orchidée blanche en pot, cache-pot en zinc ; un arrosage par semaine | « Tient des semaines » non repris (promesse non vérifiable) | Oui | Oui | 79 (Oui) |
| Coup de cœur | Grande composition de roses rouges et d'anémones, idéale pour la Saint-Valentin. | Grande composition de roses rouges et d'anémones ; Saint-Valentin | « Mon préféré » (opinion à la première personne) remplacé par « idéale pour » | Oui | Oui | 80 (Oui) |

Ton : descriptions à la troisième personne, mêmes tournures que les textes déjà présents sur l'accueil (« composés à la main », « producteurs de la région »), sans formule promotionnelle.

## Textes alternatifs

Chaque texte décrit l'illustration affichée (fleurs et couleurs), sans répéter le nom ni commencer par « image de ».

| Bouquet | Texte alternatif | Longueur (80 max) |
|---|---|---|
| Bouquet du marché | Bouquet du marché : fleurs orangées et blanches avec des brins de lavande violette | 82 |
| Roses anciennes | Bouquet de roses anciennes framboise et rose pâle | 49 |
| Champêtre | Bouquet champêtre de fleurs blanches et jaunes avec de la lavande | 65 |
| Douceur de maman | Bouquet de fleurs roses et dorées dans un pot vert | 50 |
| Blanc pur | Bouquet de fleurs blanches et de feuillage vert dans un pot | 59 |
| Le petit mot | Petit bouquet de fleurs jaunes et blanches dans un pot | 54 |
| Soleil d'automne | Bouquet de fleurs orangées et jaunes dans un pot vert | 53 |
| Hommage | Gerbe de fleurs blanches et de feuillage vert | 45 |
| Bienvenue bébé | Bouquet de fleurs roses et blanches en tons pastel | 50 |
| Pivoine poudrée | Bouquet de grosses fleurs roses rondes sur de longues tiges | 59 |
| Orchidée blanche | Orchidée blanche dans un pot vert | 33 |
| Coup de cœur | Roses rouges sur de longues tiges | 33 |

## Points à confirmer avec la cliente

- Livraison au funérarium de Blois (Hommage) et livraison à la maternité après accord du service (Bienvenue bébé) : formulations reprises de ses notes.
- Disponibilité saisonnière : « Soleil d'automne » (septembre à novembre) et « Pivoine poudrée » (mai et juin) sont affichés toute l'année avec leur période.
- Le fichier `data/bouquets.json`, accessible depuis le site, contient encore les notes internes de la cliente.
