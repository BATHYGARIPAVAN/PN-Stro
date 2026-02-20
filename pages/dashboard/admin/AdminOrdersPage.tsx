
import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../../../components/Button';
import { api } from '../../../services/api';
import { Order } from '../../../types';
import { Loader } from '../../../components/Loader';
import { DashboardCard } from '../components/DashboardCard';

const RupeeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ShoppingBagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;

export const AdminOrdersPage: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({ search: '', status: 'all', startDate: '', endDate: '' });

    useEffect(() => {
        const fetchOrders = async () => {
            setIsLoading(true);
            const data = await api.getAllOrdersForAdmin();
            setOrders(data);
            setIsLoading(false);
        };
        fetchOrders();
    }, []);

    const filteredOrders = useMemo(() => {
        return orders
            .filter(o => `${o.projectTitle} ${o.buyerName} ${o.sellerName}`.toLowerCase().includes(filters.search.toLowerCase()))
            .filter(o => filters.status === 'all' || o.status === filters.status)
            .filter(o => !filters.startDate || new Date(o.orderDate) >= new Date(filters.startDate))
            .filter(o => !filters.endDate || new Date(o.orderDate) <= new Date(filters.endDate));
    }, [orders, filters]);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const stats = useMemo(() => {
        const totalRevenue = filteredOrders.reduce((sum, order) => sum + (order.status === 'Completed' ? order.price : 0), 0);
        return { totalRevenue, totalOrders: filteredOrders.length };
    }, [filteredOrders]);

    const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
        const classes = { 
            'Completed': 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20', 
            'Pending': 'bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-600/20 dark:bg-yellow-500/10 dark:text-yellow-400 dark:ring-yellow-500/20', 
            'Failed': 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20' 
        };
        return <span className={`px-2.5 py-1 text-xs font-medium rounded-full whitespace-nowrap ${classes[status]}`}>{status}</span>;
    };
    
    if (isLoading) return <Loader text="Loading all orders..." />;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transaction History</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Monitor all platform transactions and order statuses.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DashboardCard 
                    title="Revenue (Selected Period)" 
                    value={`₹${stats.totalRevenue.toLocaleString('en-IN')}`} 
                    icon={<RupeeIcon />} 
                    gradient="from-emerald-400 to-green-500"
                />
                <DashboardCard 
                    title="Total Orders" 
                    value={stats.totalOrders} 
                    icon={<ShoppingBagIcon />} 
                    gradient="from-blue-400 to-indigo-500"
                />
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg shadow-blue-900/10 dark:shadow-black/30 border border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                 <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></span>
                    <input type="text" name="search" placeholder="Search orders..." value={filters.search} onChange={handleFilterChange} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"/>
                </div>
                <select name="status" value={filters.status} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300">
                    <option value="all">All Statuses</option><option value="Completed">Completed</option><option value="Pending">Pending</option><option value="Failed">Failed</option>
                </select>
                <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300"/>
                <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300"/>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-lg shadow-blue-900/20 dark:shadow-black/40 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50/50 dark:bg-gray-700/20 border-b border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            <tr>
                                <th scope="col" className="px-6 py-4">Project</th>
                                <th scope="col" className="px-6 py-4">Buyer</th>
                                <th scope="col" className="px-6 py-4">Seller</th>
                                <th scope="col" className="px-6 py-4">Amount</th>
                                <th scope="col" className="px-6 py-4">Status</th>
                                <th scope="col" className="px-6 py-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {filteredOrders.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{order.projectTitle}</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{order.buyerName}</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{order.sellerName}</td>
                                    <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">₹{order.price.toLocaleString()}</td>
                                    <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                                    <td className="px-6 py-4 text-gray-500 dark:text-gray-500 text-xs">{new Date(order.orderDate).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
             {filteredOrders.length === 0 && <p className="text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-xl mt-4 border border-gray-200 dark:border-gray-700 shadow-md">No orders found.</p>}
        </div>
    );
};
