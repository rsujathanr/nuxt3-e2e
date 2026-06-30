<template>
  <main class="home">
    <h1 class="home__heading">Welcome to nuxt3-e2e</h1>
    <p v-if="greeting" class="home__greeting">{{ greeting }}</p>
    <p v-else class="home__greeting home__greeting--loading">Loading greeting…</p>
    <NuxtLink to="/register" class="home__link">Go to registration →</NuxtLink>
  </main>
</template>

<script setup lang="ts">
const { data } = await useFetch<{ message: string }>('/api/hello')
const greeting = computed(() => data.value?.message ?? '')
</script>

<style scoped>
.home {
  max-width: 600px;
  margin: 80px auto;
  padding: 0 24px;
  font-family: system-ui, sans-serif;
  color: #111827;
}

.home__heading {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
}

.home__greeting {
  font-size: 16px;
  color: #374151;
  margin-bottom: 32px;
}

.home__greeting--loading {
  color: #9ca3af;
}

.home__link {
  display: inline-block;
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  font-size: 15px;
}

.home__link:hover {
  text-decoration: underline;
}
</style>
