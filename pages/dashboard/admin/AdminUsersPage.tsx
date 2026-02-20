import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../../../components/Button';
import { api } from '../../../services/api';
import { User } from '../../../types';
import { Loader } from '../../../components/Loader';

const ExportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const SortAscIcon = () => <svg className="h-3 w-3 inline ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4 4m0 0l4-4m-4-4v12" /></svg>;
const SortDescIcon = () => <svg className="h-3 w-3 inline ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4 4m0 0l4-4m-4 4V4" /></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;

const ITEMS_PER_PAGE = 5;

type SortKey = keyof User;
type SortDirection = 'asc' | 'desc';

export const AdminUsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({ search: '', role: 'all', status: 'all' });
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection } | null>({ key: 'name', direction: 'asc' });
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            setIsLoading(true);
            const data = await api.getAllUsers();
            setUsers(data);
            setIsLoading(false);
        };
        fetchUsers();
    }, []);

    const filteredUsers = useMemo(() => {
        return users
            .filter(u => `${u.name} ${u.email}`.toLowerCase().includes(filters.search.toLowerCase()))
            .filter(u => filters.role === 'all' || u.role === filters.role)
            .filter(u => filters.status === 'all' || u.status === filters.status);
    }, [users, filters]);

    const sortedUsers = useMemo(() => {
        if (!sortConfig) return filteredUsers;
        return [...filteredUsers].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [filteredUsers, sortConfig]);
    
    const paginatedUsers = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return sortedUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [sortedUsers, currentPage]);

    const totalPages = Math.ceil(sortedUsers.length / ITEMS_PER_PAGE);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setCurrentPage(1);
    };

    const requestSort = (key: SortKey) => {
        let direction: SortDirection = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };
    
    const handleActionClick = (user: User) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };
    
    const handleRoleChange = (newRole: User['role']) => {
        if (!selectedUser) return;
        setUsers(users.map(u => u.id === selectedUser.id ? {...u, role: newRole} : u));
        setIsModalOpen(false);
    };

    const handleStatusChange = (newStatus: User['status']) => {
        if (!selectedUser) return;
        setUsers(users.map(u => u.id === selectedUser.id ? {...u, status: newStatus} : u));
        setIsModalOpen(false);
    };
    
    const exportToCSV = () => {
        const headers = "ID,Name,Email,Role,Status,RegistrationDate\n";
        const csvContent = sortedUsers.map(u => `${u.id},"${u.name}","${u.email}",${u.role},${u.status},${u.registrationDate}`).join("\n");
        const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "users_export.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const SortableHeader: React.FC<{ sortKey: SortKey, children: React.ReactNode }> = ({ sortKey, children }) => (
        <th scope="col" className="px-6 py-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider" onClick={() => requestSort(sortKey)}>
            <div className="flex items-center">
                {children}
                {sortConfig?.key === sortKey ? (sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />) : null}
            </div>
        </th>
    );
    
    const StatusBadge: React.FC<{ status: User['status'] }> = ({ status }) => {
        const classes = { 
            'Active': 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20', 
            'Pending Approval': 'bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-600/20 dark:bg-yellow-500/10 dark:text-yellow-400 dark:ring-yellow-500/20', 
            'Banned': 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20' 
        };
        return <span className={`px-2.5 py-1 text-xs font-medium rounded-full whitespace-nowrap ${classes[status]}`}>{status}</span>;
    };

    if (isLoading) return <Loader text="Loading users..." />;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users Management</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">View and manage all registered users.</p>
                </div>
                <Button onClick={exportToCSV} variant="secondary" size="sm" className="shadow-md">
                    <ExportIcon /> Export CSV
                </Button>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg shadow-blue-900/10 dark:shadow-black/30 border border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></span>
                    <input type="text" name="search" placeholder="Search by name or email..." value={filters.search} onChange={handleFilterChange} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"/>
                </div>
                <select name="role" value={filters.role} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300">
                    <option value="all">All Roles</option><option value="admin">Admin</option><option value="seller">Seller</option><option value="buyer">Buyer</option>
                </select>
                <select name="status" value={filters.status} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300">
                    <option value="all">All Statuses</option><option value="Active">Active</option><option value="Pending Approval">Pending Approval</option><option value="Banned">Banned</option>
                </select>
            </div>
            
            <div className="bg-white dark:bg-gray-800 shadow-lg shadow-blue-900/20 dark:shadow-black/40 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50/50 dark:bg-gray-700/20 border-b border-gray-200 dark:border-gray-700">
                            <tr>
                                <SortableHeader sortKey="name">Name</SortableHeader>
                                <SortableHeader sortKey="email">Email</SortableHeader>
                                <SortableHeader sortKey="role">Role</SortableHeader>
                                <SortableHeader sortKey="status">Status</SortableHeader>
                                <SortableHeader sortKey="registrationDate">Registered</SortableHeader>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {paginatedUsers.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold mr-3 border border-white dark:border-gray-800 shadow-sm text-xs">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="font-semibold text-gray-900 dark:text-white">{user.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <span className="capitalize inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4"><StatusBadge status={user.status} /></td>
                                    <td className="px-6 py-4 text-gray-500 dark:text-gray-500 text-xs">{new Date(user.registrationDate).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button 
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleActionClick(user)} 
                                            className="!rounded-full px-4"
                                        >
                                            Manage
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {paginatedUsers.length === 0 && <p className="text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-xl mt-4 border border-gray-200 dark:border-gray-700 shadow-md">No users found matching your criteria.</p>}
            
            {totalPages > 1 && (
                <div className="flex justify-between items-center pt-4 text-sm">
                    <Button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1} size="sm" variant="secondary">Previous</Button>
                    <span className="text-gray-600 dark:text-gray-400 font-medium">Page {currentPage} of {totalPages}</span>
                    <Button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages} size="sm" variant="secondary">Next</Button>
                </div>
            )}
            
            {isModalOpen && selectedUser && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn p-4" onClick={() => setIsModalOpen(false)}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-md relative border border-gray-200 dark:border-gray-700" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><XIcon /></button>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Manage User</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
                            {selectedUser.name} <span className="text-gray-300 mx-1">•</span> {selectedUser.email}
                        </p>
                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 block">Change Role</label>
                                <div className="flex gap-2">
                                    {['buyer', 'seller', 'admin'].map(role => (
                                        <button 
                                            key={role}
                                            onClick={() => handleRoleChange(role as any)}
                                            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg border transition-all shadow-sm ${
                                                selectedUser.role === role 
                                                ? 'bg-primary-50 border-primary-500 text-primary-700 dark:bg-primary-900/20 dark:border-primary-500/50 dark:text-primary-400' 
                                                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-600'
                                            }`}
                                        >
                                            {role.charAt(0).toUpperCase() + role.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                             <div>
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 block">Change Status</label>
                                <div className="flex flex-col gap-2">
                                    <button 
                                        onClick={() => handleStatusChange('Active')}
                                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all shadow-sm ${selectedUser.status === 'Active' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
                                    >
                                        Active
                                    </button>
                                    <button 
                                        onClick={() => handleStatusChange('Pending Approval')}
                                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all shadow-sm ${selectedUser.status === 'Pending Approval' ? 'bg-yellow-50 border-yellow-500 text-yellow-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
                                    >
                                        Pending Approval
                                    </button>
                                    <button 
                                        onClick={() => handleStatusChange('Banned')}
                                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all shadow-sm ${selectedUser.status === 'Banned' ? 'bg-red-50 border-red-500 text-red-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
                                    >
                                        Banned
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-end">
                            <Button onClick={() => setIsModalOpen(false)} variant="secondary" className="w-full sm:w-auto shadow-sm">Close</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};