import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DashboardCard } from '../components/DashboardCard';
import { Button } from '../../../components/Button';

const earningsData = [
  { name: 'Jan', earnings: 2100 }, { name: 'Feb', earnings: 1800 }, { name: 'Mar', earnings: 3200 },
  { name: 'Apr', earnings: 2500 }, { name: 'May', earnings: 4100 }, { name: 'Jun', earnings: 3800 },
];

const RupeeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export const SellerEarningsPage: React.FC = () => {
    return (
        <div className="space-y-12 animate-fadeIn pb-24">
            <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-8 border-b border-slate-200 dark:border-slate-800 pb-12">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Financial Control</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Manage payouts, settlements, and lifetime financial performance.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="primary" size="lg" className="h-16 px-10">
                        Initiate Payout
                    </Button>
                    <Button variant="secondary" size="lg" className="h-16 px-10">
                        Tax Forms
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <DashboardCard title="Ready for Payout" value="₹12,450" icon={<RupeeIcon />} gradient="from-indigo-600 to-blue-700" />
                <DashboardCard title="Pending Settlement" value="₹4,200" icon={<RupeeIcon />} gradient="from-amber-500 to-orange-600" />
                <DashboardCard title="Total Volume (YTD)" value="₹1,24,000" icon={<RupeeIcon />} gradient="from-emerald-500 to-teal-600" />
            </div>

            <div className="bg-white dark:bg-slate-800 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none">
                <div className="flex justify-between items-center mb-12">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight uppercase tracking-widest">Earnings Trajectory</h3>
                    <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-[1.2rem]">
                        {['6M', '1Y', 'ALL'].map(t => (
                            <button 
                                key={t} 
                                className={`px-6 py-2.5 text-[10px] font-black rounded-xl transition-all duration-300 ${t==='6M' ? 'bg-white dark:bg-slate-700 shadow-xl text-indigo-600 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={earningsData}>
                            <defs>
                                <linearGradient id="colorEarning" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--tw-stroke-slate-100, #F1F5F9)" className="dark:stroke-slate-700/50" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 900, fill: '#94a3b8'}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 900, fill: '#94a3b8'}} />
                            <Tooltip contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', fontWeight: 900 }} />
                            <Area type="monotone" dataKey="earnings" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorEarning)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};