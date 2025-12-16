import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ChatWindow from '../../components/chat/ChatWindow';
import { chatService } from '../../services/chatService';
import { Plus, Search, Clock, MessageCircle, Bot } from 'lucide-react';

export default function Chat() {
    const navigate = useNavigate();
    const [conversations, setConversations] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("all");

    const location = useLocation();

    useEffect(() => {
        if (location.state?.openAI) {
            setSelectedId('ai');
        }
        loadConversations();
    }, [location.state]);

    const loadConversations = async () => {
        try {
            setLoading(true);
            const data = await chatService.getConversations();
            // Ensure we handle the structure correctly depending on API response
            const convs = data.conversations || [];
            setConversations(convs);
            if (convs.length > 0) {
                setSelectedId(convs[0].id);
            }
        } catch (error) {
            console.error("Failed to load conversations:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleNewConversation = async () => {
        try {
            const response = await chatService.createConversation(null);
            const newConv = response.conversation;
            setConversations([...conversations, newConv]);
            setSelectedId(newConv.id);
        } catch (error) {
            console.error("Failed to create conversation:", error);
        }
    };

    const filteredConversations = conversations.filter((conv) => {
        const matchesSearch = (conv.counselorName || "New Chat").toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            {/* Header */}
            <div className="relative overflow-hidden glass-panel rounded-2xl p-6 border border-white/10 shrink-0">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-white mb-1">AI Counselor</h1>
                    <p className="text-slate-300">Connect with professional support anytime you need it</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 flex-1 min-h-0">
                {/* Sidebar */}
                <div className="md:col-span-1 flex flex-col min-h-0 glass-panel rounded-xl p-4 border border-slate-700/50">
                    <button
                        onClick={handleNewConversation}
                        className="w-full bg-emerald-600 text-white rounded-lg py-3 px-4 mb-4 flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20 font-medium"
                    >
                        <Plus size={20} />
                        New Chat
                    </button>

                    {/* Search */}
                    <div className="relative mb-4">
                        <Search size={18} className="absolute left-3 top-3 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search chats..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                        />
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex gap-2 mb-4 bg-slate-800/50 p-1 rounded-lg">
                        <button
                            onClick={() => setFilter("all")}
                            className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === "all" ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
                                }`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter("recent")}
                            className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === "recent" ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
                                }`}
                        >
                            Recent
                        </button>
                    </div>

                    {/* Conversations List */}
                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                        {/* AI Chat Option */}
                        <button
                            onClick={() => setSelectedId('ai')}
                            className={`w-full text-left p-4 rounded-lg transition-all border group ${selectedId === 'ai'
                                ? "bg-emerald-500/20 border-emerald-500/50 shadow-md"
                                : "bg-gradient-to-r from-emerald-900/10 to-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-700"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedId === 'ai' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-emerald-500 border border-emerald-500/30'}`}>
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <p className={`font-semibold text-sm ${selectedId === 'ai' ? 'text-white' : 'text-slate-200'}`}>
                                        AI Assistant
                                    </p>
                                    <p className="text-xs text-slate-400 mt-0.5">Always here to listen</p>
                                </div>
                            </div>
                        </button>

                        <div className="h-px bg-slate-700/50 my-2"></div>

                        {loading ? (
                            <div className="text-center text-slate-500 py-4">Loading...</div>
                        ) : filteredConversations.length === 0 ? (
                            <div className="text-center text-slate-500 py-8 text-sm flex flex-col items-center">
                                <MessageCircle size={32} className="mb-2 opacity-50" />
                                No conversations found
                            </div>
                        ) : (
                            filteredConversations.map((conv) => (
                                <button
                                    key={conv.id}
                                    onClick={() => setSelectedId(conv.id)}
                                    className={`w-full text-left p-4 rounded-lg transition-all border group ${selectedId === conv.id
                                        ? "bg-slate-700/60 border-emerald-500/50 shadow-md"
                                        : "bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-700"
                                        }`}
                                >
                                    <p className={`font-semibold text-sm ${selectedId === conv.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                                        {conv.counselorName || "New Chat"}
                                    </p>
                                    <div className={`flex items-center gap-2 mt-1 ${selectedId === conv.id ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-400'}`}>
                                        <Clock size={12} />
                                        <span className="text-xs opacity-80">{conv.lastMessageTime || "Just now"}</span>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>

                {/* Chat Window */}
                <div className="md:col-span-3 border border-slate-700/50 rounded-xl glass-panel overflow-hidden shadow-xl flex flex-col">
                    {selectedId ? (
                        <ChatWindow conversationId={selectedId} />
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
                            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-xl border border-slate-700">
                                <MessageCircle size={40} className="text-emerald-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Start a new conversation</h3>
                            <p className="text-slate-400 max-w-md">Click "New Chat" to begin chatting with our AI counselor. Your conversations are private and secure.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
