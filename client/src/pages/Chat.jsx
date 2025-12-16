import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Send, Bot, User, ArrowLeft, Loader2 } from 'lucide-react';

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const res = await axios.get('http://localhost:5000/api/chat', config);
                setMessages(res.data.data);
            } catch (err) {
                console.error("Failed to load chat history", err);
            }
        };

        fetchHistory();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { text: input, sender: 'user' };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            const res = await axios.post('http://localhost:5000/api/chat', { text: userMessage.text }, config);

            const botMessage = {
                text: res.data.data.bot_response,
                sender: 'bot',
                emotion: res.data.data.emotion
            };

            setMessages((prev) => [...prev, botMessage]);
        } catch (err) {
            console.error(err);
            const errorMessage = { text: "Sorry, I'm having trouble connecting right now.", sender: 'bot', isError: true };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gray-50 focus-visible:outline-none">
            {/* Header */}
            <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="p-2 -ml-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                        aria-label="Back to Dashboard"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <div className="bg-indigo-100 p-1.5 rounded-lg text-indigo-600">
                                <Bot size={18} />
                            </div>
                            AI Companion
                        </h1>
                        <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
                            Online & Ready to Listen
                        </p>
                    </div>
                </div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth">
                <div className="max-w-3xl mx-auto space-y-6">
                    {/* Welcome Message Placeholder if empty */}
                    {messages.length === 0 && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-500">
                                <Bot size={32} />
                            </div>
                            <h3 className="text-gray-900 font-medium text-lg">Hello there!</h3>
                            <p className="text-gray-500 mt-2 max-w-sm mx-auto">I'm here to listen. Tell me how you're feeling or what's on your mind today.</p>
                        </div>
                    )}

                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {/* Avatar */}
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border ${msg.sender === 'user'
                                ? 'bg-indigo-100 border-indigo-200 text-indigo-600'
                                : 'bg-emerald-100 border-emerald-200 text-emerald-600'
                                }`}>
                                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>

                            {/* Message Bubble */}
                            <div className={`relative max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3 shadow-sm ${msg.sender === 'user'
                                ? 'bg-indigo-600 text-white rounded-br-none'
                                : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                                } ${msg.isError ? 'bg-red-50 text-red-600 border-red-100' : ''}`}>
                                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                                {/* Emotion Tag */}
                                {msg.emotion && (
                                    <div className={`mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-black/5 ${msg.sender === 'user' ? 'text-indigo-100 bg-indigo-500/20' : 'text-gray-500 bg-gray-100'
                                        }`}>
                                        <span>Detected:</span>
                                        <span className="capitalize">{msg.emotion.dominant_emotion}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {loading && (
                        <div className="flex items-end gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                                <Bot size={16} />
                            </div>
                            <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
                                <div className="flex space-x-1.5">
                                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-gray-200 p-4 pb-6 sm:pb-8">
                <div className="max-w-3xl mx-auto">
                    <form onSubmit={sendMessage} className="relative flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a message..."
                            className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 border-0 rounded-full py-3.5 pl-6 pr-12 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-inner"
                            disabled={loading}
                        />
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="absolute right-2 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors shadow-md"
                            aria-label="Send message"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                        </button>
                    </form>
                    <p className="text-center text-xs text-gray-400 mt-2">
                        AI assistance can make mistakes. Consider checking important information.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Chat;
