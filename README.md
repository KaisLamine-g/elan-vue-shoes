# élan — Boutique et gestion de chaussures (Vue.js)

Site web front-end réalisé en **HTML, CSS, JavaScript et Vue 3** (CDN, Options API).
Thème : une maison de chaussures haut de gamme, avec un catalogue, un modèle iconique,
des avis clients et un **espace de gestion du stock**.

Design minimaliste inspiré d'Apple : grands espaces blancs, typographie Inter,
héros sombre et immersif, apparitions fluides au scroll, transitions Vue.

## Lancer le projet

Aucune installation n'est nécessaire.

1. Cloner le dépôt : `git clone https://github.com/KaisLamine-g/elan-vue-shoes.git`
2. Ouvrir le dossier dans VS Code
3. Ouvrir `index.html` avec l'extension **Live Server** (clic droit → *Open with Live Server*),
   ou simplement double-cliquer sur `index.html`

Une connexion Internet est nécessaire (Vue, la police Inter et les photos sont chargées en ligne).

## Structure

```
index.html                      → page unique + template Vue
css/style.css                   → design, animations, responsive (media queries)
js/data.js                      → données de départ (catalogue, variantes, images)
js/main.js                      → Vue.createApp(), data, computed, methods, directive v-reveal
js/components/
  ShoeCard.js                   → carte produit du catalogue
  ProductDisplay.js             → modèle iconique (variantes, pointures, avis)
  ReviewList.js                 → liste des avis
  ReviewForm.js                 → formulaire d'avis (v-model)
  InventoryManager.js           → tableau de gestion du stock
  AddShoeForm.js                → formulaire d'ajout d'un modèle
```

## Fonctionnalités

- **Catalogue** filtrable par catégorie, recherche, tri (prix, stock)
- **Statut de stock** en temps réel : en stock / stock faible / rupture
- **Panier** en tiroir : ajout, retrait, total, livraison offerte dès 100 €, commande
- **Modèle iconique** : variantes de couleur au survol, choix de pointure, avis clients
- **Espace gestion** : indicateurs (paires, valeur du stock, stock faible, ruptures),
  +/− sur le stock, suppression, ajout d'un nouveau modèle avec aperçu,
  sauvegarde automatique dans le navigateur (localStorage)
- **Responsive** : desktop, tablette, mobile (menu burger)

## Leçons Vue Mastery couvertes (Intro to Vue 3)

| Leçon | Notion | Où dans le projet |
|---|---|---|
| 1–2 | Créer l'application, afficher des données `{{ }}` | `main.js` (`Vue.createApp`, `data()`), `index.html` (`brand`, `tagline`, `promoCode`) |
| 3 | Liaison d'attributs `v-bind` / `:` | `:src`, `:alt`, `:style`, `:key` (héros, cartes, images du panier) |
| 4 | Affichage conditionnel `v-if`, `v-else-if`, `v-else`, `v-show` | statuts de stock (`ShoeCard.js`), panier vide, menu mobile (`v-show`) |
| 5 | Listes `v-for` | catégories, chaussures, pointures, variantes, avis, lignes du panier |
| 6 | Événements `@click`, `@mouseover`, `@submit.prevent` | ajout au panier, filtres, survol des couleurs, formulaires |
| 7 | Classes et styles dynamiques `:class`, `:style` | `chip--active`, `size--active`, `btn--disabled`, pastilles de couleur, parallaxe |
| 8 | Propriétés calculées `computed` | `filteredShoes`, `cartTotal`, `stockValue`, `inStock`, `title`, `shipping` |
| 9 | Composants et `props` | `shoe-card`, `product-display` (`premium`), `review-list`, `inventory-manager` |
| 10 | Communication par événements `$emit` | `add-to-cart`, `review-submitted`, `update-stock`, `delete-shoe`, `shoe-added` |
| 11 | Formulaires et `v-model` | `ReviewForm.js`, `AddShoeForm.js`, recherche, tri, filtre « stock faible » |

Bonus : `watch` (sauvegarde), cycle de vie (`mounted`/`unmounted`), directive personnalisée
`v-reveal` (IntersectionObserver), `<transition>` et `<transition-group>`.

## Pour l'équipe

Chaque membre doit avoir le projet sur son propre compte GitHub :
ouvrir ce dépôt → bouton **Fork** (ou cloner puis pousser sur son compte).

## Crédits

Photos : [Unsplash](https://unsplash.com) (licence Unsplash). Police : Inter (Google Fonts).
Projet pédagogique basé sur le tutoriel Vue Mastery et
[vue.js-basic-app](https://github.com/anmarjarjees/vue.js-basic-app).
