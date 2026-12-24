<script setup >
    import { useRoute, useRouter } from 'vue-router';
    import  {getGroceryById , updateGrocery} from '../store';
    import GroceryForm from '../components/GroceryForm.vue';

    const route = useRoute();
    const router = useRouter();
    const groceryId = Number(route.params.id);
    const product = getGroceryById(groceryId);

function handleSubmit(changedGrocery){
    updateGrocery(changedGrocery);
    router.push({ name: 'groceries.overview' })
}

</script>
<template>
    <h1>Edit</h1>
    <GroceryForm :grocery="product" @submit="handleSubmit" />
</template>

<style></style>