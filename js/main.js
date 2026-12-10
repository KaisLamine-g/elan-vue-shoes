// =====================================================
// ÉLAN — Application principale (Vue 3, Options API, CDN)
// =====================================================
// Leçon 1 : création de l'application avec Vue.createApp()
// Les composants sont enregistrés dans js/components/*.js
// puis l'application est montée dans index.html : app.mount("#app")

const STORAGE_KEY = "elan-inventory-v1";

// Lecture sécurisée du localStorage (peut être bloqué selon le navigateur)
function loadInventory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    /* on ignore : on repart des données de départ */
  }
  return JSON.parse(JSON.stringify(INITIAL_SHOES));
}

const app = Vue.createApp({
  data() {
    return {
      // Leçon 1 : données affichées avec {{ }}
      brand: "élan",
      tagline: "Marcher. Autrement.",
      promoCode: "ELAN25",

      // Leçon 2 : attributs liés avec v-bind
      heroImage: HERO_IMAGE,
      bandImage: BAND_IMAGE,

      // Catalogue géré par la boutique
      shoes: loadInventory(),

      // Filtres du catalogue
      categories: ["Toutes", "Lifestyle", "Running", "Boots", "Basket"],
      activeCategory: "Toutes",
      search: "",
      sortBy: "featured",

      // Panier
      cart: [],
      cartOpen: false,
      orderPlaced: false,

      // Interface
      menuOpen: false,
      scrolled: false,
      scrollY: 0,
      toast: ""
    };
  },

  // Leçon 7 : propriétés calculées
  computed: {
    filteredShoes() {
      const term = this.search.trim().toLowerCase();
      let list = this.shoes.filter((shoe) => {
        const okCategory =
          this.activeCategory === "Toutes" || shoe.category === this.activeCategory;
        const okSearch =
          !term ||
          shoe.name.toLowerCase().includes(term) ||
          shoe.category.toLowerCase().includes(term);
        return okCategory && okSearch;
      });

      if (this.sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
      if (this.sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
      if (this.sortBy === "stock") list = [...list].sort((a, b) => b.stock - a.stock);
      return list;
    },
    cartCount() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    cartTotal() {
      return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    totalPairs() {
      return this.shoes.reduce((sum, s) => sum + Number(s.stock), 0);
    },
    stockValue() {
      return this.shoes.reduce((sum, s) => sum + s.stock * s.price, 0);
    },
    outOfStockCount() {
      return this.shoes.filter((s) => s.stock === 0).length;
    },
    lowStockCount() {
      return this.shoes.filter((s) => s.stock > 0 && s.stock <= 5).length;
    },
    // Parallaxe du héros : style calculé à partir du scroll
    heroShoeStyle() {
      const y = Math.min(this.scrollY, 900);
      return {
        transform: `translate3d(0, ${y * 0.25}px, 0) rotate(${-12 + y * 0.02}deg) scale(${1 + y * 0.0003})`
      };
    },
    heroTextStyle() {
      const y = Math.min(this.scrollY, 700);
      return { opacity: Math.max(1 - y / 550, 0), transform: `translateY(${y * 0.15}px)` };
    }
  },

  // Persistance de l'inventaire à chaque modification
  watch: {
    shoes: {
      deep: true,
      handler(value) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
        } catch (e) {
          /* stockage indisponible : on continue sans sauvegarde */
        }
      }
    }
  },

  // Leçon 5 : méthodes appelées par les événements
  methods: {
    formatPrice(value) {
      return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
    },
    setCategory(category) {
      this.activeCategory = category;
    },

    // Leçon 10 : reçoit l'événement émis par un composant enfant
    addToCart(payload) {
      const shoe = this.shoes.find((s) => s.id === payload.id);
      if (shoe) {
        if (shoe.stock <= 0) return this.showToast("Ce modèle est en rupture de stock.");
        shoe.stock--; // la vente met à jour l'inventaire
      }
      const key = `${payload.id}-${payload.size}-${payload.colorName || ""}`;
      const line = this.cart.find((item) => item.key === key);
      if (line) {
        line.quantity++;
      } else {
        this.cart.push({ ...payload, key, quantity: 1 });
      }
      this.showToast(`${payload.name} ajoutée au panier`);
    },
    removeFromCart(item) {
      const shoe = this.shoes.find((s) => s.id === item.id);
      if (shoe) shoe.stock += item.quantity; // on remet les paires en stock
      this.cart = this.cart.filter((line) => line.key !== item.key);
    },
    checkout() {
      this.cart = [];
      this.orderPlaced = true;
      setTimeout(() => {
        this.orderPlaced = false;
        this.cartOpen = false;
      }, 2600);
    },

    // Gestion de l'inventaire (événements du composant inventory-manager)
    updateStock({ id, delta }) {
      const shoe = this.shoes.find((s) => s.id === id);
      if (shoe) shoe.stock = Math.max(0, shoe.stock + delta);
    },
    deleteShoe(id) {
      this.shoes = this.shoes.filter((s) => s.id !== id);
      this.showToast("Modèle supprimé de l'inventaire");
    },
    addShoe(shoe) {
      const nextId = this.shoes.reduce((max, s) => Math.max(max, s.id), 0) + 1;
      this.shoes.unshift({ ...shoe, id: nextId });
      this.showToast(`${shoe.name} ajoutée à l'inventaire`);
    },
    resetInventory() {
      this.shoes = JSON.parse(JSON.stringify(INITIAL_SHOES));
      this.showToast("Inventaire réinitialisé");
    },

    showToast(message) {
      this.toast = message;
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => (this.toast = ""), 2400);
    },
    onScroll() {
      this.scrollY = window.scrollY;
      this.scrolled = window.scrollY > 40;
    },
    scrollTo(id) {
      this.menuOpen = false;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  },

  mounted() {
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.onScroll();
  },
  unmounted() {
    window.removeEventListener("scroll", this.onScroll);
  }
});

// Directive personnalisée : apparition fluide des éléments au scroll
app.directive("reveal", {
  mounted(el, binding) {
    el.classList.add("reveal");
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
  }
});
