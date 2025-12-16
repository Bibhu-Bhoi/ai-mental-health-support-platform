import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Frown, Meh, CloudRain, Sun } from 'lucide-react';

const MoodSummaryCard = ({ moodScore = 0, dominantEmotion = 'neutral' }) => {
    const getIcon = () => {
        const e = dominantEmotion.toLowerCase();
        if (e.includes('happy') || e.includes('joy')) return Sun;
        if (e.includes('sad')) return CloudRain;
        return Smile;
    };
    const Icon = getIcon();

    return (
        <div className="glass-panel p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon size={80} />
            </div>

            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                Today's Vibe
            </h3>

            <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold heading-gradient">{moodScore}</span>
                <span className="text-sm text-slate-400 mb-1.5">/ 10</span>
            </div>

            <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase">
                    {dominantEmotion}
                </span>
            </div>

            <motion.div
                className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
            >
                <motion.div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(moodScore / 10) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                />
            </motion.div>
        </div>
    );
};

export default MoodSummaryCard;
