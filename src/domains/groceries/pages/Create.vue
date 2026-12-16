<script setup>
import GroceryForm from '../components/GroceryForm.vue';
import { addGrocery } from '../store.js';

const grocery = {name: '', price: 0, quantity: 0};

</script>
<template>
<h2>Create</h2>
<GroceryForm :grocery="grocery" @submit="(newGrocery) => addGrocery(newGrocery)" />
</template>

<style></style>