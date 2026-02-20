import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../../../components/Button';
import { Link } from 'react-router-dom';
import { api } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { Project } from '../../../types';
import { Loader } from '../../../components/Loader';
import { useToast } from '../../../hooks/useToast';

// Icons
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const ViewIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>;
const FolderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 20.25V9" /></svg>;
const ExclamationTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>;

export const SellerProjectsPage: React.FC = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
    const [projectToPurge, setProjectToPurge] = useState<{id: string, title: string} | null>(null);
    const [filters, setFilters] = useState({ search: '', status: 'all' });

    useEffect(() => {
        if (!user) return;
        const fetchProjects = async () => {
            setIsLoading(true);
            const sellerProjects = await api.getProjectsBySeller(user.id);
            setProjects(sellerProjects);
            setIsLoading(false);
        };
        fetchProjects();
    }, [user]);

    const filteredProjects = useMemo(() => {
        return projects
            .filter(p => p.title.toLowerCase().includes(filters.search.toLowerCase()))
            .filter(p => filters.status === 'all' || p.status === filters.status);
    }, [projects, filters]);

    const executeDecommission = async () => {
        if (!projectToPurge) return;
        const targetId = projectToPurge.id;
        const targetTitle = projectToPurge.title;
        
        setProjectToPurge(null);
        setIsDeletingId(targetId);

        try {
            const success = await api.deleteProject(targetId);
            if (success) {
                setProjects(prev => prev.filter(p => p.id !== targetId));
                showToast(`Asset "${targetTitle}" decommissioned successfully.`, 'success');
            }
        } catch (error) {
            showToast("Critical failure during decommissioning.", "error");
        } finally {
            setIsDeletingId(null);
        }
    };

    const StatusBadge: React.FC<{ status: Project['status'] }> = ({ status }) => {
        const classes = {
            Approved: 'bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]',
            Pending: 'bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400',
            Rejected: 'bg-rose-500/10 text-rose-600 ring-1 ring-rose-500/20 dark:text-rose-400',
            Draft: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700',
            Suspended: 'bg-purple-500/10 text-purple-600 ring-1 ring-purple-500/20 dark:text-purple-400',
        };
        return (
            <div className="flex items-center gap-2">
                {status === 'Approved' && <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>}
                <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-xl backdrop-blur-md ${classes[status]}`}>{status}</span>
            </div>
        );
    };

    if (isLoading) return <Loader text="Synchronizing live inventory..." />;

    return (
        <div className="space-y-10 animate-fadeIn max-w-[1440px] mx-auto pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200/60 dark:border-slate-800/60 pb-8">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400 mb-2">
                         <span className="w-4 h-px bg-indigo-600"></span>
                         Marketplace Node Alpha
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">Inventory Console</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-2">Manage your high-performance digital repository.</p>
                </div>
                <Link to="/seller/projects/add">
                    <Button variant="premium" className="h-16 gap-4 px-12 !rounded-[1.25rem] text-xs uppercase tracking-[0.2em] font-black shadow-2xl shadow-indigo-600/20">
                        <PlusIcon /> Deploy New Asset
                    </Button>
                </Link>
            </div>

            {/* PROJECT LIST */}
            <div className="space-y-6">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project, idx) => (
                        <div 
                            key={project.id} 
                            className={`group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-[3rem] p-8 flex flex-col lg:flex-row items-center gap-10 transition-all duration-500 animate-slideUp overflow-hidden ${isDeletingId === project.id ? 'opacity-50 scale-95 blur-sm' : 'hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] hover:-translate-y-2 hover:border-indigo-500/20'}`}
                            style={{ animationDelay: `${idx * 80}ms` }}
                        >
                            {/* Visual Layer - Aesthetic Background Blur */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-indigo-500/10 group-hover:scale-150"></div>

                            {/* Image Section */}
                            <div className="relative h-44 w-72 rounded-[2.25rem] overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-2xl group-hover:ring-8 group-hover:ring-indigo-500/5 transition-all duration-700">
                                <img src={project.imageUrl} alt={project.title} className="h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-125" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100">
                                     <span className="text-[9px] font-black text-white uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">Ref: {project.id}</span>
                                </div>
                            </div>

                            {/* Core Info & Detailed Metrics */}
                            <div className="flex-grow text-center lg:text-left space-y-8 z-10">
                                <div className="space-y-4">
                                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                                        <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter leading-none group-hover:text-indigo-600 transition-colors duration-300">{project.title}</h3>
                                        <div className="flex justify-center"><StatusBadge status={project.status} /></div>
                                    </div>
                                    <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                                        {project.technologies.slice(0, 4).map((tech, i) => (
                                            <span key={i} className="px-3 py-1 bg-slate-50 dark:bg-slate-800 text-[8px] font-black text-slate-400 uppercase tracking-widest rounded-lg border border-slate-100 dark:border-slate-700 transition-colors group-hover:border-indigo-500/30 group-hover:text-indigo-400">{tech}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                                            <ChartBarIcon /> Yield
                                        </div>
                                        <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">₹{(project.sales * project.price).toLocaleString()}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block">Transmissions</span>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{project.downloads}</p>
                                    </div>
                                    <div className="space-y-1 hidden sm:block">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block">Unit Cost</span>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">₹{project.price.toLocaleString()}</p>
                                    </div>
                                    <div className="space-y-1 hidden sm:block">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block">Visibility</span>
                                        <div className="flex items-baseline gap-2">
                                            <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{project.views}</p>
                                            <span className="text-[9px] font-bold text-indigo-500">Hits</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ACTION SUITE - Vertical Integrated Bar */}
                            <div className="flex lg:flex-col items-center justify-center gap-4 bg-slate-50/50 dark:bg-slate-950/40 p-4 lg:p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-inner group-hover:border-indigo-500/20 transition-colors duration-500 relative z-10">
                                <Link to={`/projects/${project.id}`} title="Live Preview" className="w-full">
                                    <button className="h-14 w-14 lg:w-16 lg:h-16 flex items-center justify-center bg-white dark:bg-slate-900 rounded-3xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-lg border border-slate-100 dark:border-slate-800 transition-all hover:scale-110 active:scale-95 group/btn">
                                        <ViewIcon />
                                    </button>
                                </Link>
                                <Link to={`/seller/projects/edit/${project.id}`} title="Modify Node" className="w-full">
                                    <button className="h-14 w-14 lg:w-16 lg:h-16 flex items-center justify-center bg-white dark:bg-slate-900 rounded-3xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-lg border border-slate-100 dark:border-slate-800 transition-all hover:scale-110 active:scale-95">
                                        <EditIcon />
                                    </button>
                                </Link>
                                <button 
                                    onClick={() => setProjectToPurge({id: project.id, title: project.title})} 
                                    className="h-14 w-14 lg:w-16 lg:h-16 flex items-center justify-center bg-white dark:bg-slate-900 rounded-3xl text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 shadow-lg border border-slate-100 dark:border-slate-800 transition-all hover:scale-110 active:scale-95"
                                    title="Purge Metadata"
                                >
                                    <DeleteIcon />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-32 bg-white dark:bg-slate-900 rounded-[4rem] border-4 border-dashed border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center space-y-8 animate-pulse shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <div className="h-24 w-24 bg-slate-50 dark:bg-slate-950 rounded-[2.5rem] flex items-center justify-center text-slate-200 dark:text-slate-800 border border-slate-100 dark:border-slate-800 shadow-inner">
                            <FolderIcon />
                        </div>
                        <div className="space-y-2">
                             <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Repository Silent</h3>
                             <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-sm mx-auto">No live projects currently match your operational search filters.</p>
                        </div>
                        <Button variant="outline" onClick={() => setFilters({search: '', status: 'all'})} className="h-14 px-10 !rounded-2xl uppercase text-[10px] font-black tracking-widest">Reset Global Interface</Button>
                    </div>
                )}
            </div>

            {/* DESTRUCTION PROTOCOL MODAL */}
            {projectToPurge && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl animate-fadeIn" onClick={() => setProjectToPurge(null)}></div>
                    <div className="relative bg-white dark:bg-slate-900 w-full max-w-xl rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(225,29,72,0.25)] border border-rose-100 dark:border-rose-900/30 overflow-hidden animate-scaleIn transform">
                        <div className="h-3 bg-rose-600"></div>
                        <div className="p-16 text-center">
                            <div className="mx-auto w-24 h-24 bg-rose-50 dark:bg-rose-950 text-rose-600 rounded-[2.5rem] flex items-center justify-center mb-10 shadow-inner border border-rose-100 dark:border-rose-900/20">
                                <ExclamationTriangleIcon />
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-none">Purge Protocol</h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed mb-12">
                                You are about to permanently decommission <br/><span className="text-slate-900 dark:text-white font-black underline decoration-rose-500 decoration-4 underline-offset-8">"{projectToPurge.title}"</span>. This action results in total metadata loss.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6">
                                <Button variant="secondary" onClick={() => setProjectToPurge(null)} className="flex-1 h-20 !rounded-[1.75rem] uppercase text-xs font-black tracking-widest">Abort Process</Button>
                                <Button variant="danger" onClick={executeDecommission} className="flex-1 h-20 !rounded-[1.75rem] uppercase text-xs font-black tracking-widest shadow-2xl shadow-rose-600/30">Confirm Deletion</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
