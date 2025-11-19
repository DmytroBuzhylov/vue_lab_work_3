import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User } from '@/types';
import { useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
    const router = useRouter();

    const token = ref<string | null>(localStorage.getItem('token') || null);
    const user = ref<User | null>(null);

    const isAuthenticated = computed(() => !!token.value);

    function login(loginInput: string, passwordInput: string) {
        if (loginInput === 'admin' && passwordInput === '12345') {
            const newToken = 'mock-jwt-token-' + Date.now();
            token.value = newToken;
            user.value = { username: loginInput, name: 'Admin User' };

            localStorage.setItem('token', newToken);

            router.push('/orders');
        } else {
            alert('Невірний логін або пароль (спробуйте admin / 12345)');
        }
    }

    function logout() {
        token.value = null;
        user.value = null;
        localStorage.removeItem('token');
        router.push('/auth');
    }

    return { token, user, isAuthenticated, login, logout };
});