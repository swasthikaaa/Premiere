"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Pusher from 'pusher-js';

// Define seat status
type SeatState = 'available' | 'locked' | 'booked' | 'unavailable';

interface Seat {
    id: string; // e.g. "A1"
    row: string;
    number: number;
    status: SeatState;
    price: number;
    lockedBy?: string; // userId
}

// Seat Grid - For FDFS, usually block pricing or zone pricing.
// Here mock rows A-J, 1-20 seats.
const ROWS = 10;
const SEATS_PER_ROW = 20;

const initialSeats = (rows: number, seatsPerRow: number): Seat[] => {
    const seats: Seat[] = [];
    const rowLabels = "ABCDEFGHIJ".split("");
    for (let r = 0; r < rows; r++) {
        for (let c = 1; c <= seatsPerRow; c++) {
            seats.push({
                id: `${rowLabels[r]}${c}`,
                row: rowLabels[r],
                number: c,
                status: Math.random() > 0.8 ? 'booked' : 'available', // Mock existing bookings
                price: r < 2 ? 500 : 250, // FDFS Premium Rows
            });
        }
    }
    return seats;
};

export default function SeatGrid({ showId, userId }: { showId: string, userId: string }) {
    const [seats, setSeats] = useState<Seat[]>([]);
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [pusherConnected, setPusherConnected] = useState(false);
    const [userEmail, setUserEmail] = useState('');
    const [cardNum, setCardNum] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [cardName, setCardName] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const router = useRouter();

    useEffect(() => {
        // 1. Fetch initial status from API
        // fetch(`/api/shows/${showId}/seats`).then(...)
        setSeats(initialSeats(ROWS, SEATS_PER_ROW));

        // 2. Connect to Pusher for real-time updates
        const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY || 'pusher-key', {
            cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || 'mt1',
        });

        const channel = pusher.subscribe(`show-${showId}`);

        channel.bind('seat-locked', (data: { seatId: string, userId: string }) => {
            setSeats(prev => prev.map(s =>
                s.id === data.seatId ? { ...s, status: data.userId === userId ? 'locked' : 'unavailable' } : s
            ));
        });

        channel.bind('booking-confirmed', (data: { seatIds: string[] }) => {
            setSeats(prev => prev.map(s =>
                data.seatIds.includes(s.id) ? { ...s, status: 'booked' } : s
            ));
        });

        setPusherConnected(true);

        return () => {
            pusher.unsubscribe(`show-${showId}`);
            pusher.disconnect();
        };
    }, [showId, userId]);

    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) setUserEmail(storedEmail);
    }, []);

    const handlePayment = async () => {
        // Validate Inputs
        const cleanCard = cardNum.replace(/\s/g, '');
        if (!/^\d{16}$/.test(cleanCard)) {
            alert("Please enter a valid 16-digit card number.");
            return;
        }
        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            alert("Please enter expiry in MM/YY format.");
            return;
        }

        setIsProcessing(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Redirect to Confirmation
        const total = selectedSeats.reduce((sum, id) => sum + (seats.find(s => s.id === id)?.price || 0), 0);
        const query = new URLSearchParams({
            bookingId: `FDFS-${Date.now()}`,
            amount: total.toString(),
            seats: selectedSeats.join(','),
            showId,
            email: userEmail
        }).toString();

        router.push(`/bookings/confirmation?${query}`);
    };

    const handleSeatClick = async (seat: Seat) => {
        if (seat.status === 'booked' || seat.status === 'unavailable') return;

        // Toggle selection
        if (selectedSeats.includes(seat.id)) {
            // Unlock API call
            // await fetch('/api/seats/unlock', { method: 'POST', body: { showId, seatId: seat.id } });
            setSelectedSeats(prev => prev.filter(id => id !== seat.id));
            setSeats(prev => prev.map(s => s.id === seat.id ? { ...s, status: 'available' } : s));
        } else {
            // Lock API call (Optimistic update)
            // await fetch('/api/seats/lock', { method: 'POST', body: { showId, seatId: seat.id, userId } });
            setSelectedSeats(prev => [...prev, seat.id]);
            setSeats(prev => prev.map(s => s.id === seat.id ? { ...s, status: 'locked' } : s));
        }
    };

    return (
        <div className="flex flex-col items-center">
            <div className="mb-8 w-full h-12 bg-gray-800 rounded-lg text-center text-gray-500 flex items-center justify-center shadow-inner relative overflow-hidden">
                <span className="z-10 text-sm font-bold uppercase tracking-widest">Screen Here</span>
                <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50 blur-sm"></div>
            </div>

            <div className="grid gap-2 overflow-x-auto pb-4" style={{
                gridTemplateColumns: `repeat(${SEATS_PER_ROW}, minmax(30px, 1fr))`
            }}>
                {seats.map((seat) => (
                    <button
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        disabled={seat.status === 'booked' || (seat.status === 'unavailable' && seat.lockedBy !== userId)}
                        className={`
              w-8 h-8 rounded-t-lg rounded-b-sm flex items-center justify-center text-xs font-bold transition-all transform hover:scale-110
              ${seat.status === 'available' ? 'bg-gray-700 hover:bg-green-500 text-gray-300 hover:text-white border-b-2 border-gray-600' : ''}
              ${seat.status === 'booked' ? 'bg-gray-800 cursor-not-allowed opacity-50' : ''}
              ${seat.status === 'locked' ? 'bg-yellow-500 text-black animate-pulse' : ''}
              ${seat.status === 'unavailable' ? 'bg-red-900/50 cursor-not-allowed text-transparent' : ''}
              ${seat.row === 'A' ? 'mb-4 border-yellow-600/50' : '' /* Visualize Premium Row */}
            `}
                        title={`${seat.row}${seat.number} - ₹${seat.price}`}
                    >
                        {seat.status === 'booked' ? 'X' : ''}
                    </button>
                ))}
            </div>

            <div className="flex gap-4 mt-6 text-sm text-gray-400">
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-700 rounded"></div> Available</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-yellow-500 rounded animate-pulse"></div> Selected</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-800 rounded opacity-50"></div> Booked</div>
            </div>

            <div className="fixed bottom-0 left-0 w-full bg-gray-900 border-t border-gray-800 p-4 transform transition-transform translate-y-0">
                {selectedSeats.length > 0 && (
                    <div className="container mx-auto flex justify-between items-center">
                        <div>
                            <p className="text-gray-400 text-sm">Selected Seats: {selectedSeats.length}</p>
                            <p className="text-2xl font-bold">₹ {selectedSeats.reduce((sum, id) => sum + (seats.find(s => s.id === id)?.price || 0), 0)}</p>
                        </div>
                        <button
                            onClick={() => setShowPaymentModal(true)}
                            className="px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-lg font-bold text-white shadow-lg shadow-violet-600/20 transform hover:scale-105 transition-all"
                        >
                            Proceed to Pay
                        </button>
                    </div>
                )}
            </div>

            {/* Mock Stripe Payment Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-white text-gray-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="bg-[#635BFF] p-6 text-white flex justify-between items-center">
                            <h3 className="font-bold text-xl flex items-center gap-2">
                                <span>Stripe</span>
                            </h3>
                            <button onClick={() => setShowPaymentModal(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                                    <input type="email" value={userEmail} disabled className="w-full border border-gray-300 rounded-md p-3 bg-gray-50 text-gray-700 font-medium" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Card Information</label>
                                    <div className="border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#635BFF] focus-within:border-transparent transition-all">
                                        <div className="flex items-center p-3 border-b border-gray-300 bg-white">
                                            <svg className="w-6 h-6 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                                            <input
                                                type="text"
                                                placeholder="Card number"
                                                maxLength={19}
                                                value={cardNum}
                                                onChange={(e) => {
                                                    const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                                                    setCardNum(v); // Store raw digits or formatted? Let's just store digits for simplicity or format as they type. 
                                                    // User asked to "restrict to certain digits". Let's format: 
                                                    // Simple approach: restrict input to digits only.
                                                }}
                                                className="w-full outline-none"
                                            />
                                        </div>
                                        <div className="flex bg-white">
                                            <input
                                                type="text"
                                                placeholder="MM / YY"
                                                maxLength={5}
                                                value={expiry}
                                                onChange={(e) => setExpiry(e.target.value)}
                                                className="w-1/2 p-3 border-r border-gray-300 outline-none"
                                            />
                                            <input
                                                type="text"
                                                placeholder="CVC"
                                                maxLength={3}
                                                value={cvc}
                                                onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                                                className="w-1/2 p-3 outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Cardholder Name</label>
                                    <input
                                        type="text"
                                        placeholder="Full name on card"
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md p-3 outline-none focus:border-[#635BFF] transition-colors"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={isProcessing}
                                className="w-full bg-[#635BFF] hover:bg-[#5349e0] text-white font-bold py-4 rounded-md shadow-lg transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isProcessing ? (
                                    <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                                ) : (
                                    <>
                                        <span className="text-sm">Pay</span>
                                        <span className="text-lg">₹ {selectedSeats.reduce((sum, id) => sum + (seats.find(s => s.id === id)?.price || 0), 0).toFixed(2)}</span>
                                    </>
                                )}
                            </button>

                            <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
                                <span className="w-3 h-3 bg-green-500 rounded-full"></span> Encrypted by 256-bit SSL
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {!pusherConnected && (
                <div className="fixed top-20 right-4 px-4 py-2 bg-yellow-600 text-black text-xs rounded-full font-bold">
                    Reconnecting to live seat map...
                </div>
            )}
        </div>
    );
}
