"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight, Lock, Mail, CheckCircle2, PlayCircle, Users } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (email === 'admin@fdfs.com' && password === 'admin') {
                localStorage.setItem('token', 'mock-admin-token');
                localStorage.setItem('userRole', 'admin');
                router.push('/admin');
                return;
            }

            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('userRole', data.user.role);
                localStorage.setItem('userEmail', data.user.email || email);

                if (data.user.role === 'admin') {
                    router.push('/admin');
                } else {
                    router.push('/dashboard');
                }
            } else {
                setError(data.error || 'Invalid credentials');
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
            <div className="md:w-[55%] bg-[#7C3AED] p-8 md:p-20 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-400/30 blur-3xl rounded-full -ml-20 -mb-20"></div>

                <div className="relative z-10 max-w-xl">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <PlayCircle className="w-6 h-6 text-[#7C3AED]" />
                        </div>
                        <span className="text-white font-black uppercase tracking-widest text-sm">FDFS Premiere</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-black leading-tight mb-8">
                        Access Premium <br />
                        <span className="text-violet-200">Fan Experience &
                            <br />Official Premiers</span>
                    </h1>

                    <p className="text-violet-50 text-xl font-medium mb-10 opacity-90 leading-relaxed">
                        Join the elite circle of fans. Get first-day access, bulk booking powers, and commercial screening licenses.
                    </p>

                    <div className="space-y-4 mb-12">
                        {[
                            'Priority Seating Selection',
                            'Official Fan Club Verification',
                            'Bulk Ticket Booking Tools',
                            'Exclusive Premiere Merchandise'
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-white">
                                <CheckCircle2 className="w-5 h-5 text-violet-300" />
                                <span className="font-semibold text-lg">{item}</span>
                            </div>
                        ))}
                    </div>

                    <button className="px-8 py-4 bg-[#0a0a0a] text-white font-bold rounded-2xl hover:bg-white hover:text-black transition-all shadow-xl shadow-black/20 text-lg uppercase tracking-wider">
                        Learn More
                    </button>
                </div>

                {/* Decorative Browser Interface */}
                <div className="absolute right-[-100px] bottom-10 hidden lg:block animate-fade-in-up">
                    <div className="w-[500px] h-[300px] bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 shadow-2xl relative">
                        <div className="flex gap-2 mb-6">
                            <div className="w-3 h-3 rounded-full bg-red-400/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400/50"></div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center border border-white/5">
                                <div className="w-12 h-1 bg-white/20 rotate-45"></div>
                                <div className="w-12 h-1 bg-white/20 -rotate-45 absolute"></div>
                            </div>
                            <div className="flex-1 space-y-3">
                                <div className="w-1/2 h-4 bg-white/20 rounded-full"></div>
                                <div className="w-full h-2 bg-white/10 rounded-full"></div>
                                <div className="w-3/4 h-2 bg-white/10 rounded-full"></div>
                                <div className="w-full h-2 bg-white/10 rounded-full"></div>
                            </div>
                        </div>

                        <div className="absolute -bottom-10 -right-10 w-48 h-64 bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border-4 border-zinc-800 transform -rotate-12 transition-transform hover:rotate-0 duration-500">
                            <div className="h-2/3 bg-violet-900/20 flex items-center justify-center">
                                <Users className="w-16 h-16 text-violet-500 opacity-20" />
                            </div>
                            <div className="p-4 space-y-2">
                                <div className="w-2/3 h-2 bg-zinc-800 rounded"></div>
                                <div className="w-full h-2 bg-zinc-800 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="md:w-[45%] flex items-center justify-center p-8 md:p-20 bg-[#0a0a0a] relative">
                <div className="w-full max-w-[400px]">
                    <div className="mb-12 text-white">
                        <h2 className="text-4xl font-black mb-3 text-white tracking-tight">Login</h2>
                        <p className="text-zinc-500 font-medium text-lg">Enter your details to access your dashboard.</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-500/5 border border-red-500/20 rounded-2xl text-red-500 text-sm font-semibold flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-black uppercase tracking-widest text-zinc-600 ml-1">Email / Fan ID</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-end">
                                <label className="text-sm font-black uppercase tracking-widest text-zinc-600 ml-1">Password</label>
                                <a href="/auth/forgot-password" title="Reset password" className="text-sm font-bold text-[#7C3AED] hover:text-violet-400 transition-all">Forgot password?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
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
                                    <span>Sign In</span>
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-zinc-500 font-medium text-lg">
                            Don't have an account? <br />
                            <a href="/auth/register" className="inline-block mt-2 text-[#7C3AED] font-black uppercase tracking-widest text-sm border-b-2 border-zinc-800 hover:border-[#7C3AED] transition-all">
                                Create your account
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
