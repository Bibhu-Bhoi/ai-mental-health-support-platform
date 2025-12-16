import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User as UserIcon } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator'; // reusing existing
import { chatService } from '../../services/chatService';

const ChatWindow = ({ conversationId }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        if (conversationId) {
            // If it's a real backend conversation (not just 'ai'), load history
            // For now, if we assume 'ai' is a special ephemeral session or persisted differently
            // We can check if conversationId === 'ai'
            if (conversationId === 'ai') {
                setMessages([
                    {
                        id: 'welcome',
                        sender: 'ai',
                        text: "Hello! I'm your AI Mental Health Assistant. How are you feeling today?",
                        timestamp: new Date().toISOString()
                    }
                ]);
            } else {
                // Load from P2P history if needed
                // chatService.getHistory(conversationId).then(...)
            }
        }
    }, [conversationId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = {
            id: Date.now(),
            sender: 'me',
            text: input,
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            if (conversationId === 'ai') {
                // Prepare history for context-aware AI
                const history = messages.map(m => ({
                    role: m.sender === 'me' ? 'user' : 'model',
                    parts: [m.text]
                }));

                const response = await chatService.sendAIMessage(userMsg.text, history);

                const aiMsg = {
                    id: Date.now() + 1,
                    sender: 'ai',
                    text: response.data.reply, // Access nested data property
                    timestamp: new Date().toISOString()
                };
                setMessages(prev => [...prev, aiMsg]);
            } else {
                // P2P send
                // await chatService.sendMessage(...)
            }
        } catch (error) {
            console.error("Failed to send message", error);
            // Optionally add error message bubbling
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-900/50">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-3 max-w-[80%] ${msg.sender === 'me' ? 'flex-row-reverse' : 'flex-row'}`}>

                            {/* Avatar */}
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'me' ? 'bg-emerald-600' : 'bg-indigo-600'
                                }`}>
                                {msg.sender === 'me' ? <UserIcon size={16} /> : <Bot size={16} />}
                            </div>

                            {/* Bubble */}
                            <div className={`p-3 rounded-2xl ${msg.sender === 'me'
                                ? 'bg-emerald-600 text-white rounded-tr-none'
                                : 'bg-slate-700 text-slate-100 rounded-tl-none'
                                }`}>
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                <span className="text-[10px] opacity-50 block mt-1">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-slate-800 rounded-2xl rounded-bl-none px-4 py-3 border border-slate-700/50 flex items-center gap-2">
                            <Bot size={16} className="text-indigo-400" />
                            <TypingIndicator />
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 bg-slate-800/50 border-t border-slate-700">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 bg-slate-700 border-slate-600 border rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-400 transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatWindow;
