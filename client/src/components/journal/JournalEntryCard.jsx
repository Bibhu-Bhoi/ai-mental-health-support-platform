import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Smile, Frown, Meh, Clock } from 'lucide-react';
import { formatDateTime } from '../../utils/helpers';
import { classNames } from '../../utils/helpers';

const JournalEntryCard = ({ entry, index }) => {
    const sentimentConfig = {
        joy: { icon: Smile, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        positive: { icon: Smile, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        neutral: { icon: Meh, color: 'text-slate-500', bg: 'bg-slate-500/10' },
        negative: { icon: Frown, color: 'text-red-500', bg: 'bg-red-500/10' },
        sadness: { icon: Frown, color: 'text-blue-500', bg: 'bg-blue-500/10' }
    };

    // Fallback if the specific sentiment key isn't found
    const config = sentimentConfig[entry.sentiment?.toLowerCase()] || sentimentConfig.neutral;
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card hover:bg-white/60 transition-all duration-300 group"
        >
            <div className="flex flex-col gap-3">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                        <Calendar size={14} />
                        {new Date(entry.createdAt || entry.date).toLocaleDateString(undefined, {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                        <span className="w-1 h-1 rounded-full bg-slate-300 mx-1" />
                        <Clock size={14} />
                        {new Date(entry.createdAt || entry.date).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </div>
                    {entry.sentiment && (
                        <div className={classNames(
                            "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
                            config.bg,
                            config.color
                        )}>
                            <Icon size={12} />
                            {entry.sentiment}
                        </div>
                    )}
                </div>

                {/* Content */}
                <p className="text-slate-700 leading-relaxed whitespace-pre-wrap text-sm line-clamp-4 group-hover:line-clamp-none transition-all">
                    {entry.text}
                </p>

                {/* Footer (Actions could go here) */}
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                    <div className="pt-3 border-t border-slate-100 flex justify-end">
                        {/* Placeholder for future actions like 'Edit' or 'Delete' */}
                        <button className="text-xs text-indigo-500 hover:text-indigo-700 font-medium">
                            Read Full Entry
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default JournalEntryCard;
