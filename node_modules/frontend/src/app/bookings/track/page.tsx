"use client";

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, Ticket, Search } from 'lucide-react';
import Link from 'next/link';

function TrackContent() {
    const searchParams = useSearchParams();
    const id = searchParams ? searchParams.get('id') : null;
    const [trackingId, setTrackingId] = useState(id || '');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<any>(id ? {
        status: 'confirmed',
        steps: [
            { label: 'Payment Received', time: '10:30 AM', completed: true },
            { label: 'Seats Locked', time: '10:31 AM', completed: true },
            { label: 'Tickets Generated', time: '10:35 AM', completed: true },
            { label: 'Ready for Entry', time: 'Pending', completed: false }
        ],
        details: {
            movie: 'Devara Part 1',
            theatre: 'PVR Sathyam',
            seats: 'B12, B13'
        }
    } : null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setStatus({
                status: 'confirmed',
                steps: [
                    { label: 'Payment Received', time: '10:30 AM', completed: true },
                    { label: 'Seats Locked', time: '10:31 AM', completed: true },
                    { label: 'Tickets Generated', time: '10:35 AM', completed: true },
                    { label: 'Ready for Entry', time: 'Pending', completed: false }
                ],
                details: {
                    movie: 'Devara Part 1',
                    theatre: 'PVR Sathyam',
                    seats: 'B12, B13'
                }
            });
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-gray-900 border border-white/10 rounded-3xl p-8 mb-8 shadow-2xl">
                <h1 className="text-3xl font-black uppercase mb-6 font-montserrat flex items-center gap-3">
                    <Package className="w-8 h-8 text-violet-500" />
                    Track Your Ticket
                </h1>

                <form onSubmit={handleSearch} className="relative">
                    <input
                        type="text"
                        value={trackingId}
                        onChange={(e) => setTrackingId(e.target.value)}
                        placeholder="Enter Booking ID (e.g. B-12345)"
                        className="w-full bg-black/50 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-white focus:border-violet-500 outline-none font-mono"
                    />
                    <button type="submit" className="absolute right-2 top-2 w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center hover:bg-violet-700 transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                </form>
            </div>

            {loading && (
                <div className="text-center py-20">
                    <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Searching for booking {trackingId}...</p>
                </div>
            )}

            {status && !loading && (
                <div className="animate-fade-in-up">
                    <div className="bg-gray-900/50 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-md">
                        <div className="p-8 border-b border-white/5 bg-gradient-to-r from-violet-600/10 to-transparent">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Current Status</p>
                                    <h2 className="text-2xl font-bold text-violet-400 uppercase">Confirmed & Processing</h2>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Last Updated</p>
                                    <p className="font-bold">Today, 10:45 AM</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                                {status.steps.map((step: any, i: number) => (
                                    <div key={i} className="relative flex items-start gap-6 group">
                                        <div className={`z-10 w-6 h-6 rounded-full border-4 ${step.completed ? 'bg-violet-500 border-violet-900' : 'bg-gray-800 border-gray-900'} flex items-center justify-center`}>
                                            {step.completed && <CheckCircle className="w-3 h-3 text-white" />}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-center">
                                                <h3 className={`font-bold ${step.completed ? 'text-white' : 'text-gray-500'}`}>{step.label}</h3>
                                                <span className="text-xs text-gray-500">{step.time}</span>
                                            </div>
                                            {i === 0 && (
                                                <div className="mt-4 p-4 bg-black/30 rounded-xl border border-white/5">
                                                    <div className="grid grid-cols-2 gap-4 text-xs">
                                                        <div>
                                                            <p className="text-gray-500 uppercase mb-1">Movie</p>
                                                            <p className="font-bold">{status.details.movie}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500 uppercase mb-1">Theatre</p>
                                                            <p className="font-bold">{status.details.theatre}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-6 bg-white/5 flex gap-4">
                            <Link href="/dashboard" className="flex-1 py-4 bg-gray-800 hover:bg-gray-700 rounded-xl font-bold text-center transition-colors">
                                Back to Home
                            </Link>
                            <Link href={`/bookings/confirmation?bookingId=${trackingId}&amount=1500&seats=${status.details.seats}&email=mock@user.com`} className="flex-1 py-4 bg-violet-600 hover:bg-violet-700 rounded-xl font-bold text-center transition-colors shadow-lg shadow-violet-900/20">
                                View Ticket
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function TrackOrder() {
    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans py-32 px-6">
            <Suspense fallback={<div className="text-center py-20">Loading tracking module...</div>}>
                <TrackContent />
            </Suspense>
        </div>
    );
}
