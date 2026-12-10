// =====================================================
// Composant <review-form>
// Leçon 11 : formulaires et v-model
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
        this.error = "Merci de remplir tous les champs.";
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
      <h3 class="form__title">Laisser un avis</h3>

      <div class="form__grid">
        <label class="field">
          <span>Nom</span>
          <input v-model="name" type="text" placeholder="Votre prénom">
        </label>

        <label class="field">
          <span>Note</span>
          <select v-model.number="rating">
            <option :value="null" disabled>Choisir</option>
            <option v-for="n in [5, 4, 3, 2, 1]" :key="n" :value="n">{{ n }} / 5</option>
          </select>
        </label>
      </div>

      <label class="field">
        <span>Votre avis</span>
        <textarea v-model="review" rows="3" placeholder="Confort, taille, finitions…"></textarea>
      </label>

      <fieldset class="field field--inline">
        <span>Recommanderiez-vous ce modèle ?</span>
        <label class="radio"><input v-model="recommend" type="radio" value="Oui"> Oui</label>
        <label class="radio"><input v-model="recommend" type="radio" value="Non"> Non</label>
      </fieldset>

      <p v-if="error" class="form__error">{{ error }}</p>
      <button class="btn btn--dark" type="submit">Publier l'avis</button>
    </form>`
});
