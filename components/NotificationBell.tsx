import React, { useState, useRef, useEffect } from 'react';
import { useNotification } from '../context/NotificationContext';
import { Link } from 'react-router-dom';

const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const CheckAllIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>;
const EmptyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-200 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>;

// Icon Types
const CurrencyRupeeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ShoppingBagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const ShieldCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 009 2.056c3.963 0 7.54-1.99 9.597-5.021a11.955 11.955 0 00-2.98-9.957z" /></svg>;
const ClipboardDocumentCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const DefaultBellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;

const timeSince = (dateString: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(dateString).getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "mo";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m";
    return Math.floor(seconds) + "s";
};

const getNotificationIcon = (title: string, message: string) => {
    const text = (title + " " + message).toLowerCase();
    if (text.includes('sale') || text.includes('payment') || text.includes('money')) return { icon: <CurrencyRupeeIcon />, bg: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' };
    if (text.includes('order') || text.includes('purchase')) return { icon: <ShoppingBagIcon />, bg: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' };
    if (text.includes('security') || text.includes('login') || text.includes('password')) return { icon: <ShieldCheckIcon />, bg: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400' };
    if (text.includes('approved') || text.includes('rejected') || text.includes('project')) return { icon: <ClipboardDocumentCheckIcon />, bg: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' };
    return { icon: <DefaultBellIcon />, bg: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' };
};

export const NotificationBell: React.FC = () => {
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const recentNotifications = notifications.slice(0, 5);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleNotificationClick = (id: string) => {
        markAsRead(id);
        setIsOpen(false);
    };

    return (
        <div className="relative inline-flex items-center" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative p-2.5 rounded-2xl transition-all duration-200 focus:outline-none ${isOpen ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100'}`}
                aria-label="Toggle Notifications"
            >
                <BellIcon />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative flex h-4 w-4 bg-rose-500 border-2 border-white dark:border-slate-900 rounded-full items-center justify-center text-[8px] font-black text-white">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    </span>
                )}
            </button>
            
            {isOpen && (
                <div className="absolute right-0 top-full mt-4 w-80 sm:w-[420px] rounded-[2.5rem] shadow-2xl bg-white dark:bg-slate-800 ring-1 ring-slate-200/60 dark:ring-slate-700/50 z-[100] overflow-hidden transform origin-top-right animate-scaleIn border border-white dark:border-slate-700/30">
                    <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700/50 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/40">
                        <div className="flex flex-col">
                             <h3 className="text-base font-black text-slate-900 dark:text-white leading-none">Notifications</h3>
                             <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5">{unreadCount} Pending updates</span>
                        </div>
                        {unreadCount > 0 && (
                            <button onClick={markAllAsRead} className="text-[11px] font-black text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 flex items-center bg-white dark:bg-slate-700 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm transition-all hover:scale-105 active:scale-95">
                                <span className="mr-2"><CheckAllIcon /></span>
                                Clear All
                            </button>
                        )}
                    </div>
                    
                    <div className="max-h-[30rem] overflow-y-auto no-scrollbar py-2">
                        {recentNotifications.length > 0 ? (
                            <ul className="divide-y divide-slate-50/50 dark:divide-slate-700/20 px-2">
                                {recentNotifications.map(n => {
                                    const { icon, bg } = getNotificationIcon(n.title, n.message);
                                    return (
                                        <li key={n.id} className="px-2 py-1">
                                            <Link
                                                to={n.link || '/notifications'}
                                                onClick={() => handleNotificationClick(n.id)}
                                                className={`flex items-start p-4 rounded-3xl transition-all duration-300 ${!n.read ? 'bg-indigo-50/40 dark:bg-indigo-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-700/20'}`}
                                            >
                                                <div className={`flex-shrink-0 p-3 rounded-2xl ${bg} mr-4 shadow-sm mt-0.5`}>
                                                    {icon}
                                                </div>
                                                <div className="flex-grow min-w-0">
                                                    <div className="flex justify-between items-baseline mb-1">
                                                        <p className={`text-sm font-bold truncate pr-4 ${!n.read ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                                                            {n.title}
                                                        </p>
                                                        <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase whitespace-nowrap">{timeSince(n.timestamp)}</p>
                                                    </div>
                                                    <p className={`text-xs line-clamp-2 leading-relaxed ${!n.read ? 'text-slate-600 dark:text-slate-300 font-medium' : 'text-slate-500 dark:text-slate-500'}`}>{n.message}</p>
                                                </div>
                                                {!n.read && <div className="ml-3 w-2 h-2 bg-indigo-500 rounded-full mt-2.5 flex-shrink-0 shadow-[0_0_10px_rgba(99,102,241,0.6)]"></div>}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <div className="py-20 text-center flex flex-col items-center justify-center">
                                <EmptyIcon />
                                <p className="mt-6 text-sm font-black text-slate-900 dark:text-white tracking-tight uppercase tracking-widest">Inbox Zero</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Nothing to show here right now.</p>
                            </div>
                        )}
                    </div>
                    
                    <div className="px-6 py-5 bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-700/50">
                        <Link
                            to="/notifications"
                            onClick={() => setIsOpen(false)}
                            className="block w-full py-3.5 rounded-2xl bg-white dark:bg-slate-700 text-center text-xs font-black text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-800 transition-all transform hover:-translate-y-0.5"
                        >
                            View Full History
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};