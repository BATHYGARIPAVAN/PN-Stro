
import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DashboardCard } from '../components/DashboardCard';
import { api } from '../../../services/api';
import { User, Project, Order } from '../../../types';
import { Button } from '../../../components/Button';
import { Loader } from '../../../components/Loader';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#6366f1'];

const RupeeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const FolderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" /></svg>;
const ExportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;

const processUserGrowthData = (users: User[]) => {
    const counts: { [key: string]: number } = {};
    users.forEach(user => {
        const month = new Date(user.registrationDate).toLocaleString('default', { month: 'short', year: 'numeric' });
        counts[month] = (counts[month] || 0) + 1;
    });
    
    // Sort by date and format for chart
    return Object.entries(counts)
        .map(([name, count]) => ({ name, users: count, date: new Date(name) }))
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .map(({ name, users }) => ({ name: name.split(' ')[0], users }));
};

export const AdminReportsPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const [usersData, projectsData, ordersData] = await Promise.all([
                    api.getAllUsers(),
                    api.getAllProjectsForAdmin(),
                    api.getAllOrdersForAdmin()
                ]);
                setUsers(usersData);
                setProjects(projectsData);
                setOrders(ordersData);
            } catch (error) {
                console.error("Failed to fetch admin report data", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const stats = useMemo(() => {
        const totalRevenue = orders.reduce((sum, order) => sum + (order.status === 'Completed' ? order.price : 0), 0);
        const activeUsers = users.filter(u => u.status === 'Active').length;
        const totalProjects = projects.length;
        return { totalRevenue, activeUsers, totalProjects };
    }, [orders, users, projects]);

    const salesChartData = useMemo(() => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const data = new Array(12).fill(0).map((_, i) => ({ name: months[i], sales: 0 }));
        
        orders.forEach(order => {
            if (order.status === 'Completed') {
                const date = new Date(order.orderDate);
                const monthIndex = date.getMonth();
                data[monthIndex].sales += order.price;
            }
        });
        
        // Return months up to the current month to avoid empty future months, 
        // or up to May since our mock data ends there.
        const currentMonth = new Date().getMonth();
        return data.slice(0, currentMonth + 1);
    }, [orders]);

    const categoryChartData = useMemo(() => {
        const categoryCounts: { [key: string]: number } = {};
        orders.forEach(order => {
             if (order.status === 'Completed') {
                 // Find the project to get the category
                 const project = projects.find(p => p.id === order.projectId);
                 if (project) {
                     categoryCounts[project.category] = (categoryCounts[project.category] || 0) + 1;
                 }
             }
        });
        return Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
    }, [orders, projects]);

    const topSellers = useMemo(() => {
        const sellerStats: { [key: string]: { name: string, sales: number, revenue: number } } = {};
        
        orders.forEach(order => {
            if (order.status === 'Completed') {
                if (!sellerStats[order.sellerName]) {
                    sellerStats[order.sellerName] = { name: order.sellerName, sales: 0, revenue: 0 };
                }
                sellerStats[order.sellerName].sales += 1;
                sellerStats[order.sellerName].revenue += order.price;
            }
        });

        return Object.values(sellerStats).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
    }, [orders]);

    const userGrowthData = processUserGrowthData(users);

    if (isLoading) return <Loader text="Loading analytics..." />;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Admin Overview</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Platform performance stats and insights</p>
                </div>
                <div>
                    <Button variant="secondary" onClick={() => alert('Exporting report...')} className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-md shadow-gray-300/50"><ExportIcon/>Export Report</Button>
                </div>
            </div>
            
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <DashboardCard 
                    title="Total Revenue" 
                    value={`₹${(stats.totalRevenue / 1000).toFixed(1)}k`} 
                    icon={<RupeeIcon />} 
                    gradient="from-emerald-400 to-green-500"
                    trend="+12.5%"
                    trendUp={true}
                />
                <DashboardCard 
                    title="Active Users" 
                    value={stats.activeUsers} 
                    icon={<UsersIcon />} 
                    gradient="from-blue-400 to-indigo-500"
                    trend="+5.2%"
                    trendUp={true}
                />
                <DashboardCard 
                    title="Total Projects" 
                    value={stats.totalProjects} 
                    icon={<FolderIcon />} 
                    gradient="from-violet-400 to-purple-500"
                    trend="+3"
                    trendUp={true}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-blue-900/20 dark:shadow-black/40 p-6 border border-gray-100 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Revenue Analytics</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Monthly revenue performance</p>
                        </div>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={salesChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--tw-stroke-gray-100, #F3F4F6)" className="dark:stroke-gray-700/50" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--tw-stroke-gray-400, #9CA3AF)" className="dark:stroke-gray-500" tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                                <YAxis stroke="var(--tw-stroke-gray-400, #9CA3AF)" className="dark:stroke-gray-500" tickFormatter={(value) => `₹${value / 1000}k`} tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--tw-bg-white, #FFFFFF)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                    labelStyle={{ color: 'var(--tw-text-gray-900, #111827)', fontWeight: 'bold'}}
                                    itemStyle={{ color: 'var(--tw-text-gray-600, #4B5563)' }}
                                    cursor={{ stroke: '#E5E7EB', strokeWidth: 1 }}
                                />
                                <Line type="monotone" dataKey="sales" name="Revenue" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Pie Chart */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-blue-900/20 dark:shadow-black/40 p-6 border border-gray-100 dark:border-gray-700 flex flex-col">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Sales by Category</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Distribution of completed orders</p>
                    </div>
                    <div className="flex-grow flex items-center justify-center">
                         <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={categoryChartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                     contentStyle={{ backgroundColor: 'var(--tw-bg-white, #FFFFFF)', border: 'none', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                     itemStyle={{ color: 'var(--tw-text-gray-800, #1F2937)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle"/>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 {/* Top Sellers Table */}
                 <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-blue-900/20 dark:shadow-black/40 overflow-hidden border border-gray-100 dark:border-gray-700">
                    <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Top Performing Sellers</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Based on total revenue</p>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-gray-50/50 dark:bg-gray-700/20 text-xs uppercase text-gray-500 dark:text-gray-400 font-medium tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Seller Name</th>
                                    <th className="px-6 py-4 text-right">Sales Count</th>
                                    <th className="px-6 py-4 text-right">Revenue</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {topSellers.map((seller, index) => (
                                    <tr key={seller.name} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ring-1 ring-inset ${
                                                index === 0 ? 'bg-yellow-50 text-yellow-700 ring-yellow-600/20' : 
                                                index === 1 ? 'bg-gray-50 text-gray-700 ring-gray-500/20' : 
                                                'bg-orange-50 text-orange-700 ring-orange-600/20'
                                            }`}>
                                                {index + 1}
                                            </span>
                                            <span className="font-semibold text-gray-900 dark:text-white">{seller.name}</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300 text-right font-medium">{seller.sales}</td>
                                        <td className="px-6 py-4 font-bold text-gray-900 dark:text-white text-right">₹{seller.revenue.toLocaleString('en-IN')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* User Growth Chart */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-blue-900/20 dark:shadow-black/40 p-6 border border-gray-100 dark:border-gray-700">
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">User Acquisition</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">New user signups over time</p>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={userGrowthData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--tw-stroke-gray-100, #F3F4F6)" className="dark:stroke-gray-700/50" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--tw-stroke-gray-400, #9CA3AF)" className="dark:stroke-gray-500" tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                                <YAxis stroke="var(--tw-stroke-gray-400, #9CA3AF)" className="dark:stroke-gray-500" tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--tw-bg-white, #FFFFFF)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                    wrapperClassName="dark:!bg-gray-800 dark:!border-gray-700"
                                    labelStyle={{ color: 'var(--tw-text-gray-900, #111827)', fontWeight: 'bold'}}
                                    itemStyle={{ color: '#8b5cf6' }}
                                    cursor={{ stroke: '#E5E7EB', strokeWidth: 1 }}
                                />
                                <Line type="monotone" dataKey="users" name="New Users" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};
