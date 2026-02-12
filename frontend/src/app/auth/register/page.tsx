"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight, Lock, Mail, User, CheckCircle2, PlayCircle, Users } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        fanClubName: '',
        role: 'public'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/auth/login');
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch (err: any) {
            setError("Connection failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex flex-col md:flex-row font-sans text-white">
            {/* Marketing Side */}
            <div className="md:w-[50%] bg-[#7C3AED] p-8 md:p-20 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -ml-20 -mt-20"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-400/30 blur-3xl rounded-full -mr-20 -mb-20"></div>

                <div className="relative z-10 max-w-xl text-white">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <Users className="w-6 h-6 text-[#7C3AED]" />
                        </div>
                        <span className="text-white font-black uppercase tracking-widest text-sm">Join the Elite</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-black leading-tight mb-8">
                        Lead Your <br />
                        <span className="text-violet-200">Fan Community
                            <br />To Greatness</span>
                    </h1>

                    <p className="text-violet-50 text-xl font-medium mb-10 opacity-90 leading-relaxed">
                        Create your account today and gain access to the most powerful premiere booking engine in the industry.
                    </p>

                    <div className="space-y-4 mb-12 text-white">
                        {[
                            'Verify as a Fan Club Leader',
                            'Unlock Exclusive Member Rates',
                            'Real-time Seat Locking Powers',
                            'Official Platform Certification'
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-violet-300" />
                                <span className="font-semibold text-lg">{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="p-6 bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl">
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-3 text-white">
                                {[1, 2, 3, 4].map(i => (
                                    <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-[#7C3AED] bg-zinc-800" alt="User" />
                                ))}
                            </div>
                            <p className="font-bold">10,000+ Club Leaders Joined</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="md:w-[50%] flex items-center justify-center p-8 md:p-20 bg-[#0a0a0a] relative overflow-y-auto">
                <div className="w-full max-w-[440px]">
                    <div className="mb-10 text-white">
                        <h2 className="text-4xl font-black mb-3 tracking-tight">Create Account</h2>
                        <p className="text-zinc-500 font-medium text-lg">Start your official fan club journey today.</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-500/5 border border-red-500/20 rounded-2xl text-red-500 text-sm font-semibold flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-6">
                        <div className="space-y-5 text-white">
                            <div className="space-y-2 text-[#1a1a1a]">
                                <label className="text-xs font-black uppercase tracking-widest text-zinc-600 ml-1">Full Name</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-3.5 pl-12 pr-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 text-[#1a1a1a]">
                                <label className="text-xs font-black uppercase tracking-widest text-zinc-600 ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-3.5 pl-12 pr-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 text-[#1a1a1a]">
                                <label className="text-xs font-black uppercase tracking-widest text-zinc-600 ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-[#7C3AED] transition-colors" />
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full bg-[#111] border-2 border-zinc-800 rounded-2xl py-3.5 pl-12 pr-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-zinc-800 mt-4">
                            <label className="flex items-center gap-4 cursor-pointer group mb-4 p-4 bg-[#111] border-2 border-zinc-800 rounded-2xl transition-all hover:border-[#7C3AED] hover:bg-[#111]">
                                <div className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${formData.role === 'fan_club_leader' ? 'bg-[#7C3AED] border-[#7C3AED]' : 'bg-zinc-800 border-zinc-700 group-hover:border-zinc-600'}`}>
                                    {formData.role === 'fan_club_leader' && <div className="w-2 h-2 bg-white rounded-full" />}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={formData.role === 'fan_club_leader'}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.checked ? 'fan_club_leader' : 'public' })}
                                    className="hidden"
                                />
                                <span className="text-sm font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-200 transition-all">I am a Fan Club Leader</span>
                            </label>

                            {formData.role === 'fan_club_leader' && (
                                <div className="animate-fade-in-up space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-[#7C3AED] ml-1">Fan Club Name</label>
                                    <input
                                        type="text"
                                        value={formData.fanClubName}
                                        onChange={(e) => setFormData({ ...formData, fanClubName: e.target.value })}
                                        className="w-full bg-[#111] border-2 border-[#7C3AED]/20 rounded-2xl py-3.5 px-4 text-lg outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-500/10 transition-all font-semibold text-white"
                                        placeholder="e.g. Madurai Mani Fans"
                                        required
                                    />
                                </div>
                            )}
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
                                    <span>Create Account</span>
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>

                        <div className="text-center mt-6 text-zinc-500 font-medium text-lg">
                            <p>
                                Already have an account? <br />
                                <a href="/auth/login" className="inline-block mt-2 text-[#7C3AED] font-black uppercase tracking-widest text-sm border-b-2 border-zinc-800 hover:border-[#7C3AED] transition-all text-center">
                                    Login here
                                </a>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
