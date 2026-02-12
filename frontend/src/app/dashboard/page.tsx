"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Film, User, Tag, Star, Calendar, Music, Flame, Lock, ChevronRight, PlayCircle, Ticket } from 'lucide-react';

interface Movie {
    _id: string;
    title: string;
    releaseDate: string;
    posterUrl: string;
    genre: string[];
    fdfsStatus?: string;
    fanClubOnly?: boolean;
    countdown?: string;
}

export default function Dashboard() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [heroImage, setHeroImage] = useState('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Fetch movies from API
        fetch('/api/movies')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setMovies(data);
                    setError(null);
                } else {
                    console.error('API Error:', data);
                    setError(data.error || 'Failed to sync with backend');
                    setMovies([]);
                }
            })
            .catch(err => {
                console.error('Network Error:', err);
                setError('Backend server unreachable');
                setMovies([]);
            });

        // Fetch active hero image
        fetch('/api/assets/active_hero')
            .then(res => res.json())
            .then(data => {
                if (data && data.url) {
                    setHeroImage(data.url);
                }
            })
            .catch(err => console.error('Failed to fetch hero image:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Syncing Cinematic Database...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Flame className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">Connection Error</h2>
                    <p className="text-gray-400 mb-8 font-light italic">"{error}"</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all uppercase tracking-widest text-sm"
                    >
                        Try Reconnecting
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white font-sans overflow-hidden">

            {/* Hero Section */}
            <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden pt-32">
                {/* Cinematic Backdrop Video/Image Simulation */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImage}
                        alt="Cinema Audience"
                        className="w-full h-full object-cover opacity-60 scale-105 animate-pan-cinematic"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60"></div>
                </div>

                <div className="z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center pb-24">
                    {/* Animated Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-600/10 border border-violet-500/30 text-violet-500 font-bold uppercase tracking-widest text-xs mb-8 animate-fade-in-up backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse"></span>
                        <span>The Biggest Celebration in Cinema</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter text-white drop-shadow-2xl animate-fade-in-up delay-100 flex flex-col leading-[0.9]">
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">FIRST DAY</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-orange-500 to-yellow-500 relative z-10 p-2">
                            FIRST SHOW
                        </span>
                    </h1>

                    <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-fade-in-up delay-200">
                        Experience the raw energy of FDFS. <br /><span className="text-white font-medium">Book premium seats</span> before the general public with exclusive Fan Club access.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 w-full justify-center items-center animate-fade-in-up delay-300">
                        <Link href="#premiere-films" className="group relative px-8 py-4 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold text-lg shadow-2xl shadow-violet-900/40 transition-all hover:-translate-y-1 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            <span className="flex items-center gap-3">
                                <Ticket className="w-5 h-5 fill-current" />
                                Book Tickets Now
                            </span>
                        </Link>
                        <Link href="/fan-club" className="group px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-full font-bold text-lg transition-all hover:-translate-y-1 flex items-center gap-3">
                            <User className="w-5 h-5 group-hover:text-yellow-400 transition-colors" />
                            <span>Join Fan Club</span>
                            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-white rounded-full animate-scroll"></div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="border-y border-white/5 bg-black/50 backdrop-blur-md relative z-20 -mt-20 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-2xl">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
                    {[
                        { label: 'Theatres', value: '50+', icon: Film, color: 'text-yellow-500' },
                        { label: 'Active Fans', value: '2.5L+', icon: User, color: 'text-violet-500' },
                        { label: 'Cities', value: '12', icon: Tag, color: 'text-blue-500' },
                        { label: 'Shows', value: '24/7', icon: PlayCircle, color: 'text-green-500' },
                    ].map((stat, i) => (
                        <div key={i} className="p-6 flex flex-col items-center justify-center group hover:bg-white/5 transition-colors first:rounded-l-2xl last:rounded-r-2xl">
                            <stat.icon className={`w-6 h-6 mb-3 ${stat.color} opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all`} />
                            <div className="text-2xl md:text-3xl font-black text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                {stat.value}
                            </div>
                            <div className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-gray-400">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Movie Grid */}
            <section id="premiere-films" className="py-24 bg-black relative">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="h-px w-8 bg-violet-600"></div>
                                <span className="text-violet-500 font-bold uppercase tracking-widest text-xs">Now Showing</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                                Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-orange-600">Premieres</span>
                            </h2>
                        </div>
                        <Link href="/movies" className="group flex items-center gap-2 text-gray-400 hover:text-white font-bold transition-colors text-sm uppercase tracking-wider">
                            View All Movies
                            <div className="bg-white/10 p-1.5 rounded-full group-hover:bg-violet-600 group-hover:text-white transition-all">
                                <ChevronRight className="w-4 h-4" />
                            </div>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {movies.map((movie) => (
                            <div key={movie._id} className="group relative bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-violet-900/10 transition-all duration-500 border border-white/5 hover:border-violet-500/30 flex flex-col h-full">
                                {/* Poster Area */}
                                <div className="aspect-[2/3] overflow-hidden relative">
                                    <img
                                        src={movie.posterUrl}
                                        alt={movie.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-100 grayscale-[20%] group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-90" />

                                    {/* Status Badges */}
                                    {movie.fanClubOnly && (
                                        <div className="absolute top-4 left-4 bg-yellow-500 text-black text-[10px] font-black uppercase px-3 py-1.5 rounded flex items-center gap-1 shadow-lg shadow-yellow-900/20">
                                            <Star className="w-3 h-3 fill-current" />
                                            <span>Fan Club Exclusive</span>
                                        </div>
                                    )}
                                    {!movie.fanClubOnly && movie.fdfsStatus === 'booking_open' && (
                                        <div className="absolute top-4 left-4 bg-green-500 text-black text-[10px] font-black uppercase px-3 py-1.5 rounded flex items-center gap-1 shadow-lg">
                                            <Flame className="w-3 h-3 fill-current" />
                                            <span>Fast Filling</span>
                                        </div>
                                    )}
                                </div>

                                {/* Content Area */}
                                <div className="p-6 flex flex-col flex-grow relative z-10 -mt-24">
                                    <div className="mb-4 flex flex-wrap gap-2">
                                        {movie.genre.map(g => (
                                            <span key={g} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/10 backdrop-blur-md rounded text-gray-200 border border-white/10 shadow-sm">
                                                {g}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="text-2xl font-black mb-1 group-hover:text-violet-500 transition-colors leading-tight line-clamp-1" title={movie.title}>{movie.title}</h3>
                                    <p className="text-gray-400 text-xs font-medium mb-6 flex items-center gap-2 uppercase tracking-wide">
                                        <Calendar className="w-3 h-3 text-violet-500" />
                                        {new Date(movie.releaseDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
                                    </p>

                                    <div className="mt-auto">
                                        {true ? ( // Mocking status as open for all backend movies for now
                                            <Link href={`/movie/${movie._id}`} className="flex items-center justify-center w-full py-3.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-bold shadow-lg shadow-violet-900/20 hover:shadow-violet-600/30 transition-all gap-2 group/btn">
                                                <Ticket className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                                                <span>Book FDFS</span>
                                            </Link>
                                        ) : movie.fdfsStatus === 'fan_club_only' ? (
                                            <Link href="/auth/login" className="flex items-center justify-center w-full py-3.5 bg-yellow-600/10 text-yellow-500 border border-yellow-600/30 hover:bg-yellow-600/20 rounded-lg font-bold transition-all gap-2 group/btn">
                                                <Lock className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                                <span>Member Access</span>
                                            </Link>
                                        ) : (
                                            <button disabled className="w-full py-3.5 bg-white/5 text-gray-500 rounded-lg font-bold border border-white/5 cursor-not-allowed flex items-center justify-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                <span>{movie.countdown}</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fan Celebration Section */}
            <section className="py-32 bg-zinc-950 relative overflow-hidden">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-600/5 blur-[150px] rounded-full pointer-events-none mix-blend-screen"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2">
                            <div className="inline-flex items-center gap-2 text-yellow-500 font-bold tracking-widest uppercase text-xs mb-4">
                                <div className="w-8 h-px bg-yellow-500"></div>
                                For the Hardcore Fans
                            </div>
                            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[1.1]">
                                Celebrate Your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-orange-600">Thalaivar</span>
                            </h2>
                            <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-lg border-l-2 border-white/10 pl-6">
                                We bridge the gap between Fan Clubs and Theatres. Organize massive celebrations, book decoration slots, and make your FDFS unforgettable.
                            </p>

                            <ul className="space-y-6 mb-12">
                                {[
                                    { text: 'Priority Booking for Leaders', sub: 'Get access 24h before public', icon: Star },
                                    { text: 'Official Banner Placement', sub: 'Reserve prime spots for 60ft cutouts', icon: Tag },
                                    { text: 'Theatre Decoration Slots', sub: 'Exclusive time for entrance decoration', icon: Calendar }
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-gray-200 group">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-500 transition-all text-gray-400">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-lg group-hover:text-violet-500 transition-colors">{item.text}</div>
                                            <div className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">{item.sub}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <Link href="/fan-club" className="inline-flex items-center justify-center px-10 py-5 bg-white text-black hover:bg-gray-200 rounded-lg font-black text-lg uppercase tracking-wide transition-transform hover:-translate-y-1 shadow-2xl shadow-white/10">
                                Register Fan Club
                            </Link>
                        </div>

                        <div className="lg:w-1/2 grid grid-cols-2 gap-6 relative">
                            {/* Floating Cards */}
                            <div className="space-y-6 mt-12">
                                <div className="bg-black p-8 rounded-2xl border border-white/10 shadow-2xl relative group overflow-hidden">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-violet-600/10 rounded-bl-full transition-all group-hover:bg-violet-600/20"></div>
                                    <Music className="w-10 h-10 text-violet-500 mb-6 relative z-10" />
                                    <h3 className="text-2xl font-bold mb-2 relative z-10">Band & Music</h3>
                                    <p className="text-sm text-gray-500 relative z-10">Coordinate drums and celebrations officially with theatre management.</p>
                                </div>
                                <div className="bg-black p-8 rounded-2xl border border-white/10 shadow-2xl relative group overflow-hidden">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-600/10 rounded-bl-full transition-all group-hover:bg-yellow-600/20"></div>
                                    <Flame className="w-10 h-10 text-yellow-500 mb-6 relative z-10" />
                                    <h3 className="text-2xl font-bold mb-2 relative z-10">Pyro Zones</h3>
                                    <p className="text-sm text-gray-500 relative z-10">Safe, designated zones for papers, flowers, and celebrations.</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="bg-gradient-to-br from-violet-600 to-violet-900 p-8 rounded-2xl shadow-2xl text-white relative group overflow-hidden flex flex-col justify-center items-center text-centeraspect-square">
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                                    <h3 className="text-5xl font-black mb-2 relative z-10">100%</h3>
                                    <p className="text-sm opacity-90 uppercase tracking-widest relative z-10">Fan Satisfaction</p>
                                </div>
                                <div className="bg-black p-8 rounded-2xl border border-white/10 shadow-2xl relative group overflow-hidden">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/10 rounded-bl-full transition-all group-hover:bg-blue-600/20"></div>
                                    <Tag className="w-10 h-10 text-blue-500 mb-6 relative z-10" />
                                    <h3 className="text-2xl font-bold mb-2 relative z-10">Banner Space</h3>
                                    <p className="text-sm text-gray-500 relative z-10">Book 60ft cutout spaces in advance securely.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
