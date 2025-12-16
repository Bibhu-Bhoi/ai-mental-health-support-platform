import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { Users, FileText, Activity, UserPlus, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeStudents: 0,
        activeCounselors: 0,
        totalContent: 0,
        platformStatus: "Active",
        systemHealth: 98,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            setLoading(true);
            const [users, content] = await Promise.all([adminService.getUsers(), adminService.getContent()]);
            const usersData = users.users || [];
            const contentData = content.content || [];

            setStats({
                totalUsers: usersData.length,
                activeStudents: usersData.filter((u) => u.role === "student").length,
                activeCounselors: usersData.filter((u) => u.role === "counselor").length,
                totalContent: contentData.length,
                platformStatus: "Active",
                systemHealth: 98,
            });
        } catch (error) {
            console.error("Failed to load stats:", error);
        } finally {
            setLoading(false);
        }
    };

    const recentActivity = [
        { id: 1, type: "User Registration", user: "Emma Davis", timestamp: "2 hours ago", status: "success" },
        { id: 2, type: "Content Upload", user: "Admin", timestamp: "5 hours ago", status: "success" },
        { id: 3, type: "Alert Triggered", user: "System", timestamp: "1 day ago", status: "warning" },
        { id: 4, type: "User Approval", user: "Admin", timestamp: "2 days ago", status: "success" },
        { id: 5, type: "Content Removal", user: "Admin", timestamp: "3 days ago", status: "success" },
    ];

    const platformHealth = [
        { name: "Uptime", value: 99.9, unit: "%" },
        { name: "Response Time", value: 145, unit: "ms" },
        { name: "Error Rate", value: 0.02, unit: "%" },
        { name: "Database", value: 92, unit: "%" },
    ];

    if (loading) return <div className="p-8 text-center text-slate-500">Loading admin dashboard...</div>;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 border border-indigo-100">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
                <p className="text-lg text-gray-600">Platform management and comprehensive analytics</p>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-600 mb-1">Total Users</p>
                            <p className="text-2xl font-bold text-indigo-600">{stats.totalUsers}</p>
                        </div>
                        <Users size={28} className="text-indigo-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-600 mb-1">Active Students</p>
                            <p className="text-2xl font-bold text-blue-600">{stats.activeStudents}</p>
                        </div>
                        <UserPlus size={28} className="text-blue-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-600 mb-1">Counselors</p>
                            <p className="text-2xl font-bold text-emerald-600">{stats.activeCounselors}</p>
                        </div>
                        <TrendingUp size={28} className="text-emerald-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-600 mb-1">Content Items</p>
                            <p className="text-2xl font-bold text-purple-600">{stats.totalContent}</p>
                        </div>
                        <FileText size={28} className="text-purple-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-600 mb-1">System Health</p>
                            <p className="text-2xl font-bold text-green-600">{stats.systemHealth}%</p>
                        </div>
                        <Activity size={28} className="text-green-200" />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-600 mb-1">Status</p>
                            <p className="text-lg font-bold text-gray-900">{stats.platformStatus}</p>
                        </div>
                        <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </div>

            {/* Management Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                    onClick={() => navigate("/admin/users")}
                    className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-all text-left"
                >
                    <div className="flex items-start gap-4">
                        <div className="bg-indigo-600 p-4 rounded-lg">
                            <Users className="text-white" size={28} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">Manage Users</h3>
                            <p className="text-sm text-gray-600">Add, edit, and remove user accounts</p>
                            <p className="text-xs text-gray-500 mt-2">{stats.totalUsers} total users</p>
                        </div>
                    </div>
                </button>

                <button
                    onClick={() => navigate("/admin/content")}
                    className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-all text-left"
                >
                    <div className="flex items-start gap-4">
                        <div className="bg-purple-600 p-4 rounded-lg">
                            <FileText className="text-white" size={28} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">Manage Content</h3>
                            <p className="text-sm text-gray-600">Create and edit resources and materials</p>
                            <p className="text-xs text-gray-500 mt-2">{stats.totalContent} total resources</p>
                        </div>
                    </div>
                </button>
            </div>

            {/* System Health & Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Platform Health */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Platform Health</h2>
                    <div className="space-y-4">
                        {platformHealth.map((metric) => (
                            <div key={metric.name}>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-gray-700">{metric.name}</span>
                                    <span className="text-sm font-bold text-gray-900">
                                        {metric.value}
                                        {metric.unit}
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full ${metric.value >= 90 ? "bg-green-600" : metric.value >= 70 ? "bg-yellow-600" : "bg-red-600"}`}
                                        style={{ width: `${Math.min(metric.value, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
                    <div className="space-y-3">
                        {recentActivity.map((activity) => (
                            <div
                                key={activity.id}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                            >
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900">{activity.type}</p>
                                    <p className="text-xs text-gray-600">{activity.user}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-500">{activity.timestamp}</span>
                                    <div
                                        className={`w-2 h-2 rounded-full ${activity.status === "success" ? "bg-green-500" : "bg-yellow-500"
                                            }`}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Stats Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">User Distribution</h2>
                <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                        <p className="text-3xl font-bold text-indigo-600">{stats.activeStudents}</p>
                        <p className="text-sm text-gray-600 mt-1">Students</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                        <p className="text-3xl font-bold text-emerald-600">{stats.activeCounselors}</p>
                        <p className="text-sm text-gray-600 mt-1">Counselors</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                        <p className="text-3xl font-bold text-purple-600">1</p>
                        <p className="text-sm text-gray-600 mt-1">Admins</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
