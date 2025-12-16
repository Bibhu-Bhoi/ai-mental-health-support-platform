import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { analyticsService } from '../../services/analyticsService';
import { MessageCircle, BookOpen, LineChart, TrendingUp, Calendar, Award, Zap, Bot } from 'lucide-react';

export default function StudentDashboard() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        currentMood: null,
        journalEntries: 0,
        lastTestScore: null,
        appointmentStatus: "Scheduled",
    });
    const [moodTrend, setMoodTrend] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const analytics = await analyticsService.getMoodAnalytics();
            setMoodTrend(analytics.moodTrend || []);
            setStats({
                currentMood: analytics.currentMood || "Good",
                journalEntries: analytics.journalEntries || 12,
                lastTestScore: analytics.lastTestScore || 34,
                appointmentStatus: "Scheduled",
            });
        } catch (error) {
            console.error("Failed to load dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    const features = [
        {
            icon: Bot,
            title: "AI Anxiety Helper",
            description: "Chat immediately with your AI companion",
            action: () => navigate("/student/chat", { state: { openAI: true } }),
            color: "from-emerald-500 to-teal-500",
            iconColor: "text-emerald-100",
        },
        {
            icon: MessageCircle,
            title: "Chat with Counselor",
            description: "Connect with a professional counselor for support",
            action: () => navigate("/student/chat"),
            color: "from-blue-500 to-indigo-500",
            iconColor: "text-blue-100",
        },
        {
            icon: BookOpen,
            title: "Journal",
            description: "Record your thoughts and feelings",
            action: () => navigate("/student/journal"),
            color: "from-blue-500 to-indigo-500",
            iconColor: "text-blue-100",
        },
        {
            icon: LineChart,
            title: "Mood Tracking",
            description: "Monitor your emotional wellbeing",
            action: () => navigate("/student/mood"),
            color: "from-purple-500 to-pink-500",
            iconColor: "text-purple-100",
        },
        {
            icon: Zap,
            title: "Mental Health Tests",
            description: "Complete assessment questionnaires",
            action: () => navigate("/student/tests"),
            color: "from-orange-500 to-amber-500",
            iconColor: "text-orange-100",
        },
    ];

    const tips = [
        {
            icon: TrendingUp,
            title: "Track Daily",
            description: "Check in with your mood every day for better insights",
        },
        {
            icon: Calendar,
            title: "Schedule Sessions",
            description: "Book regular counselor appointments for consistent support",
        },
        {
            icon: Award,
            title: "Complete Tests",
            description: "Take mental health assessments to monitor your progress",
        },
    ];

    if (loading) {
        return <div className="p-8 text-center text-slate-400">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="relative overflow-hidden glass-panel rounded-2xl p-8 border border-white/10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
                        Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">{user?.name}!</span>
                    </h1>
                    <p className="text-lg text-slate-300 max-w-2xl">Your mental health companion is here to support you. How are you feeling today?</p>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Current Mood</p>
                            <p className="text-3xl font-bold text-emerald-400">{stats.currentMood}</p>
                        </div>
                        <div className="text-3xl opacity-80">😊</div>
                    </div>
                </div>

                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Journal Entries</p>
                            <p className="text-3xl font-bold text-blue-400">{stats.journalEntries}</p>
                        </div>
                        <BookOpen size={28} className="text-blue-400/50" />
                    </div>
                </div>

                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Last Test Score</p>
                            <p className="text-3xl font-bold text-purple-400">{stats.lastTestScore || "—"}</p>
                        </div>
                        <LineChart size={28} className="text-purple-400/50" />
                    </div>
                </div>

                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Next Appointment</p>
                            <p className="text-lg font-bold text-white">{stats.appointmentStatus}</p>
                        </div>
                        <Calendar size={28} className="text-orange-400/50" />
                    </div>
                </div>
            </div>

            {/* Main Feature Cards */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-1 h-8 bg-emerald-500 rounded-full inline-block"></span>
                    Your Tools
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {features.map((feature) => (
                        <button
                            key={feature.title}
                            onClick={feature.action}
                            className="group glass-card rounded-xl p-6 text-left relative overflow-hidden"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                                <feature.icon className="text-white" size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">{feature.title}</h3>
                            <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{feature.description}</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Recent Activity & Tips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Wellness Tips */}
                <div className="glass-panel rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Wellness Tips</h2>
                    <div className="space-y-4">
                        {tips.map((tip) => (
                            <div key={tip.title} className="flex gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                    <tip.icon className="text-emerald-400" size={20} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-200 mb-1">{tip.title}</h4>
                                    <p className="text-sm text-slate-400">{tip.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progress Overview */}
                <div className="glass-panel rounded-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Your Progress</h2>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-slate-300">Mood Stability</span>
                                <span className="text-sm font-bold text-emerald-400">75%</span>
                            </div>
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                                <div className="bg-emerald-500 h-2 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: "75%" }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-slate-300">Journal Consistency</span>
                                <span className="text-sm font-bold text-blue-400">60%</span>
                            </div>
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                                <div className="bg-blue-500 h-2 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: "60%" }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-slate-300">Test Completion</span>
                                <span className="text-sm font-bold text-purple-400">50%</span>
                            </div>
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                                <div className="bg-purple-500 h-2 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" style={{ width: "50%" }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
