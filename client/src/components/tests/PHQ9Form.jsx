import React from 'react';
import { motion } from 'framer-motion';

const PHQ9Form = ({ answers, onChange, onSubmit, submitting, questionsClassName }) => {
    const questions = [
        'Little interest or pleasure in doing things',
        'Feeling down, depressed, or hopeless',
        'Trouble falling or staying asleep, or sleeping too much',
        'Feeling tired or having little energy',
        'Poor appetite or overeating',
        'Feeling bad about yourself—or that you are a failure',
        'Trouble concentrating on things',
        'Moving or speaking slowly or being fidgety',
        'Thoughts that you would be better off dead or hurting yourself'
    ];

    const options = [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
    ];

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className={questionsClassName || "space-y-6"}
        >
            {questions.map((q, idx) => (
                <div key={idx} className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
                    <p className="text-sm font-medium text-slate-800 mb-3">
                        {idx + 1}. {q}
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                        {options.map((opt) => (
                            <label
                                key={opt.value}
                                className={`
                                    cursor-pointer relative flex flex-col items-center justify-center p-3 rounded-lg border text-xs text-center transition-all
                                    ${answers[idx] === opt.value
                                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-semibold shadow-sm'
                                        : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-100 hover:bg-slate-50'}
                                `}
                            >
                                <input
                                    type="radio"
                                    name={`phq9-${idx}`}
                                    value={opt.value}
                                    checked={answers[idx] === opt.value}
                                    onChange={() => onChange(idx, opt.value)}
                                    className="sr-only"
                                />
                                <span>{opt.label}</span>
                                {answers[idx] === opt.value && (
                                    <motion.div
                                        layoutId={`phq9-check-${idx}`}
                                        className="absolute inset-0 border-2 border-indigo-500 rounded-lg pointer-events-none"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </label>
                        ))}
                    </div>
                </div>
            ))}
            <div className="pt-4 flex justify-end">
                <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary px-8 py-3 rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/40 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {submitting ? 'Analyzing...' : 'Submit Assessment'}
                </button>
            </div>
        </form>
    );
};

export default PHQ9Form;
