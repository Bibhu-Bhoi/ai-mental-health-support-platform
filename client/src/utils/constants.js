export const ROLES = {
    STUDENT: 'student',
    COUNSELOR: 'counselor',
    ADMIN: 'admin'
};

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

export const UI_CLASSES = {
    // Glassmorphism constants
    GLASS_PANEL: "backdrop-blur-xl bg-slate-800/50 border border-slate-700 shadow-xl",
    GLASS_CARD: "bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all",

    // Text
    TEXT_PRIMARY: "text-white",
    TEXT_SECONDARY: "text-slate-400",

    // Gradients
    GRADIENT_BG: "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
    GRADIENT_PRIMARY: "bg-gradient-to-r from-emerald-500 to-teal-600",
};

export const MOODS = ['excellent', 'good', 'okay', 'bad', 'terrible'];
