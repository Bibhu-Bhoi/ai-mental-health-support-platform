import { useEffect } from 'react';
import useChatStore from '../store/chatStore';

const useChat = () => {
    const { messages, isLoading, error, sendMessage, fetchHistory, clearChat } = useChatStore();

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    return {
        messages,
        isLoading,
        error,
        sendMessage,
        clearChat
    };
};

export default useChat;
