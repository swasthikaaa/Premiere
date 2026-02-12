"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight, Key, PlayCircle } from 'lucide-react';

export default function VerifyOtp() {
    const [otp, setOtp] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const storedEmail = localStorage.getItem('resetEmail');
        if (!storedEmail) {
            router.push('/auth/forgot-password');
        } else {
            setEmail(storedEmail);
        }
    }, []);

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('resetOtp', otp);
                router.push('/auth/reset-password');
            } else {
                setError(data.error || 'Invalid OTP');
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
            <div className="md:w-[50%] bg-[#7C3AED] p-8 md:p-20 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -ml-20 -mb-20"></div>
                <div className="relative z-10 max-w-xl text-white">
                    <div className="flex items-center gap-3 mb-10 text-white">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <PlayCircle className="w-6 h-6 text-[#7C3AED]" />
                        </div>
                        <span className="font-black uppercase tracking-widest text-sm text-white">Security Check</span>
                    </div>
                    <h1 className="text-5xl font-black leading-tight mb-8 text-white">Verify <br />Your Identity</h1>
                    <p className="text-violet-50 text-xl opacity-90 leading-relaxed text-white">
                        We've sent a authentication code to your email. Check your inbox and enter the code here to proceed.
                    </p>
                </div>
            </div>

            {/* Form Side */}
            <div className="md:w-[50%] flex items-center justify-center p-8 md:p-20 bg-[#0a0a0a] relative">
                <div className="w-full max-w-[400px]">
                    <div className="mb-12 text-white">
                        <h2 className="text-4xl font-black mb-3 tracking-tight text-white">Enter Code</h2>
                        <p className="text-zinc-500 font-medium text-lg">Input the 6-digit OTP sent to {email}</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-500/5 border border-red-500/20 rounded-2xl text-red-500 text-sm font-semibold flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleVerify} className="space-y-6">
                        <div className="space-y-2 text-[#1a1a1a]">
                            <label className="text-sm font-black uppercase tracking-widest text-zinc-600 ml-1">Authentication Code</label>
                            <div className="relative group">
                                <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                <input
                                    type="text"
                                    maxLength={6}
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-center text-3xl tracking-[1em] outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-black text-[#7C3AED]"
                                    placeholder="000000"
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
                                    <span>Verify Code</span>
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center text-zinc-500 font-medium text-lg">
                        <p>
                            Didn't receive code? <br />
                            <a href="/auth/forgot-password" className="inline-block mt-2 text-[#7C3AED] font-black uppercase tracking-widest text-sm border-b-2 border-zinc-800 hover:border-[#7C3AED] transition-all text-center">
                                Resend Code
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
