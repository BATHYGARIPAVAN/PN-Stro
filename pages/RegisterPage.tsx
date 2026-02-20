import React from 'react';
import { Link } from 'react-router-dom';

const BuyerGraphic = () => (
    <svg viewBox="0 0 200 200" className="w-56 h-56 mb-8 transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 drop-shadow-2xl">
        <defs>
            <linearGradient id="buyerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <filter id="glow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        </defs>
        <circle cx="100" cy="100" r="80" fill="url(#buyerGrad)" fillOpacity="0.05" stroke="url(#buyerGrad)" strokeWidth="1" strokeDasharray="10 5" className="animate-spin-slow" style={{ animationDuration: '20s' }} />
        <rect x="60" y="70" width="80" height="60" rx="20" fill="url(#buyerGrad)" />
        <path d="M85 100l10 10 20-20" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="100" cy="100" r="30" fill="white" fillOpacity="0.1" />
    </svg>
);

const SellerGraphic = () => (
    <svg viewBox="0 0 200 200" className="w-56 h-56 mb-8 transition-all duration-700 group-hover:scale-110 group-hover:-rotate-6 drop-shadow-2xl">
        <defs>
            <linearGradient id="sellerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="url(#sellerGrad)" fillOpacity="0.05" stroke="url(#sellerGrad)" strokeWidth="1" strokeDasharray="10 5" className="animate-spin-slow" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
        <rect x="70" y="70" width="60" height="60" rx="15" fill="url(#sellerGrad)" />
        <path d="M100 85v30M85 100h30" stroke="white" strokeWidth="8" strokeLinecap="round" />
        <path d="M70 130l-10 10M130 130l10 10M130 70l10-10M70 70l-10-10" stroke="url(#sellerGrad)" strokeWidth="4" strokeLinecap="round" />
    </svg>
);

export const RegisterPage: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#F8FAFC] dark:bg-slate-950 animate-fadeIn relative overflow-hidden">
            {/* Background Texture & Glows */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/5 rounded-full blur-[160px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[160px]"></div>
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.05) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
            </div>

            <div className="text-center max-w-4xl mb-20 relative z-10 px-4">
                <span className="inline-block px-5 py-2 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em] mb-10 border border-indigo-100 dark:border-indigo-800 shadow-xl shadow-indigo-500/5">
                    Registration Protocol v2.0
                </span>
                <h1 className="text-5xl sm:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-[0.9]">
                    Select Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-brand-blue to-emerald-600">Platform Identity</span>
                </h1>
                <p className="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
                    Define your operational role to initialize the onboarding sequence and gain system access.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl relative z-10 px-4">
                {/* Buyer Card */}
                <Link to="/register/buyer" className="group h-full">
                    <div className="h-full bg-white dark:bg-slate-900 p-12 rounded-[4.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none transition-all duration-700 hover:shadow-emerald-500/10 hover:-translate-y-4 flex flex-col items-center text-center relative overflow-hidden group-hover:ring-2 group-hover:ring-emerald-500/20">
                        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/30 to-transparent dark:from-emerald-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <BuyerGraphic />
                        <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Buyer</h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium text-lg mb-12 leading-relaxed px-6">
                            Acquire high-performance software logic and professional developer assets for your repository.
                        </p>
                        <div className="mt-auto inline-flex items-center gap-5 px-10 py-5 bg-emerald-600 text-white rounded-[1.8rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-emerald-600/30 group-hover:bg-emerald-700 group-hover:scale-105 transition-all">
                            Initialize Buyer Profile
                            <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                        </div>
                    </div>
                </Link>

                {/* Seller Card */}
                <Link to="/register/seller" className="group h-full">
                    <div className="h-full bg-white dark:bg-slate-900 p-12 rounded-[4.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none transition-all duration-700 hover:shadow-indigo-500/10 hover:-translate-y-4 flex flex-col items-center text-center relative overflow-hidden group-hover:ring-2 group-hover:ring-indigo-500/20">
                        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/30 to-transparent dark:from-indigo-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <SellerGraphic />
                        <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Seller</h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium text-lg mb-12 leading-relaxed px-6">
                            Monetize your codebases and establish your engineering studio within our global network.
                        </p>
                        <div className="mt-auto inline-flex items-center gap-5 px-10 py-5 bg-indigo-600 text-white rounded-[1.8rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-indigo-600/30 group-hover:bg-indigo-700 group-hover:scale-105 transition-all">
                            Launch Seller Studio
                            <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                        </div>
                    </div>
                </Link>
            </div>

            <div className="mt-24 flex items-center gap-10">
                <Link to="/login" className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-600 transition-colors group flex items-center gap-2">
                    <span className="w-8 h-px bg-slate-200 dark:bg-slate-800 group-hover:w-12 transition-all"></span>
                    Existing Session? Authenticate
                </Link>
            </div>
        </div>
    );
};
