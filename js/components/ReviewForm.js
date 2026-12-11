// =====================================================
// <review-form> component
// Lesson 11: forms and v-model
// =====================================================
app.component("review-form", {
  emits: ["review-submitted"],

  data() {
    return {
      name: "",
      review: "",
      rating: null,
      recommend: null,
      error: ""
    };
  },

  methods: {
    onSubmit() {
      if (this.name === "" || this.review === "" || this.rating === null || this.recommend === null) {
        this.error = "Please fill in all fields.";
        return;
      }

      const productReview = {
        name: this.name,
        review: this.review,
        rating: this.rating,
        recommend: this.recommend
      };
      this.$emit("review-submitted", productReview);

      this.name = "";
      this.review = "";
      this.rating = null;
      this.recommend = null;
      this.error = "";
    }
  },

  template:
    /*html*/
    `<form class="form review-form" @submit.prevent="onSubmit">
      <h3 class="form__title">Leave a review</h3>

      <div class="form__grid">
        <label class="field">
          <span>Name</span>
          <input v-model="name" type="text" placeholder="Your first name">
        </label>

        <label class="field">
          <span>Rating</span>
          <select v-model.number="rating">
            <option :value="null" disabled>Choose</option>
            <option v-for="n in [5, 4, 3, 2, 1]" :key="n" :value="n">{{ n }} / 5</option>
          </select>
        </label>
      </div>

      <label class="field">
        <span>Your review</span>
        <textarea v-model="review" rows="3" placeholder="Comfort, fit, finish…"></textarea>
      </label>

      <fieldset class="field field--inline">
        <span>Would you recommend this model?</span>
        <label class="radio"><input v-model="recommend" type="radio" value="Yes"> Yes</label>
        <label class="radio"><input v-model="recommend" type="radio" value="No"> No</label>
      </fieldset>

      <p v-if="error" class="form__error">{{ error }}</p>
      <button class="btn btn--dark" type="submit">Post review</button>
    </form>`
});
