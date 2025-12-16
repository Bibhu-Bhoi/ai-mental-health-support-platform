import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AlertsList from '../../components/alerts/AlertsList';
import { Users, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { alertsService } from '../../services/alertsService';

export default function CounselorDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        activeCases: 0,
        urgentAlerts: 0,
        completedSessions: 0,
        responseRate: 0,
    });
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const alertsData = await alertsService.getAlerts();
            const alertList = alertsData.alerts || []; // Access the array correctly
            const urgentCount = alertList.filter((a) => a.severity === "high").length || 0;

            setAlerts(alertList);
            setStats({
                activeCases: 8, // Mock data as per request or fetch if available
                urgentAlerts: urgentCount,
                completedSessions: 24,
                responseRate: 94,
            });
        } catch (error) {
            console.error("Failed to load dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    const recentCases = [
        {
            id: 1,
            studentName: "Sarah Johnson",
            status: "Active",
            lastSession: "Today at 2:30 PM",
            concern: "Anxiety management",
        },
        {
            id: 2,
            studentName: "Alex Chen",
            status: "Active",
            lastSession: "Yesterday at 1:00 PM",
            concern: "Academic stress",
        },
        {
            id: 3,
            studentName: "Jordan Smith",
            status: "Follow-up",
            lastSession: "3 days ago",
            concern: "Depression screening",
        },
        {
            id: 4,
            studentName: "Taylor Brown",
            status: "Active",
            lastSession: "Today at 11:00 AM",
            concern: "Relationship issues",
        },
    ];

    if (loading) return <div className="p-8 text-center text-slate-500">Loading counselor dashboard...</div>;

    const onNavigate = (path) => navigate(`/${path.replace('-', '/')}`);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-100">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Counselor Dashboard</h1>
                <p className="text-lg text-gray-600">Monitor and support your students effectively</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Active Cases</p>
                            <p className="text-3xl font-bold text-blue-600">{stats.activeCases}</p>
                        </div>
                        <Users size={32} className="text-blue-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Urgent Alerts</p>
                            <p className="text-3xl font-bold text-red-600">{stats.urgentAlerts}</p>
                        </div>
                        <AlertCircle size={32} className="text-red-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Completed Sessions</p>
                            <p className="text-3xl font-bold text-emerald-600">{stats.completedSessions}</p>
                        </div>
                        <CheckCircle size={32} className="text-emerald-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Response Rate</p>
                            <p className="text-3xl font-bold text-purple-600">{stats.responseRate}%</p>
                        </div>
                        <TrendingUp size={32} className="text-purple-200" />
                    </div>
                </div>
            </div>

            {/* Main Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                    onClick={() => onNavigate("counselor-cases")}
                    className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-all text-left"
                >
                    <div className="flex items-start gap-4">
                        <div className="bg-blue-600 p-4 rounded-lg">
                            <Users className="text-white" size={28} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">Manage Cases</h3>
                            <p className="text-sm text-gray-600">View and manage all student cases</p>
                        </div>
                    </div>
                </button>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 text-left">
                    <div className="flex items-start gap-4">
                        <div className="bg-red-600 p-4 rounded-lg">
                            <AlertCircle className="text-white" size={28} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">Active Alerts</h3>
                            <p className="text-sm text-gray-600">{stats.urgentAlerts} urgent notifications</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Urgent Alerts Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="text-red-600" size={24} />
                    <h2 className="text-2xl font-bold text-gray-900">Recent Alerts</h2>
                </div>
                <AlertsList alerts={alerts} />
            </div>

            {/* Recent Cases */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Active Student Cases</h2>
                <div className="space-y-3">
                    {recentCases.map((caseItem) => (
                        <div
                            key={caseItem.id}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                        >
                            <div>
                                <h4 className="font-semibold text-gray-900">{caseItem.studentName}</h4>
                                <p className="text-sm text-gray-600">{caseItem.concern}</p>
                                <p className="text-xs text-gray-500 mt-1">{caseItem.lastSession}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${caseItem.status === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
                                        }`}
                                >
                                    {caseItem.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
