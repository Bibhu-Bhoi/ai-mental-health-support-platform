import React from 'react';
import { motion } from 'framer-motion';
import { classNames } from '../../utils/helpers';

const EmotionChip = ({ label }) => {
    const emotionColor = {
        joy: 'bg-amber-100 text-amber-700 border-amber-200',
        happiness: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        sadness: 'bg-blue-100 text-blue-700 border-blue-200',
        anger: 'bg-red-100 text-red-700 border-red-200',
        fear: 'bg-purple-100 text-purple-700 border-purple-200',
        anxiety: 'bg-orange-100 text-orange-700 border-orange-200',
        neutral: 'bg-slate-100 text-slate-700 border-slate-200',
        calm: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    };

    const style = emotionColor[label?.toLowerCase()] || emotionColor.neutral;

    return (
        <motion.span
            whileHover={{ scale: 1.05 }}
            className={classNames(
                'inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm transition-colors cursor-default capitalize',
                style
            )}
        >
            {label}
        </motion.span>
    );
};

export default EmotionChip;
