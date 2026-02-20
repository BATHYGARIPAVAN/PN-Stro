
import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/ThemeToggle';
import { NotificationBell } from '../../../components/NotificationBell';
import { Button } from '../../../components/Button';

// Icons standardized to 20px
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.12-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>;
const FolderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 20.25V9" /></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" /></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>;

export const DashboardLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    if (!user) return null;

    const handleLogout = () => { logout(); navigate('/'); };
    
    const links = {
        buyer: [
            { path: '/buyer/projects', name: 'My vault', icon: <FolderIcon /> }, 
            { path: '/buyer/wishlist', name: 'Saved assets', icon: <ProfileIcon /> },
            { path: '/buyer/profile', name: 'Account settings', icon: <ProfileIcon /> }
        ],
        seller: [
            { path: '/seller/projects', name: 'My projects', icon: <FolderIcon /> }, 
            { path: '/seller/sales', name: 'Sales history', icon: <ChartIcon /> }, 
            { path: '/seller/profile', name: 'Studio settings', icon: <ProfileIcon /> }
        ],
        admin: [
            { path: '/admin/reports', name: 'System overview', icon: <ChartIcon /> }, 
            { path: '/admin/projects', name: 'Asset curation', icon: <FolderIcon /> }, 
            { path: '/admin/users', name: 'User management', icon: <ProfileIcon /> }
        ]
    }[user.role];

    const SidebarContent = () => (
        <div className="bg-white dark:bg-brand-medium h-full flex flex-col border-r border-slate-200 dark:border-slate-800 py-6 px-4">
            <div className="px-4 mb-10">
                <Link to="/" className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
                         <img src="Gemini_Generated_Image_zfp691zfp691zfp6.png" alt="Logo" className="h-full w-full object-cover" />
                    </div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">PN <span className="text-primary">Store</span></span>
                </Link>
            </div>
            
            <nav className="flex-grow space-y-1">
                {links.map(link => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                            isActive 
                            ? 'bg-primary/10 text-primary shadow-sm' 
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary'
                        }`}
                    >
                        <span className="opacity-80">{link.icon}</span>
                        <span>{link.name}</span>
                    </NavLink>
                ))}
            </nav>
            
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                <button 
                    onClick={handleLogout} 
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                >
                    <LogoutIcon />
                    <span>Sign out</span>
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-brand-dark flex overflow-hidden">
            <aside className="hidden lg:block w-64 flex-shrink-0">
                <SidebarContent />
            </aside>

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-16 bg-white dark:bg-brand-dark border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 lg:px-10">
                    <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-slate-500">
                        <MenuIcon />
                    </button>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {links.find(l => location.pathname.includes(l.path))?.name || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <NotificationBell />
                        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shadow-sm">
                            {user.name.charAt(0)}
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6 lg:p-10">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-[110] lg:hidden">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                    <div className="relative w-64 h-full animate-slideInRight">
                        <SidebarContent />
                    </div>
                </div>
            )}
        </div>
    );
};
