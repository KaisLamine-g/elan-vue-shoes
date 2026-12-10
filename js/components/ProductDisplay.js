/*
    <product-display> component
    ===========================
    This component brings together the topics of Vue Mastery "Intro to Vue 3", lessons 3 to 11:

    Lesson 3  - Attribute Binding    => :src, :alt, :href, :disabled
    Lesson 4  - Conditional Render   => v-if / v-else-if / v-else / v-show
    Lesson 5  - List Rendering       => v-for with :key (details, sizes, variants, stock)
    Lesson 6  - Event Handling       => @click, @mouseover, methods
    Lesson 7  - Class & Style Binding=> :class (object + array syntax), :style
    Lesson 8  - Computed Properties  => title, image, inStock, price, shipping, ...
    Lesson 9  - Components & Props   => app.component(), props: premium & cart
    Lesson 10 - Communicating Events => this.$emit('add-to-cart', ...)
    Lesson 11 - Forms & v-model      => <review-form> and <review-list>
*/
app.component('product-display', {
    /*
        LESSON 9 - Props:
        Props are custom attributes the PARENT uses to pass data DOWN to this component.
        We validate them with a type and say if they are required.
    */
    props: {
        premium: {
            type: Boolean,
            required: true
        },
        cart: {
            type: Array,
            required: true
        }
    },

    template:
        /*html*/
        `<section class="product-display">
            <div class="product-container">

                <!-- ============ IMAGE ============ -->
                <div class="product-image">
                    <!--
                        Lesson 3: ":src" and ":alt" are bound to computed properties.
                        Lesson 7: class binding (object syntax) -> grays out the image when out of stock.
                    -->
                    <img :src="image" :alt="title + ' - ' + colorName" :class="{ 'out-of-stock-img': !inStock }">

                    <!-- Lesson 4: v-show only toggles CSS display (the element always stays in the DOM) -->
                    <span class="sale-badge" v-show="onSale && inStock">ON SALE</span>
                </div>

                <!-- ============ INFO ============ -->
                <div class="product-info">
                    <!-- Lesson 8: "title" is a computed property (brand + product) -->
                    <h2>{{ title }}</h2>
                    <p class="color-name">{{ colorName }}</p>
                    <p>{{ description }}</p>

                    <!-- Price with a sale (computed) -->
                    <p class="price">
                        <span v-if="onSale" class="old-price">€{{ regularPrice.toFixed(2) }}</span>
                        <strong>€{{ price.toFixed(2) }}</strong>
                        <small>/ pair</small>
                    </p>

                    <!--
                        Lesson 4 - Conditional Rendering:
                        v-if / v-else-if / v-else are evaluated in order; only ONE paragraph is rendered.
                    -->
                    <p v-if="inventory > 10" class="stock in">In Stock</p>
                    <p v-else-if="inventory <= 10 && inventory > 0" class="stock low">
                        Almost sold out! Only {{ inventory }} pairs left.
                    </p>
                    <p v-else class="stock out">Out of Stock</p>

                    <!-- Lesson 9: the shipping text depends on the "premium" prop -->
                    <p>Shipping: <strong>{{ shipping }}</strong></p>

                    <!-- Lesson 9 (challenge): a child component receiving the details array as a prop -->
                    <product-details :details="details"></product-details>

                    <!-- ============ COLORWAYS (VARIANTS) ============ -->
                    <h3>Colorway</h3>
                    <div class="variant-list">
                        <!--
                            Lesson 5: v-for over an array of objects, using index to know which one is chosen.
                            Lesson 6: @mouseover previews the variant, @click selects it.
                            Lesson 7: :style binds the background color, :class marks the active circle.
                        -->
                        <button v-for="(variant, index) in variants" :key="variant.id"
                            class="color-circle" :class="{ active: index === selectedVariant }"
                            :style="{ backgroundColor: variant.color }"
                            :title="variant.colorName" :aria-label="variant.colorName"
                            @mouseover="updateVariant(index)" @click="updateVariant(index)">
                        </button>
                    </div>

                    <!-- ============ SIZES ============ -->
                    <h3>Size (EU)</h3>
                    <div class="size-list">
                        <!-- Lesson 7: array syntax for :class -->
                        <button v-for="size in sizes" :key="size" @click="selectedSize = size"
                            :class="['size-btn', size === selectedSize ? 'size-active' : '']">
                            {{ size }}
                        </button>
                    </div>

                    <!-- ============ BUTTONS ============ -->
                    <div class="buttons">
                        <!--
                            Lesson 3: :disabled is bound to a boolean.
                            Lesson 7: :class adds "disabled-button" when the button cannot be used.
                            Lesson 10: the click calls a method that EMITS an event to the parent.
                        -->
                        <button class="button" :class="{ 'disabled-button': !inStock }" :disabled="!inStock"
                            @click="addToCart">
                            Add to Cart
                        </button>
                        <button class="button button-outline" :class="{ 'disabled-button': inCartCount === 0 }"
                            :disabled="inCartCount === 0" @click="removeFromCart">
                            Remove
                        </button>
                    </div>
                    <p class="in-cart" v-if="inCartCount > 0">
                        You have {{ inCartCount }} pair(s) of the {{ colorName }} in your cart.
                    </p>

                    <!-- ============ STOCK MANAGEMENT ============ -->
                    <h3>Stock by colorway</h3>
                    <ul class="stock-table">
                        <li v-for="variant in variants" :key="variant.id">
                            <span class="dot" :style="{ backgroundColor: variant.color }"></span>
                            <span>{{ variant.colorName }}</span>
                            <strong :class="stockClass(available(variant))">{{ available(variant) }} pairs</strong>
                        </li>
                    </ul>

                    <p class="more-link">
                        Not sure about your size? Read our <a :href="sizeGuideUrl">size guide</a>.
                    </p>
                </div>
            </div>

            <!-- ============ REVIEWS (Lessons 10 & 11 - bonus) ============ -->
            <div class="reviews-area">
                <review-list v-if="reviews.length" :reviews="reviews"></review-list>
                <review-form @review-submitted="addReview"></review-form>
            </div>
        </section>`,

    data() {
        return {
            brand: 'Élan',
            product: 'Court Classic',
            description: 'A clean leather sneaker for every day, with a cushioned insole and a stitched rubber sole.',
            sizeGuideUrl: '#size-guide',
            onSale: true,
            selectedVariant: 0,
            selectedSize: 42,
            details: [
                'Full-grain leather upper',
                'Rubber cupsole, stitched by hand',
                'Made in Portugal',
                'Laces made from recycled bottles'
            ],
            sizes: [39, 40, 41, 42, 43, 44, 45],
            // Each colorway has its own id, color, image, stock quantity and price
            variants: [
                { id: 3001, colorName: 'Cloud White', color: '#f4f3ef', image: './img/shoe-white.svg', quantity: 40, price: 129 },
                { id: 3002, colorName: 'Midnight Navy', color: '#1f2a44', image: './img/shoe-navy.svg', quantity: 6, price: 135 },
                { id: 3003, colorName: 'Coral Red', color: '#ff6b4a', image: './img/shoe-coral.svg', quantity: 0, price: 139 }
            ],
            reviews: []
        }
    },

    methods: {
        // Lesson 6 - Event Handling
        updateVariant(index) {
            this.selectedVariant = index;
        },
        /*
            Lesson 10 - Communicating Events:
            The cart lives in the parent (root app), so the component cannot change it directly.
            Instead it EMITS an event, and sends the variant id as the payload.
        */
        addToCart() {
            this.$emit('add-to-cart', this.variants[this.selectedVariant].id);
        },
        removeFromCart() {
            this.$emit('remove-from-cart', this.variants[this.selectedVariant].id);
        },
        // Lesson 11: receives the review object emitted by <review-form>
        addReview(review) {
            this.reviews.push(review);
        },
        // Stock management: pairs still available = stock - pairs already in the cart
        available(variant) {
            return variant.quantity - this.cart.filter(itemId => itemId === variant.id).length;
        },
        stockClass(quantity) {
            if (quantity === 0) return 'out';
            return quantity <= 10 ? 'low' : 'in';
        }
    },

    /*
        Lesson 8 - Computed Properties:
        Calculated from other data. Vue caches the result and only recalculates it
        when one of the values it depends on changes.
        We USE them like normal properties: {{ title }} (not title()).
    */
    computed: {
        title() {
            return this.brand + ' ' + this.product;
        },
        image() {
            return this.variants[this.selectedVariant].image;
        },
        colorName() {
            return this.variants[this.selectedVariant].colorName;
        },
        inventory() {
            return this.available(this.variants[this.selectedVariant]);
        },
        inStock() {
            return this.inventory > 0;
        },
        regularPrice() {
            return this.variants[this.selectedVariant].price;
        },
        price() {
            // 15% off when the product is on sale
            return this.onSale ? this.regularPrice * 0.85 : this.regularPrice;
        },
        // Lesson 9: this computed property uses the "premium" PROP
        shipping() {
            return this.premium ? 'Free' : '€5.99';
        },
        // Uses the "cart" prop to count how many pairs of the selected colorway are in the cart
        inCartCount() {
            const id = this.variants[this.selectedVariant].id;
            return this.cart.filter(itemId => itemId === id).length;
        }
    }
});
