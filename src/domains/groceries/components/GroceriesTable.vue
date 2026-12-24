<script setup>

import {ref, computed} from 'vue';
import { removeGrocery } from '../store';

const tableNames = ref(['Product', 'Prijs', 'Hoeveelheid', 'Subtotaal', 'Edit', 'Delete'])
const props = defineProps({
    products: Array,
});

function toCurency (number){
    return (number).toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' })
}

const totalPrice = computed(() => {
    return props.products.reduce((total, product) => total + product.price * product.quantity, 0);
})

</script>

<template>
    <table id="table">
        <tr>
            <th v-for="(name, index) in tableNames" :key="index">{{name}}</th>
        </tr>
        <tr v-for="(product, index) in props.products" :key="index">
            <td>{{ product.name }}</td>
            <td class="productPrice">{{ toCurency(product.price) }}</td>
            <td><input v-model.number="product.quantity" type="number" class="productQuantity"></td>
            <td class="productTotalCost">{{ toCurency(product.price * product.quantity) }}</td>
            <td>
                <RouterLink :to="{ name: 'groceries.edit', params: { id: product.id } }">
                    Edit
                </RouterLink>
            </td>
            <td>
                <button @click="removeGrocery(product)">Delete</button>
            </td>
            
        </tr>
        <tr>
            <td colspan="3">Totaal</td>
            <td id="totalCost">{{ toCurency(totalPrice) }}</td>

        </tr>
    </table>
</template>

<style scoped>
#table {
    margin: 0 auto 32px;
    border-collapse: collapse;
    min-width: 480px;
    max-width: 100%;
}

th,
td {
    padding: 10px 16px;
    border-bottom: 1px solid var(--border);
    text-align: left;
}

th {
    color: var(--text-h);
    font-weight: 600;
}

tr:last-child td {
    border-bottom: none;
    font-weight: 600;
    color: var(--text-h);
}

.productQuantity {
    width: 60px;
    padding: 4px 6px;
    border: 1px solid var(--border);
    border-radius: 4px;
    font: inherit;
}

.productQuantity:focus {
    outline: 2px solid var(--accent-border);
}
</style>
