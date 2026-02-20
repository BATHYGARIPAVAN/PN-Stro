import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Category } from '../types';
import { Loader } from '../components/Loader';
import { Button } from '../components/Button';

export const CategoriesPage: React.FC = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            setIsLoading(true);
            try {
                const data = await api.getCategories();
                setCategories(data);
            } catch (error) {
                console.error("Failed to fetch categories", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (isLoading) {
        return <Loader text="Loading categories..." />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Browse by Technology</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Find the perfect project template for your preferred stack.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category) => (
                    <Link 
                        to={`/projects?category=${encodeURIComponent(category.name)}`} 
                        key={category.slug}
                        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col items-center text-center"
                    >
                        <div className="text-indigo-600 mb-4 h-12 w-12 flex items-center justify-center">
                            {React.cloneElement(category.icon as React.ReactElement<any>, { className: 'h-10 w-10' })}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{category.description}</p>
                    </Link>
                ))}
            </div>
            
            <div className="mt-16 bg-indigo-600 rounded-xl p-8 text-center text-white">
                <h2 className="text-2xl font-bold mb-4">Not finding what you need?</h2>
                <p className="mb-6 opacity-90">Try our AI-Powered Search to find projects by describing your idea in plain English.</p>
                <Link to="/projects">
                    <Button variant="secondary" size="lg">Try AI Search</Button>
                </Link>
            </div>
        </div>
    );
};