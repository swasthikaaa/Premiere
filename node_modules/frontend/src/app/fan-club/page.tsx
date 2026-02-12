"use client";

import { useEffect, useState } from 'react';
import { Users, Star, Trophy, ArrowUpRight, Crown, MapPin, Calendar, Search } from 'lucide-react';
import Link from 'next/link';

export default function FanClubList() {
    const [fanClubs, setFanClubs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredClubs = fanClubs.filter(club =>
        club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        // Simulate fetching from admin-added data
        fetch('/api/fan-clubs')
            .then(res => res.json())
            .then(data => {
                setFanClubs(data);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading fan clubs...</div>;
    }

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-violet-500 selection:text-white">
            {/* Header / Hero */}
            <div className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-violet-900/20 to-black pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-900/30 border border-violet-500/30 text-violet-400 text-xs font-bold uppercase tracking-widest mb-6">
                                <Crown className="w-3 h-3 text-yellow-500" />
                                Official Communities
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 font-montserrat leading-none">
                                Join the <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-indigo-500">Celebration</span>
                            </h1>
                            <p className="text-lg text-gray-400 leading-relaxed font-light max-w-lg">
                                Be part of the biggest FDFS celebrations. Secure early access tickets, organize mass entries, and dominate the leaderboard.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
                                <Link
                                    href="/fan-club/register"
                                    className="relative flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 border border-violet-500/50 rounded-lg font-bold uppercase tracking-wider text-white transition-all transform group-hover:-translate-y-1"
                                >
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span>Register Club</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="mt-16 relative max-w-xl">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-500" />
                        </div>
                        <input
                            type="text"
                            placeholder="Find your tribe (e.g. 'Vijay', 'Madurai')"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
                        />
                    </div>
                </div>
            </div>

            {/* Clubs Grid */}
            <div className="container mx-auto px-6 pb-24">
                <div className="flex items-center gap-3 mb-10">
                    <div className="w-1 h-8 bg-gradient-to-b from-yellow-500 to-orange-500"></div>
                    <h2 className="text-2xl font-bold uppercase tracking-wide font-montserrat">Trending Clubs</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-24">
                    {filteredClubs.length > 0 ? (
                        filteredClubs.map((club: any) => (
                            <div key={club.id} className="group relative bg-gray-900/50 rounded-3xl overflow-hidden border border-white/5 hover:border-violet-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-900/10">
                                {/* Image Background */}
                                <div className="absolute inset-0">
                                    <img src={club.image} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 grayscale-[30%] group-hover:grayscale-0" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                                </div>

                                <div className="relative p-8 md:p-10 h-full flex flex-col justify-between min-h-[320px]">
                                    <div className="flex justify-between items-start">
                                        <div className="inline-flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-lg">
                                            <span className="text-[10px] text-gray-400 font-bold uppercase">Rank</span>
                                            <span className="text-2xl font-black text-white italic">#{club.rank}</span>
                                        </div>
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border backdrop-blur-md ${club.tier === 'Diamond' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' :
                                            club.tier === 'Platinum' ? 'bg-slate-300/10 text-slate-300 border-slate-300/20' :
                                                'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                            }`}>
                                            {club.tier} Tier
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl md:text-4xl font-black uppercase italic mb-3 font-montserrat leading-none text-white group-hover:text-violet-200 transition-colors">
                                            {club.name}
                                        </h3>

                                        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-300 mb-6">
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-4 h-4 text-violet-500" />
                                                {club.location}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Users className="w-4 h-4 text-violet-500" />
                                                {club.members.toLocaleString()} Members
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Next Celebration</p>
                                                <p className="font-bold text-lg text-white group-hover:text-yellow-400 transition-colors">{club.nextShow}</p>
                                            </div>
                                            <Link
                                                href={`/fan-club/${club.id}`}
                                                className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-45 transition-all duration-300 shadow-lg shadow-white/20"
                                            >
                                                <ArrowUpRight className="w-6 h-6 stroke-[3]" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center bg-gray-900/20 rounded-3xl border border-dashed border-white/10">
                            <div className="text-gray-500 mb-2">No clubs found matching "{searchQuery}"</div>
                            <button
                                onClick={() => setSearchQuery('')}
                                className="text-violet-500 font-bold hover:underline"
                            >
                                Clear search
                            </button>
                        </div>
                    )}
                </div>

                {/* Leaderboard Table Re-styled */}
                <div className="bg-gray-900/30 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm">
                    <div className="p-8 border-b border-white/5 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                                <Trophy className="w-6 h-6 text-yellow-500" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white font-montserrat uppercase">Competition Leaderboard</h2>
                                <p className="text-sm text-gray-400">Top performing clubs this season</p>
                            </div>
                        </div>
                        <button className="text-sm font-bold text-violet-500 hover:text-violet-400 transition-colors uppercase tracking-wider">
                            View Full Standings
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-white/5">
                                    <th className="p-6 pl-8">Rank</th>
                                    <th className="p-6">Club Details</th>
                                    <th className="p-6 text-center">FDFS Shows</th>
                                    <th className="p-6 text-center">Engagement</th>
                                    <th className="p-6 text-right pr-8">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { rank: 1, name: 'Thalapathy Vijay Makkal Iyakkam', shows: 42, score: '98%', status: 'Dominating' },
                                    { rank: 2, name: 'AK Fans Club - Madurai', shows: 38, score: '95%', status: 'Elite' },
                                    { rank: 3, name: 'Suriya Brothers', shows: 29, score: '88%', status: 'Rising' },
                                    { rank: 4, name: 'Superstar Rajini Fans', shows: 51, score: '99%', status: 'Legendary' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-6 pl-8">
                                            <span className={`font-black text-lg ${i === 0 ? 'text-yellow-500' : 'text-gray-400'}`}>#{row.rank}</span>
                                        </td>
                                        <td className="p-6">
                                            <div className="font-bold text-white font-montserrat group-hover:text-violet-400 transition-colors">{row.name}</div>
                                            <div className="text-xs text-gray-500 mt-1">ID: FC-{1000 + i}</div>
                                        </td>
                                        <td className="p-6 text-center font-mono text-gray-300">{row.shows}</td>
                                        <td className="p-6 text-center">
                                            <div className="inline-block px-3 py-1 bg-green-900/20 text-green-400 rounded text-xs font-bold border border-green-500/20">
                                                {row.score}
                                            </div>
                                        </td>
                                        <td className="p-6 pr-8 text-right">
                                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{row.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
