<script setup>
    import GroceriesTable from '../components/GroceriesTable.vue';
    import {getAllGroceries} from '../store.js'
    
</script>

<template>
    <h2>Overview</h2>
    <GroceriesTable :products="getAllGroceries"/>
</template>

<style></style>