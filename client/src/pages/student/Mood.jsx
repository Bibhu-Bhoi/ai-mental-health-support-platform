import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MoodTracker from '../../components/mood/MoodTracker';
import MoodIndicator from '../../components/dashboard/MoodIndicator';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import { TrendingUp, Calendar, Target } from 'lucide-react';

export default function Mood() {
    const navigate = useNavigate();
    const [currentMood, setCurrentMood] = useState("good");
    const [selectedRange, setSelectedRange] = useState("week");

    const weekData = [
        { day: "Mon", mood: 3, score: 6 },
        { day: "Tue", mood: 4, score: 7 },
        { day: "Wed", mood: 3, score: 6 },
        { day: "Thu", mood: 4, score: 8 },
        { day: "Fri", mood: 5, score: 9 },
        { day: "Sat", mood: 4, score: 7 },
        { day: "Sun", mood: 4, score: 8 },
    ];

    const moodDistribution = [
        { name: "Excellent", value: 12, color: "#10b981" },
        { name: "Good", value: 28, color: "#3b82f6" },
        { name: "Okay", value: 18, color: "#f59e0b" },
        { name: "Bad", value: 8, color: "#ef4444" },
    ];

    const insights = [
        { icon: TrendingUp, label: "Mood Trend", value: "Improving", color: "emerald" },
        { icon: Calendar, label: "Best Day", value: "Friday", color: "blue" },
        { icon: Target, label: "Average Score", value: "7.3/10", color: "purple" },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="relative overflow-hidden glass-panel rounded-2xl p-6 border border-white/10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-white mb-2">Mood Analytics</h1>
                    <p className="text-slate-300">Track and understand your emotional patterns</p>
                </div>
            </div>

            {/* Quick Log */}
            <div className="glass-panel rounded-xl p-6 border border-slate-700/50">
                <h3 className="text-lg font-bold text-white mb-4">Log Your Mood</h3>
                <MoodIndicator mood={currentMood} onSelect={setCurrentMood} />
            </div>

            {/* Key Insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {insights.map((insight) => {
                    const Icon = insight.icon;
                    const colorClasses = {
                        emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                        blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
                        purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
                    };
                    return (
                        <div key={insight.label} className="glass-card rounded-xl p-4 flex items-center gap-4">
                            <div className={`${colorClasses[insight.color]} p-3 rounded-lg border`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium">{insight.label}</p>
                                <p className="text-2xl font-bold text-white">{insight.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Range Selector */}
            <div className="flex gap-2 bg-slate-800/50 p-1 rounded-lg w-fit">
                {["week", "month", "year"].map((range) => (
                    <button
                        key={range}
                        onClick={() => setSelectedRange(range)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${selectedRange === range
                            ? "bg-purple-600 text-white shadow-lg shadow-purple-900/20"
                            : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                            }`}
                    >
                        {range}
                    </button>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Line Chart */}
                <div className="glass-panel rounded-xl p-6 border border-slate-700/50">
                    <h3 className="text-lg font-bold text-white mb-6">Mood Trend</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weekData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} dy={10} />
                                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} dx={-10} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#1e293b",
                                        border: "1px solid #334155",
                                        borderRadius: "0.5rem",
                                        color: "#f8fafc"
                                    }}
                                    itemStyle={{ color: "#f8fafc" }}
                                    cursor={{ stroke: '#475569' }}
                                />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Line
                                    type="monotone"
                                    dataKey="score"
                                    stroke="#ec4899"
                                    strokeWidth={3}
                                    dot={{ fill: '#ec4899', strokeWidth: 2 }}
                                    activeDot={{ r: 6, fill: '#fff' }}
                                    name="Wellbeing Score"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="glass-panel rounded-xl p-6 border border-slate-700/50">
                    <h3 className="text-lg font-bold text-white mb-6">Mood Distribution</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={moodDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {moodDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#1e293b",
                                        border: "1px solid #334155",
                                        borderRadius: "0.5rem",
                                        color: "#f8fafc"
                                    }}
                                    itemStyle={{ color: "#f8fafc" }}
                                />
                                <Legend
                                    layout="vertical"
                                    verticalAlign="middle"
                                    align="right"
                                    wrapperStyle={{ color: '#cbd5e1' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Full Analytics */}
            <div className="glass-panel rounded-xl p-6 border border-slate-700/50">
                <h3 className="text-lg font-bold text-white mb-6">Weekly Breakdown</h3>
                <MoodTracker />
            </div>
        </div>
    );
}
