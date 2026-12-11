// =====================================================
// <shoe-card> component
// Lesson 9: component + props
// Lesson 10: communicating with the parent ($emit)
// =====================================================
app.component("shoe-card", {
  props: {
    shoe: { type: Object, required: true }
  },
  emits: ["add-to-cart"],

  data() {
    return {
      selectedSize: null
    };
  },

  computed: {
    inStock() {
      return this.shoe.stock > 0;
    },
    lowStock() {
      return this.shoe.stock > 0 && this.shoe.stock <= 5;
    },
    price() {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(this.shoe.price);
    }
  },

  methods: {
    selectSize(size) {
      this.selectedSize = this.selectedSize === size ? null : size;
    },
    addToCart() {
      if (!this.inStock) return;
      this.$emit("add-to-cart", {
        id: this.shoe.id,
        name: this.shoe.name,
        price: this.shoe.price,
        image: this.shoe.image,
        size: this.selectedSize || this.shoe.sizes[0]
      });
    }
  },

  template:
    /*html*/
    `<article class="card" :class="{ 'card--soldout': !inStock }">
      <div class="card__media">
        <img :src="shoe.image" :alt="shoe.name" loading="lazy">
        <span v-if="shoe.isNew" class="card__badge">New</span>
      </div>

      <div class="card__body">
        <p class="card__category">{{ shoe.category }}</p>
        <h3 class="card__title">{{ shoe.name }}</h3>
        <p class="card__desc">{{ shoe.description }}</p>

        <ul class="sizes sizes--small">
          <li v-for="size in shoe.sizes" :key="size">
            <button
              type="button"
              class="size"
              :class="{ 'size--active': selectedSize === size }"
              @click="selectSize(size)">{{ size }}</button>
          </li>
        </ul>

        <div class="card__footer">
          <div>
            <p class="card__price">{{ price }}</p>
            <p v-if="!inStock" class="stock stock--out">Out of stock</p>
            <p v-else-if="lowStock" class="stock stock--low">Only {{ shoe.stock }} pairs left</p>
            <p v-else class="stock stock--ok">In stock</p>
          </div>
          <button
            type="button"
            class="btn btn--dark btn--small"
            :class="{ 'btn--disabled': !inStock }"
            :disabled="!inStock"
            @click="addToCart">Add</button>
        </div>
      </div>
    </article>`
});
