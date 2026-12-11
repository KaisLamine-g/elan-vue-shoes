// =====================================================
// <review-list> component — displays the reviews received as props
// =====================================================
app.component("review-list", {
  props: {
    reviews: { type: Array, required: true }
  },

  template:
    /*html*/
    `<div class="reviews">
      <h3 class="form__title">Customer reviews <span class="muted">({{ reviews.length }})</span></h3>
      <transition-group name="list" tag="ul" class="reviews__list">
        <li v-for="(review, index) in reviews" :key="review.name + index" class="review">
          <p class="review__stars" :aria-label="review.rating + ' out of 5'">
            <span v-for="n in 5" :key="n" :class="{ 'star--off': n > review.rating }">★</span>
          </p>
          <p class="review__text">“{{ review.review }}”</p>
          <p class="review__meta">{{ review.name }} · Recommends: {{ review.recommend }}</p>
        </li>
      </transition-group>
    </div>`
});
