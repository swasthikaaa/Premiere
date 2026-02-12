"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Image as ImageIcon, Film, DollarSign, Users } from 'lucide-react';

// Mock requests - now empty
const MOCK_REQUESTS: any[] = [];

export default function AdminDashboard() {
    const [requests, setRequests] = useState(MOCK_REQUESTS);
    const [stats, setStats] = useState({
        totalRevenue: 0,
        totalBookings: 0,
        pendingApprovals: 0,
        movieCount: 0
    });
    const router = useRouter();

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'admin') {
            router.push('/');
            return;
        }

        // Fetch stats
        fetch('/api/stats/summary')
            .then(res => res.json())
            .then(data => {
                if (data && !data.error) {
                    setStats(data);
                }
            })
            .catch(err => console.error('Failed to fetch stats:', err));
    }, []);

    const handleAction = (id: number, action: 'approved' | 'rejected') => {
        setRequests(prev => prev.map(req => req.id === id ? { ...req, status: action } : req));
    };

    return (
        <div className="min-h-screen bg-transparent p-10">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                    <span className="text-violet-500">🛡️</span> Admin Control Panel
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
                        <h3 className="text-gray-400 text-sm">Total Bookings</h3>
                        <p className="text-3xl font-bold text-white mt-2">{stats.totalBookings.toLocaleString()}</p>
                        <p className="text-green-500 text-xs mt-1">Live from API</p>
                    </div>
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
                        <h3 className="text-gray-400 text-sm">Pending Approvals</h3>
                        <p className="text-3xl font-bold text-yellow-500 mt-2">{stats.pendingApprovals}</p>
                        <p className="text-gray-500 text-xs mt-1">Requires action</p>
                    </div>
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
                        <h3 className="text-gray-400 text-sm">Revenue (FDFS)</h3>
                        <p className="text-3xl font-bold text-green-500 mt-2">₹ {(stats.totalRevenue / 1000).toFixed(1)}K</p>
                    </div>
                    <Link href="/admin/images" className="bg-violet-900/20 p-6 rounded-xl border border-violet-500/30 hover:bg-violet-900/30 transition-all flex flex-col justify-center items-center group cursor-pointer text-center">
                        <ImageIcon className="w-8 h-8 text-violet-500 mb-2 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-violet-400">Image Manager</h3>
                        <p className="text-xs text-gray-400 mt-1">Update Site Visuals</p>
                    </Link>
                    <Link href="/admin/movies" className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/30 hover:bg-blue-900/30 transition-all flex flex-col justify-center items-center group cursor-pointer text-center">
                        <Film className="w-8 h-8 text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-blue-400">Movie Manager</h3>
                        <p className="text-xs text-gray-400 mt-1">Add/Edit Listings</p>
                    </Link>
                    <Link href="/admin/payments" className="bg-green-900/20 p-6 rounded-xl border border-green-500/30 hover:bg-green-900/30 transition-all flex flex-col justify-center items-center group cursor-pointer text-center">
                        <DollarSign className="w-8 h-8 text-green-500 mb-2 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-green-400">Payments</h3>
                        <p className="text-xs text-gray-400 mt-1">Track Revenue</p>
                    </Link>
                    <Link href="/admin/actors" className="bg-yellow-900/20 p-6 rounded-xl border border-yellow-500/30 hover:bg-yellow-900/30 transition-all flex flex-col justify-center items-center group cursor-pointer text-center">
                        <Users className="w-8 h-8 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-yellow-400">Actors Manager</h3>
                        <p className="text-xs text-gray-400 mt-1">Manage Cast Profiles</p>
                    </Link>
                </div>

                <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 shadow-xl">
                    <div className="p-6 border-b border-gray-800">
                        <h2 className="text-xl font-bold">Fan Club Requests</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-950 text-gray-400">
                                <tr>
                                    <th className="p-4">Fan Club</th>
                                    <th className="p-4">Type</th>
                                    <th className="p-4">Theatre</th>
                                    <th className="p-4">Details</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {requests.map(req => (
                                    <tr key={req.id} className="hover:bg-gray-800/50 transition-colors">
                                        <td className="p-4 font-medium">{req.fanClub}</td>
                                        <td className="p-4 text-sm">{req.type}</td>
                                        <td className="p-4 text-sm text-gray-400">{req.theatre}</td>
                                        <td className="p-4 text-sm text-gray-400 max-w-xs truncate">{req.details}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${req.status === 'approved' ? 'bg-green-900/50 text-green-400' :
                                                req.status === 'rejected' ? 'bg-violet-900/50 text-violet-400' :
                                                    'bg-yellow-900/50 text-yellow-500'
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td className="p-4 flex gap-2">
                                            {req.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleAction(req.id, 'approved')}
                                                        className="px-3 py-1 bg-green-700 hover:bg-green-600 rounded text-xs font-bold"
                                                    >
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction(req.id, 'rejected')}
                                                        className="px-3 py-1 bg-violet-700 hover:bg-violet-600 rounded text-xs font-bold"
                                                    >
                                                        Reject
                                                    </button>
                                                </>
                                            )}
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
