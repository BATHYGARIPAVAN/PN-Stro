
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FormInput } from '../../components/FormInput';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';

const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EyeOffIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7 1.274 4.057 5.064-7 9.542-7 .847 0 1.67.127 2.454.364m-6.082 11.45a4.5 4.5 0 01-6.364-6.364m12.728 0a4.5 4.5 0 01-6.364 6.364M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" /></svg>;

const SectionHeader = ({ title, icon }: { title: string; icon: React.ReactNode }) => (
    <div className="flex items-center gap-4 mb-10">
        <div className="p-3.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl shadow-inner">
            {icon}
        </div>
        <div className="flex flex-col">
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">{title}</h3>
            <div className="h-1 w-12 bg-indigo-500 rounded-full"></div>
        </div>
    </div>
);

export const SellerRegisterPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        studioName: '',
        email: '',
        password: '',
        confirmPassword: '',
        upiId: '',
        bankAccount: '',
        ifsc: '',
        notifications: {
            sales: true,
            security: true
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
                role: 'seller'
            });
            navigate('/seller');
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
                         <svg className="w-64 h-64 text-indigo-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                    </div>

                    <Link to="/register" className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-600 mb-10 transition-all hover:-translate-x-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
                        Back to Core Selection
                    </Link>
                    <h1 className="text-6xl sm:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none mb-6">
                        Seller <span className="text-brand-blue">Studio</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-xl mx-auto">Establish your professional repository and begin monetizing your software logic.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                    {/* Identity Section */}
                    <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <SectionHeader 
                            title="Section 01: Professional Identity" 
                            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>} 
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FormInput label="Full Name" id="name" type="text" required value={formData.name} onChange={handleChange} className="h-14" placeholder="Lead Architect Name" />
                            <FormInput label="Studio / Brand Name" id="studioName" type="text" required value={formData.studioName} onChange={handleChange} className="h-14" placeholder="e.g., PixelLogic Studios" />
                            <div className="md:col-span-2">
                                <FormInput label="Corporate Email" id="email" type="email" required value={formData.email} onChange={handleChange} className="h-14" placeholder="billing@yourstudio.com" />
                            </div>
                        </div>
                    </div>

                    {/* Security Section */}
                    <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <SectionHeader 
                            title="Section 02: Access Control" 
                            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>} 
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FormInput 
                                label="Master Passkey" 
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
                                    className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand-blue hover:bg-indigo-50 dark:hover:bg-slate-800 transition-all rounded-xl"
                                >
                                    {showPassword ? <EyeOffIcon/> : <EyeIcon/>}
                                </button>
                            </FormInput>
                            <FormInput 
                                label="Confirm Passkey" 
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
                                    className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand-blue hover:bg-indigo-50 dark:hover:bg-slate-800 transition-all rounded-xl"
                                >
                                    {showConfirmPassword ? <EyeOffIcon/> : <EyeIcon/>}
                                </button>
                            </FormInput>
                        </div>
                    </div>

                    {/* Financial Section */}
                    <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none">
                        <SectionHeader 
                            title="Section 03: Settlement Channels" 
                            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.546 1.16 3.74.56 4.298-1.106 2.533-7.561-1.514-6.06-2.572-6.141-1.058-.082-2.578-.904-2.154-2.188.424-1.284 2.509-2.026 3.823-1.026l.714.542M6.253 17.72c-1.03 0-1.745-.813-1.49-1.826l1.203-4.77a.75.75 0 011.08-.512l14.503 6.973a.75.75 0 01.127 1.27l-3.67 3.32a.75.75 0 01-.402.175L6.253 17.72z"/></svg>} 
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="md:col-span-2">
                                <FormInput label="UPI Identifier (Preferred)" id="upiId" type="text" placeholder="studio@okbank" value={formData.upiId} onChange={handleChange} className="h-14" />
                            </div>
                            <FormInput label="Banking Node (Account #)" id="bankAccount" type="text" value={formData.bankAccount} onChange={handleChange} className="h-14" placeholder="0000 0000 0000" />
                            <FormInput label="Network Code (IFSC)" id="ifsc" type="text" value={formData.ifsc} onChange={handleChange} className="h-14" placeholder="BANK0001234" />
                        </div>
                        <div className="mt-8 p-6 bg-indigo-50/50 dark:bg-indigo-900/20 rounded-3xl border border-indigo-100 dark:border-indigo-800/40">
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                                Financial settlements are processed within 24-48 hours. Ensure node identifiers are correct to avoid transmission failure.
                            </p>
                        </div>
                    </div>

                    <div className="pt-10">
                        <Button 
                            type="submit" 
                            variant="premium" 
                            className="w-full h-24 !rounded-[2.5rem] text-sm uppercase tracking-[0.4em] shadow-[0_20px_50px_-15px_rgba(79,70,229,0.4)]"
                            loading={isLoading}
                        >
                            {isLoading ? 'Deploying...' : 'Initialize Studio'}
                        </Button>
                        <p className="text-center mt-8 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                            Registration subject to <a href="#" className="text-indigo-600 hover:underline">Seller Verification Protocols</a>.<br/>
                            Approval window: 12-24 Hours.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};
