import { create } from 'zustand';
import { authService } from '../services/authService';

const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,

    login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authService.login(credentials);
            localStorage.setItem('token', response.token);
            set({ user: response.user, isAuthenticated: true, isLoading: false });
            return response.user;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Login failed', isLoading: false });
            throw error;
        }
    },

    register: async (data) => {
        set({ isLoading: true, error: null });
        try {
            await authService.register(data);
            // Do not auto-login. Just stop loading.
            set({ isLoading: false });
            return true;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Registration failed', isLoading: false });
            throw error;
        }
    },

    logout: () => {
        authService.logout();
        set({ user: null, isAuthenticated: false, error: null });
    },

    checkAuth: async () => {
        set({ isLoading: true });
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                set({ user: null, isAuthenticated: false, isLoading: false });
                return;
            }
            const user = await authService.getCurrentUser();
            set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
            localStorage.removeItem('token');
            set({ user: null, isAuthenticated: false, isLoading: false });
        }
    }
}));

export default useAuthStore;
