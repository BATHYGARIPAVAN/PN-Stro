import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/Button';

const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const EmptyPoolIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-slate-200 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;

export const CartPage: React.FC = () => {
    const { state, dispatch } = useCart();
    const { items } = state;
    const total = items.reduce((sum, item) => sum + item.project.price, 0);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn">
            <div className="mb-16">
                <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">Checkout Pool</h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium mt-2">Projects staged for license acquisition and deployment.</p>
            </div>
            
            {items.length === 0 ? (
                <div className="text-center bg-white dark:bg-slate-800/40 py-32 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/40 dark:shadow-none">
                    <EmptyPoolIcon />
                    <h2 className="mt-8 text-3xl font-black text-slate-900 dark:text-white tracking-tight">Pool is Dormant</h2>
                    <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">Ready to start? Discover elite software projects in the marketplace.</p>
                    <Link to="/projects" className="mt-12 inline-block">
                        <Button variant="primary" size="lg" className="px-10 h-16">Browse Projects</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8 space-y-4">
                        {items.map((item, idx) => (
                            <div key={item.project.id} className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-8 border border-slate-100 dark:border-slate-800/60 shadow-xl shadow-slate-200/20 dark:shadow-none animate-slideUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                <img src={item.project.imageUrl} alt={item.project.title} className="w-40 h-28 object-cover rounded-3xl flex-shrink-0 border border-slate-50 dark:border-slate-900 shadow-sm" />
                                <div className="flex-grow text-center sm:text-left">
                                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1 block">{item.project.category}</span>
                                    <Link to={`/projects/${item.project.id}`} className="text-xl font-black text-slate-900 dark:text-white hover:text-indigo-600 transition-colors">{item.project.title}</Link>
                                    <div className="mt-4 flex items-center justify-center sm:justify-start gap-4">
                                        <Button 
                                            variant="ghost" 
                                            size="sm"
                                            onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.project.id })} 
                                            className="text-rose-500 hover:text-rose-700 !p-0 gap-2"
                                        >
                                            <TrashIcon /> Remove Asset
                                        </Button>
                                    </div>
                                </div>
                                <div className="flex-shrink-0 text-right">
                                    <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">₹{item.project.price.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                        <div className="pt-10 flex justify-center">
                            <Button 
                                variant="ghost" 
                                onClick={() => dispatch({ type: 'CLEAR_CART' })} 
                                className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 underline underline-offset-8"
                            >
                                Purge Pool History
                            </Button>
                        </div>
                    </div>

                    <div className="lg:col-span-4 bg-white dark:bg-slate-800 rounded-[3rem] p-10 border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none sticky top-28">
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 tracking-tight uppercase tracking-widest">Configuration Summary</h2>
                        <div className="space-y-4 mb-10 pb-10 border-b border-slate-50 dark:border-slate-700/50">
                            <div className="flex justify-between text-sm font-bold text-slate-500">
                                <span className="uppercase tracking-widest">Asset Total</span>
                                <span className="text-slate-900 dark:text-white">₹{total.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm font-bold text-slate-500">
                                <span className="uppercase tracking-widest">Trans. Fees</span>
                                <span className="text-slate-900 dark:text-white">₹0.00</span>
                            </div>
                        </div>
                        <div className="flex justify-between text-slate-900 dark:text-white font-black text-2xl tracking-tighter mb-10">
                            <span>TOTAL COST</span>
                            <span className="text-indigo-600 dark:text-indigo-400">₹{total.toLocaleString()}</span>
                        </div>
                        <Link to="/checkout">
                            <Button variant="primary" size="lg" className="w-full h-16">
                                Proceed to Secure Checkout
                            </Button>
                        </Link>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-6 text-center leading-relaxed">Encrypted 256-bit AES <br/>Deployment Protocol</p>
                    </div>
                </div>
            )}
        </div>
    );
};