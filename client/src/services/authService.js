import apiClient from './apiClient';

export const authService = {
    async register(data) {
        // data: { name, email, password, role }
        const response = await apiClient.post('/auth/register', data);
        // Do not store token on register (force manual login)
        return response.data.data;
    },

    async login(data) {
        // data: { email, password }
        const response = await apiClient.post('/auth/login', data);
        if (response.data.data.token) {
            localStorage.setItem('token', response.data.data.token);
        }
        return response.data.data;
    },

    async getCurrentUser() {
        // Verify token with backend
        try {
            const response = await apiClient.get('/auth/me');
            return response.data.data;
        } catch (error) {
            // Token invalid or expired
            localStorage.removeItem('token');
            throw error;
        }
    },

    logout() {
        localStorage.removeItem('token');
    },

    // For Forgot Password flow
    async sendOTP(email) {
        const response = await apiClient.post('/auth/forgot-password/otp', { email });
        return response.data;
    },

    async verifyOTP(email, otp) {
        const response = await apiClient.post('/auth/forgot-password/verify', { email, otp });
        return response.data;
    },

    async resetPassword(email, otp, newPassword) {
        const response = await apiClient.post('/auth/reset-password', { email, otp, newPassword });
        return response.data;
    }
};
