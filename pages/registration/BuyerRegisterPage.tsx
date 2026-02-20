
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FormInput } from '../../components/FormInput';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';

const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EyeOffIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7 1.274 4.057 5.064-7 9.542-7 .847 0 1.67.127 2.454.364m-6.082 11.45a4.5 4.5 0 01-6.364-6.364m12.728 0a4.5 4.5 0 01-6.364 6.364M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" /></svg>;

const SectionHeader = ({ title, icon }: { title: string; icon: React.ReactNode }) => (
    <div className="flex items-center gap-4 mb-10">
        <div className="p-3.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-inner">
            {icon}
        </div>
        <div className="flex flex-col">
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">{title}</h3>
            <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
        </div>
    </div>
);

export const BuyerRegisterPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        notifications: {
            sales: true,
            security: true,
            marketing: false
        }
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleToggle = (key: keyof typeof formData.notifications) => {
        setFormData({
            ...formData,
            notifications: { ...formData.notifications, [key]: !formData.notifications[key] }
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: 'buyer'
            });
            navigate('/buyer');
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-4 sm:px-6 animate-fadeIn">
            <div className="max-w-4xl mx-auto">
                <div className="mb-20 text-center relative">
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-[0.05] pointer-events-none">
                         <svg className="w-64 h-64 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-1 1v9a1 1 0 001 1h10a1 1 0 001-1V8a1 1 0 00-1-1h-1V6a4 4 0 00-4-4zm3 5V6a3 3 0 10-6 0v1h6z" clipRule="evenodd" /></svg>
                    </div>
                    
                    <Link to="/register" className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-emerald-600 mb-10 transition-all hover:-translate-x-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
                        Operational Selection
                    </Link>
                    <h1 className="text-6xl sm:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none mb-6">
                        Buyer <span className="text-emerald-600">Onboarding</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-xl mx-auto">Complete the sequence below to establish your professional buyer identity.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                    {/* Section 01: Identity */}
                    <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <SectionHeader 
                            title="Section 01: Core Identity" 
                            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>} 
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FormInput label="Account Holder Name" id="name" type="text" required value={formData.name} onChange={handleChange} className="h-14" placeholder="First & Last Name" />
                            <FormInput label="Communication Channel (Email)" id="email" type="email" required value={formData.email} onChange={handleChange} className="h-14" placeholder="name@domain.com" />
                            <div className="md:col-span-2">
                                <FormInput label="Verified Mobile Link (Optional)" id="phone" type="tel" value={formData.phone} onChange={handleChange} className="h-14" placeholder="+91 00000 00000" />
                            </div>
                        </div>
                    </div>

                    {/* Section 02: Security */}
                    <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <SectionHeader 
                            title="Section 02: Encryption Keys" 
                            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>} 
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FormInput 
                                label="Security Phrase" 
                                id="password" 
                                type={showPassword ? 'text' : 'password'} 
                                required 
                                value={formData.password} 
                                onChange={handleChange} 
                                className="h-14" 
                                placeholder="••••••••"
                            >
                                <button 
                                    type="button" 
                                    onClick={() => setShowPassword(!showPassword)} 
                                    className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-all rounded-xl"
                                >
                                    {showPassword ? <EyeOffIcon/> : <EyeIcon/>}
                                </button>
                            </FormInput>
                            <FormInput 
                                label="Confirm Security Phrase" 
                                id="confirmPassword" 
                                type={showConfirmPassword ? 'text' : 'password'} 
                                required 
                                value={formData.confirmPassword} 
                                onChange={handleChange} 
                                className="h-14" 
                                placeholder="••••••••"
                            >
                                <button 
                                    type="button" 
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                                    className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-all rounded-xl"
                                >
                                    {showConfirmPassword ? <EyeOffIcon/> : <EyeIcon/>}
                                </button>
                            </FormInput>
                        </div>
                    </div>

                    {/* Section 03: Signals */}
                    <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <SectionHeader 
                            title="Section 03: Notification Signals" 
                            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>} 
                        />
                        <div className="space-y-4">
                            {[
                                { key: 'sales', label: 'Transaction Logs', desc: 'Acquisition alerts and license key delivery.' },
                                { key: 'security', label: 'Security Heartbeat', desc: 'Login alerts and security protocol updates.' },
                                { key: 'marketing', label: 'Marketplace Intelligence', desc: 'Curated lists of high-performing assets.' }
                            ].map((item) => (
                                <div key={item.key} className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-950/40 rounded-3xl group border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/30 transition-all">
                                    <div className="pr-10">
                                        <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">{item.label}</h4>
                                        <p className="text-xs text-slate-500 mt-1 font-medium">{item.desc}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                                        <input type="checkbox" checked={formData.notifications[item.key as keyof typeof formData.notifications]} onChange={() => handleToggle(item.key as any)} className="sr-only peer" />
                                        <div className="w-14 h-8 bg-slate-200 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:bg-emerald-600 transition-all after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:after:translate-x-6"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="pt-10">
                        <Button 
                            type="submit" 
                            variant="premium" 
                            className="w-full h-24 !rounded-[2.5rem] text-sm uppercase tracking-[0.4em] shadow-[0_20px_50px_-15px_rgba(16,185,129,0.4)]"
                            loading={isLoading}
                        >
                            {isLoading ? 'Processing...' : 'Authorize Registration'}
                        </Button>
                        <p className="text-center mt-8 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                            By initializing registration, you agree to the <br/>
                            <a href="#" className="text-emerald-600 hover:underline">Platform Master Agreement</a> and Privacy Protocols.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};
