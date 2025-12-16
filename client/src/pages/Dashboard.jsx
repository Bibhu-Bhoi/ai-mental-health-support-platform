import { useNavigate } from 'react-router-dom';
import MoodChart from '../components/MoodChart';
import { BookOpen, MessageSquare, Activity, LogOut, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Gradient Background Header */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 pb-32 shadow-xl">
                <nav className="sticky top-0 z-50 border-b border-white/10 bg-indigo-600/10 backdrop-blur-md">
                    <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-8">
                        <div className="relative flex h-16 items-center justify-between">
                            <div className="flex items-center px-2 lg:px-0 gap-2">
                                <div className="p-1.5 bg-white/20 rounded-lg">
                                    <Globe className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">SafeSpace</span>
                            </div>
                            <div className="flex items-center lg:ml-4 gap-4">
                                {/* Language Switcher */}
                                <div className="hidden sm:flex items-center bg-black/20 rounded-lg p-1 backdrop-blur-sm">
                                    <button
                                        onClick={() => changeLanguage('en')}
                                        className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${i18n.language === 'en' ? 'bg-white text-indigo-900 shadow-sm' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                                    >
                                        EN
                                    </button>
                                    <button
                                        onClick={() => changeLanguage('es')}
                                        className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${i18n.language === 'es' ? 'bg-white text-indigo-900 shadow-sm' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                                    >
                                        ES
                                    </button>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition-all border border-white/10 backdrop-blur-sm"
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
                <header className="py-10 animate-in fade-in slide-in-from-top-4 duration-700">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-sm">{t('dashboard.welcome')}</h1>
                        <p className="mt-2 text-lg text-indigo-100 max-w-2xl">{t('dashboard.subtitle')}</p>
                    </div>
                </header>
            </div>

            <main className="-mt-32">
                <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
                    {/* Main Grid */}
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                        {/* Left Column (Assessments & Actions) */}
                        <div className="grid grid-cols-1 gap-6 lg:col-span-2">
                            {/* Mood Chart Card */}
                            <div className="overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-900/5 transition-all hover:shadow-xl">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-lg font-semibold text-gray-900">{t('dashboard.mood_trends')}</h2>
                                        <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">{t('dashboard.last_7_days')}</span>
                                    </div>
                                    <div className="h-64 w-full">
                                        <MoodChart />
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Chat Action */}
                                <div onClick={() => navigate('/chat')} className="group relative overflow-hidden rounded-xl bg-white p-6 shadow-md transition-all hover:shadow-lg cursor-pointer border-l-4 border-indigo-500">
                                    <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-indigo-50 opacity-50 group-hover:scale-110 transition-transform"></div>
                                    <div className="relative">
                                        <div className="inline-flex rounded-lg bg-indigo-100 p-3 text-indigo-600 mb-4">
                                            <MessageSquare className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.ai_chat')}</h3>
                                        <p className="mt-2 text-sm text-gray-500">{t('dashboard.ai_chat_desc')}</p>
                                        <span className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600 group-hover:text-indigo-500">
                                            {t('dashboard.start_chat')} &rarr;
                                        </span>
                                    </div>
                                </div>

                                {/* Journal Action */}
                                <div onClick={() => navigate('/journal')} className="group relative overflow-hidden rounded-xl bg-white p-6 shadow-md transition-all hover:shadow-lg cursor-pointer border-l-4 border-purple-500">
                                    <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-purple-50 opacity-50 group-hover:scale-110 transition-transform"></div>
                                    <div className="relative">
                                        <div className="inline-flex rounded-lg bg-purple-100 p-3 text-purple-600 mb-4">
                                            <BookOpen className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.journal')}</h3>
                                        <p className="mt-2 text-sm text-gray-500">{t('dashboard.journal_desc')}</p>
                                        <span className="mt-4 inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-500">
                                            {t('dashboard.write_entry')} &rarr;
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column (Tests & Tips) */}
                        <div className="space-y-6">
                            {/* Tests Card */}
                            <div className="overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-900/5">
                                <div className="p-6">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 bg-green-100 rounded-lg text-green-600">
                                            <Activity className="h-5 w-5" />
                                        </div>
                                        <h2 className="text-lg font-semibold text-gray-900">{t('dashboard.assessments')}</h2>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-6">{t('dashboard.assessments_desc')}</p>

                                    <div className="space-y-3">
                                        <button onClick={() => navigate('/tests/PHQ-9')} className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-colors group">
                                            <span className="font-medium text-gray-700 group-hover:text-green-700">PHQ-9 (Depression)</span>
                                            <span className="text-gray-400 group-hover:text-green-500">&rarr;</span>
                                        </button>
                                        <button onClick={() => navigate('/tests/GAD-7')} className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-colors group">
                                            <span className="font-medium text-gray-700 group-hover:text-green-700">GAD-7 (Anxiety)</span>
                                            <span className="text-gray-400 group-hover:text-green-500">&rarr;</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-6 py-4">
                                    <a href="/tests" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">View all past results</a>
                                </div>
                            </div>

                            {/* Daily Quote/Tip Card */}
                            <div className="overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg text-white">
                                <div className="p-6">
                                    <h3 className="text-lg font-bold mb-2">Daily Mindfulness</h3>
                                    <blockquote className="italic text-indigo-100 text-sm mb-4">
                                        "You don't have to control your thoughts. You just have to stop letting them control you."
                                    </blockquote>
                                    <div className="text-xs text-indigo-200 font-medium">— Dan Millman</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
