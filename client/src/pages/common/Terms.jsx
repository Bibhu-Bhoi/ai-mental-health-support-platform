import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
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
                <h1 className="text-5xl font-bold text-white mb-4">Terms of Service</h1>
                <p className="text-slate-400">Last updated: December 2024</p>
            </section>

            {/* Content */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <div className="space-y-8">
                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                        <p className="text-slate-400">
                            By accessing and using MindCare, you accept and agree to be bound by the terms and provision of this
                            agreement. If you do not agree to abide by the above, please do not use this service.
                        </p>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
                        <p className="text-slate-400 mb-4">
                            Permission is granted to temporarily download one copy of the materials (information or software) on
                            MindCare for personal, non-commercial transitory viewing only. This is the grant of a license, not a
                            transfer of title, and under this license you may not:
                        </p>
                        <ul className="list-disc list-inside text-slate-400 space-y-2">
                            <li>Modifying or copying the materials</li>
                            <li>Using the materials for any commercial purpose or for any public display</li>
                            <li>Attempting to decompile or reverse engineer any software</li>
                            <li>Transmitting or storing copies without written permission</li>
                        </ul>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">3. Limitation of Liability</h2>
                        <p className="text-slate-400">
                            In no event shall MindCare or its suppliers be liable for any damages (including, without limitation,
                            damages for loss of data or profit, or due to business interruption) arising out of the use or inability
                            to use the materials on MindCare.
                        </p>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">4. Accuracy of Materials</h2>
                        <p className="text-slate-400">
                            The materials appearing on MindCare could include technical, typographical, or photographic errors.
                            MindCare does not warrant that any of the materials on our website are accurate, complete, or current.
                            MindCare may make changes to the materials contained on its website at any time without notice.
                        </p>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">5. User Responsibilities</h2>
                        <p className="text-slate-400 mb-4">You are responsible for:</p>
                        <ul className="list-disc list-inside text-slate-400 space-y-2">
                            <li>Providing accurate registration information</li>
                            <li>Maintaining the confidentiality of your account</li>
                            <li>Notifying us of any unauthorized access</li>
                            <li>Using the service in compliance with all applicable laws</li>
                        </ul>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">6. Contact Information</h2>
                        <p className="text-slate-400">
                            If you have any questions about these Terms and Conditions, please contact us at: legal@mindcare.com
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
