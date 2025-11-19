<template>
  <div class="orders">
    <h2>Список Замовлень</h2>
    <button @click="authStore.logout">Вийти</button>

    <div v-if="route.query.error" class="error">
      Помилка: {{ route.query.error }}
    </div>

    <ul>
      <li v-for="order in orders" :key="order.id">
        Замовлення #{{ order.id }} - {{ order.customer }}
        <router-link :to="`/order/${order.id}`">Переглянути</router-link>
      </li>
    </ul>

    <div style="margin-top: 20px; border-top: 1px solid #ccc;">
      <p>Тест валідації:</p>
      <router-link to="/order/50">Bad ID (50)</router-link> |
      <router-link to="/order/abc">Bad ID (abc)</router-link> |
      <router-link to="/order/105">Good ID (105)</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRoute } from 'vue-router';
import type { Order } from '@/types';

const authStore = useAuthStore();
const route = useRoute();

const orders = ref<Order[]>([
  { id: 101, customer: 'Сільпо', total: 5000, status: 'New' },
  { id: 102, customer: 'АТБ', total: 3200, status: 'Processing' },
  { id: 105, customer: 'Rozetka', total: 15000, status: 'Shipped' },
]);
</script>

<style>
.error { color: red; font-weight: bold; margin-bottom: 10px; }
</style>