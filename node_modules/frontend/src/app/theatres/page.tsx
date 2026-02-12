"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Film, Calendar, MapPin, ChevronRight, Speaker } from 'lucide-react';

export default function TheatreList() {
    const [theatres, setTheatres] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching from admin-added data
        fetch('/api/theatres')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setTheatres(data);
                } else {
                    setTheatres([]);
                }
                setLoading(false);
            })
            .catch(() => {
                setTheatres([]);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading theatres...</div>;
    }

    return (
        <div className="min-h-screen bg-black text-white p-4 pt-24 font-sans">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-2">
                            Premium <span className="text-violet-500">Theatres</span>
                        </h1>
                        <p className="text-gray-400">Experience cinema the way it's meant to be seen.</p>
                    </div>
                    <Link href="/partner" className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-bold uppercase tracking-wider rounded-lg transition-colors shadow-lg shadow-violet-900/40 inline-block text-center">
                        Partner with us
                    </Link>
                </div>

                <div className="space-y-6">
                    {theatres.map((theatre: any) => (
                        <div key={theatre.id} className="group bg-gray-900 rounded-xl overflow-hidden border border-white/5 hover:border-violet-600/30 transition-all shadow-xl hover:shadow-violet-900/10 transform hover:-translate-y-1">
                            <div className="flex flex-col md:flex-row">
                                {/* Theatre Image Placeholder */}
                                <div className="md:w-1/3 bg-gray-800 h-64 md:h-auto relative overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-gray-600">
                                        <Film className="w-16 h-16 opacity-20" />
                                    </div>
                                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur text-xs font-bold px-2 py-1 rounded text-white flex items-center gap-1">
                                        <MapPin className="w-3 h-3 text-violet-500" /> {theatre.location}
                                    </div>
                                </div>

                                <div className="p-8 md:w-2/3 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-3xl font-black text-white mb-2">{theatre.name}</h3>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {theatre.facilities.map((f: string) => (
                                                <span key={f} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/5 rounded text-gray-300 border border-white/10">{f}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end border-t border-white/5 pt-6 mt-4">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Next Premiere</p>
                                            <p className="text-violet-500 font-bold flex items-center gap-2">
                                                <Calendar className="w-4 h-4" /> {theatre.nextPremiere}
                                            </p>
                                        </div>
                                        <Link href="/dashboard" className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center gap-2 group-btn">
                                            Book FDFS <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
