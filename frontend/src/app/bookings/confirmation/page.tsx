"use client";

import { useSearchParams } from 'next/navigation';
import { use, useEffect, useState, Suspense } from 'react';
import { Ticket, Calendar, MapPin, CheckCircle, Share2, Download, Home } from 'lucide-react';
import Link from 'next/link';

// Helper component to wrap useSearchParams in Suspense boundary
function TicketContent() {
    const searchParams = useSearchParams();
    const [bookingDetails, setBookingDetails] = useState<any>(null);

    useEffect(() => {
        if (searchParams) {
            setBookingDetails({
                bookingId: searchParams.get('bookingId'),
                amount: searchParams.get('amount'),
                seats: searchParams.get('seats')?.split(','),
                showId: searchParams.get('showId'),
                email: searchParams.get('email'),
                movieName: "Devara Part 1", // Mock
                theatre: "PVR Sathyam", // Mock
                screen: "Screen 1", // Mock
                time: "04:00 AM" // Mock
            });
        }
    }, [searchParams]);

    if (!bookingDetails) return null;

    return (
        <div className="min-h-screen bg-transparent px-4 py-24 md:py-32">
            <div className="bg-white text-black max-w-4xl mx-auto rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up printable-ticket">
                {/* Ticket Header */}
                <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-8 text-white flex justify-between items-start relative overflow-hidden">
                    <div className="z-10">
                        <div className="flex items-center gap-3 mb-4 opacity-90 no-print">
                            <CheckCircle className="w-6 h-6 text-green-400 fill-current bg-white rounded-full" />
                            <span className="font-bold tracking-wider uppercase text-sm">Booking Confirmed</span>
                        </div>
                        <h1 className="text-4xl font-black mb-2">{bookingDetails.movieName}</h1>
                        <p className="opacity-80 font-medium text-lg">First Day First Show</p>
                    </div>
                    <div className="text-right z-10">
                        <p className="text-xs opacity-70 uppercase tracking-widest mb-1">Booking ID</p>
                        <p className="font-mono text-xl font-bold tracking-wider">{bookingDetails.bookingId}</p>
                    </div>
                    {/* Decorative Circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-32 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full -ml-8 -mb-16 blur-xl"></div>
                </div>

                {/* Ticket Body */}
                <div className="p-6 md:p-12">
                    <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                        {/* Left Details */}
                        <div className="flex-1 space-y-6 md:space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-lg md:rounded-xl flex items-center justify-center text-gray-500 shrink-0">
                                    <Calendar className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] md:text-sm text-gray-400 font-bold uppercase tracking-wider mb-0.5 md:mb-1">Date & Time</p>
                                    <p className="text-lg md:text-xl font-bold">Fri, 27 Mar 2026</p>
                                    <p className="text-sm md:text-base text-gray-500">{bookingDetails.time}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-lg md:rounded-xl flex items-center justify-center text-gray-500 shrink-0">
                                    <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] md:text-sm text-gray-400 font-bold uppercase tracking-wider mb-0.5 md:mb-1">Theatre</p>
                                    <p className="text-lg md:text-xl font-bold">{bookingDetails.theatre}</p>
                                    <p className="text-sm md:text-base text-gray-500">{bookingDetails.screen}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-lg md:rounded-xl flex items-center justify-center text-gray-500 shrink-0">
                                    <Ticket className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] md:text-sm text-gray-400 font-bold uppercase tracking-wider mb-0.5 md:mb-1">Seats</p>
                                    <div className="flex flex-wrap gap-2">
                                        {bookingDetails.seats?.map((seat: string) => (
                                            <span key={seat} className="px-2 md:px-3 py-1 bg-violet-100 text-violet-700 font-bold rounded text-xs md:text-sm border border-violet-200">
                                                {seat}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs md:text-sm text-gray-400 mt-2">{bookingDetails.seats?.length} Tickets</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Payment & QR */}
                        <div className="flex-1 border-t md:border-t-0 md:border-l border-dashed border-gray-200 pt-8 md:pt-0 md:pl-12 flex flex-col justify-between">
                            <div>
                                <p className="text-[10px] md:text-sm text-gray-400 font-bold uppercase tracking-wider mb-4">Payment Summary</p>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Ticket Price</span>
                                        <span className="font-bold">₹ {bookingDetails.amount}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">FDFS Surcharge</span>
                                        <span className="font-bold">₹ 0</span>
                                    </div>
                                    <div className="border-t border-gray-100 my-4 pt-4 flex justify-between items-center text-xl font-black text-violet-600">
                                        <span>Total Paid</span>
                                        <span>₹ {bookingDetails.amount}</span>
                                    </div>
                                </div>
                                <p className="text-[10px] text-gray-400">Transaction ID: {bookingDetails.bookingId}</p>
                            </div>

                            <div className="mt-8 flex flex-col items-center">
                                {/* Mock QR Code */}
                                <div className="bg-white p-3 md:p-4 border border-gray-200 rounded-xl shadow-sm">
                                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${bookingDetails.bookingId}`} alt="Ticket QR" className="w-24 h-24 md:w-32 md:h-32 opacity-90" />
                                </div>
                                <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest font-bold">Scan for Entrance</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ticket Footer Actions */}
                <div className="bg-gray-50 border-t border-gray-100 p-6 flex flex-col sm:flex-row justify-between items-center gap-6 no-print">
                    <Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-black font-bold text-sm transition-colors order-2 sm:order-1">
                        <Home className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <div className="flex flex-wrap justify-center gap-3 order-1 sm:order-2">
                        <button
                            onClick={() => {
                                if (navigator.share) {
                                    navigator.share({
                                        title: `${bookingDetails.movieName} - FDFS Ticket`,
                                        text: `I'm going to ${bookingDetails.movieName} FDFS! Booking ID: ${bookingDetails.bookingId}`,
                                        url: window.location.href
                                    });
                                } else {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert('Link copied to clipboard!');
                                }
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-xs font-bold text-gray-700 transition-colors shadow-sm"
                        >
                            <Share2 className="w-4 h-4" />
                            Share
                        </button>
                        <Link
                            href={`/bookings/track?id=${bookingDetails.bookingId}`}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
                        >
                            <Ticket className="w-4 h-4" />
                            Track Order
                        </Link>
                        <button
                            onClick={() => {
                                // Generate PDF using browser print
                                window.print();
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-xs font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-black/20"
                        >
                            <Download className="w-4 h-4" />
                            Ticket
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function BookingConfirmation() {
    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans py-32 px-4 relative overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/20 blur-[150px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full"></div>
            </div>

            <div className="container mx-auto relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400 mb-2">You're going to the FDFS!</h2>
                    <p className="text-gray-400">Your seats are locked. Get ready for the madness.</p>
                </div>

                <Suspense fallback={<div className="text-center text-white">Loading ticket...</div>}>
                    <TicketContent />
                </Suspense>
            </div>
        </div>
    );
}
