/*
    Élan Footwear - main.js
    =======================
    LESSON 2 - Creating the Vue App
    *******************************
    Vue.createApp() receives an "options object" (Options API):
        data()    => the reactive data of the ROOT app
        methods   => functions we can call from the template
        computed  => values calculated from the data (Lesson 8)

    IMPORTANT: we only CREATE the app here.
    The components (js/components/*.js) are registered on "app" afterwards,
    and the app is mounted at the very end of index.html: app.mount('#app')
*/

const app = Vue.createApp({
    data() {
        return {
            brand: 'Élan Footwear',
            logo: './img/logo.svg',
            heroShoe: './img/shoe-coral.svg',

            // Is the visitor an "Élan Club" member? Passed to <product-display> as a PROP (Lesson 9)
            premium: false,

            // Lesson 10: the cart is an ARRAY of variant ids (not just a number),
            // so we know WHICH colorway was added.
            cart: [],
            cartBump: false,

            // Responsive navigation (mobile menu open/closed)
            menuOpen: false,
            navLinks: [
                { text: 'Home', href: '#home' },
                { text: 'Shop', href: '#shop' },
                { text: 'About', href: '#about' },
                { text: 'Size Guide', href: '#size-guide' },
                { text: 'Contact', href: '#contact' }
            ],

            reasons: [
                { title: 'Comfortable:', text: 'A cushioned insole and a soft leather lining, from the very first day.' },
                { title: 'Fair:', text: 'Made in a family workshop in Portugal that pays fair wages.' },
                { title: 'Durable:', text: 'A stitched rubber sole that can be replaced, so your pair lasts for years.' }
            ],

            sizeSteps: [
                'Stand on a sheet of paper and trace around your foot.',
                'Measure from the heel to the longest toe, in centimetres.',
                'Add 0.5 cm for comfort, then find your size in our chart.',
                'Between two sizes? Choose the bigger one.'
            ]
        }
    }, // end data()

    methods: {
        /*
            LESSON 10 - Communicating Events:
            The child component does: this.$emit('add-to-cart', id)
            index.html listens with:  @add-to-cart="updateCart"
            So "id" arrives here as the parameter.
        */
        updateCart(id) {
            this.cart.push(id);
            this.bumpCart();
        },
        removeFromCart(id) {
            // remove only ONE item of this variant (the last one added)
            const index = this.cart.lastIndexOf(id);
            if (index > -1) {
                this.cart.splice(index, 1);
                this.bumpCart();
            }
        },
        // a tiny animation on the cart badge (class binding in index.html)
        bumpCart() {
            this.cartBump = true;
            setTimeout(() => { this.cartBump = false; }, 300);
        }
    }, // end methods

    computed: {
        // LESSON 8 - Computed Properties: used in the footer
        year() {
            return new Date().getFullYear();
        }
    }
}); // end Vue.createApp()
