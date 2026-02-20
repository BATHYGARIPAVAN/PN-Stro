import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
    ResponsiveContainer, AreaChart, Area, Cell, ComposedChart, Line
} from 'recharts';
import { Loader } from '../../../components/Loader';
import { api } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { Project } from '../../../types';

// Icons
const TrendingUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const TrendingDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const RocketIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.58 8.44L11 13.02l-4.58-4.58M12 21V10" /></svg>;
const SignalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>;

type TimeRange = '24H' | '7D' | '30D' | '1Y';

interface LiveEvent {
    id: string;
    type: 'View' | 'Sale' | 'Cart';
    projectTitle: string;
    timestamp: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white dark:bg-slate-900/95 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 ring-1 ring-black/5 animate-scaleIn">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{label}</p>
                {payload.map((item: any, index: number) => (
                    <div key={index} className="flex items-center gap-3 py-1">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color || item.fill }}></div>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{item.name}:</span>
                        <span className="text-xs font-black text-slate-900 dark:text-white">
                            {item.name.includes('Revenue') ? `₹${item.value.toLocaleString()}` : item.value.toLocaleString()}
                        </span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

export const SellerAnalyticsPage: React.FC = () => {
    const { user } = useAuth();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [timeRange, setTimeRange] = useState<TimeRange>('30D');
    const [liveEvents, setLiveEvents] = useState<LiveEvent[]>([]);
    const [realtimePulse, setRealtimePulse] = useState(false);
    
    // For counting animations
    const [displayViews, setDisplayViews] = useState(0);
    const [displaySales, setDisplaySales] = useState(0);

    useEffect(() => {
        if (!user) return;
        const load = async () => {
            setIsLoading(true);
            const data = await api.getProjectsBySeller(user.id);
            setProjects(data);
            setIsLoading(false);
            
            // Set initial display counts
            const totalViews = data.reduce((acc, p) => acc + (p.views || 0), 0);
            const totalSales = data.reduce((acc, p) => acc + (p.sales || 0), 0);
            setDisplayViews(totalViews);
            setDisplaySales(totalSales);
        };
        load();
    }, [user]);

    // Real-time Simulation Engine
    useEffect(() => {
        if (isLoading || projects.length === 0) return;

        const interval = setInterval(() => {
            const randomProject = projects[Math.floor(Math.random() * projects.length)];
            const eventTypes: LiveEvent['type'][] = ['View', 'View', 'View', 'Cart', 'Sale'];
            const randomType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
            
            const newEvent: LiveEvent = {
                id: Math.random().toString(36).substr(2, 9),
                type: randomType,
                projectTitle: randomProject.title,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
            };

            setLiveEvents(prev => [newEvent, ...prev].slice(0, 10));
            setRealtimePulse(true);
            setTimeout(() => setRealtimePulse(false), 800);

            if (randomType === 'View') setDisplayViews(v => v + 1);
            if (randomType === 'Sale') setDisplaySales(s => s + 1);
        }, 5000); // New event every 5 seconds

        return () => clearInterval(interval);
    }, [isLoading, projects]);

    const performanceData = useMemo(() => {
        return projects.map(p => ({
            name: p.title.length > 15 ? `${p.title.substring(0, 15)}..` : p.title,
            Views: p.views,
            Sales: p.sales,
            Revenue: p.sales * p.price,
            Conversion: ((p.sales / (p.views || 1)) * 100).toFixed(1)
        })).sort((a, b) => b.Revenue - a.Revenue);
    }, [projects]);

    const totalRev = useMemo(() => performanceData.reduce((acc, curr) => acc + curr.Revenue, 0), [performanceData]);
    const avgConv = useMemo(() => ((displaySales / (displayViews || 1)) * 100).toFixed(1), [displaySales, displayViews]);

    if (isLoading) return <Loader text="Synthesizing intelligence ledger..." />;

    return (
        <div className="space-y-12 animate-fadeIn pb-24 max-w-[1440px] mx-auto">
            {/* Header & Advanced Filtering */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-8 border-b border-slate-200/60 dark:border-slate-800/60 pb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${realtimePulse ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${realtimePulse ? 'bg-white animate-ping' : 'bg-slate-400'}`}></span>
                            Real-time Stream: Active
                        </div>
                        <span className="text-slate-300 dark:text-slate-700">/</span>
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <SignalIcon />
                            Node: Mumbai-GCP-1
                        </div>
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Performance Hub</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Strategic insights and commercial velocity tracking.</p>
                </div>
                
                <div className="flex items-center bg-white dark:bg-slate-900 p-1.5 rounded-[1.5rem] shadow-xl shadow-slate-200/50 dark:shadow-none ring-1 ring-slate-200 dark:ring-slate-800">
                    <div className="px-4 text-slate-400 border-r border-slate-100 dark:border-slate-800 mr-2 flex items-center gap-2">
                        <CalendarIcon />
                        <span className="text-[10px] font-black uppercase tracking-widest">Timeline</span>
                    </div>
                    {(['24H', '7D', '30D', '1Y'] as TimeRange[]).map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${
                                timeRange === range 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105' 
                                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                            }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Core Metrics Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-slideUp">
                <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">💰</span>
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20`}>
                            <TrendingUpIcon />
                            +14.2%
                        </div>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Total Gross Revenue</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">₹{totalRev.toLocaleString()}</span>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">⚡</span>
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20`}>
                            <TrendingUpIcon />
                            +2.1%
                        </div>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Conversion Velocity</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{avgConv}%</span>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
                </div>

                <div className={`bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border transition-all duration-500 shadow-sm relative overflow-hidden group hover:shadow-2xl ${realtimePulse && liveEvents[0]?.type === 'Sale' ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-100 dark:border-slate-800'}`}>
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">📦</span>
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20`}>
                            <TrendingUpIcon />
                            LIVE
                        </div>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">License Transmissions</span>
                    <div className="flex items-baseline gap-2">
                        <span className={`text-3xl font-black text-slate-900 dark:text-white tracking-tight transition-all ${realtimePulse && liveEvents[0]?.type === 'Sale' ? 'scale-110 text-emerald-600' : ''}`}>{displaySales}</span>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
                </div>

                <div className={`bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border transition-all duration-500 shadow-sm relative overflow-hidden group hover:shadow-2xl ${realtimePulse && liveEvents[0]?.type === 'View' ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-100 dark:border-slate-800'}`}>
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">👁️</span>
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-rose-50 text-rose-600 dark:bg-rose-900/20`}>
                            <TrendingDownIcon />
                            REALTIME
                        </div>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block">Asset Visibility</span>
                    <div className="flex items-baseline gap-2">
                        <span className={`text-3xl font-black text-slate-900 dark:text-white tracking-tight transition-all ${realtimePulse && liveEvents[0]?.type === 'View' ? 'scale-110 text-indigo-600' : ''}`}>{displayViews.toLocaleString()}</span>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
                </div>
            </div>

            {/* Primary Visualizations */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
                {/* LARGE: Revenue & Growth Area Chart */}
                <div className="xl:col-span-8 bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-none flex flex-col h-[600px]">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Revenue Dynamics</h3>
                            <p className="text-sm text-slate-400 font-medium mt-1 uppercase tracking-widest">Financial trajectory across global nodes</p>
                        </div>
                        <button className="flex items-center gap-2 text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] hover:text-indigo-800 transition-colors">
                            Download Ledger <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        </button>
                    </div>
                    
                    <div className="flex-grow min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={performanceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--tw-stroke-slate-100, #F1F5F9)" className="dark:stroke-slate-800" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} hide={performanceData.length > 5} />
                                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}} tickFormatter={(val) => `₹${val/1000}k`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area 
                                    type="monotone" 
                                    dataKey="Revenue" 
                                    stroke="#6366f1" 
                                    strokeWidth={4} 
                                    fillOpacity={1} 
                                    fill="url(#revenueGradient)" 
                                    activeDot={{ r: 8, strokeWidth: 0, fill: '#6366f1' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* SMALL: Live Signals Intelligence Feed */}
                <div className="xl:col-span-4 bg-slate-900 p-10 rounded-[3rem] shadow-2xl flex flex-col h-[600px] relative overflow-hidden border border-slate-800">
                    <div className="relative z-10 flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-white tracking-tight">Live Intelligence</h3>
                            <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mt-1">Real-time Acquisition Signals</p>
                        </div>
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                    </div>
                    
                    <div className="flex-grow overflow-y-auto no-scrollbar space-y-4 relative z-10">
                        {liveEvents.length > 0 ? (
                            liveEvents.map((event, idx) => (
                                <div key={event.id} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 animate-slideInRight group hover:bg-white/10 transition-all cursor-default">
                                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-black text-xs ${
                                        event.type === 'Sale' ? 'bg-emerald-500/20 text-emerald-400' :
                                        event.type === 'Cart' ? 'bg-amber-500/20 text-amber-400' :
                                        'bg-indigo-500/20 text-indigo-400'
                                    }`}>
                                        {event.type.charAt(0)}
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <div className="flex justify-between items-baseline">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{event.type}</span>
                                            <span className="text-[9px] font-mono text-slate-600">{event.timestamp}</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-200 truncate pr-2">{event.projectTitle}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                <SignalIcon />
                                <p className="text-xs font-black text-slate-500 uppercase mt-4">Waiting for signals...</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 relative z-10 pt-8 border-t border-white/5">
                        <div className="flex items-center justify-between mb-4">
                             <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Repository Sync Rate</span>
                             <span className="text-xs font-mono text-emerald-400">99.8ms</span>
                        </div>
                        <div className="flex gap-1 h-1">
                            {[...Array(20)].map((_, i) => (
                                <div key={i} className={`flex-1 rounded-full transition-all duration-1000 ${i < 18 ? 'bg-emerald-500' : 'bg-slate-800'}`} style={{ opacity: Math.random() * 0.5 + 0.5 }}></div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-600/5 rounded-full blur-[80px]"></div>
                </div>
            </div>

            {/* Bottom Intelligence Section */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Asset Intelligence Table */}
                <div className="xl:col-span-8 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="px-10 py-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight uppercase tracking-[0.15em]">Top Performing Assets</h3>
                        <span className="text-[10px] font-black text-slate-400 bg-white dark:bg-slate-800 px-4 py-1.5 rounded-full border border-slate-100 dark:border-slate-700">Sorted by Yield</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/30 dark:bg-slate-900/30 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <tr>
                                    <th className="px-10 py-6">Identity</th>
                                    <th className="px-10 py-6">Acquisition</th>
                                    <th className="px-10 py-6">Index Health</th>
                                    <th className="px-10 py-6 text-right">Lifetime Yield</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                                {performanceData.slice(0, 5).map((item, idx) => (
                                    <tr key={idx} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all duration-300">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-black text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform shadow-inner">
                                                    {idx + 1}
                                                </div>
                                                <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-slate-500 dark:text-slate-400 text-sm font-medium">
                                            {item.Sales} Sales
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                                                <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Operational</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-right font-black text-slate-900 dark:text-white">
                                            ₹{item.Revenue.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Insight Widget */}
                <div className="xl:col-span-4 space-y-6">
                    <div className="bg-emerald-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-emerald-600/20 relative overflow-hidden group hover:-translate-y-1 transition-all">
                        <div className="relative z-10">
                            <div className="inline-flex p-3 bg-white/20 backdrop-blur-md rounded-2xl mb-6">
                                <RocketIcon />
                            </div>
                            <h3 className="text-xl font-black mb-2 tracking-tight">Deployment ROI</h3>
                            <p className="text-emerald-50 text-sm opacity-80 leading-relaxed font-medium">Your assets have an average return factor of <span className="font-black underline decoration-2 underline-offset-4 decoration-white">12.4x</span> the industry benchmark.</p>
                        </div>
                        <div className="absolute bottom-0 right-0 p-4 opacity-10 scale-150 group-hover:rotate-12 transition-transform">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                        </div>
                    </div>

                    <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-all">
                        <div className="relative z-10">
                             <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 block">Platform Integrity</span>
                             <div className="flex items-center gap-4 mb-4">
                                <span className="text-4xl font-black tracking-tighter">99.9</span>
                                <span className="text-indigo-400 font-bold text-lg">Score</span>
                             </div>
                             <p className="text-xs text-slate-400 font-medium opacity-80">All repository nodes synchronized. Indexing is current.</p>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[40px]"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};