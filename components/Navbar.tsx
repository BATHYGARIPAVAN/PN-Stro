
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { NotificationBell } from './NotificationBell';
import { Button } from './Button';

const ShoppingCartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);

const MenuIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);

export const Navbar: React.FC = () => {
  const { state: cartState } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Projects', path: '/projects' },
    { name: 'Categories', path: '/categories' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white dark:bg-brand-dark border-b border-slate-200 dark:border-slate-800 sticky top-0 z-[100] h-16 flex items-center shadow-sm">
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
                     <img src="Gemini_Generated_Image_zfp691zfp691zfp6.png" alt="Logo" className="h-full w-full object-cover" />
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                    PN <span className="text-primary">Store</span>
                </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
                {navLinks.map(link => (
                    <NavLink 
                        key={link.path} 
                        to={link.path}
                        className={({ isActive }) => 
                            `text-sm font-medium transition-colors nav-link-hover ${isActive ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    {isAuthenticated && <NotificationBell />}
                </div>
                
                {isAuthenticated ? (
                    <div className="flex items-center gap-4">
                        <Link to="/cart" className="relative p-2 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                            <ShoppingCartIcon />
                            {cartState.items.length > 0 && (
                                <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                                    {cartState.items.length}
                                </span>
                            )}
                        </Link>
                        <Link to={`/${user?.role}`}>
                            <Button size="sm">Dashboard</Button>
                        </Link>
                    </div>
                ) : (
                    <Link to="/login">
                        <Button size="sm">Sign in</Button>
                    </Link>
                )}
                
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-600 dark:text-slate-400">
                    <MenuIcon />
                </button>
            </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
            <div className="absolute top-16 left-0 right-0 md:hidden bg-white dark:bg-brand-dark border-b border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-xl">
                {navLinks.map(link => (
                    <Link key={link.path} to={link.path} onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-slate-600 dark:text-slate-300">
                        {link.name}
                    </Link>
                ))}
                {!isAuthenticated && (
                   <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                        <Button className="w-full">Sign in</Button>
                   </Link>
                )}
            </div>
        )}
    </nav>
  );
};
