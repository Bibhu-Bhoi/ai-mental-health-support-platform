import React from 'react';

const MoodIndicator = ({ mood, onSelect }) => {
    const moods = [
        { value: 'excellent', label: 'Excellent', emoji: '🤩', color: 'bg-emerald-100 border-emerald-200' },
        { value: 'good', label: 'Good', emoji: '😊', color: 'bg-blue-100 border-blue-200' },
        { value: 'okay', label: 'Okay', emoji: '😐', color: 'bg-yellow-100 border-yellow-200' },
        { value: 'bad', label: 'Bad', emoji: '😔', color: 'bg-orange-100 border-orange-200' },
        { value: 'terrible', label: 'Terrible', emoji: '😫', color: 'bg-red-100 border-red-200' }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {moods.map((option) => (
                <button
                    key={option.value}
                    onClick={() => onSelect(option.value)}
                    className={`p-4 rounded-xl border-2 transition-all hover:scale-105 flex flex-col items-center gap-2 ${mood === option.value
                            ? `${option.color} border-current shadow-sm`
                            : 'bg-white border-slate-100 hover:border-slate-200'
                        }`}
                >
                    <span className="text-4xl">{option.emoji}</span>
                    <span className="font-medium text-sm text-slate-700">{option.label}</span>
                </button>
            ))}
        </div>
    );
};

export default MoodIndicator;
