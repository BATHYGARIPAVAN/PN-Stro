import React from 'react';
import { useWishlist } from '../../../hooks/useWishlist';
import { Link } from 'react-router-dom';
import { useCart } from '../../../hooks/useCart';

const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-slate-100 dark:text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 20.25l-7.682-7.682a4.5 4.5 0 010-6.364z" /></svg>;
const PoolIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;

export const WishlistPage: React.FC = () => {
    const { wishlistedItems, moveToCart, removeFromWishlist } = useWishlist();
    const { state: cartState } = useCart();

    return (
        <div className="space-y-12 animate-fadeIn pb-24">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-10">
                <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Saved Assets</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Curation of projects marked for potential future acquisition.</p>
            </div>

            {wishlistedItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {wishlistedItems.map((project, idx) => {
                        const isInCart = cartState.items.some(item => item.project.id === project.id);
                        return (
                            <div key={project.id} className="group relative bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 animate-slideUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="aspect-[16/10] overflow-hidden bg-slate-50 dark:bg-slate-900 relative">
                                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                                        <button 
                                            onClick={() => moveToCart(project)} 
                                            disabled={isInCart}
                                            className="h-12 px-6 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
                                        >
                                            <PoolIcon /> {isInCart ? 'In Pool' : 'Deploy to Pool'}
                                        </button>
                                        <button onClick={() => removeFromWishlist(project.id)} className="h-12 w-12 bg-white/20 hover:bg-rose-500 text-white rounded-2xl flex items-center justify-center transition-all backdrop-blur-md">
                                            <TrashIcon />
                                        </button>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] mb-2 block">{project.category}</span>
                                    <Link to={`/projects/${project.id}`} className="text-xl font-black text-slate-900 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors mb-4 block">
                                        {project.title}
                                    </Link>
                                    <div className="flex justify-between items-center pt-6 border-t border-slate-50 dark:border-slate-700/50">
                                        <span className="text-lg font-black text-slate-900 dark:text-white">₹{project.price.toLocaleString()}</span>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">By {project.seller.name}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-32 bg-white dark:bg-slate-800/40 rounded-[3rem] border border-slate-100 dark:border-slate-800 flex flex-col items-center shadow-xl shadow-slate-200/40 dark:shadow-none">
                    <HeartIcon />
                    <h2 className="mt-8 text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase tracking-widest">Vault Empty</h2>
                    <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">Explore the marketplace and start building your collection of world-class source code.</p>
                    <Link to="/projects" className="mt-12">
                        <button className="bg-indigo-600 text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl shadow-indigo-600/30 hover:scale-105 transition-all">Browse All Projects</button>
                    </Link>
                </div>
            )}
        </div>
    );
};