"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DollarSign, CheckCircle, Clock, AlertTriangle, Search } from 'lucide-react';

interface Payment {
    id: string;
    user: string;
    movie: string;
    amount: number;
    status: 'success' | 'pending' | 'failed';
    date: string;
    transactionId: string;
}

const MOCK_PAYMENTS: Payment[] = [];

export default function AdminPayments() {
    const router = useRouter();
    const [payments, setPayments] = useState(MOCK_PAYMENTS);

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'admin') {
            router.push('/');
        }
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'success': return 'text-green-500 bg-green-900/20 border-green-500/30';
            case 'pending': return 'text-yellow-500 bg-yellow-900/20 border-yellow-500/30';
            case 'failed': return 'text-red-500 bg-red-900/20 border-red-500/30';
            default: return 'text-gray-500';
        }
    };

    return (
        <div className="min-h-screen bg-transparent p-10 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-black uppercase tracking-tight flex items-center gap-3">
                        <DollarSign className="w-8 h-8 text-green-500" />
                        Transactions
                    </h1>
                    <p className="text-gray-400 mt-2">Monitor all incoming FDFS payments and booking transactions.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Total Revenue</h3>
                        <p className="text-4xl font-black text-white">₹ 4,50,000</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search by User, Transaction ID..."
                            className="w-full bg-gray-900 border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>
                    <select className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none">
                        <option>All Status</option>
                        <option>Success</option>
                        <option>Pending</option>
                        <option>Failed</option>
                    </select>
                </div>

                {/* Payments Table */}
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-900 text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-gray-800">
                            <tr>
                                <th className="p-6">Transaction ID</th>
                                <th className="p-6">User</th>
                                <th className="p-6">Movie</th>
                                <th className="p-6">Amount</th>
                                <th className="p-6">Date</th>
                                <th className="p-6 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800 text-sm">
                            {payments.map(payment => (
                                <tr key={payment.id} className="hover:bg-white/5 transition-colors">
                                    <td className="p-6 font-mono text-gray-400">{payment.transactionId}</td>
                                    <td className="p-6 font-bold">{payment.user}</td>
                                    <td className="p-6 text-violet-400">{payment.movie}</td>
                                    <td className="p-6 font-bold text-lg">₹ {payment.amount}</td>
                                    <td className="p-6 text-gray-400">{new Date(payment.date).toLocaleString()}</td>
                                    <td className="p-6 text-right">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(payment.status)}`}>
                                            {payment.status === 'success' && <CheckCircle className="w-3 h-3" />}
                                            {payment.status === 'pending' && <Clock className="w-3 h-3" />}
                                            {payment.status === 'failed' && <AlertTriangle className="w-3 h-3" />}
                                            {payment.status.toUpperCase()}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
