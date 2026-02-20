import React, { useState, useMemo } from 'react';
import { useNotification } from '../context/NotificationContext';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { Loader } from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Notification } from '../types';

// Icons
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>;
const EmptyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-slate-200 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;

// Smart Icons
const CurrencyRupeeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ShoppingBagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const ShieldCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 009 2.056c3.963 0 7.54-1.99 9.597-5.021a11.955 11.955 0 00-2.98-9.957z" /></svg>;
const ClipboardDocumentCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const DefaultBellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;

const timeSince = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const getNotificationIcon = (title: string, message: string) => {
    const text = (title + " " + message).toLowerCase();
    if (text.includes('sale') || text.includes('payment') || text.includes('money')) return { icon: <CurrencyRupeeIcon />, bg: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' };
    if (text.includes('order') || text.includes('purchase')) return { icon: <ShoppingBagIcon />, bg: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' };
    if (text.includes('security') || text.includes('login') || text.includes('password')) return { icon: <ShieldCheckIcon />, bg: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400' };
    if (text.includes('approved') || text.includes('rejected') || text.includes('project')) return { icon: <ClipboardDocumentCheckIcon />, bg: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' };
    return { icon: <DefaultBellIcon />, bg: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' };
};

export const NotificationsPage: React.FC = () => {
    const { user } = useAuth();
    const { notifications, isLoading, markAsRead, markAllAsRead, deleteNotification } = useNotification();
    const [filter, setFilter] = useState<'all' | 'unread'>('all');

    const backPath = user ? `/${user.role}` : '/';

    const filteredNotifications = useMemo(() => {
        if (filter === 'unread') {
            return notifications.filter(n => !n.read);
        }
        return notifications;
    }, [notifications, filter]);

    const groupedNotifications = useMemo(() => {
        const groups: { [key: string]: Notification[] } = { 'Today': [], 'Yesterday': [], 'Earlier': [] };
        
        filteredNotifications.forEach(n => {
            const date = new Date(n.timestamp);
            const today = new Date();
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);

            if (date.toDateString() === today.toDateString()) {
                groups['Today'].push(n);
            } else if (date.toDateString() === yesterday.toDateString()) {
                groups['Yesterday'].push(n);
            } else {
                groups['Earlier'].push(n);
            }
        });
        return groups;
    }, [filteredNotifications]);

    if (isLoading) {
        return <Loader text="Retrieving updates..." />;
    }

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <BackButton to={backPath} className="rounded-2xl" />
                        <span className="text-xs font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.2em]">Activity Center</span>
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">Updates</h1>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-center bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-2xl w-full sm:w-auto">
                        <button 
                            onClick={() => setFilter('all')} 
                            className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-black transition-all ${filter === 'all' ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-xl shadow-slate-200/50 dark:shadow-none' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                        >
                            All Logs
                        </button>
                        <button 
                            onClick={() => setFilter('unread')} 
                            className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-black transition-all relative ${filter === 'unread' ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-xl shadow-slate-200/50 dark:shadow-none' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                        >
                            Unread
                            {notifications.some(n => !n.read) && <span className="absolute top-2 right-4 h-2 w-2 bg-rose-500 rounded-full border-2 border-slate-100 dark:border-slate-800"></span>}
                        </button>
                    </div>
                    
                    <Button onClick={markAllAsRead} variant="ghost" size="md" className="w-full sm:w-auto text-primary-600 dark:text-primary-400 font-black rounded-2xl hover:bg-primary-50 dark:hover:bg-primary-900/10">
                        <CheckIcon /> <span className="ml-2">Clear All Unread</span>
                    </Button>
                </div>
            </div>

            {notifications.length > 0 ? (
                <div className="space-y-16">
                    {(Object.entries(groupedNotifications) as [string, Notification[]][]).map(([group, groupItems]) => (
                        groupItems.length > 0 && (
                            <div key={group} className="animate-slideUp">
                                <div className="flex items-center gap-4 mb-8">
                                    <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] whitespace-nowrap">{group}</h3>
                                    <div className="h-px w-full bg-slate-200 dark:bg-slate-800"></div>
                                </div>
                                
                                <div className="space-y-4">
                                    {groupItems.map(n => {
                                        const { icon, bg } = getNotificationIcon(n.title, n.message);
                                        return (
                                            <div 
                                                key={n.id} 
                                                className={`group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-[2rem] border transition-all duration-300 ${!n.read 
                                                    ? 'bg-white dark:bg-slate-800 border-primary-200 dark:border-primary-900/50 shadow-2xl shadow-primary-500/5' 
                                                    : 'bg-slate-50/50 dark:bg-slate-900/20 border-transparent hover:bg-white dark:hover:bg-slate-800/40 hover:border-slate-200 dark:hover:border-slate-800'}`}
                                            >
                                                <div className={`flex-shrink-0 p-4 rounded-2xl ${bg} shadow-inner group-hover:scale-110 transition-transform`}>
                                                    {icon}
                                                </div>

                                                <div className="flex-grow min-w-0">
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                                                        <h4 className={`text-lg font-bold tracking-tight ${!n.read ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                                                            {n.title}
                                                        </h4>
                                                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider">{timeSince(n.timestamp)}</span>
                                                    </div>
                                                    <p className={`text-sm leading-relaxed max-w-2xl ${!n.read ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500'}`}>
                                                        {n.message}
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-2 w-full sm:w-auto mt-4 sm:mt-0 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {n.link && (
                                                        <Link to={n.link} className="flex-1 sm:flex-none">
                                                            <Button size="sm" className="w-full sm:w-auto bg-slate-900 dark:bg-slate-700 text-white rounded-xl font-bold py-2">
                                                                Details
                                                            </Button>
                                                        </Link>
                                                    )}
                                                    {!n.read && (
                                                        <button 
                                                            onClick={() => markAsRead(n.id)} 
                                                            className="p-2.5 text-primary-600 bg-primary-50 dark:bg-primary-900/20 rounded-xl hover:bg-primary-100 transition-colors"
                                                            title="Mark as Read"
                                                        >
                                                            <CheckIcon />
                                                        </button>
                                                    )}
                                                    <button 
                                                        onClick={() => deleteNotification(n.id)} 
                                                        className="p-2.5 text-rose-500 bg-rose-50 dark:bg-rose-900/20 rounded-xl hover:bg-rose-100 transition-colors"
                                                        title="Delete Notification"
                                                    >
                                                        <TrashIcon />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )
                    ))}
                </div>
            ) : (
                <div className="text-center bg-white dark:bg-slate-800 py-32 rounded-[3rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
                    <EmptyIcon />
                    <h2 className="mt-8 text-3xl font-black text-slate-900 dark:text-white tracking-tight">Perfectly Calm</h2>
                    <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium leading-relaxed">No active notifications. We'll alert you as soon as something important happens.</p>
                    <Link to="/" className="mt-12 inline-block">
                        <Button variant="primary" className="rounded-2xl px-10 py-4 font-black shadow-2xl shadow-primary-600/30 tracking-wide">Return to Store</Button>
                    </Link>
                </div>
            )}
        </div>
    );
};