/*
    LESSON 9 - Components & Props (coding challenge)
    ************************************************
    A small component that only displays a list.
    The list is RECEIVED from the parent through the "details" prop:
        <product-details :details="details"></product-details>
*/
app.component('product-details', {
    props: {
        details: {
            type: Array,
            required: true
        }
    },
    template:
        /*html*/
        `<ul class="details-list">
            <li v-for="(detail, index) in details" :key="index">{{ detail }}</li>
        </ul>`
});
