/*
    LESSON 11 - Forms & v-model (bonus lesson)
    ******************************************
    v-model creates TWO-WAY binding between a form field and a data property:
    typing in the field updates the data, and changing the data updates the field.

    v-model.number => converts the selected value to a Number
    @submit.prevent => listens for the submit event AND calls event.preventDefault()
                       (so the page does not reload)
*/
app.component('review-form', {
    template:
        /*html*/
        `<form class="review-form" @submit.prevent="onSubmit">
            <h3>Leave a review</h3>

            <label for="name">Name:</label>
            <input id="name" v-model.trim="name" placeholder="Your name">

            <label for="review">Review:</label>
            <textarea id="review" v-model.trim="review" rows="3" placeholder="How do they fit?"></textarea>

            <label for="rating">Rating:</label>
            <select id="rating" v-model.number="rating">
                <option :value="null" disabled>Choose a rating</option>
                <option v-for="n in [5, 4, 3, 2, 1]" :key="n" :value="n">{{ n }} &#9733;</option>
            </select>

            <label for="recommend">Would you recommend these shoes?</label>
            <select id="recommend" v-model="recommend">
                <option :value="null" disabled>Choose an answer</option>
                <option>Yes</option>
                <option>No</option>
            </select>

            <!-- simple validation message -->
            <p class="form-error" v-if="error">{{ error }}</p>

            <input class="button" type="submit" value="Submit review">
        </form>`,

    data() {
        return {
            name: '',
            review: '',
            rating: null,
            recommend: null,
            error: ''
        }
    },

    methods: {
        onSubmit() {
            if (this.name === '' || this.review === '' || this.rating === null || this.recommend === null) {
                this.error = 'Please fill in all the fields.';
                return;
            }
            this.error = '';

            const productReview = {
                name: this.name,
                review: this.review,
                rating: this.rating,
                recommend: this.recommend
            };
            // Lesson 10: send the review UP to the parent (<product-display>)
            this.$emit('review-submitted', productReview);

            // reset the form
            this.name = '';
            this.review = '';
            this.rating = null;
            this.recommend = null;
        }
    }
});
