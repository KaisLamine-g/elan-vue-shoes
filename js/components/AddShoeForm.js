// =====================================================
// <add-shoe-form> component — add a model to the inventory
// v-model on each field + validation + $emit("shoe-added")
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
      categories: ["Lifestyle", "Running", "Boots", "Sneakers"]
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
        this.error = "Name, price and stock are required.";
        return;
      }
      if (this.price <= 0 || this.stock < 0) {
        this.error = "Price must be positive and stock cannot be negative.";
        return;
      }

      this.$emit("shoe-added", {
        name: this.name.trim(),
        category: this.category,
        price: this.price,
        stock: this.stock,
        image: this.preview,
        description: this.description.trim() || "New model in the collection.",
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
      <h3 class="form__title">Add a model</h3>

      <label class="field">
        <span>Model name</span>
        <input v-model="name" type="text" placeholder="E.g. Élan Runner">
      </label>

      <div class="form__grid">
        <label class="field">
          <span>Category</span>
          <select v-model="category">
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>
        <label class="field">
          <span>Price (€)</span>
          <input v-model.number="price" type="number" min="1" placeholder="149">
        </label>
        <label class="field">
          <span>Stock</span>
          <input v-model.number="stock" type="number" min="0" placeholder="10">
        </label>
        <label class="field">
          <span>Sizes</span>
          <input v-model="sizesText" type="text">
        </label>
      </div>

      <label class="field">
        <span>Image URL (optional)</span>
        <input v-model="image" type="url" placeholder="https://…">
      </label>

      <label class="field">
        <span>Description</span>
        <textarea v-model="description" rows="2" placeholder="Materials, use…"></textarea>
      </label>

      <div class="add-form__preview">
        <img :src="preview" alt="Model preview">
        <div>
          <p class="card__category">{{ category }}</p>
          <p class="add-form__name">{{ name || 'Model name' }}</p>
          <p class="muted">{{ sizes.length }} size(s) · {{ stock || 0 }} pair(s)</p>
        </div>
      </div>

      <p v-if="error" class="form__error">{{ error }}</p>
      <button class="btn btn--dark btn--wide" type="submit">Add to inventory</button>
    </form>`
});
