// =====================================================
// ÉLAN — Main application (Vue 3, Options API, CDN)
// =====================================================
// Lesson 1: creating the app with Vue.createApp()
// Components are registered in js/components/*.js
// then the app is mounted in index.html: app.mount("#app")

const STORAGE_KEY = "elan-inventory-en-v1";

// Safe read from localStorage (may be blocked depending on the browser)
function loadInventory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    /* ignored: we start again from the initial data */
  }
  return JSON.parse(JSON.stringify(INITIAL_SHOES));
}

const app = Vue.createApp({
  data() {
    return {
      // Lesson 1: data displayed with {{ }}
      brand: "élan",
      tagline: "Walk. Differently.",
      promoCode: "ELAN25",

      // Lesson 2: attributes bound with v-bind
      heroImage: HERO_IMAGE,
      bandImage: BAND_IMAGE,

      // Catalog managed by the store
      shoes: loadInventory(),

      // Catalog filters
      categories: ["All", "Lifestyle", "Running", "Boots", "Sneakers"],
      activeCategory: "All",
      search: "",
      sortBy: "featured",

      // Cart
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

  // Lesson 7: computed properties
  computed: {
    filteredShoes() {
      const term = this.search.trim().toLowerCase();
      let list = this.shoes.filter((shoe) => {
        const okCategory =
          this.activeCategory === "All" || shoe.category === this.activeCategory;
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
    // Hero parallax: style computed from the scroll position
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

  // Save the inventory on every change
  watch: {
    shoes: {
      deep: true,
      handler(value) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
        } catch (e) {
          /* storage unavailable: carry on without saving */
        }
      }
    }
  },

  // Lesson 5: methods called by events
  methods: {
    formatPrice(value) {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(value);
    },
    setCategory(category) {
      this.activeCategory = category;
    },

    // Lesson 10: receives the event emitted by a child component
    addToCart(payload) {
      const shoe = this.shoes.find((s) => s.id === payload.id);
      if (shoe) {
        if (shoe.stock <= 0) return this.showToast("This model is out of stock.");
        shoe.stock--; // a sale updates the inventory
      }
      const key = `${payload.id}-${payload.size}-${payload.colorName || ""}`;
      const line = this.cart.find((item) => item.key === key);
      if (line) {
        line.quantity++;
      } else {
        this.cart.push({ ...payload, key, quantity: 1 });
      }
      this.showToast(`${payload.name} added to cart`);
    },
    removeFromCart(item) {
      const shoe = this.shoes.find((s) => s.id === item.id);
      if (shoe) shoe.stock += item.quantity; // put the pairs back in stock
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

    // Inventory management (events from the inventory-manager component)
    updateStock({ id, delta }) {
      const shoe = this.shoes.find((s) => s.id === id);
      if (shoe) shoe.stock = Math.max(0, shoe.stock + delta);
    },
    deleteShoe(id) {
      this.shoes = this.shoes.filter((s) => s.id !== id);
      this.showToast("Model removed from inventory");
    },
    addShoe(shoe) {
      const nextId = this.shoes.reduce((max, s) => Math.max(max, s.id), 0) + 1;
      this.shoes.unshift({ ...shoe, id: nextId });
      this.showToast(`${shoe.name} added to inventory`);
    },
    resetInventory() {
      this.shoes = JSON.parse(JSON.stringify(INITIAL_SHOES));
      this.showToast("Inventory reset");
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

// Custom directive: smooth reveal of elements on scroll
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
