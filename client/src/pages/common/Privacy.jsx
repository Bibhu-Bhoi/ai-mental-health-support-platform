import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Navigation */}
            <nav className="border-b border-slate-700/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-5xl font-bold text-white mb-4">Privacy Policy</h1>
                <p className="text-slate-400">Last updated: December 2024</p>
            </section>

            {/* Content */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <div className="prose prose-invert max-w-none">
                    <div className="space-y-8">
                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
                            <p className="text-slate-400 mb-4">We collect information you provide directly to us, including:</p>
                            <ul className="list-disc list-inside text-slate-400 space-y-2">
                                <li>Personal information (name, email, phone number)</li>
                                <li>Account information (username, password)</li>
                                <li>Health information you share with counselors</li>
                                <li>Journal entries and mood tracking data</li>
                            </ul>
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
                            <p className="text-slate-400 mb-4">Your information is used to:</p>
                            <ul className="list-disc list-inside text-slate-400 space-y-2">
                                <li>Provide mental health support services</li>
                                <li>Connect you with qualified counselors</li>
                                <li>Improve our platform and user experience</li>
                                <li>Send important notifications and updates</li>
                            </ul>
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">3. Data Security</h2>
                            <p className="text-slate-400">
                                We employ industry-leading security measures to protect your personal information. All data is encrypted
                                using AES-256 encryption, and access is restricted to authorized personnel only. We conduct regular
                                security audits and comply with HIPAA and GDPR standards.
                            </p>
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">4. Your Rights</h2>
                            <p className="text-slate-400 mb-4">You have the right to:</p>
                            <ul className="list-disc list-inside text-slate-400 space-y-2">
                                <li>Access your personal information</li>
                                <li>Request correction of inaccurate data</li>
                                <li>Request deletion of your account</li>
                                <li>Opt-out of marketing communications</li>
                            </ul>
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">5. Contact Us</h2>
                            <p className="text-slate-400">
                                If you have questions about this privacy policy, please contact us at: privacy@mindcare.com
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
