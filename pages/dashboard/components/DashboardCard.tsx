
import React from 'react';

interface DashboardCardProps {
    title: string;
    value: string | number;
    icon: React.ReactElement;
    gradient?: string;
    trend?: string;
    trendUp?: boolean;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ 
    title, 
    value, 
    icon, 
    gradient = "from-indigo-500 to-blue-600",
    trend,
    trendUp
}) => {
    return (
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/5 group relative overflow-hidden">
            <div className="flex items-start justify-between mb-6 relative z-10">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                    {React.cloneElement(icon as React.ReactElement<any>, { className: 'h-6 w-6' })}
                </div>
                {trend && (
                    <div className={`flex items-center text-[10px] font-black uppercase tracking-widest ${trendUp ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 shadow-emerald-100' : 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 shadow-rose-100'} px-3 py-1.5 rounded-full shadow-sm`}>
                        {trendUp ? (
                            <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        ) : (
                             <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                            </svg>
                        )}
                        {trend}
                    </div>
                )}
            </div>
            <div className="relative z-10">
                <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">{title}</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter group-hover:text-indigo-600 transition-colors">{value}</h3>
            </div>
            
            {/* Aesthetic Glow - Reduced for light mode */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/[0.03] dark:bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/[0.08] dark:group-hover:bg-indigo-500/10 transition-all duration-700"></div>
        </div>
    );
};
