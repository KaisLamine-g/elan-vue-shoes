/*
    LESSON 11 - Displaying the reviews (bonus lesson)
    Receives the reviews array as a PROP and renders it with v-for.
*/
app.component('review-list', {
    props: {
        reviews: {
            type: Array,
            required: true
        }
    },
    template:
        /*html*/
        `<div class="review-list">
            <h3>Reviews ({{ reviews.length }})</h3>
            <ul>
                <li v-for="(review, index) in reviews" :key="index">
                    <p class="review-head">
                        <strong>{{ review.name }}</strong>
                        <span class="stars" :aria-label="review.rating + ' out of 5'">{{ stars(review.rating) }}</span>
                    </p>
                    <p>"{{ review.review }}"</p>
                    <p class="small">Recommends it: {{ review.recommend }}</p>
                </li>
            </ul>
        </div>`,
    methods: {
        stars(rating) {
            return '★'.repeat(rating) + '☆'.repeat(5 - rating);
        }
    }
});
