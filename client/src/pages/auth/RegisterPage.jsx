import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isEmail, isNonEmpty } from '../../utils/validation';
import apiClient from '../../services/apiClient';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Shield, Loader2, ArrowRight } from 'lucide-react';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const validate = () => {
        const e = {};
        if (!isNonEmpty(form.name)) e.name = 'Name is required.';
        if (!isEmail(form.email)) e.email = 'Enter a valid email.';
        if (!isNonEmpty(form.password)) e.password = 'Password is required.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setSubmitting(true);
        try {
            await apiClient.post('/auth/register', form);
            navigate('/login');
        } catch (err) {
            console.error(err);
            setErrors({ form: 'Registration failed. Try again.' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex w-full">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex w-1/2 bg-purple-600 relative overflow-hidden items-center justify-center p-12">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-700 opacity-90" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20" />

                <div className="relative z-10 text-white max-w-lg">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-5xl font-bold mb-6">Start Your Journey</h1>
                        <p className="text-lg text-purple-100 mb-8 leading-relaxed">
                            Join our supportive community today. Gain access to AI counseling, mood tracking, and professional resources tailored for you.
                        </p>
                    </motion.div>
                </div>
                {/* Decorative Circles */}
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 bg-slate-50">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800">Create Account</h2>
                            <p className="text-slate-500 mt-2">Join us today</p>
                        </div>

                        {errors.form && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center">
                                {errors.form}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        className={`input-modern pl-10 ${errors.name ? 'border-red-300' : ''}`}
                                        placeholder="John Doe"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    />
                                </div>
                                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="email"
                                        className={`input-modern pl-10 ${errors.email ? 'border-red-300' : ''}`}
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                </div>
                                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="password"
                                        className={`input-modern pl-10 ${errors.password ? 'border-red-300' : ''}`}
                                        placeholder="••••••••"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    />
                                </div>
                                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">I am a...</label>
                                <div className="relative">
                                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <select
                                        className="input-modern pl-10 appearance-none"
                                        value={form.role}
                                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                                    >
                                        <option value="student">Student</option>
                                        <option value="counselor">Counselor</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn-primary w-full flex items-center justify-center gap-2 mt-6"
                                disabled={submitting}
                            >
                                {submitting ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        Get Started <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-slate-600">
                                Already have an account?{' '}
                                <Link to="/login" className="text-indigo-600 font-bold hover:text-indigo-700">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;
