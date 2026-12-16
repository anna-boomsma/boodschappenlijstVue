import { ref, computed } from "vue";

let id = 0;

// State
const groceries = ref([
  { id: id++, name: "Rijst", price: 1, quantity: 0 },
  { id: id++, name: "Broccoli", price: 0.99, quantity: 0 },
  { id: id++, name: "Koekjes", price: 1.2, quantity: 0 },
  { id: id++, name: "Noten", price: 2.99, quantity: 0 },
]);

// Getters
export const getAllGroceries = computed(() => groceries.value);
export const getGroceryById = (productId) => {
  return computed(() =>
    groceries.value.find((grocery) => grocery.id === productId),
  );
};

// Actions
export const addGrocery = (grocery) =>
  groceries.value.push({ ...grocery, id: id++ });

export const updateGrocery = (product) => {
  const index = groceries.value.findIndex(
    (grocery) => grocery.id === product.id,
  );
  groceries.value[index] = product;
};

export const removeGrocery = (grocery) => {
  groceries.value = groceries.value.filter((item) => item.id !== grocery.id);
};
