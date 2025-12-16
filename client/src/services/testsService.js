import apiClient from './apiClient';

export const testsService = {
    async submitTestResult(type, score, answers) {
        const response = await apiClient.post('/tests/submit', { type, score, answers });
        return response.data;
    },

    async getTestHistory() {
        const response = await apiClient.get('/tests/history');
        return response.data;
    }
};
