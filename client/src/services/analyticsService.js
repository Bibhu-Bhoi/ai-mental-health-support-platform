import apiClient from './apiClient';

export const analyticsService = {
    async getStudentAnalytics() {
        const response = await apiClient.get('/analytics/student');
        return response.data.data;
    },

    async getMoodTrends(range = 'week') {
        const response = await apiClient.get(`/analytics/mood?range=${range}`);
        return response.data.data;
    },

    async getMoodAnalytics() {
        // Combined analytics for dashboard
        // Assuming backend has this endpoint, if not I will create it.
        const response = await apiClient.get('/analytics/dashboard');
        return response.data.data;
    }
};
