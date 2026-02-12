"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Mock bookings
const MOCK_BOOKINGS = [
    {
        id: '67ab3c4d5e...',
        bookingRef: 'FDFS-DEV-001',
        movieTitle: 'Devara Part 1',
        theatre: 'PVR Sathyam',
        showTime: '04:00 AM (FDFS)',
        seatIds: ['A1', 'A2', 'A3', 'A4'],
        totalPrice: 2000,
        status: 'confirmed',
        role: 'fan_club_leader', // Context of user
        createdAt: '2026-03-20T10:00:00Z'
    },
    {
        id: '67ab3c4d5e...2',
        bookingRef: 'FDFS-VDA-099',
        movieTitle: 'VidaaMuyarchi',
        theatre: 'Rohini Silver Screens',
        showTime: '01:00 AM (Midnight Premiere)',
        seatIds: ['C12', 'C13'],
        totalPrice: 1500,
        status: 'pending',
        role: 'public',
        createdAt: '2026-04-30T10:00:00Z'
    }
];

export default function Bookings() {
    const [bookings, setBookings] = useState<any[]>([]);

    useEffect(() => {
        // fetch('/api/bookings')
        setBookings(MOCK_BOOKINGS);
    }, []);

    return (
        <div className="min-h-screen bg-gray-950 text-white p-4 pt-24">
            <div className="container mx-auto max-w-4xl">
                <h1 className="text-3xl font-bold mb-8 border-l-4 border-violet-600 pl-4">My Bookings</h1>

                {bookings.length === 0 ? (
                    <div className="text-center text-gray-500 py-20">No bookings found. Get ready for FDFS!</div>
                ) : (
                    <div className="space-y-6">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:border-gray-500 transition-colors printable-ticket">
                                <div className="flex flex-col md:flex-row">
                                    {/* Ticket Stub Visual */}
                                    <div className="bg-violet-700 p-6 flex flex-col justify-center items-center text-center w-full md:w-32 border-b md:border-b-0 md:border-r border-dashed border-gray-900 relative">
                                        <span className="text-4xl font-bold opacity-80 rotate-0 md:-rotate-90 whitespace-nowrap">TICKET</span>
                                        <div className="absolute -left-2 top-1/2 w-4 h-4 bg-gray-950 rounded-full"></div>
                                        <div className="absolute -right-2 top-1/2 w-4 h-4 bg-gray-950 rounded-full"></div>
                                    </div>

                                    <div className="p-6 flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-white">{booking.movieTitle}</h3>
                                                <p className="text-gray-400 text-sm mt-1">{booking.theatre} | <span className="text-violet-400 font-bold">{booking.showTime}</span></p>
                                            </div>
                                            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${booking.status === 'confirmed' ? 'bg-green-900/50 text-green-400 border border-green-700' : 'bg-yellow-900/50 text-yellow-500 border border-yellow-700'}`}>
                                                {booking.status}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                            <div>
                                                <p className="text-gray-500">Booking Ref</p>
                                                <p className="font-mono text-white">{booking.bookingRef}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-500">Seats</p>
                                                <p className="font-bold text-white">{booking.seatIds.join(', ')} <span className="text-gray-600 font-normal">({booking.seatIds.length} Seats)</span></p>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-end border-t border-gray-700 pt-4 mt-2">
                                            <div>
                                                <p className="text-gray-500 text-xs">Total Amount</p>
                                                <p className="text-xl font-bold">₹ {booking.totalPrice}</p>
                                            </div>
                                            <div className="flex gap-3 no-print">
                                                <button
                                                    onClick={() => window.print()}
                                                    className="text-sm text-gray-400 hover:text-white underline"
                                                >
                                                    Download PDF
                                                </button>
                                                <Link
                                                    href={`/bookings/track?id=${booking.bookingRef}`}
                                                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm font-bold transition-colors"
                                                >
                                                    Track Status
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
