import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Menu } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Button from '../ui/Button';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="backdrop-blur-xl bg-slate-900/70 border-b border-slate-700 h-16 fixed top-0 left-0 right-0 z-30 flex items-center px-4 md:px-6 justify-between">
            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="md:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-300">
                    <Menu className="h-6 w-6" />
                </button>
                <Link to="/" className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <span className="text-white font-bold text-xl">M</span>
                    </div>
                    <span className="text-lg font-bold text-white hidden sm:block tracking-tight">MindfulAI</span>
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div className="hidden md:block text-sm">
                        <p className="font-semibold text-slate-200">{user?.name || 'User'}</p>
                        <p className="text-emerald-400 text-xs capitalize font-medium">{user?.role || 'Guest'}</p>
                    </div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} title="Logout" className="text-slate-400 hover:text-white hover:bg-slate-800">
                    <LogOut className="h-5 w-5" />
                </Button>
            </div>
        </header>
    );
};

export default Navbar;
