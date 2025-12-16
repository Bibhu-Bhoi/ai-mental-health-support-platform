import React from 'react';
import { Bot } from 'lucide-react';

const TypingIndicator = () => {
    return (
        <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-white text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0 shadow-sm">
                <Bot size={16} />
            </div>
            <div className="flex items-center gap-1.5 px-4 py-3 bg-white border border-indigo-50 rounded-2xl rounded-tl-none shadow-sm h-[46px]">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
            </div>
        </div>
    );
};

export default TypingIndicator;
