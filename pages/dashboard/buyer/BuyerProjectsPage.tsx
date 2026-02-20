
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/Button';
import { Loader } from '../../../components/Loader';
import { api } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { Order, Project } from '../../../types';

// Enhanced Icons
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const DocumentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const StarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const ShieldCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>;

interface PurchasedItem extends Order {
    projectDetails?: Project;
}

const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
    const classes = {
        Completed: 'bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400',
        Pending: 'bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400',
        Failed: 'bg-rose-500/10 text-rose-600 ring-1 ring-rose-500/20 dark:text-rose-400',
    };
    return (
        <span className={`px-3 py-1 text-[9px] font-black rounded-xl uppercase tracking-[0.15em] flex items-center justify-center whitespace-nowrap h-7 backdrop-blur-md shadow-sm ${classes[status]}`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-2 ${status === 'Completed' ? 'bg-emerald-500' : status === 'Pending' ? 'bg-amber-500' : 'bg-rose-500'}`}></span>
            {status}
        </span>
    );
};

const RatingModal: React.FC<{ projectTitle: string; onClose: () => void; onSubmit: (rating: number, review: string) => void; }> = ({ projectTitle, onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState('');

    const handleSubmit = () => {
        if (rating > 0) {
            onSubmit(rating, review);
        } else {
            alert('Please select a star rating.');
        }
    }

    return (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-[200] animate-fadeIn p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-10 w-full max-w-lg relative border border-slate-200 dark:border-slate-800 transform transition-all animate-scaleIn" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                    <XIcon />
                </button>
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-5 bg-indigo-50 dark:bg-indigo-900/30 rounded-[2rem] mb-6 text-indigo-600 dark:text-indigo-400 shadow-inner">
                        <StarIcon />
                    </div>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Evaluate Asset</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium px-4 line-clamp-1">{projectTitle}</p>
                </div>
                
                <div className="mb-10 flex justify-center">
                    <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button key={star} onClick={() => setRating(star)} className="focus:outline-none transform transition-all hover:scale-125 active:scale-95 group">
                                <svg className={`h-12 w-12 transition-all ${rating >= star ? 'text-yellow-400 fill-current drop-shadow-[0_0_12px_rgba(250,204,21,0.5)]' : 'text-slate-200 dark:text-slate-800 group-hover:text-slate-300 dark:group-hover:text-slate-700'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-10">
                    <label htmlFor="review" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-3 block ml-2">Developer Feedback</label>
                    <textarea 
                        id="review" 
                        rows={4} 
                        value={review} 
                        onChange={e => setReview(e.target.value)} 
                        placeholder="Technical performance, documentation quality, etc..."
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] py-5 px-6 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 transition-all placeholder:text-slate-500 no-scrollbar resize-none"
                    ></textarea>
                </div>
                
                <Button onClick={handleSubmit} variant="premium" className="w-full h-16 !rounded-[1.25rem] text-sm uppercase tracking-[0.3em] font-black shadow-2xl shadow-indigo-600/20">Submit Performance Log</Button>
            </div>
        </div>
    );
};

export const BuyerProjectsPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [purchasedItems, setPurchasedItems] = useState<PurchasedItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [ratingModalOrder, setRatingModalOrder] = useState<Order | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price-high' | 'price-low'>('newest');

    useEffect(() => {
        if (!user) return;
        const fetchOrderedProjects = async () => {
            setIsLoading(true);
            try {
                const ordersData = await api.getOrdersByBuyer(user.id);
                const itemsWithDetails = await Promise.all(ordersData.map(async (order) => {
                    const project = await api.getProjectById(order.projectId);
                    return { ...order, projectDetails: project };
                }));
                setPurchasedItems(itemsWithDetails);
            } catch (error) {
                console.error("Failed to load purchased projects", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchOrderedProjects();
    }, [user]);

    const handleDownload = (orderId: string, type: 'source' | 'invoice') => {
        if (type === 'invoice') {
            navigate(`/buyer/invoice/${orderId}`);
        } else {
            alert(`Initializing secure asset transmission for node #${orderId}...`);
        }
    };

    const handleRatingSubmit = (rating: number, review: string) => {
        alert(`Telemetry recorded for "${ratingModalOrder?.projectTitle}". Performance index: ${rating}/5.`);
        setRatingModalOrder(null);
    };

    const filteredItems = useMemo(() => {
        let items = purchasedItems.filter(item => 
            item.projectTitle.toLowerCase().includes(searchTerm.toLowerCase())
        );

        items.sort((a, b) => {
            if (sortBy === 'newest') return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
            if (sortBy === 'oldest') return new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
            if (sortBy === 'price-high') return b.price - a.price;
            if (sortBy === 'price-low') return a.price - b.price;
            return 0;
        });

        return items;
    }, [purchasedItems, searchTerm, sortBy]);

    const totalSpent = useMemo(() => purchasedItems.reduce((acc, item) => acc + item.price, 0), [purchasedItems]);

    if (isLoading) return <Loader text="Synchronizing secure vault..." />;

    return (
        <div className="max-w-[1440px] mx-auto space-y-10 animate-fadeIn pb-32">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-slate-200/60 dark:border-slate-800/60 pb-12">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] border border-indigo-100 dark:border-indigo-800 shadow-sm">
                        <ShieldCheckIcon /> Verified License Holder
                    </div>
                    <h1 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">Asset Inventory</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-2xl">Manage your high-performance software node library and licensing ledger.</p>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex flex-col items-center justify-center bg-white dark:bg-slate-900 px-8 py-5 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm min-w-[160px] group transition-all hover:shadow-xl hover:border-indigo-500/20">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-indigo-600 transition-colors">Nodes Active</span>
                        <span className="text-4xl font-black text-slate-900 dark:text-white leading-none tracking-tighter">{purchasedItems.length}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-indigo-600 px-10 py-5 rounded-[2rem] shadow-2xl shadow-indigo-600/30 min-w-[200px] group transition-all hover:scale-105 active:scale-95">
                        <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-2 group-hover:text-white transition-colors">Inventory Value</span>
                        <span className="text-4xl font-black text-white leading-none tracking-tighter">₹{totalSpent.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* Utility Bar */}
            <div className="flex flex-col md:flex-row items-stretch gap-4 bg-white dark:bg-slate-900/50 p-3 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/20 dark:shadow-none">
                <div className="relative flex-grow">
                    <span className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-400">
                        <SearchIcon />
                    </span>
                    <input 
                        type="text" 
                        placeholder="Search system identifier or asset title..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-16 bg-slate-50 dark:bg-slate-950 border-none rounded-3xl pl-16 pr-6 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 shadow-inner placeholder:text-slate-400 transition-all dark:text-white"
                    />
                </div>
                <div className="flex gap-3">
                    <select 
                        value={sortBy} 
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="h-16 min-w-[200px] bg-slate-50 dark:bg-slate-950 border-none rounded-3xl px-8 text-[11px] font-black text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer appearance-none shadow-inner text-center uppercase tracking-widest"
                    >
                        <option value="newest">Acquisition: Newest</option>
                        <option value="oldest">Acquisition: Oldest</option>
                        <option value="price-high">Value: Premium</option>
                        <option value="price-low">Value: Entry</option>
                    </select>
                </div>
            </div>

            {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredItems.map((item, idx) => (
                        <div 
                            key={item.id} 
                            className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group animate-slideUp relative"
                            style={{ animationDelay: `${idx * 80}ms` }}
                        >
                            {/* Visual Asset Header */}
                            <div className="relative aspect-[16/10] overflow-hidden bg-slate-50 dark:bg-slate-950">
                                {item.projectDetails ? (
                                    <img 
                                        src={item.projectDetails.imageUrl} 
                                        alt={item.projectTitle} 
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-200 dark:text-slate-800">
                                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    </div>
                                )}
                                
                                <div className="absolute top-6 inset-x-6 flex justify-between items-start z-10">
                                    <div className="px-4 py-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl text-indigo-600 dark:text-indigo-400 text-[11px] font-black rounded-2xl shadow-2xl ring-1 ring-white/20 uppercase tracking-widest">
                                        ₹{item.price.toLocaleString()}
                                    </div>
                                    <StatusBadge status={item.status} />
                                </div>

                                <div className="absolute inset-0 bg-indigo-600/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm pointer-events-none group-hover:pointer-events-auto">
                                    <Link to={`/projects/${item.projectId}`} className="transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                                        <Button variant="premium" size="md" className="h-14 px-10 gap-3 !rounded-2xl">
                                            <EyeIcon /> <span className="uppercase text-[11px] font-black tracking-widest">Inspect Node</span>
                                        </Button>
                                    </Link>
                                </div>
                            </div>

                            {/* Info Core */}
                            <div className="p-8 flex-grow flex flex-col">
                                <div className="mb-8">
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors tracking-tight line-clamp-1" title={item.projectTitle}>
                                        {item.projectTitle}
                                    </h3>
                                    <div className="flex items-center gap-4 mt-4">
                                        <div className="flex items-center gap-2 text-slate-400 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-inner">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                            <span className="text-[10px] font-black uppercase tracking-widest">
                                                {new Date(item.orderDate).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter">
                                            ID: #{item.id.split('-')[1] || item.id}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-8 bg-slate-50/50 dark:bg-slate-950/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800/60 shadow-inner">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Source Architect</span>
                                        <span className="font-bold text-slate-700 dark:text-slate-300 truncate max-w-[140px]">{item.sellerName}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Route</span>
                                        <span className="font-bold text-slate-700 dark:text-slate-300">{item.paymentMethod}</span>
                                    </div>
                                </div>

                                <div className="mt-auto flex flex-col gap-3">
                                    {item.status === 'Completed' ? (
                                        <>
                                            <Button 
                                                variant="primary"
                                                onClick={() => handleDownload(item.id, 'source')} 
                                                className="w-full h-16 !rounded-2xl gap-3 text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/10 group/btn overflow-hidden"
                                            >
                                                <DownloadIcon /> 
                                                <span className="relative z-10">Synchronize Source</span>
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
                                            </Button>
                                            
                                            <div className="grid grid-cols-2 gap-3">
                                                <Button 
                                                    variant="secondary"
                                                    onClick={() => setRatingModalOrder(item)}
                                                    className="h-12 !rounded-2xl gap-2 text-[10px] font-black uppercase tracking-widest"
                                                >
                                                    <StarIcon /> <span>Review</span>
                                                </Button>
                                                <Button 
                                                    variant="secondary"
                                                    onClick={() => handleDownload(item.id, 'invoice')}
                                                    className="h-12 !rounded-2xl gap-2 text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                                                >
                                                    <DocumentIcon /> <span>Invoice</span>
                                                </Button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="bg-slate-50 dark:bg-slate-950 border-2 border-dashed border-slate-100 dark:border-slate-800 p-6 rounded-[2rem] text-center flex flex-col items-center justify-center animate-pulse">
                                            <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-amber-100/50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 mb-3 shadow-inner">
                                                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                            </div>
                                            <p className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.25em]">Verifying License Packet</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Status Stripe */}
                            <div className={`h-1.5 w-full ${item.status === 'Completed' ? 'bg-emerald-500 shadow-[0_-4px_10px_rgba(16,185,129,0.3)]' : 'bg-amber-500'}`}></div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center py-40 bg-white dark:bg-slate-900 rounded-[4rem] border-2 border-dashed border-slate-100 dark:border-slate-800 mx-auto max-w-4xl px-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.03),transparent)] pointer-events-none"></div>
                    <div className="relative mb-10">
                        <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-[80px] animate-pulse"></div>
                        <div className="relative h-32 w-32 bg-slate-50 dark:bg-slate-950 rounded-[3rem] text-slate-200 dark:text-slate-800 border border-slate-100 dark:border-slate-800 flex items-center justify-center shadow-xl">
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.675.337a4 4 0 01-1.789.423 4 4 0 01-1.789-.423l-.675-.337a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547l-.311.311a2 2 0 00-.517 1.022l-.477 2.387a6 6 0 00.517 3.86l.337.675a4 4 0 01.423 1.789 4 4 0 01-.423 1.789l-.337.675a6 6 0 00-.517 3.86l.477 2.387a2 2 0 00.517 1.022l.311.311z" /></svg>
                        </div>
                    </div>
                    <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-4">Vault Node Inactive</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium mb-12 leading-relaxed max-w-md mx-auto">
                        No active licenses detected in your repository. Initialize your collection by acquiring elite software assets from the marketplace.
                    </p>
                    <Link to="/projects">
                        <Button variant="premium" size="lg" className="h-20 px-16 !rounded-[1.5rem] uppercase text-xs font-black tracking-[0.3em] shadow-[0_20px_50px_-15px_rgba(79,70,229,0.4)]">
                            Launch Catalog
                        </Button>
                    </Link>
                </div>
            )}
            
            {ratingModalOrder && (
                <RatingModal 
                    projectTitle={ratingModalOrder.projectTitle}
                    onClose={() => setRatingModalOrder(null)}
                    onSubmit={handleRatingSubmit}
                />
            )}
        </div>
    );
};
