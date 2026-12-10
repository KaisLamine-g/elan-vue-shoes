// =====================================================
// Composant <product-display> — le modèle iconique
// Reprend la structure du tutoriel Vue Mastery :
// variantes de couleur, @mouseover, :style, computed, props, $emit, avis
// =====================================================
app.component("product-display", {
  props: {
    premium: { type: Boolean, required: true }
  },
  emits: ["add-to-cart"],

  data() {
    return {
      product: "Élan Icon",
      brand: "élan",
      price: 189,
      selectedVariant: 0,
      selectedSize: 42,
      details: ["Cuir italien pleine fleur", "Semelle intérieure à mémoire de forme", "Fabriquée au Portugal"],
      sizes: [38, 39, 40, 41, 42, 43, 44, 45],
      variants: FEATURED_VARIANTS,
      reviews: [
        { name: "Inès", review: "Confortable dès le premier jour, finitions parfaites.", rating: 5, recommend: "Oui" }
      ]
    };
  },

  computed: {
    title() {
      return this.brand + " " + this.product.replace("Élan ", "");
    },
    image() {
      return this.variants[this.selectedVariant].image;
    },
    colorName() {
      return this.variants[this.selectedVariant].colorName;
    },
    inStock() {
      return this.variants[this.selectedVariant].quantity > 0;
    },
    shipping() {
      return this.premium ? "Livraison offerte" : "Livraison 4,99 €";
    },
    formattedPrice() {
      return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(this.price);
    }
  },

  methods: {
    updateVariant(index) {
      this.selectedVariant = index;
    },
    addToCart() {
      const variant = this.variants[this.selectedVariant];
      if (variant.quantity <= 0) return;
      variant.quantity--;
      this.$emit("add-to-cart", {
        id: variant.id,
        name: `${this.product} — ${variant.colorName}`,
        colorName: variant.colorName,
        price: this.price,
        image: variant.image,
        size: this.selectedSize
      });
    },
    addReview(review) {
      this.reviews.push(review);
    }
  },

  template:
    /*html*/
    `<div class="product">
      <div class="product__media" v-reveal>
        <transition name="fade-swap" mode="out-in">
          <img :key="image" :src="image" :alt="product + ' ' + colorName" :class="{ 'is-out': !inStock }">
        </transition>
      </div>

      <div class="product__info" v-reveal="120">
        <p class="eyebrow">Iconique</p>
        <h2 class="product__title">{{ product }}</h2>
        <p class="product__price">{{ formattedPrice }}</p>

        <p v-if="inStock" class="stock stock--ok">Disponible — {{ colorName }}</p>
        <p v-else class="stock stock--out">Épuisé en {{ colorName }}</p>
        <p class="product__shipping">{{ shipping }}</p>

        <ul class="product__details">
          <li v-for="detail in details" :key="detail">{{ detail }}</li>
        </ul>

        <p class="label">Couleur</p>
        <div class="swatches">
          <button
            v-for="(variant, index) in variants"
            :key="variant.id"
            type="button"
            class="swatch"
            :class="{ 'swatch--active': index === selectedVariant }"
            :style="{ backgroundColor: variant.color }"
            :aria-label="variant.colorName"
            @mouseover="updateVariant(index)"
            @click="updateVariant(index)"></button>
        </div>

        <p class="label">Pointure</p>
        <ul class="sizes">
          <li v-for="size in sizes" :key="size">
            <button
              type="button"
              class="size"
              :class="{ 'size--active': selectedSize === size }"
              @click="selectedSize = size">{{ size }}</button>
          </li>
        </ul>

        <button
          type="button"
          class="btn btn--dark btn--wide"
          :class="{ 'btn--disabled': !inStock }"
          :disabled="!inStock"
          @click="addToCart">{{ inStock ? 'Ajouter au panier' : 'Indisponible' }}</button>
      </div>

      <div id="avis" class="product__reviews">
        <review-list v-if="reviews.length" :reviews="reviews"></review-list>
        <review-form @review-submitted="addReview"></review-form>
      </div>
    </div>`
});
