import apiClient from './apiClient';

export const journalService = {
    async getAllEntries() {
        const response = await apiClient.get('/journal');
        return response.data.data;
    },

    async createEntry(data) {
        const response = await apiClient.post('/journal', data);
        return response.data.data;
    },

    async updateEntry(id, data) {
        const response = await apiClient.put(`/journal/${id}`, data);
        return response.data.data;
    },

    async deleteEntry(id) {
        const response = await apiClient.delete(`/journal/${id}`);
        return response.data;
    }
};
