// =====================================================
// Composant <add-shoe-form> — ajouter un modèle à l'inventaire
// v-model sur chaque champ + validation + $emit("shoe-added")
// =====================================================
app.component("add-shoe-form", {
  emits: ["shoe-added"],

  data() {
    return {
      name: "",
      category: "Lifestyle",
      price: null,
      stock: null,
      image: "",
      description: "",
      sizesText: "40, 41, 42, 43, 44",
      error: "",
      categories: ["Lifestyle", "Running", "Boots", "Basket"]
    };
  },

  computed: {
    sizes() {
      return this.sizesText
        .split(",")
        .map((s) => parseInt(s, 10))
        .filter((n) => !Number.isNaN(n));
    },
    preview() {
      return (
        this.image.trim() ||
        "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=900&q=80"
      );
    }
  },

  methods: {
    onSubmit() {
      if (!this.name.trim() || this.price === null || this.stock === null) {
        this.error = "Le nom, le prix et le stock sont obligatoires.";
        return;
      }
      if (this.price <= 0 || this.stock < 0) {
        this.error = "Le prix doit être positif et le stock ne peut pas être négatif.";
        return;
      }

      this.$emit("shoe-added", {
        name: this.name.trim(),
        category: this.category,
        price: this.price,
        stock: this.stock,
        image: this.preview,
        description: this.description.trim() || "Nouveau modèle de la collection.",
        sizes: this.sizes.length ? this.sizes : [40, 41, 42],
        isNew: true
      });

      this.name = "";
      this.price = null;
      this.stock = null;
      this.image = "";
      this.description = "";
      this.error = "";
    }
  },

  template:
    /*html*/
    `<form class="form add-form" @submit.prevent="onSubmit">
      <h3 class="form__title">Ajouter un modèle</h3>

      <label class="field">
        <span>Nom du modèle</span>
        <input v-model="name" type="text" placeholder="Ex. Élan Runner">
      </label>

      <div class="form__grid">
        <label class="field">
          <span>Catégorie</span>
          <select v-model="category">
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>
        <label class="field">
          <span>Prix (€)</span>
          <input v-model.number="price" type="number" min="1" placeholder="149">
        </label>
        <label class="field">
          <span>Stock</span>
          <input v-model.number="stock" type="number" min="0" placeholder="10">
        </label>
        <label class="field">
          <span>Pointures</span>
          <input v-model="sizesText" type="text">
        </label>
      </div>

      <label class="field">
        <span>URL de l'image (optionnel)</span>
        <input v-model="image" type="url" placeholder="https://…">
      </label>

      <label class="field">
        <span>Description</span>
        <textarea v-model="description" rows="2" placeholder="Matières, usage…"></textarea>
      </label>

      <div class="add-form__preview">
        <img :src="preview" alt="Aperçu du modèle">
        <div>
          <p class="card__category">{{ category }}</p>
          <p class="add-form__name">{{ name || 'Nom du modèle' }}</p>
          <p class="muted">{{ sizes.length }} pointure(s) · {{ stock || 0 }} paire(s)</p>
        </div>
      </div>

      <p v-if="error" class="form__error">{{ error }}</p>
      <button class="btn btn--dark btn--wide" type="submit">Ajouter à l'inventaire</button>
    </form>`
});
