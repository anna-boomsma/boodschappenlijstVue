<script setup lang="ts">

</script>

<script setup>

</script>

<template>
    <nav>
        <RouterLink :to="{name: 'groceries.create'}">Create</RouterLink>
        <RouterLink :to="{name: 'groceries.overview'}">Overview</RouterLink>
    </nav>
    <h1>Boodschappenlijst</h1>
    <main>
        <RouterView />
    </main>

</template>

<style scoped>
nav {
    display: flex;
    justify-content: center;
    gap: 12px;
    padding: 16px;
    border-bottom: 1px solid var(--border);
}

nav a {
    color: var(--text-h);
    text-decoration: none;
    padding: 6px 14px;
    border-radius: 6px;
    transition: background 0.2s;
}

nav a:hover,
nav a.router-link-active {
    background: var(--accent-bg);
    color: var(--accent);
}

main {
    padding: 0 16px;
}
</style>
