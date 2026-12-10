// ===============================================
// ÉLAN — Données de départ (catalogue de chaussures)
// ===============================================
// Les images viennent d'Unsplash (licence gratuite).
// On garde l'identifiant de la photo et on construit l'URL avec la taille voulue.

const IMG = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const INITIAL_SHOES = [
  {
    id: 1,
    name: "Élan One",
    category: "Lifestyle",
    price: 149,
    stock: 18,
    image: IMG("1544441892-794166f1e3be"),
    description: "Cuir pleine fleur, semelle cousue. La paire de tous les jours.",
    sizes: [39, 40, 41, 42, 43, 44, 45],
    isNew: false
  },
  {
    id: 2,
    name: "Nocturne Low",
    category: "Lifestyle",
    price: 159,
    stock: 4,
    image: IMG("1632497775897-815042a13216"),
    description: "Tout en noir, silhouette basse et épurée.",
    sizes: [40, 41, 42, 43, 44],
    isNew: true
  },
  {
    id: 3,
    name: "Velocity Run",
    category: "Running",
    price: 179,
    stock: 12,
    image: IMG("1460353581641-37baddab0fa2"),
    description: "Mousse réactive et mesh respirant pour les longues distances.",
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    isNew: true
  },
  {
    id: 4,
    name: "Shadow Huara",
    category: "Running",
    price: 139,
    stock: 0,
    image: IMG("1567069041071-bab3e18d72f0"),
    description: "Maintien du talon et confort enveloppant.",
    sizes: [40, 41, 42, 43],
    isNew: false
  },
  {
    id: 5,
    name: "Chelsea Noir",
    category: "Boots",
    price: 229,
    stock: 7,
    image: IMG("1605732440685-d0654d81aa30"),
    description: "Bottine en cuir lisse, zip latéral, finitions à la main.",
    sizes: [39, 40, 41, 42, 43, 44],
    isNew: false
  },
  {
    id: 6,
    name: "Haute Botte",
    category: "Boots",
    price: 289,
    stock: 3,
    image: IMG("1763661300203-aa3e2702f510"),
    description: "Tige haute en cuir souple. Élégance absolue.",
    sizes: [37, 38, 39, 40, 41],
    isNew: true
  },
  {
    id: 7,
    name: "Court Classic",
    category: "Basket",
    price: 119,
    stock: 25,
    image: IMG("1597350584914-55bb62285896"),
    description: "L'icône des terrains, revisitée en blanc total.",
    sizes: [38, 39, 40, 41, 42, 43, 44, 45, 46],
    isNew: false
  },
  {
    id: 8,
    name: "Aurum Edition",
    category: "Basket",
    price: 349,
    stock: 2,
    image: IMG("1686067776426-9646eb4b5796"),
    description: "Édition limitée. Finitions dorées, détails lumineux.",
    sizes: [41, 42, 43, 44],
    isNew: true
  },
  {
    id: 9,
    name: "Olive Trail",
    category: "Running",
    price: 129,
    stock: 9,
    image: IMG("1539185441755-769473a23570"),
    description: "Daim olive et semelle blanche. Ville ou sentier.",
    sizes: [40, 41, 42, 43, 44, 45],
    isNew: false
  }
];

// Produit vedette (section "Iconique") avec ses variantes de couleur
const FEATURED_VARIANTS = [
  { id: 101, color: "#f2f2f0", colorName: "Blanc Nacre", image: IMG("1600269452121-4f2416e55c28", 1400), quantity: 14 },
  { id: 102, color: "#1d1d1f", colorName: "Noir Minuit", image: IMG("1615290643080-e379930bf0cb", 1400), quantity: 6 },
  { id: 103, color: "#c0392b", colorName: "Rouge Braise", image: IMG("1658492572022-ecf972b354a0", 1400), quantity: 0 }
];

const HERO_IMAGE = IMG("1710553455489-0cda9a34f0bb", 1800);
const BAND_IMAGE = IMG("1621067799778-31a9023f4205", 2000);
