import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { testsService } from '../../services/testsService';
import { FileText, CheckCircle, Clock, Calendar } from 'lucide-react';

export default function Tests() {
    const navigate = useNavigate();
    const [tests, setTests] = useState([]);
    const [results, setResults] = useState([]);
    const [activeTest, setActiveTest] = useState(null);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);

    useEffect(() => {
        loadTests();
        loadResults();
    }, []);

    const loadTests = async () => {
        try {
            const data = await testsService.getTests();
            setTests(data.tests || []);
        } catch (error) {
            console.error("Failed to load tests:", error);
        }
    };

    const loadResults = async () => {
        try {
            setLoading(true);
            const data = await testsService.getTestResults();
            setResults(data.results || []);
        } catch (error) {
            console.error("Failed to load results:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (questionId, value) => {
        setAnswers({
            ...answers,
            [questionId]: value,
        });
    };

    const handleSubmitTest = async () => {
        try {
            setSubmitting(true);
            await testsService.submitTest(activeTest.type, answers);
            loadResults();
            setActiveTest(null);
            setAnswers({});
            setCurrentQuestion(0);
        } catch (error) {
            console.error("Failed to submit test:", error);
        } finally {
            setSubmitting(false);
        }
    };

    // Active Test View
    if (activeTest) {
        const questions = activeTest.questions || [];
        const currentQ = questions[currentQuestion];
        const progress = Math.round(((currentQuestion + 1) / questions.length) * 100);

        return (
            <div className="max-w-2xl mx-auto space-y-6">
                {/* Header with Progress */}
                <div className="relative overflow-hidden glass-panel rounded-2xl p-6 border border-white/10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 flex justify-between items-start mb-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-1">{activeTest.name}</h1>
                            <p className="text-slate-300">{activeTest.description}</p>
                        </div>
                        <button
                            onClick={() => {
                                setActiveTest(null);
                                setAnswers({});
                                setCurrentQuestion(0);
                            }}
                            className="text-slate-400 hover:text-white transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative z-10 mt-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-slate-400">
                                Question {currentQuestion + 1} of {questions.length}
                            </span>
                            <span className="text-sm font-bold text-emerald-400">{progress}%</span>
                        </div>
                        <div className="w-full bg-slate-700/50 rounded-full h-2">
                            <div
                                className="bg-emerald-500 h-2 rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Question */}
                {currentQ && (
                    <div className="glass-panel rounded-xl border border-slate-700/50 p-8">
                        <h2 className="text-xl font-semibold text-white mb-6">{currentQ.text}</h2>

                        {/* Options */}
                        <div className="space-y-3">
                            {currentQ.options.map((option) => (
                                <label
                                    key={option.id}
                                    className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all group ${answers[currentQ.id] === option.value
                                        ? "border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                                        : "border-slate-700/50 hover:border-slate-600 bg-slate-800/30 hover:bg-slate-800/50"
                                        }`}
                                >
                                    <div className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center transition-all ${answers[currentQ.id] === option.value
                                        ? "border-emerald-500 bg-emerald-500"
                                        : "border-slate-500 group-hover:border-slate-400"
                                        }`}>
                                        {answers[currentQ.id] === option.value && <div className="w-2 h-2 bg-white rounded-full" />}
                                    </div>
                                    <input
                                        type="radio"
                                        name={`q-${currentQ.id}`}
                                        value={option.value}
                                        checked={answers[currentQ.id] === option.value}
                                        onChange={(e) => handleAnswer(currentQ.id, e.target.value)}
                                        className="hidden"
                                    />
                                    <span className={`font-medium transition-colors ${answers[currentQ.id] === option.value
                                        ? "text-white"
                                        : "text-slate-300 group-hover:text-white"
                                        }`}>
                                        {option.text}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-3 justify-between">
                    <button
                        onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                        disabled={currentQuestion === 0}
                        className="px-6 py-2.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium border border-slate-700"
                    >
                        Previous
                    </button>

                    {currentQuestion === questions.length - 1 ? (
                        <button
                            onClick={handleSubmitTest}
                            disabled={submitting || Object.keys(answers).length !== questions.length}
                            className="px-8 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-emerald-500/20"
                        >
                            {submitting ? "Submitting..." : "Submit Test"}
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestion(currentQuestion + 1)}
                            disabled={!answers[currentQ?.id]}
                            className="px-8 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-emerald-500/20"
                        >
                            Next
                        </button>
                    )}
                </div>
            </div>
        );
    }

    // Tests List View
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="relative overflow-hidden glass-panel rounded-2xl p-6 border border-white/10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-white mb-2">Mental Health Assessments</h1>
                    <p className="text-slate-300">Complete standardized tests to track your mental health</p>
                </div>
            </div>

            {/* Available Tests */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="text-emerald-400">Available Tests</span>
                    <div className="h-px bg-slate-700 flex-1" />
                </h2>
                {tests.length === 0 ? (
                    <div className="glass-panel rounded-xl border border-slate-700/50 p-12 text-center text-slate-400">
                        <p>No tests available at this time</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {tests.map((test) => {
                            const hasCompleted = results.some((r) => r.testType === test.type);
                            return (
                                <div key={test.id} className="group glass-card rounded-xl p-6 border border-slate-700/50 hover:border-emerald-500/30 transition-all relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-start gap-4">
                                                <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-xl shadow-lg shadow-orange-500/20 text-white">
                                                    <FileText size={24} />
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{test.name}</h3>
                                                    <div className="flex items-center gap-2 mt-2 text-sm text-slate-400">
                                                        <Clock size={14} className="text-emerald-500" />
                                                        <span>5-10 mins</span>
                                                        <span className="text-slate-600">•</span>
                                                        <span>{test.questions?.length || 0} questions</span>
                                                    </div>
                                                </div>
                                            </div>
                                            {hasCompleted && (
                                                <div className="flex items-center gap-1 text-emerald-400 font-medium text-xs bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                                                    <CheckCircle size={12} />
                                                    Done
                                                </div>
                                            )}
                                        </div>

                                        <p className="text-slate-400 mb-6 text-sm leading-relaxed">{test.description}</p>

                                        <button
                                            onClick={() => {
                                                setActiveTest(test);
                                                setCurrentQuestion(0);
                                                setAnswers({});
                                            }}
                                            className={`w-full py-3 rounded-lg transition-all font-medium flex items-center justify-center gap-2 ${hasCompleted
                                                ? "bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:text-white"
                                                : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/20"
                                                }`}
                                        >
                                            {hasCompleted ? "Retake Test" : "Start Test"}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Test Results */}
            {results.length > 0 && (
                <div className="pt-4">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="text-blue-400">Your Results</span>
                        <div className="h-px bg-slate-700 flex-1" />
                    </h2>
                    <div className="space-y-4">
                        {results.map((result) => {
                            const scoreLevel = result.score >= 15 ? "high" : result.score >= 10 ? "moderate" : "low";
                            const scoreStyles = {
                                high: "bg-red-500/10 border-red-500/30 text-red-200",
                                moderate: "bg-yellow-500/10 border-yellow-500/30 text-yellow-200",
                                low: "bg-emerald-500/10 border-emerald-500/30 text-emerald-200",
                            };
                            const scoreLevelText = {
                                high: "High Severity",
                                moderate: "Moderate Severity",
                                low: "Low Severity"
                            };

                            return (
                                <div key={result.id} className={`p-6 rounded-xl border backdrop-blur-md transition-all hover:scale-[1.01] ${scoreStyles[scoreLevel]}`}>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h4 className="font-bold text-lg text-white mb-1">{result.testName}</h4>
                                            <p className="text-sm opacity-60 flex items-center gap-2">
                                                <Calendar size={14} />
                                                {new Date(result.completedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-3xl font-bold text-white">{result.score}</p>
                                            <p className="text-xs uppercase tracking-wider font-semibold opacity-75">Score</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-white/10">
                                        <div className="flex justify-between items-center">
                                            <p className="font-medium">{scoreLevelText[scoreLevel]}</p>
                                            {result.interpretation && <p className="text-sm opacity-90 max-w-md text-right">{result.interpretation}</p>}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
