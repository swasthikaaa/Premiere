"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layout, Image as ImageIcon, Film, Users, DollarSign, Home, LogOut } from 'lucide-react';

export default function AdminSidebar() {
    const pathname = usePathname();

    const menuItems = [
        { id: 'dashboard', name: 'Dashboard', href: '/admin', icon: Layout },
        { id: 'movies', name: 'Movies & Shows', href: '/admin/movies', icon: Film },
        { id: 'actors', name: 'Actors', href: '/admin/actors', icon: Users },
        { id: 'images', name: 'Image Assets', href: '/admin/images', icon: ImageIcon },
        { id: 'payments', name: 'Payments', href: '/admin/payments', icon: DollarSign },
    ];

    return (
        <aside className="w-64 border-r border-white/10 bg-gray-950 p-6 flex flex-col fixed h-full z-50">
            <div className="flex items-center gap-3 mb-10 text-violet-500">
                <div className="bg-violet-600 p-2 rounded-lg">
                    <Layout className="w-6 h-6 text-white" />
                </div>
                <span className="font-black text-2xl tracking-tighter uppercase font-montserrat">Admin</span>
            </div>

            <nav className="space-y-2 flex-1 relative z-10">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">Management</div>

                {menuItems.map((item) => (
                    <Link
                        key={item.id}
                        href={item.href}
                        className={`w-full text-left px-4 py-3 rounded-lg font-bold flex items-center gap-3 transition-all ${pathname === item.href
                                ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/20'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        <item.icon className="w-5 h-5" />
                        {item.name}
                    </Link>
                ))}

                <div className="mt-10 text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">Quick Links</div>
                <Link href="/dashboard" className="w-full text-left px-4 py-3 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white font-bold flex items-center gap-3 transition-colors">
                    <Home className="w-5 h-5" />
                    Public Site
                </Link>
            </nav>

            <button
                onClick={() => {
                    localStorage.removeItem('userRole');
                    window.location.href = '/';
                }}
                className="w-full text-left px-4 py-3 rounded-lg text-gray-500 hover:text-red-400 font-bold flex items-center gap-3 transition-colors border-t border-white/5 pt-6"
            >
                <LogOut className="w-5 h-5" />
                Logout
            </button>
        </aside>
    );
}
