
import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-brand-dark border-t border-slate-200 dark:border-slate-800 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="col-span-1 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-3 justify-center md:justify-start">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                     <img src="Gemini_Generated_Image_zfp691zfp691zfp6.png" alt="Logo" className="h-full w-full object-cover" />
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">PN <span className="text-primary">Store</span></span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto md:mx-0">
                Premium marketplace for developers to find, buy and sell high-quality code assets.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-6">Marketplace</h4>
            <ul className="text-slate-500 dark:text-slate-400 text-sm space-y-4">
              <li><Link to="/projects" className="hover:text-primary transition-colors">All projects</Link></li>
              <li><Link to="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
              <li><Link to="/featured" className="hover:text-primary transition-colors">Featured assets</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-6">Company</h4>
            <ul className="text-slate-500 dark:text-slate-400 text-sm space-y-4">
              <li><Link to="/about" className="hover:text-primary transition-colors">About us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-6">Legal</h4>
            <ul className="text-slate-500 dark:text-slate-400 text-sm space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">License terms</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-xs font-medium">
          <p>&copy; 2024 PN Project Store. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Twitter</a>
            <a href="#" className="hover:text-primary">GitHub</a>
            <a href="#" className="hover:text-primary">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
