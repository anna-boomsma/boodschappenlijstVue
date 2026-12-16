<script setup>
import { ref } from 'vue';

const props = defineProps({
   grocery: Object
})

const copyGrocery = ref({...props.grocery})
const emit = defineEmits(['submit'])

function handleSubmit() {
  emit('submit', {...copyGrocery.value});
  copyGrocery.value = {};
}
    
</script>

<template>
    <h2>Grocery form</h2>
    
    <form @submit.prevent="handleSubmit">
        <label>
            Product
            <input v-model="copyGrocery.name" type="text" />
        </label>

        <label>
            Prijs
            <input v-model.number="copyGrocery.price" type="number" step="0.01" />
        </label>

        <label>
            Hoeveelheid
            <input v-model.number="copyGrocery.quantity" type="number" />
        </label>

        <button type="submit">Opslaan</button>
    </form>

</template>

<style scoped>
form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 360px;
    max-width: 100%;
    margin: 16px auto 32px;
    padding: 24px;
    border: 1px solid var(--border);
    border-radius: 12px;
    box-shadow: var(--shadow);
    text-align: left;
    box-sizing: border-box;
}

label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 15px;
    font-weight: 500;
    color: var(--text-h);
}

input {
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text-h);
    font: inherit;
    font-weight: 400;
    transition: border-color 0.2s;
}

input:focus {
    outline: 2px solid var(--accent-border);
    border-color: var(--accent);
}

button {
    margin-top: 8px;
    padding: 10px 16px;
    border: none;
    border-radius: 6px;
    background: var(--accent);
    color: #fff;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s;
}

button:hover {
    opacity: 0.9;
}

button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}
</style>