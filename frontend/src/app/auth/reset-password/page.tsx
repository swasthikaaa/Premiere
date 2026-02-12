"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight, Lock, PlayCircle } from 'lucide-react';

export default function ResetPassword() {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const storedEmail = localStorage.getItem('resetEmail');
        const storedOtp = localStorage.getItem('resetOtp');
        if (!storedEmail || !storedOtp) {
            router.push('/auth/forgot-password');
        } else {
            setEmail(storedEmail);
            setOtp(storedOtp);
        }
    }, []);

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp, newPassword }),
            });

            const data = await res.json();

            if (res.ok) {
                setMessage('Password reset successful! Redirecting to login...');
                localStorage.removeItem('resetEmail');
                localStorage.removeItem('resetOtp');
                setTimeout(() => {
                    router.push('/auth/login');
                }, 3000);
            } else {
                setError(data.error || 'Reset failed');
            }
        } catch (err) {
            setError('Connection failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex flex-col md:flex-row font-sans text-white">
            {/* Marketing Side */}
            <div className="md:w-[50%] bg-[#7C3AED] p-8 md:p-20 flex flex-col justify-center relative overflow-hidden text-white">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 blur-3xl rounded-full"></div>
                <div className="relative z-10 max-w-xl">
                    <div className="flex items-center gap-3 mb-10 text-white">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <PlayCircle className="w-6 h-6 text-[#7C3AED]" />
                        </div>
                        <span className="font-black uppercase tracking-widest text-sm text-white">Security Vault</span>
                    </div>
                    <h1 className="text-5xl font-black leading-tight mb-8">Set Your <br />New Password</h1>
                    <p className="text-violet-50 text-xl opacity-90 leading-relaxed text-white">
                        Maintain your account security by choosing a strong, unique password that you haven't used before.
                    </p>
                </div>
            </div>

            {/* Form Side */}
            <div className="md:w-[50%] flex items-center justify-center p-8 md:p-20 bg-[#0a0a0a] relative text-white">
                <div className="w-full max-w-[400px]">
                    <div className="mb-12">
                        <h2 className="text-4xl font-black mb-3 text-white tracking-tight">New Credentials</h2>
                        <p className="text-zinc-500 font-medium text-lg">Update your password to regain access.</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-500/5 border border-red-500/20 rounded-2xl text-red-500 text-sm font-semibold flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="mb-8 p-4 bg-green-500/5 border border-green-500/20 rounded-2xl text-green-500 text-sm font-semibold flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleReset} className="space-y-6 text-[#1a1a1a]">
                        <div className="space-y-2">
                            <label className="text-sm font-black uppercase tracking-widest text-zinc-600 ml-1">New Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-black uppercase tracking-widest text-zinc-600 ml-1">Confirm Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#7C3AED] hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-5 rounded-2xl mt-4 transition-all shadow-xl shadow-violet-600/30 active:scale-[0.98] flex items-center justify-center gap-3 group text-lg uppercase tracking-widest"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span>Update Password</span>
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
