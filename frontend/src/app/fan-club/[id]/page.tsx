"use client";

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Users, Calendar, Award } from 'lucide-react';

interface FanClub {
    id: string;
    name: string;
    description: string;
    president: string;
    location: string;
    members: number;
    founded: string;
    achievements: string[];
    upcomingEvents: { title: string, date: string, type: 'FDFS' | 'Meetup' | 'Charity' }[];
    bannerUrl: string;
}

export default function FanClubDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [club, setClub] = useState<FanClub | null>(null);

    useEffect(() => {
        // Mock API fetch
        setTimeout(() => {
            setClub({
                id,
                name: 'Thalapathy Vijay Makkal Iyakkam - Chennai Central',
                description: 'The official fan club for Thalapathy Vijay in Chennai Central. We organize massive FDFS celebrations, charity drives, and blood donation camps.',
                president: 'Saravanan',
                location: 'Chennai, Tamil Nadu',
                members: 125000,
                founded: '2010',
                achievements: ['Best Fan Club Award 2024', 'Highest Charity Contribution', 'Record FDFS Crowd'],
                upcomingEvents: [
                    { title: 'Varisu 2 FDFS Celebration', date: '2026-03-27', type: 'FDFS' },
                    { title: 'Annual Blood Donation Camp', date: '2026-04-14', type: 'Charity' }
                ],
                bannerUrl: 'https://images.unsplash.com/photo-1549488497-6003080ff524?q=80&w=2070&auto=format&fit=crop'
            });
        }, 500);
    }, [id]);

    if (!club) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading Club Details...</div>;

    return (
        <div className="min-h-screen bg-black text-white font-sans pb-20">
            {/* Hero Banner */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
                <img src={club.bannerUrl} alt={club.name} className="w-full h-full object-cover" />

                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 z-20">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-gray-300 hover:text-white mb-6 uppercase tracking-widest text-xs font-bold transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Clubs
                    </button>
                    <h1 className="text-4xl md:text-6xl font-black uppercase italic mb-4 leading-none">{club.name}</h1>
                    <div className="flex flex-wrap gap-6 text-sm md:text-base font-medium">
                        <span className="flex items-center gap-2"><MapPin className="text-violet-500 w-5 h-5" /> {club.location}</span>
                        <span className="flex items-center gap-2"><Users className="text-violet-500 w-5 h-5" /> {club.members.toLocaleString()} Members</span>
                        <span className="flex items-center gap-2"><Calendar className="text-violet-500 w-5 h-5" /> Est. {club.founded}</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-16 -mt-10 relative z-30">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <section className="bg-gray-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-black uppercase mb-4 text-violet-400">About the Club</h2>
                            <p className="text-gray-300 leading-relaxed text-lg">{club.description}</p>
                            <div className="mt-6 pt-6 border-t border-white/10">
                                <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Club President</p>
                                <p className="text-xl font-bold">{club.president}</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-3">
                                <Award className="text-yellow-500 w-8 h-8" /> Achievements
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {club.achievements.map((achievement, idx) => (
                                    <div key={idx} className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 rounded-xl flex items-center gap-4 hover:border-violet-500/50 transition-colors">
                                        <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-500 font-bold text-xl">
                                            #{idx + 1}
                                        </div>
                                        <span className="font-bold text-lg">{achievement}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-violet-900/20 border border-violet-500/30 rounded-2xl p-8 sticky top-24">
                            <h3 className="text-xl font-black uppercase mb-6">Upcoming Events</h3>
                            <div className="space-y-6">
                                {club.upcomingEvents.map((event, idx) => (
                                    <div key={idx} className="relative pl-6 border-l-2 border-violet-500">
                                        <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
                                        <p className="text-xs text-gray-400 font-mono mb-1">{event.date}</p>
                                        <h4 className="font-bold text-lg leading-tight mb-2">{event.title}</h4>
                                        <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${event.type === 'FDFS' ? 'bg-red-600 text-white' :
                                                event.type === 'Charity' ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-300'
                                            }`}>
                                            {event.type}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-8 bg-white text-black font-black uppercase py-3 rounded-lg hover:bg-gray-200 transition-colors">
                                Join Event
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
