import React from 'react';
import { motion } from 'framer-motion';

const GAD7Form = ({ answers, onChange, onSubmit, submitting, questionsClassName }) => {
    const questions = [
        'Feeling nervous, anxious or on edge',
        'Not being able to stop or control worrying',
        'Worrying too much about different things',
        'Trouble relaxing',
        'Being so restless that it is hard to sit still',
        'Becoming easily annoyed or irritable',
        'Feeling afraid as if something awful might happen'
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
                                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold shadow-sm'
                                        : 'bg-white border-slate-100 text-slate-500 hover:border-emerald-100 hover:bg-slate-50'}
                                `}
                            >
                                <input
                                    type="radio"
                                    name={`gad7-${idx}`}
                                    value={opt.value}
                                    checked={answers[idx] === opt.value}
                                    onChange={() => onChange(idx, opt.value)}
                                    className="sr-only"
                                />
                                <span>{opt.label}</span>
                                {answers[idx] === opt.value && (
                                    <motion.div
                                        layoutId={`gad7-check-${idx}`}
                                        className="absolute inset-0 border-2 border-emerald-500 rounded-lg pointer-events-none"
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
                    className="btn-primary from-emerald-600 to-teal-600 px-8 py-3 rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 disabled:opacity-70 disabled:cursor-not-allowed bg-gradient-to-r text-white font-medium hover:scale-[1.02] active:scale-95 transition-all"
                >
                    {submitting ? 'Analyzing...' : 'Submit Assessment'}
                </button>
            </div>
        </form>
    );
};

export default GAD7Form;
