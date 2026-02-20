import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import { Loader } from '../components/Loader';
import { api } from '../services/api';
import { Project } from '../types';
import { Button } from '../components/Button';

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  
  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      const data = await api.getProjects();
      setProjects(data);
      setIsLoading(false);
    };
    fetchProjects();
  }, []);

  const handleCategoryChange = (newCategory: string) => {
    const params = new URLSearchParams(searchParams);
    if (newCategory === 'All') params.delete('category');
    else params.set('category', newCategory);
    setSearchParams(params);
  };

  const filteredProjects = useMemo(() => {
    return projects
      .filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter(p => category === 'All' || p.category === category);
  }, [projects, searchTerm, category]);
  
  const categories = useMemo(() => ['All', ...new Set(projects.map(p => p.category))], [projects]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-16 text-center md:text-left flex flex-col items-center md:items-start">
          <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.4em] mb-4">Global Repository</span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none mb-4">Software Vault</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">Find expert-built source code and architectural kits to kickstart your next software venture.</p>
      </div>
      
      <div className="flex flex-col gap-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search titles or metadata tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 h-16 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 transition-all shadow-xl shadow-slate-200/20 dark:shadow-none font-medium placeholder:text-slate-400"
                />
            </div>
            
            <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/40 p-2 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <span className="px-4 text-[9px] font-black text-slate-400 uppercase tracking-widest hidden sm:block">Status</span>
                    <div className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-800 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-[9px] font-black uppercase tracking-widest">Repository Live</span>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 items-center justify-start md:justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-8 h-12 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border-2 transition-all whitespace-nowrap transform active:scale-95 flex items-center justify-center ${
                category === cat 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/30' 
                : 'bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-400 border-slate-100 dark:border-slate-800 hover:border-indigo-500 hover:text-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? <Loader text="Searching index..." /> : (
        filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {filteredProjects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        ) : (
            <div className="text-center py-40 bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-950 rounded-full flex items-center justify-center mb-8 text-slate-300 dark:text-slate-700">
                    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">No projects found</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-sm">Try adjusting your search terms or filters to synchronize with our index.</p>
                <Button 
                    variant="ghost"
                    onClick={() => {setSearchTerm(''); handleCategoryChange('All');}} 
                    className="mt-10 text-indigo-600 font-black text-xs uppercase tracking-widest"
                >
                    Reset all intelligence filters
                </Button>
            </div>
        )
      )}
    </div>
  );
};