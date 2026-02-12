"use client";

import { useEffect, useState, use } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Pusher component to avoid SSR issues with window object if any
// But Pusher-js handles window check internally usually. 
// We'll keep SeatGrid as a client component but ensure it handles loading states better.

import SeatGrid from '@/components/SeatGrid';

interface Movie {
    id: string;
    title: string;
    description: string;
    posterUrl: string;
    releaseDate: string;
    runtime: number; // minutes
    genre: string[];
}

export default function MovieDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch movie details from API
        fetch(`/api/movies/${id}`)
            .then(res => res.json())
            .then(data => {
                setMovie(data);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-red-600"></div>
            </div>
        );
    }

    if (!movie) return <div className="text-white text-center mt-20">Movie not found</div>;

    return (
        <div className="min-h-screen bg-gray-950 text-white pb-20">
            {/* Backdrop Blur Effect */}
            <div className="absolute top-0 left-0 w-full h-[50vh] overflow-hidden -z-10">
                <img src={movie.posterUrl} className="w-full h-full object-cover blur-3xl opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
            </div>

            <div className="container mx-auto px-4 pt-24 max-w-7xl">
                {/* Breadcrumbs */}
                <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
                    <a href="/" className="hover:text-white transition-colors">Home</a>
                    <span>/</span>
                    <a href="/movies" className="hover:text-white transition-colors">Movies</a>
                    <span>/</span>
                    <span className="text-red-500 font-medium">{movie.title}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Movie Info Sidebar */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-red-900/20 group">
                            <img
                                src={movie.posterUrl}
                                alt={movie.title}
                                className="w-full aspect-[2/3] object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold mb-3 leading-tight">{movie.title}</h1>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-bold border border-gray-700">U/A 16+</span>
                                <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-bold border border-gray-700">{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
                                {movie.genre.map(g => (
                                    <span key={g} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-bold border border-gray-700">{g}</span>
                                ))}
                            </div>
                            <div className="prose prose-invert max-w-none">
                                <p className="text-gray-400 leading-relaxed text-sm lg:text-base">{movie.description}</p>
                            </div>
                        </div>

                        {/* Theatre Selection Mock */}
                        <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <span>📍</span> Select Theatre
                            </h3>
                            <div className="space-y-3">
                                <button className="w-full text-left p-4 bg-gray-800 hover:bg-gray-700 border-l-4 border-l-red-500 rounded-r-lg flex justify-between items-center transition-all shadow-md group">
                                    <div>
                                        <p className="font-bold text-white group-hover:text-red-400 transition-colors">PVR Sathyam</p>
                                        <p className="text-xs text-gray-500 mt-1">4K Dolby Atmos • RGB Laser</p>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-xs bg-red-900/50 text-red-300 px-2 py-1 rounded mb-1 border border-red-500/20">FDFS</span>
                                        <span className="text-xs font-mono">04:00 AM</span>
                                    </div>
                                </button>
                                <button className="w-full text-left p-4 bg-gray-800 hover:bg-gray-700 border-l-4 border-l-transparent hover:border-l-gray-500 rounded-r-lg flex justify-between items-center transition-all opacity-70 hover:opacity-100">
                                    <div>
                                        <p className="font-bold text-gray-300">Casino Cinemas</p>
                                        <p className="text-xs text-gray-500 mt-1">Qube • 7.1 Sound</p>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-xs font-mono">07:00 AM</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Seat Layout Area */}
                    <div className="lg:col-span-2">
                        <div className="bg-gray-900 rounded-2xl p-6 md:p-8 border border-gray-800 shadow-2xl relative overflow-hidden">
                            {/* Decorative booking glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-gray-800 gap-4">
                                <div>
                                    <h2 className="text-2xl font-bold flex items-center gap-2">
                                        Select Seats
                                        <span className="text-xs font-normal text-gray-500 bg-gray-800 px-2 py-1 rounded">Screen 1</span>
                                    </h2>
                                    <p className="text-sm text-gray-400 mt-1">PVR Sathyam, Royapettah</p>
                                </div>
                                <div className="flex items-center gap-4 bg-gray-950 rounded-lg px-4 py-2 border border-gray-800">
                                    <div className="text-right">
                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">Release In</p>
                                        <p className="text-lg font-mono text-red-500 animate-pulse font-bold">04:59:21</p>
                                    </div>
                                </div>
                            </div>

                            {/* Seat Grid Component */}
                            <SeatGrid showId="show-123" userId="user-123" />

                            <div className="mt-8 pt-6 border-t border-gray-800 flex justify-between items-center text-xs text-gray-500">
                                <p>Prices are inclusive of GST. FDFS surcharge applied.</p>
                                <p>Secure interaction powered by Pusher & Stripe</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
