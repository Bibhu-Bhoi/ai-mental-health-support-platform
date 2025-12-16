import React, { useState } from 'react';
import PageWrapper from '../../components/layout/PageWrapper';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { isEmail } from '../../utils/validation';
import apiClient from '../../services/apiClient';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [msg, setMsg] = useState('');
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isEmail(email)) {
            setErrors({ email: 'Enter a valid email.' });
            return;
        }
        setErrors({});
        setSubmitting(true);
        try {
            await apiClient.post('/auth/forgot-password', { email });
            setMsg('If an account exists, a reset link has been sent.');
        } catch (err) {
            console.error(err);
            setMsg('Something went wrong. Try again later.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <PageWrapper>
            <div className="max-w-md mx-auto mt-10 border border-slate-800 bg-slate-900 rounded-2xl p-6">
                <h1 className="text-lg font-semibold mb-4">Forgot Password</h1>
                {msg && <p className="text-xs text-teal-300 mb-2">{msg}</p>}
                <form onSubmit={handleSubmit} className="space-y-3">
                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={errors.email}
                    />
                    <Button type="submit" className="w-full" disabled={submitting}>
                        {submitting ? 'Submitting...' : 'Send Reset Link'}
                    </Button>
                </form>
            </div>
        </PageWrapper>
    );
};

export default ForgotPasswordPage;
