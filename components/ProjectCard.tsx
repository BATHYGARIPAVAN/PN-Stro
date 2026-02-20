
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import { StarRating } from './StarRating';
import { useWishlist } from '../hooks/useWishlist';
import { Button } from './Button';

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
  const wishlisted = isWishlisted(project.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (wishlisted) removeFromWishlist(project.id);
    else addToWishlist(project);
  }

  return (
    <div className="bg-white dark:bg-brand-medium rounded-card shadow-soft border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-full group hover:border-primary/20 transition-all duration-300">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Link to={`/projects/${project.id}`} className="block h-full">
          <img 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            src={project.imageUrl} 
            alt={project.title} 
          />
        </Link>
        <button 
          onClick={handleWishlistToggle} 
          className="absolute top-3 right-3 p-2.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-lg shadow-sm z-10 transition-all hover:scale-110 active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? '#ef4444' : 'none'} stroke={wishlisted ? '#ef4444' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
        <div className="absolute bottom-3 left-3 px-3 py-1 bg-primary text-white text-xs font-bold rounded-lg shadow-lg z-10">
           ₹{project.price.toLocaleString()}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-primary">{project.category}</span>
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Verified</span>
            </div>
        </div>

        <Link to={`/projects/${project.id}`} className="block mb-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight hover:text-primary transition-colors line-clamp-1">{project.title}</h3>
        </Link>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed mb-6 font-normal">
            {project.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-4">
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-medium">Architect</span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[120px]">{project.seller.name}</span>
                </div>
                <div className="flex flex-col items-end">
                    <StarRating rating={project.rating} size={14} />
                    <span className="text-[10px] text-slate-400 mt-0.5">{project.reviews} Reviews</span>
                </div>
            </div>
            
            <Link to={`/projects/${project.id}`} className="block">
                <Button className="w-full" size="sm">View details</Button>
            </Link>
        </div>
      </div>
    </div>
  );
};
