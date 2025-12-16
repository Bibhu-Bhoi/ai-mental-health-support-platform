import React from 'react';
import clsx from 'clsx';
import { format } from 'date-fns';

const MessageBubble = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <div className={clsx("flex w-full mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300", isUser ? "justify-end" : "justify-start")}>
            <div className={clsx(
                "max-w-[75%] rounded-2xl px-5 py-3.5 shadow-md",
                isUser
                    ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-br-sm"
                    : "bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 text-slate-200 rounded-bl-sm"
            )}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                <span className={clsx("text-[10px] mt-1.5 block font-medium opacity-70", isUser ? "text-emerald-100" : "text-slate-400")}>
                    {format(new Date(message.created_at || Date.now()), 'HH:mm')}
                </span>
            </div>
        </div>
    );
};

export default MessageBubble;
