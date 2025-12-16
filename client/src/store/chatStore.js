import { create } from 'zustand';
import { chatService } from '../services/chatService';

const useChatStore = create((set, get) => ({
    messages: [],
    isLoading: false,
    error: null,
    activeSessionId: null,

    fetchHistory: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await chatService.getHistory();
            // Assuming response is an array of messages or has a messages field
            set({ messages: response.messages || response, isLoading: false });
        } catch (error) {
            set({ error: 'Failed to load chat history', isLoading: false });
        }
    },

    sendMessage: async (content) => {
        // Optimistic update
        const previousMessages = get().messages;
        const optimisticMessage = {
            id: Date.now(),
            role: 'user',
            content,
            created_at: new Date().toISOString()
        };

        set({ messages: [...previousMessages, optimisticMessage] });

        try {
            const response = await chatService.sendMessage(content);
            // Replace optimistic message or just append AI response? 
            // Usually backend returns the AI response.
            // Let's assume response.data is the AI message object or the updated thread.
            // For simplicity, we'll append the AI response handling.
            set((state) => ({
                messages: [...state.messages, response.message || response]
            }));
        } catch (error) {
            // Revert on failure
            set({ messages: previousMessages, error: 'Failed to send message' });
        }
    },

    clearChat: () => {
        set({ messages: [] });
    }
}));

export default useChatStore;
