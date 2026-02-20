import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../../../components/Button';
import { api } from '../../../services/api';
import { Project } from '../../../types';
import { Loader } from '../../../components/Loader';

const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const StarIcon = ({ filled }: { filled?: boolean }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-colors ${filled ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600 hover:text-gray-400'}`} viewBox="0 0 24 24" stroke="currentColor" fill="none"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363 1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;

export const AdminProjectsPage: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({ search: '', category: 'all', seller: 'all' });
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [featuredIds, setFeaturedIds] = useState<Set<string>>(new Set());

    useEffect(() => {
        const fetchProjects = async () => {
            setIsLoading(true);
            const data = await api.getAllProjectsForAdmin();
            setProjects(data);
            setIsLoading(false);
        };
        fetchProjects();
    }, []);

    const filteredProjects = useMemo(() => {
        return projects
            .filter(p => p.title.toLowerCase().includes(filters.search.toLowerCase()))
            .filter(p => filters.category === 'all' || p.category === filters.category)
            .filter(p => filters.seller === 'all' || p.seller.name === filters.seller);
    }, [projects, filters]);

    const categories = useMemo(() => ['all', ...new Set(projects.map(p => p.category))], [projects]);
    const sellers = useMemo(() => ['all', ...new Set(projects.map(p => p.seller.name))], [projects]);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleApprove = async (project: Project) => {
        setProjects(projects.map(p => p.id === project.id ? { ...p, status: 'Approved' } : p));
        await api.addNotification({
            userId: project.seller.id,
            title: 'Project Approved!',
            message: `Congratulations! Your project "${project.title}" has been approved.`,
            link: `/projects/${project.id}`,
        });
    };

    const handleReject = (projectId: string) => {
        if (window.confirm('Reject this project?')) {
            setProjects(projects.map(p => p.id === projectId ? { ...p, status: 'Rejected' } : p));
        }
    };
    
    const handleSuspend = (projectId: string) => {
         if (window.confirm('Suspend this project? It will be removed from the public store.')) {
            setProjects(projects.map(p => p.id === projectId ? { ...p, status: 'Suspended' } : p));
        }
    };
    
    const toggleFeatured = (e: React.MouseEvent, projectId: string) => {
        e.stopPropagation();
        const newFeatured = new Set(featuredIds);
        if (newFeatured.has(projectId)) {
            newFeatured.delete(projectId);
        } else {
            newFeatured.add(projectId);
        }
        setFeaturedIds(newFeatured);
    };

    const StatusBadge: React.FC<{ status: Project['status'] }> = ({ status }) => {
        const classes = {
            'Approved': 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20',
            'Pending': 'bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-600/20 dark:bg-yellow-500/10 dark:text-yellow-400 dark:ring-yellow-500/20',
            'Rejected': 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20',
            'Draft': 'bg-gray-50 text-gray-700 ring-1 ring-inset ring-gray-500/20 dark:bg-gray-700/50 dark:text-gray-300 dark:ring-gray-600',
            'Suspended': 'bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-600/20 dark:bg-purple-500/10 dark:text-purple-400 dark:ring-purple-500/20',
        };
        return <span className={`px-2.5 py-1 text-xs font-medium rounded-full whitespace-nowrap ${classes[status]}`}>{status}</span>;
    };
    
    if (isLoading) return <Loader text="Loading all projects..." />;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects Review</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Review pending submissions and manage live projects.</p>
                </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg shadow-blue-900/10 dark:shadow-black/30 border border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><SearchIcon /></span>
                    <input type="text" name="search" placeholder="Search projects..." value={filters.search} onChange={handleFilterChange} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"/>
                </div>
                <select name="category" value={filters.category} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300">
                     {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
                </select>
                <select name="seller" value={filters.seller} onChange={handleFilterChange} className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow text-gray-700 dark:text-gray-300">
                     {sellers.map(s => <option key={s} value={s}>{s === 'all' ? 'All Sellers' : s}</option>)}
                </select>
            </div>
            
            <div className="bg-white dark:bg-gray-800 shadow-lg shadow-blue-900/20 dark:shadow-black/40 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50/50 dark:bg-gray-700/20 border-b border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            <tr>
                                <th scope="col" className="px-6 py-4">Project Title</th>
                                <th scope="col" className="px-6 py-4">Seller</th>
                                <th scope="col" className="px-6 py-4">Status</th>
                                <th scope="col" className="px-6 py-4 text-center">Featured</th>
                                <th scope="col" className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {filteredProjects.map(project => (
                                <tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{project.title}</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{project.seller.name}</td>
                                    <td className="px-6 py-4"><StatusBadge status={project.status} /></td>
                                    <td className="px-6 py-4 text-center">
                                        <button 
                                            onClick={(e) => toggleFeatured(e, project.id)}
                                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all focus:outline-none"
                                            title="Toggle Featured"
                                        >
                                            <StarIcon filled={featuredIds.has(project.id)} />
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button 
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => setSelectedProject(project)} 
                                                className="!rounded-full px-4"
                                            >
                                                View
                                            </Button>
                                            {project.status === 'Pending' && (
                                                <>
                                                    <Button 
                                                        variant="success"
                                                        size="sm"
                                                        onClick={() => handleApprove(project)} 
                                                        className="!rounded-full px-4"
                                                    >
                                                        Approve
                                                    </Button>
                                                    <Button 
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => handleReject(project.id)} 
                                                        className="!rounded-full px-4"
                                                    >
                                                        Reject
                                                    </Button>
                                                </>
                                            )}
                                            {project.status === 'Approved' && (
                                                <Button 
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleSuspend(project.id)} 
                                                    className="!rounded-full px-4 text-orange-600 hover:bg-orange-50"
                                                >
                                                    Suspend
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
             {selectedProject && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn p-4" onClick={() => setSelectedProject(null)}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-2xl relative max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><XIcon /></button>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 pr-8">{selectedProject.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-48 object-cover rounded-lg shadow-md border border-gray-100 dark:border-gray-700"/>
                            <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
                                 <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                                    <div className="grid grid-cols-2 gap-y-2">
                                        <span className="text-gray-500 dark:text-gray-400">Price:</span> <span className="font-semibold text-gray-900 dark:text-white">₹{selectedProject.price}</span>
                                        <span className="text-gray-500 dark:text-gray-400">Category:</span> <span className="font-semibold text-gray-900 dark:text-white">{selectedProject.category}</span>
                                        <span className="text-gray-500 dark:text-gray-400">Seller:</span> <span className="font-semibold text-gray-900 dark:text-white">{selectedProject.seller.name}</span>
                                        <span className="text-gray-500 dark:text-gray-400">Difficulty:</span> <span className="font-semibold text-gray-900 dark:text-white">{selectedProject.difficulty}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-3">
                             {selectedProject.status === 'Pending' && (
                                <>
                                    <Button variant="danger" onClick={() => { handleReject(selectedProject.id); setSelectedProject(null); }}>Reject</Button>
                                    <Button variant="success" onClick={() => { handleApprove(selectedProject); setSelectedProject(null); }}>Approve Project</Button>
                                </>
                             )}
                             <Button variant="secondary" onClick={() => setSelectedProject(null)}>Close</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};