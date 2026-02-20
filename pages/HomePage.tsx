
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import { Loader } from '../components/Loader';
import { Button } from '../components/Button';
import { api } from '../services/api';
import { Project, Category } from '../types';

export const HomePage: React.FC = () => {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [projects, fetchedCategories] = await Promise.all([
            api.getFeaturedProjects(),
            api.getCategories()
        ]);
        setFeaturedProjects(projects);
        setCategories(fetchedCategories.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-24 py-16 animate-fadeIn">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-soft text-primary text-xs font-semibold mb-8 border border-primary/10">
            Professional developer marketplace
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-6 max-w-4xl">
          Build faster with <span className="text-primary">premium code assets</span>
        </h1>
        
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
          Access a curated library of high-performance projects, UI kits, and full-stack logic built by experienced software engineers.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/projects">
            <Button size="lg" className="w-full sm:w-auto">Explore projects</Button>
          </Link>
          <Link to="/register">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">Become a seller</Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-slate-50 dark:bg-brand-medium/30 py-20 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Industry verticals</h2>
                <p className="text-slate-500 dark:text-slate-400">Browse solutions by technology stack</p>
            </div>
            <Link to="/categories" className="text-sm font-semibold text-primary hover:underline">View all categories &rarr;</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link 
                to={`/projects?category=${encodeURIComponent(category.name)}`} 
                key={category.slug} 
                className="group bg-white dark:bg-brand-medium p-8 rounded-card border border-slate-200 dark:border-slate-800 hover:shadow-soft hover:border-primary/30 transition-all flex flex-col gap-6"
              >
                <div className="w-12 h-12 rounded-xl bg-soft text-primary flex items-center justify-center transition-transform group-hover:scale-110">
                    {React.cloneElement(category.icon as React.ReactElement<any>, { size: 20 })}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Editor's choice</h2>
                <p className="text-slate-500 dark:text-slate-400">The highest rated assets this month</p>
            </div>
            <Link to="/projects">
                <Button variant="ghost" className="text-sm font-semibold">Explore catalog</Button>
            </Link>
        </div>
        
        {isLoading ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
