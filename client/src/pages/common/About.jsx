import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Users, Heart, Lightbulb } from 'lucide-react';

export default function About() {
    const navigate = useNavigate();

    const values = [
        {
            icon: <Heart className="w-6 h-6" />,
            title: "Compassion",
            description: "We care deeply about your mental wellbeing",
        },
        {
            icon: <Target className="w-6 h-6" />,
            title: "Excellence",
            description: "We strive for the highest standards in care",
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Community",
            description: "We build supportive communities",
        },
        {
            icon: <Lightbulb className="w-6 h-6" />,
            title: "Innovation",
            description: "We embrace new approaches to mental health",
        },
    ];

    const team = [
        { name: "Dr. Sarah Johnson", role: "Chief Counselor", expertise: "Clinical Psychology" },
        { name: "Dr. Michael Chen", role: "Medical Director", expertise: "Psychiatry" },
        { name: "Emily Rodriguez", role: "Lead Therapist", expertise: "Cognitive Behavioral Therapy" },
        { name: "James Wilson", role: "Support Coordinator", expertise: "Crisis Management" },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Navigation */}
            <nav className="border-b border-slate-700/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <button
                        onClick={() => navigate("/")}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Back
                    </button>
                </div>
            </nav>

            {/* Header */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="text-center mb-16">
                    <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">About MindCare</h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        We believe everyone deserves access to quality mental health support
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
                        <p className="text-lg text-slate-400 mb-4 leading-relaxed">
                            MindCare is dedicated to revolutionizing mental health support by making professional counseling
                            accessible, affordable, and stigma-free for students and young adults.
                        </p>
                        <p className="text-lg text-slate-400 leading-relaxed">
                            We provide a safe, secure platform where individuals can connect with certified counselors, track their
                            mental wellness, and access resources for personal growth.
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-12 border border-slate-700">
                        <div className="space-y-8">
                            <div>
                                <div className="text-4xl font-bold text-emerald-400 mb-2">Founded 2022</div>
                                <p className="text-slate-400">Launched with a vision to change mental healthcare</p>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-blue-400 mb-2">5+ Years</div>
                                <p className="text-slate-400">Combined experience of our expert team</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Our Values</h2>
                    <p className="text-xl text-slate-400">What drives everything we do</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, idx) => (
                        <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <div className="text-emerald-400 mb-4">{value.icon}</div>
                            <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                            <p className="text-slate-400">{value.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Our Team</h2>
                    <p className="text-xl text-slate-400">Dedicated professionals committed to your wellbeing</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, idx) => (
                        <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mx-auto mb-4"></div>
                            <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                            <p className="text-emerald-400 font-medium mb-2">{member.role}</p>
                            <p className="text-slate-400 text-sm">{member.expertise}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-700/50 text-center">
                <h2 className="text-4xl font-bold text-white mb-4">Join Our Community</h2>
                <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">Start your mental wellness journey today</p>
                <button
                    onClick={() => navigate("/register")}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                    Get Started
                </button>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-700/50 py-8 mt-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
                    <p>© 2025 MindCare. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
