import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Brain, Users, Shield, ArrowRight, CheckCircle } from 'lucide-react';

export default function Landing() {
    const navigate = useNavigate();

    const features = [
        {
            icon: <Brain className="w-8 h-8" />,
            title: "Mental Health Support",
            description: "Connect with professional counselors and get personalized mental health support",
        },
        {
            icon: <Users className="w-8 h-8" />,
            title: "Expert Counselors",
            description: "Our team of licensed professionals is ready to help you on your journey",
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Secure & Private",
            description: "Your data is encrypted and protected with industry-leading security standards",
        },
        {
            icon: <Heart className="w-8 h-8" />,
            title: "Holistic Care",
            description: "Track your mood, journal your thoughts, and take assessments for better health",
        },
    ];

    const benefits = [
        "24/7 access to mental health resources",
        "Anonymous mood tracking and journaling",
        "Professional counseling sessions",
        "Mental health assessments and tests",
        "Personalized wellness recommendations",
        "Community support and resources",
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Navigation */}
            <nav className="border-b border-slate-700/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                                <Heart className="text-white" size={24} />
                            </div>
                            <span className="text-xl font-bold text-white">MindCare</span>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => navigate("/login")}
                                className="px-6 py-2.5 text-slate-300 hover:text-white transition-colors font-medium"
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => navigate("/register")}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">Your Mental Health Matters</h1>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                            MindCare connects students with professional counselors for confidential mental health support, self-care
                            tools, and a community that cares.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => navigate("/register")}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors flex items-center gap-2 text-lg"
                            >
                                Start Free <ArrowRight size={18} />
                            </button>
                            <button
                                onClick={() => navigate("/about")}
                                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors text-lg border border-slate-700"
                            >
                                Learn More
                            </button>
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-2xl blur-3xl"></div>
                            <div className="relative bg-gradient-to-br from-emerald-400/10 to-blue-400/10 border border-emerald-500/20 rounded-2xl p-8 backdrop-blur-sm">
                                <div className="w-full aspect-square bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                                    <Heart className="w-24 h-24 text-emerald-400 opacity-50" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Comprehensive Mental Health Support</h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Everything you need for your mental wellness journey
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all group hover:bg-slate-800/80"
                        >
                            <div className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                            <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                            <p className="text-slate-400">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Benefits Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-8">Why Choose MindCare?</h2>
                        <div className="space-y-4">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex gap-3 items-start">
                                    <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
                                    <p className="text-slate-300 text-lg">{benefit}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-12 border border-slate-700 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10"></div>
                        <div className="relative space-y-6">
                            <div className="bg-slate-700/50 rounded-lg p-4 backdrop-blur-sm">
                                <div className="text-2xl font-bold text-emerald-400">2000+</div>
                                <div className="text-slate-400 text-sm">Students Supported</div>
                            </div>
                            <div className="bg-slate-700/50 rounded-lg p-4 backdrop-blur-sm">
                                <div className="text-2xl font-bold text-blue-400">150+</div>
                                <div className="text-slate-400 text-sm">Professional Counselors</div>
                            </div>
                            <div className="bg-slate-700/50 rounded-lg p-4 backdrop-blur-sm">
                                <div className="text-2xl font-bold text-cyan-400">99.9%</div>
                                <div className="text-slate-400 text-sm">Data Privacy Guaranteed</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50">
                <div className="bg-gradient-to-r from-emerald-600/20 to-blue-600/20 border border-emerald-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
                    <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
                    <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                        Join thousands of students who have already found support and guidance through MindCare.
                    </p>
                    <button
                        onClick={() => navigate("/register")}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors inline-flex items-center gap-2 text-lg"
                    >
                        Get Started Today <ArrowRight size={20} />
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-700/50 py-8 mt-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between flex-col md:flex-row gap-4">
                        <div className="flex items-center gap-2">
                            <Heart className="w-5 h-5 text-emerald-400" />
                            <span className="text-slate-400">© 2025 MindCare. All rights reserved.</span>
                        </div>
                        <div className="flex gap-6">
                            <button onClick={() => navigate("/about")} className="text-slate-400 hover:text-white transition-colors">
                                About
                            </button>
                            <button
                                onClick={() => navigate("/privacy")}
                                className="text-slate-400 hover:text-white transition-colors"
                            >
                                Privacy
                            </button>
                            <button onClick={() => navigate("/terms")} className="text-slate-400 hover:text-white transition-colors">
                                Terms
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
