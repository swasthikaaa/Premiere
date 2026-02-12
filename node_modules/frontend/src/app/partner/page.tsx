"use client";

import { Handshake, Users, ArrowRight, Building, Mail, Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function PartnerWithUs() {
    return (
        <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
            {/* Hero Section */}
            <div className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-black pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
                        <Handshake className="w-3 h-3" />
                        FDFS Business Network
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 font-montserrat leading-none animate-fade-in-up delay-100">
                        Maximize Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">Box Office</span>
                    </h1>
                    <p className="text-xl text-gray-400 leading-relaxed font-light mb-10 animate-fade-in-up delay-200">
                        Partner with the most active fan community platform. Fill your seats for the First Day First Show instantly.
                    </p>
                    <div className="flex justify-center gap-4 animate-fade-in-up delay-300">
                        <a href="#contact" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold uppercase tracking-wider shadow-lg shadow-blue-900/20 transition-all transform hover:-translate-y-1">
                            Become a Partner
                        </a>
                        <Link href="/dashboard" className="px-8 py-4 bg-gray-900 hover:bg-gray-800 text-gray-300 border border-gray-800 rounded-lg font-bold uppercase tracking-wider transition-all">
                            View Platform
                        </Link>
                    </div>
                </div>
            </div>

            {/* Benefits Grid */}
            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: 'Theatres', icon: Building, desc: 'List your FDFS shows and get 100% occupancy guaranteed by fan clubs.' },
                        { title: 'Fan Clubs', icon: Users, desc: 'Officially register your club, book bulk tickets, and organize celebrations.' },
                        { title: 'Distributors', icon: Film, desc: 'Promote your movie directly to the most hardcore audience base.' }
                    ].map((item, i) => (
                        <div key={i} className="bg-gray-900/50 p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all hover:shadow-2xl hover:shadow-blue-900/10 group">
                            <div className="w-14 h-14 bg-blue-900/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <item.icon className="w-7 h-7 text-blue-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 font-montserrat">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact Form Section */}
            <div id="contact" className="bg-blue-950/20 border-t border-white/5 py-24 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 items-center">
                    <div className="flex-1">
                        <h2 className="text-4xl font-black uppercase mb-6 font-montserrat">Let's Talk Business</h2>
                        <ul className="space-y-6 text-gray-300">
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400"><Mail className="w-5 h-5" /></div>
                                <span>partners@fdfs-premiere.com</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400"><Phone className="w-5 h-5" /></div>
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400"><Building className="w-5 h-5" /></div>
                                <span>FDFS Headquarters, Chennai</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex-1 w-full max-w-lg bg-black border border-gray-800 p-8 rounded-2xl shadow-2xl">
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Company Name</label>
                                    <input type="text" className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="PVR Cinemas" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Contact Person</label>
                                    <input type="text" className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="John Doe" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Email Address</label>
                                <input type="email" className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="business@example.com" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Partnership Type</label>
                                <select className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors">
                                    <option>Theatre Partnership</option>
                                    <option>Fan Club Registration</option>
                                    <option>Distribution Rights</option>
                                    <option>Advertising / Sponsorship</option>
                                </select>
                            </div>
                            <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow-lg shadow-blue-900/30 flex justify-center items-center gap-2">
                                <MessageCircle className="w-5 h-5" /> Send Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper icon component
function Film({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 3v18" /><path d="M3 7.5h4" /><path d="M3 12h18" /><path d="M3 16.5h4" /><path d="M17 3v18" /><path d="M17 7.5h4" /><path d="M17 16.5h4" /></svg>
    )
}
