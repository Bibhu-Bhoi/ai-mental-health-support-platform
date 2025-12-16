import apiClient from './apiClient';

export const adminService = {
    async getUsers() {
        const response = await apiClient.get('/admin/users');
        return response.data.data;
    },

    async getContent() {
        const response = await apiClient.get('/admin/content');
        return response.data.data;
    }
};
