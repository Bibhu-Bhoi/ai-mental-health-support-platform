import apiClient from './apiClient';

export const alertsService = {
    async getAlerts() {
        const response = await apiClient.get('/alerts');
        return response.data;
    },

    async resolveAlert(id) {
        const response = await apiClient.post(`/alerts/${id}/resolve`);
        return response.data;
    },

    async getCriticalCases() {
        const response = await apiClient.get('/alerts/critical');
        return response.data;
    }
};
