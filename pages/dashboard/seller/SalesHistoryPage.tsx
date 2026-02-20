import React, { useState, useMemo } from 'react';
import { DashboardCard } from '../components/DashboardCard';
import { Button } from '../../../components/Button';

const mockSales = [
    { id: 'ord1', projectId: '1', projectTitle: 'E-commerce React Storefront', date: '2024-05-20T10:30:00Z', price: 3999, buyer: 'Alice Johnson', paymentMethod: 'Card' },
    { id: 'ord3', projectId: '3', projectTitle: 'Admin Dashboard Template', date: '2024-05-18T14:00:00Z', price: 1999, buyer: 'Bob Williams', paymentMethod: 'UPI' },
    { id: 'ord5', projectId: '1', projectTitle: 'E-commerce React Storefront', date: '2024-05-15T09:00:00Z', price: 3999, buyer: 'Charlie Brown', paymentMethod: 'Net Banking' },
    { id: 'ord6', projectId: '4', projectTitle: 'Real-time Chat Application', date: '2024-04-28T18:45:00Z', price: 4999, buyer: 'David Lee', paymentMethod: 'Card' },
    { id: 'ord7', projectId: '2', projectTitle: 'Mobile Fitness Tracker App', date: '2024-04-25T11:20:00Z', price: 2999, buyer: 'Eve Martin', paymentMethod: 'UPI' },
];

const RupeeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ShoppingBagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const ExportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;

export const SalesHistoryPage: React.FC = () => {
    const stats = useMemo(() => {
        const totalGross = mockSales.reduce((acc, s) => acc + s.price, 0);
        return { totalGross, totalNet: totalGross * 0.9, projectsSold: mockSales.length };
    }, []);

    return (
        <div className="space-y-12 animate-fadeIn pb-24">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-200 dark:border-slate-800 pb-10">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Revenue Streams</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Detailed acquisition logs and financial attribution.</p>
                </div>
                <Button variant="secondary" size="lg" className="px-8 h-14">
                    <ExportIcon /> Export Full Ledger
                </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <DashboardCard title="Cumulative Gross" value={`₹${stats.totalGross.toLocaleString()}`} icon={<RupeeIcon />} gradient="from-indigo-500 to-blue-600" />
                 <DashboardCard title="Settled Payouts" value={`₹${stats.totalNet.toLocaleString()}`} icon={<RupeeIcon />} gradient="from-emerald-500 to-teal-600" />
                 <DashboardCard title="Asset Licenses Sold" value={stats.projectsSold} icon={<ShoppingBagIcon />} gradient="from-violet-500 to-purple-600" />
            </div>

            <div className="bg-white dark:bg-slate-800/40 rounded-[2.5rem] border border-slate-100 dark:border-slate-800/60 overflow-hidden shadow-2xl shadow-slate-200/40 dark:shadow-none">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-slate-50/50 dark:bg-slate-900/40 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                            <tr>
                                <th className="px-8 py-6">Identity</th>
                                <th className="px-8 py-6">Asset Title</th>
                                <th className="px-8 py-6">Transmission Date</th>
                                <th className="px-8 py-6 text-right">Value</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40 font-medium">
                            {mockSales.map((sale, idx) => (
                                <tr key={sale.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-black text-xs text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                                                {sale.buyer.charAt(0)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-slate-900 dark:text-white font-bold">{sale.buyer}</span>
                                                <span className="text-[10px] text-slate-400 uppercase tracking-widest">{sale.paymentMethod}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <span className="text-slate-700 dark:text-slate-300 font-bold">{sale.projectTitle}</span>
                                            <span className="text-[10px] font-mono text-indigo-500">#{sale.id.toUpperCase()}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-slate-500 dark:text-slate-400">
                                        {new Date(sale.date).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">₹{sale.price.toLocaleString()}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};