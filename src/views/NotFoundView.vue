<template>
  <div class="not-found">
    <h1>404 - Сторінку не знайдено</h1>

    <div v-if="authStore.isAuthenticated">
      <router-link to="/orders">Перейти до замовлень</router-link>
    </div>
    <div v-else>
      <router-link to="/auth">Перейти на сторінку входу</router-link> </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();
</script>