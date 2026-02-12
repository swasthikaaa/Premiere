"use client";

import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Film, User, Ticket, Menu, X, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const isExcludedPage = pathname?.startsWith('/auth') || pathname?.startsWith('/admin');

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    return (
        <>
            {!isExcludedPage && (
                <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 shadow-2xl transition-all duration-300 no-print">
                    <nav className="container mx-auto px-6 h-20 flex justify-between items-center relative z-20">
                        {/* Logo area */}
                        <Link href="/dashboard" className="group flex items-center gap-3 relative overflow-hidden">
                            <div className="bg-gradient-to-tr from-violet-600 to-violet-500 p-2.5 rounded-lg shadow-lg shadow-violet-600/20 transform group-hover:rotate-12 transition-transform duration-300">
                                <Ticket className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex flex-col leading-none">
                                <h1 className="text-2xl font-black tracking-tighter uppercase font-montserrat">
                                    <span className="text-white">FDFS</span>
                                    <span className="text-violet-500">NOW</span>
                                </h1>
                                <span className="text-[10px] tracking-[0.2em] text-gray-400 uppercase font-medium group-hover:text-violet-400 transition-colors">First Day First Show</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-8">
                            <Link href="/dashboard" className="text-sm font-bold text-gray-300 hover:text-white tracking-wide transition-colors uppercase relative group">
                                Home
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-500 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link href="/fan-club" className="text-sm font-bold text-gray-300 hover:text-white tracking-wide transition-colors uppercase relative group flex items-center gap-2">
                                Fan Clubs
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-500 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link href="/theatres" className="text-sm font-bold text-gray-300 hover:text-white tracking-wide transition-colors uppercase relative group">
                                Theatres
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-500 transition-all group-hover:w-full"></span>
                            </Link>
                            <Link href="/bookings" className="text-sm font-bold text-gray-300 hover:text-white tracking-wide transition-colors uppercase relative group">
                                My Tickets
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-500 transition-all group-hover:w-full"></span>
                            </Link>

                            <div className="h-6 w-px bg-gray-800 mx-2"></div>

                            <Link href="/" className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold text-sm transition-all flex items-center gap-2 group">
                                <User className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                                <span>Logout</span>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 text-white hover:text-violet-400 z-50 relative transition-colors"
                            aria-label="Toggle Menu"
                        >
                            {isMenuOpen ? <X className="w-9 h-9" /> : <Menu className="w-9 h-9" />}
                        </button>
                    </nav>
                </header>
            )}

            {/* Mobile Navigation Overlay - Moved out of header for better stacking */}
            {!isExcludedPage && isMenuOpen && (
                <div className="fixed inset-0 bg-black/95 z-[9999] lg:hidden flex flex-col p-8 animate-fade-in overflow-y-auto">
                    <div className="flex justify-between items-center mb-12">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center">
                                <Ticket className="text-white w-6 h-6" />
                            </div>
                            <span className="text-xl font-black tracking-tighter text-white">FDFS<span className="text-violet-500">NOW</span></span>
                        </div>
                        <button
                            onClick={() => setIsMenuOpen(false)}
                            className="p-2 text-white hover:text-violet-500 transition-colors"
                            aria-label="Close Menu"
                        >
                            <X className="w-10 h-10" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-4">
                        <Link href="/dashboard" className="text-xl font-bold uppercase text-white hover:text-violet-500 transition-colors border-b border-white/5 pb-4 flex justify-between items-center group">
                            Home
                            <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-violet-500 transition-colors" />
                        </Link>
                        <Link href="/fan-club" className="text-xl font-bold uppercase text-white hover:text-violet-500 transition-colors border-b border-white/5 pb-4 flex justify-between items-center group">
                            Fan Clubs
                            <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-violet-500 transition-colors" />
                        </Link>
                        <Link href="/theatres" className="text-xl font-bold uppercase text-white hover:text-violet-500 transition-colors border-b border-white/5 pb-4 flex justify-between items-center group">
                            Theatres
                            <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-violet-500 transition-colors" />
                        </Link>
                        <Link href="/bookings" className="text-xl font-bold uppercase text-white hover:text-violet-500 transition-colors border-b border-white/5 pb-4 flex justify-between items-center group">
                            My Tickets
                            <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-violet-500 transition-colors" />
                        </Link>
                    </div>

                    <div className="mt-auto pt-10">
                        <Link href="/" className="flex items-center justify-center w-full py-4 bg-white text-black rounded-xl font-bold text-lg uppercase tracking-tight shadow-xl transition-transform active:scale-95">
                            Sign Out
                        </Link>
                    </div>
                </div>
            )}

            <main>{children}</main>

            {!isExcludedPage && (
                <footer className="bg-black border-t border-white/10 pt-20 pb-10 mt-auto no-print">
                    <div className="container mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-gray-600">© 2026 FDFS Premiere Platform. All rights reserved.</p>
                    </div>
                </footer>
            )}
        </>
    );
}
