
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { FormInput } from '../components/FormInput';
import { useAuth } from '../context/AuthContext';

const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EyeOffIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7 1.274 4.057 5.064-7 9.542-7 .847 0 1.67.127 2.454.364m-6.082 11.45a4.5 4.5 0 01-6.364-6.364m12.728 0a4.5 4.5 0 01-6.364 6.364M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" /></svg>;

export const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login, isLoading, error } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const user = await login(email, password);
            navigate(`/${user.role}`, { replace: true });
        } catch (err) {
            console.error("Login failed:", err);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950">
            {/* Left Section: Branding & Info (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:w-5/12 bg-brand-dark relative items-center justify-center p-16 xl:p-24 overflow-hidden border-r border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,255,0.1),transparent)] pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
                    <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#0000FF 1.5px, transparent 0)', backgroundSize: '64px 64px' }}></div>
                </div>
                
                <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center">
                    <div className="h-28 w-28 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-12 shadow-2xl shadow-brand-blue/20 transform hover:scale-110 transition-transform duration-500">
                         <img src="Gemini_Generated_Image_zfp691zfp691zfp6.png" alt="Logo" className="h-20 w-20 object-cover" />
                    </div>
                    <h1 className="text-5xl xl:text-7xl font-black text-white tracking-tighter leading-none mb-8">
                        Secure <br /><span className="text-brand-blue">Asset Vault</span>
                    </h1>
                    <p className="text-slate-400 text-lg font-medium leading-relaxed mb-16 opacity-80">
                        Synchronize with the marketplace and manage your high-performance software assets with enterprise-grade security.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-6 w-full">
                        <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] text-center shadow-inner group hover:bg-white/10 transition-all">
                            <span className="block text-3xl font-black text-white mb-1">99.9%</span>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] group-hover:text-brand-blue transition-colors">Repository Uptime</span>
                        </div>
                        <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] text-center shadow-inner group hover:bg-white/10 transition-all">
                            <span className="block text-3xl font-black text-white mb-1">AES-256</span>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] group-hover:text-brand-blue transition-colors">Sync Encryption</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Section: Login Form */}
            <div className="flex-1 flex items-center justify-center p-8 sm:p-16 xl:p-24 relative overflow-hidden bg-slate-50 dark:bg-[#060a1f]">
                <div className="absolute top-12 left-1/2 -translate-x-1/2 lg:hidden flex flex-col items-center gap-4">
                    <img src="Gemini_Generated_Image_zfp691zfp691zfp6.png" className="h-14 w-14 shadow-2xl rounded-2xl" alt="Logo" />
                    <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">PN <span className="text-brand-blue">Store</span></span>
                </div>

                <div className="w-full max-w-[480px] animate-fadeIn">
                    <div className="bg-white dark:bg-slate-900 p-10 sm:p-14 rounded-[3.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 relative group overflow-hidden">
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl transition-all duration-700 group-hover:bg-brand-blue/10"></div>
                        
                        <div className="relative z-10 flex flex-col">
                            <div className="mb-12">
                                <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">Secure Session</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed">Initialize your platform authentication protocol to gain access to your engineering workspace.</p>
                            </div>
                            
                            <form className="space-y-8" onSubmit={handleSubmit} noValidate>
                                <div className="space-y-6">
                                    <FormInput 
                                        label="System Email Identifier"
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        placeholder="node-auth@domain.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={isLoading}
                                        className="h-14"
                                    />
                                    <FormInput 
                                        label="Security Access Key"
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        required
                                        placeholder="••••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={isLoading}
                                        className="h-14"
                                    >
                                        <button 
                                            type="button" 
                                            onClick={() => setShowPassword(!showPassword)} 
                                            className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand-blue hover:bg-indigo-50 dark:hover:bg-slate-800 transition-all rounded-xl"
                                        >
                                            {showPassword ? <EyeOffIcon/> : <EyeIcon/>}
                                        </button>
                                    </FormInput>
                                </div>
                              
                               {error && (
                                 <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl p-5 text-center animate-shake flex items-center justify-center gap-3">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                                    {error}
                                 </div>
                               )}

                                <div className="flex items-center justify-between px-1">
                                    <label className="flex items-center cursor-pointer group">
                                        <input type="checkbox" className="sr-only peer" />
                                        <div className="w-11 h-6 bg-slate-100 dark:bg-slate-800 rounded-full peer peer-checked:bg-brand-blue transition-all relative after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5 shadow-inner"></div>
                                        <span className="ml-3 text-[11px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-colors">Stay Synced</span>
                                    </label>

                                    <a href="#" className="text-[11px] font-black text-brand-blue uppercase tracking-widest hover:underline underline-offset-[10px] decoration-2">Lost Key?</a>
                                </div>

                                <Button type="submit" variant="premium" className="w-full h-20 text-sm uppercase tracking-[0.3em] !rounded-3xl shadow-xl shadow-brand-blue/20" loading={isLoading}>
                                    {isLoading ? 'Decrypting Session...' : 'Authorize Login'}
                                </Button>
                            </form>
                            
                            <div className="mt-16 pt-10 border-t border-slate-50 dark:border-slate-800 text-center flex flex-col items-center gap-6">
                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                    Not a member?{' '}
                                    <Link to="/register" className="text-brand-blue hover:underline underline-offset-[10px] decoration-2 ml-2">Create Identity</Link>
                                </p>
                                
                                <div className="w-full grid grid-cols-1 gap-3 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700/50 shadow-inner">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Sandbox Identifiers (Pass: password)</p>
                                    <div className="flex flex-wrap justify-center gap-4">
                                        <span className="text-[10px] font-bold font-mono text-indigo-500 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-indigo-100 dark:border-indigo-900/40">buyer@test.com</span>
                                        <span className="text-[10px] font-bold font-mono text-emerald-500 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-emerald-100 dark:border-emerald-900/40">seller@test.com</span>
                                        <span className="text-[10px] font-bold font-mono text-rose-500 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-rose-100 dark:border-rose-900/40">admin@test.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
