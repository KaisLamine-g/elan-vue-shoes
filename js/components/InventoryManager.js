// =====================================================
// Composant <inventory-manager> — gestion du stock
// Props (liste des chaussures) + événements émis vers le parent
// =====================================================
app.component("inventory-manager", {
  props: {
    shoes: { type: Array, required: true }
  },
  emits: ["update-stock", "delete-shoe"],

  data() {
    return {
      onlyLow: false
    };
  },

  computed: {
    rows() {
      return this.onlyLow ? this.shoes.filter((s) => s.stock <= 5) : this.shoes;
    }
  },

  methods: {
    status(shoe) {
      if (shoe.stock === 0) return { label: "Rupture", cls: "pill--out" };
      if (shoe.stock <= 5) return { label: "Stock faible", cls: "pill--low" };
      return { label: "En stock", cls: "pill--ok" };
    },
    price(value) {
      return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
    },
    remove(shoe) {
      if (window.confirm(`Supprimer « ${shoe.name} » de l'inventaire ?`)) {
        this.$emit("delete-shoe", shoe.id);
      }
    }
  },

  template:
    /*html*/
    `<div class="inventory">
      <div class="inventory__head">
        <h3 class="form__title">Inventaire</h3>
        <label class="toggle">
          <input type="checkbox" v-model="onlyLow">
          <span class="toggle__track"></span>
          Stock faible uniquement
        </label>
      </div>

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Modèle</th>
              <th>Catégorie</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>Statut</th>
              <th></th>
            </tr>
          </thead>
          <transition-group name="list" tag="tbody">
            <tr v-for="shoe in rows" :key="shoe.id" :class="{ 'row--out': shoe.stock === 0 }">
              <td>
                <div class="table__product">
                  <img :src="shoe.image" :alt="shoe.name">
                  <strong>{{ shoe.name }}</strong>
                </div>
              </td>
              <td>{{ shoe.category }}</td>
              <td>{{ price(shoe.price) }}</td>
              <td>
                <div class="stepper">
                  <button type="button" aria-label="Retirer une paire" @click="$emit('update-stock', { id: shoe.id, delta: -1 })">−</button>
                  <span>{{ shoe.stock }}</span>
                  <button type="button" aria-label="Ajouter une paire" @click="$emit('update-stock', { id: shoe.id, delta: 1 })">+</button>
                </div>
              </td>
              <td><span class="pill" :class="status(shoe).cls">{{ status(shoe).label }}</span></td>
              <td><button type="button" class="link-btn" @click="remove(shoe)">Supprimer</button></td>
            </tr>
          </transition-group>
        </table>
        <p v-if="rows.length === 0" class="empty">Aucun modèle à afficher.</p>
      </div>
    </div>`
});
