import React from 'react';
import { Trophy, AlertCircle, CheckCircle } from 'lucide-react';

const TestResultCard = ({ title, score, severity }) => {
    // Determine color based on severity (simple heuristic)
    const isHigh = severity.toLowerCase().includes('severe') || severity.toLowerCase().includes('moderate');
    const colorClass = isHigh ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700';
    const Icon = isHigh ? AlertCircle : CheckCircle;

    return (
        <div className={`border rounded-xl p-5 ${colorClass} flex items-center justify-between shadow-sm`}>
            <div>
                <h3 className="text-sm font-semibold opacity-80 mb-1">{title}</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{score}</span>
                    <span className="text-sm font-medium opacity-75">Points</span>
                </div>
                <p className="text-xs font-medium mt-1 px-2 py-0.5 bg-white/50 rounded-full inline-block">
                    Severity: {severity}
                </p>
            </div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-white/50 backdrop-blur-sm`}>
                <Icon size={24} />
            </div>
        </div>
    );
};

export default TestResultCard;
