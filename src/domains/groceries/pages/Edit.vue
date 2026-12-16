<script setup >
    import { useRoute, useRouter } from 'vue-router';
    import  {getGroceryById , updateGrocery} from '../store';
    import GroceryForm from '../components/GroceryForm.vue';

    const route = useRoute();
    const groceryId = Number(route.params.id);
    const product = getGroceryById(groceryId);



</script>
<template>
    <h1>Edit</h1>
    <GroceryForm :grocery="product" @submit="(changedGrocery) => updateGrocery(changedGrocery)" />
</template>

<style></style>