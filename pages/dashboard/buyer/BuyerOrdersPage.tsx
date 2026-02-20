
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/Button';
import { Loader } from '../../../components/Loader';
import { api } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { Order } from '../../../types';
import { StarRating } from '../../../components/StarRating';

const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const DocumentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const StarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;


const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
    const classes = {
        Completed: 'bg-emerald-500/20 text-emerald-300',
        Pending: 'bg-amber-500/20 text-amber-300',
        Failed: 'bg-rose-500/20 text-rose-300',
    };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${classes[status]}`}>{status}</span>;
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
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fadeIn">
            <div className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white"><XIcon /></button>
                <h3 className="text-xl font-bold text-white mb-2">Rate Project</h3>
                <p className="text-gray-400 mb-4 truncate">{projectTitle}</p>
                
                <div className="mb-4">
                    <p className="text-sm font-medium text-gray-300 mb-2">Your Rating</p>
                    <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button key={star} onClick={() => setRating(star)} className="focus:outline-none">
                                <svg className={`h-8 w-8 transition-colors ${rating >= star ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-6">
                    <label htmlFor="review" className="text-sm font-medium text-gray-300 mb-2 block">Your Review (Optional)</label>
                    <textarea id="review" rows={4} value={review} onChange={e => setReview(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
                </div>
                
                <Button onClick={handleSubmit} className="w-full">Submit Review</Button>
            </div>
        </div>
    );
};


export const BuyerOrdersPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [ratingModalOrder, setRatingModalOrder] = useState<Order | null>(null);

    useEffect(() => {
        if (!user) return;
        const fetchOrders = async () => {
            setIsLoading(true);
            const data = await api.getOrdersByBuyer(user.id);
            setOrders(data);
            setIsLoading(false);
        };
        fetchOrders();
    }, [user]);

    const handleAction = (orderId: string, type: 'source' | 'invoice') => {
        if (type === 'invoice') {
            navigate(`/buyer/invoice/${orderId}`);
        } else {
            alert(`Downloading source code for order #${orderId}. (Mock Action)`);
        }
    };

    const handleRatingSubmit = (rating: number, review: string) => {
        alert(`Submitted rating: ${rating} stars. Review: "${review}" for project ${ratingModalOrder?.projectTitle}`);
        setRatingModalOrder(null);
    };

    if (isLoading) return <Loader text="Loading your orders..." />;

    return (
        <div className="animate-fadeIn">
            <h1 className="text-3xl font-black text-white mb-6 tracking-tight">Order Architecture</h1>
            {orders.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                    {orders.map(order => (
                        <div key={order.id} className="bg-gray-800/50 border border-gray-700 rounded-[2rem] p-4 sm:p-8 shadow-md transition-all hover:shadow-xl hover:bg-gray-800/80">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-gray-700/50 pb-6 mb-6">
                                <div>
                                    <h2 className="text-2xl font-black text-white tracking-tight">{order.projectTitle}</h2>
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2">Node Reference: #{order.id.toUpperCase()} &bull; {new Date(order.orderDate).toLocaleDateString()}</p>
                                </div>
                                <div className="mt-3 sm:mt-0 flex-shrink-0">
                                    <StatusBadge status={order.status} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                                <div className="text-center md:text-left">
                                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Acquisition Value</p>
                                    <p className="text-xl font-black text-white tracking-tight">₹{order.price.toLocaleString()}</p>
                                </div>
                                <div className="text-center md:text-left">
                                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Payment Channel</p>
                                    <p className="text-sm font-bold text-gray-300">{order.paymentMethod}</p>
                                </div>
                                <div className="col-span-2 md:col-span-2 flex items-center justify-center md:justify-end gap-3 mt-4 sm:mt-0">
                                    {order.status === 'Completed' && (
                                        <>
                                            <Button size="sm" variant="secondary" className="!rounded-xl h-10 px-5 text-xs" onClick={() => setRatingModalOrder(order)}><StarIcon /> Review</Button>
                                            <Button size="sm" variant="secondary" className="!rounded-xl h-10 px-5 text-xs" onClick={() => handleAction(order.id, 'invoice')}><DocumentIcon /> Invoice</Button>
                                            <Button size="sm" className="!rounded-xl h-10 px-5 text-xs shadow-lg shadow-indigo-600/20" onClick={() => handleAction(order.id, 'source')}><DownloadIcon /> Assets</Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="text-center py-20 text-gray-500 bg-gray-800/20 border-2 border-dashed border-gray-700/50 rounded-[3rem]">
                    <p className="text-lg font-bold">No active licenses found in repository.</p>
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
