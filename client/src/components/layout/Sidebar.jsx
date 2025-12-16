import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    MessageSquare,
    BookOpen,
    Activity,
    ClipboardList,
    Users,
    AlertOctagon,
    FileText
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import clsx from 'clsx';

const Sidebar = ({ isOpen, onClose }) => {
    const { user } = useAuth();

    const studentLinks = [
        { to: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/student/chat', icon: MessageSquare, label: 'AI Chat' },
        { to: '/student/journal', icon: BookOpen, label: 'Journal' },
        { to: '/student/mood', icon: Activity, label: 'Mood Analytics' },
        { to: '/student/tests', icon: ClipboardList, label: 'Self Tests' },
    ];

    const counselorLinks = [
        { to: '/counselor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/counselor/cases', icon: Users, label: 'Student Cases' },
        { to: '/counselor/alerts', icon: AlertOctagon, label: 'Critical Alerts' },
    ];

    const adminLinks = [
        { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/admin/users', icon: Users, label: 'User Management' },
        { to: '/admin/content', icon: FileText, label: 'Content' },
    ];

    let links = [];
    if (user?.role === 'student') links = studentLinks;
    else if (user?.role === 'counselor') links = counselorLinks;
    else if (user?.role === 'admin') links = adminLinks;

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside className={clsx(
                "fixed md:static inset-y-0 left-0 z-40 w-64 backdrop-blur-xl bg-slate-900/50 border-r border-slate-700 transform transition-transform duration-200 ease-in-out md:transform-none pt-16 md:pt-0 h-full",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <nav className="p-4 space-y-2">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={() => window.innerWidth < 768 && onClose()}
                            className={({ isActive }) => clsx(
                                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all text-sm font-medium group relative overflow-hidden",
                                isActive
                                    ? "bg-emerald-500/10 text-white"
                                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                            )}
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 rounded-r-full" />
                                    )}
                                    <link.icon className={clsx(
                                        "h-5 w-5 transition-colors",
                                        isActive ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
                                    )} />
                                    <span>{link.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
