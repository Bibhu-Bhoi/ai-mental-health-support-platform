import apiClient from './apiClient';

export const chatService = {
    async getHistory() {
        const response = await apiClient.get('/chat/history');
        return response.data;
    },

    async sendMessage(message) {
        const response = await apiClient.post('/chat/send', { message });
        return response.data;
    },

    async getSessions() {
        const response = await apiClient.get('/chat/sessions');
        return response.data;
    },

    async sendAIMessage(message, history = []) {
        const response = await apiClient.post('/ai/chat', { message, history });
        return response.data;
    }
};
