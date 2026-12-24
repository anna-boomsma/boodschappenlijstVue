<script setup>
import GroceryForm from '../components/GroceryForm.vue';
import { addGrocery } from '../store.js';
import { useRouter } from 'vue-router';

const grocery = {name: '', price: 0, quantity: 0};
const router = useRouter();

function handleSubmit(newGrocery){
    addGrocery(newGrocery);
    router.push({ name: 'groceries.overview' })
}

</script>
<template>
<h2>Create</h2>
<GroceryForm :grocery="grocery" @submit="handleSubmit" />
</template>

<style></style>