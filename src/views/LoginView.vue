<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="title">Вхід у систему</h2>
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="input-group">
          <label for="username">Логін</label>
          <input
              id="username"
              v-model="username"
              placeholder="Введіть логін (admin)"
              class="input-field"
          />
        </div>

        <div class="input-group">
          <label for="password">Пароль</label>
          <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Введіть пароль (12345)"
              class="input-field"
          />
        </div>

        <button type="submit" class="login-btn">Увійти</button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const username = ref('');
const password = ref('');
const authStore = useAuthStore();

const handleLogin = () => {
  authStore.login(username.value, password.value);
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f3f4f6;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.login-card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.title {
  margin-bottom: 1.5rem;
  color: #333;
  font-size: 1.8rem;
}

.input-group {
  margin-bottom: 1.2rem;
  text-align: left;
}

.input-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #666;
  font-weight: 600;
}

.input-field {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.input-field:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.2);
}

.login-btn {
  width: 100%;
  padding: 0.9rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-weight: bold;
  margin-top: 1rem;
}

.login-btn:hover {
  background-color: #3aa876;
}
</style>