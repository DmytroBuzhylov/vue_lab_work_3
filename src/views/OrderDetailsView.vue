<template>
  <div>
    <h2>Деталі замовлення #{{ route.params.id }}</h2>
    <p>Тут буде інформація про замовлення...</p>
    <router-link to="/orders">Назад до списку</router-link>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
const route = useRoute();
</script>