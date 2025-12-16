import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Lock } from 'lucide-react';

export default function Unauthorized() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
            <div className="text-center">
                <div className="mb-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-red-500/20">
                        <Lock className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Access Denied</h1>
                    <p className="text-xl text-slate-400 mb-8 max-w-md mx-auto">
                        You don't have permission to access this resource. If you believe this is a mistake, please contact support.
                    </p>
                </div>

                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => navigate("/login")}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
                    >
                        <Lock size={18} />
                        Sign In Again
                    </button>
                    <button
                        onClick={() => navigate("/")}
                        className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2 border border-slate-600"
                    >
                        <Home size={18} />
                        Go Home
                    </button>
                </div>
            </div>
        </div>
    );
}
