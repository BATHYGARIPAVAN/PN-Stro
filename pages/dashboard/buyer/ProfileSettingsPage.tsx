
import React, { useState, useEffect } from 'react';
import { FormInput } from '../../../components/FormInput';
import { Button } from '../../../components/Button';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../hooks/useToast';

// Icons
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>;
const LockClosedIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>;
const CreditCardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" /></svg>;
const ShieldCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>;
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EyeOffIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7 1.274 4.057 5.064-7 9.542-7 .847 0 1.67.127 2.454.364m-6.082 11.45a4.5 4.5 0 01-6.364-6.364m12.728 0a4.5 4.5 0 01-6.364 6.364M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" /></svg>;

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center px-6 py-4 text-sm font-black rounded-2xl transition-all duration-300 relative group ${
            active 
            ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xl shadow-indigo-600/5' 
            : 'text-slate-500 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
        }`}
    >
        {active && <div className="absolute left-2 inset-y-3 w-1 bg-indigo-600 rounded-full"></div>}
        <span className={`mr-4 transition-transform group-hover:scale-110 ${active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>
            {icon}
        </span>
        <span className="tracking-tight">{label}</span>
    </button>
);

export const ProfileSettingsPage: React.FC = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const isSeller = user?.role === 'seller';
    const isAdmin = user?.role === 'admin';
    
    const [activeTab, setActiveTab] = useState('general');
    const [profilePic, setProfilePic] = useState<File | null>(null);
    const [profilePicPreview, setProfilePicPreview] = useState<string | null>(user?.name ? `https://i.pravatar.cc/150?u=${user.id}` : null);

    const [details, setDetails] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '9876543210',
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        bio: isSeller ? 'Passionate software architect building high-performance React applications.' : 'Developer and technical enthusiast looking for quality source code.'
    });

    const [paymentDetails, setPaymentDetails] = useState({
        upiId: 'seller@okbank',
        bankAccount: '123456789012',
        ifsc: 'BANK0001234'
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    useEffect(() => {
        if (profilePic) {
            const objectUrl = URL.createObjectURL(profilePic);
            setProfilePicPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        }
    }, [profilePic]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setProfilePic(e.target.files[0]);
            showToast('Profile photo updated', 'success');
        }
    };

    const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setDetails({ ...details, [e.target.id]: e.target.value });
    };

    const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPaymentDetails({ ...paymentDetails, [e.target.id]: e.target.value });
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        showToast('Profile updated successfully!', 'success');
    };

    return (
        <div className="max-w-7xl mx-auto space-y-12 animate-fadeIn pb-24">
            {/* Header Section */}
            <div className="border-b border-slate-200/60 dark:border-slate-700/50 pb-10">
                <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">Profile & Security</h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium mt-2">Personalize your profile and manage your platform preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Precise Sidebar Navigation */}
                <div className="lg:col-span-3 space-y-4">
                    <nav className="bg-slate-100/50 dark:bg-slate-800/40 p-2.5 rounded-[2.5rem] border border-slate-200/40 dark:border-slate-700/30 space-y-1">
                        <TabButton 
                            active={activeTab === 'general'} 
                            onClick={() => setActiveTab('general')} 
                            icon={<UserIcon />} 
                            label="General" 
                        />
                        <TabButton 
                            active={activeTab === 'security'} 
                            onClick={() => setActiveTab('security')} 
                            icon={<ShieldCheckIcon />} 
                            label="Security" 
                        />
                        <TabButton 
                            active={activeTab === 'notifications'} 
                            onClick={() => setActiveTab('notifications')} 
                            icon={<BellIcon />} 
                            label="Activity Logs" 
                        />
                        {(isSeller || isAdmin) && (
                            <TabButton 
                                active={activeTab === 'billing'} 
                                onClick={() => setActiveTab('billing')} 
                                icon={<CreditCardIcon />} 
                                label={isAdmin ? "System Payouts" : "Billing & Payouts"} 
                            />
                        )}
                    </nav>

                    {/* Quick Insight Card */}
                    <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-600/20 hidden lg:block">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-4">Membership</p>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-10 w-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
                                {user?.role.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p className="text-lg font-black leading-none capitalize">{user?.role}</p>
                                <p className="text-[11px] opacity-70 mt-1 font-bold">Since {user?.registrationDate}</p>
                            </div>
                        </div>
                        <div className="pt-6 border-t border-white/10">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">Status</p>
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-[10px] font-black tracking-widest uppercase">
                                Verified
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-9">
                    <form onSubmit={handleSave} className="space-y-10">
                        {/* GENERAL TAB */}
                        {activeTab === 'general' && (
                            <div className="space-y-8 animate-slideUp">
                                {/* Profile Visual Core */}
                                <div className="bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                    <div className="h-44 bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-700 relative">
                                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                                    </div>
                                    <div className="px-10 pb-10">
                                        <div className="relative flex flex-col md:flex-row justify-between items-end -mt-16 mb-12 gap-6">
                                            <div className="relative group">
                                                <div className="h-36 w-36 rounded-[2.5rem] border-8 border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-slate-50 group-hover:scale-105 transition-transform duration-500">
                                                    <img 
                                                        src={profilePicPreview || "https://i.pravatar.cc/150"} 
                                                        alt="Profile" 
                                                        className="w-full h-full object-cover transition-all duration-500 group-hover:blur-[2px]" 
                                                    />
                                                    <label htmlFor="avatar-upload" className="absolute inset-0 flex items-center justify-center bg-indigo-600/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                                        <div className="bg-white text-indigo-600 p-3 rounded-2xl shadow-xl">
                                                            <CameraIcon />
                                                        </div>
                                                        <input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="md:mb-4 w-full md:w-auto text-center md:text-right">
                                                 <span className="px-5 py-2.5 bg-slate-50 dark:bg-slate-900 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 border border-slate-100 dark:border-slate-700 shadow-inner">
                                                    {user?.role} Tier Account
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                                            <div className="md:col-span-2 space-y-2">
                                                <FormInput label="Display Name" id="name" type="text" value={details.name} onChange={handleDetailsChange} required className="h-14" />
                                            </div>
                                            <div className="md:col-span-2 space-y-2">
                                                <FormInput label="Email Architecture" id="email" type="email" value={details.email} onChange={handleDetailsChange} disabled className="opacity-70 h-14" />
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Primary communication channel (Read-only)</p>
                                            </div>
                                            <FormInput label="Contact Mobile" id="phone" type="tel" value={details.phone} onChange={handleDetailsChange} />
                                            <FormInput label="Resident City" id="city" type="text" value={details.city} onChange={handleDetailsChange} />
                                            
                                            <div className="md:col-span-2 space-y-3">
                                                <label htmlFor="bio" className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 block">Professional Narrative</label>
                                                <textarea 
                                                    id="bio" 
                                                    rows={4} 
                                                    className="w-full bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-700 rounded-3xl py-4 px-6 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all placeholder:text-slate-400 no-scrollbar resize-none"
                                                    value={details.bio}
                                                    onChange={handleDetailsChange}
                                                ></textarea>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-end">
                                    <button type="submit" className="px-12 h-16 bg-indigo-600 text-white rounded-3xl font-black shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all tracking-wide">
                                        Persist Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* SECURITY TAB */}
                        {activeTab === 'security' && (
                            <div className="space-y-8 animate-slideUp">
                                <div className="bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl p-10 border border-slate-100 dark:border-slate-700/50">
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Security Protocol</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <FormInput 
                                            label="Current Password" 
                                            id="currentPassword" 
                                            type={showPasswords.current ? 'text' : 'password'} 
                                            placeholder="••••••••"
                                        >
                                            <button 
                                                type="button" 
                                                onClick={() => setShowPasswords(p => ({ ...p, current: !p.current }))} 
                                                className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700/80 transition-all rounded-xl"
                                            >
                                                {showPasswords.current ? <EyeOffIcon /> : <EyeIcon />}
                                            </button>
                                        </FormInput>
                                        <div className="hidden md:block"></div>
                                        <FormInput 
                                            label="New Security Phrase" 
                                            id="newPassword" 
                                            type={showPasswords.new ? 'text' : 'password'} 
                                            placeholder="••••••••"
                                        >
                                            <button 
                                                type="button" 
                                                onClick={() => setShowPasswords(p => ({ ...p, new: !p.new }))} 
                                                className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700/80 transition-all rounded-xl"
                                            >
                                                {showPasswords.new ? <EyeOffIcon /> : <EyeIcon />}
                                            </button>
                                        </FormInput>
                                        <FormInput 
                                            label="Confirm Security Phrase" 
                                            id="confirmNewPassword" 
                                            type={showPasswords.confirm ? 'text' : 'password'} 
                                            placeholder="••••••••"
                                        >
                                            <button 
                                                type="button" 
                                                onClick={() => setShowPasswords(p => ({ ...p, confirm: !p.confirm }))} 
                                                className="focus:outline-none w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700/80 transition-all rounded-xl"
                                            >
                                                {showPasswords.confirm ? <EyeOffIcon /> : <EyeIcon />}
                                            </button>
                                        </FormInput>
                                    </div>
                                    
                                    <div className="mt-12 p-8 bg-amber-50 dark:bg-amber-900/10 rounded-[2rem] border border-amber-200/50 dark:border-amber-800/30 flex items-start gap-5">
                                        <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm text-amber-600">
                                            <ShieldCheckIcon />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-amber-900 dark:text-amber-300 text-sm mb-1 uppercase tracking-tight">Two-Factor Security</h4>
                                            <p className="text-sm text-amber-700/80 dark:text-amber-500/80 leading-relaxed font-medium">Add an extra layer of defense to your vault. We'll send a code to your verified mobile number whenever you initiate a sensitive action.</p>
                                            <button type="button" className="mt-4 px-6 py-2.5 bg-amber-600 text-white rounded-xl text-xs font-black hover:bg-amber-700 transition-colors uppercase tracking-widest shadow-lg shadow-amber-600/20">Enable MFA</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-end">
                                    <button type="submit" className="px-12 h-16 bg-slate-900 dark:bg-slate-700 text-white rounded-3xl font-black shadow-2xl hover:scale-[1.02] transition-all tracking-wide">
                                        Update Protocol
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* NOTIFICATIONS TAB */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-8 animate-slideUp">
                                <div className="bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl p-10 border border-slate-100 dark:border-slate-700/50">
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Activity Preferences</h3>
                                    <div className="space-y-2">
                                        {[
                                            { title: 'New Sale Transmission', desc: 'Alert me immediately when a licensing agreement is completed.' },
                                            { title: 'Peer Review Alerts', desc: 'Notify me when a buyer leaves a rating on my assets.' },
                                            { title: 'System Security Heartbeat', desc: 'Emails regarding login attempts from new locations.' },
                                            { title: 'Marketing Intelligence', desc: 'Occasional insights on trending technologies in the vault.' }
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-950/40 rounded-[1.8rem] transition-colors group">
                                                <div className="pr-10">
                                                    <span className="text-base font-bold text-slate-800 dark:text-slate-200 block mb-1 group-hover:text-indigo-600 transition-colors">{item.title}</span>
                                                    <span className="text-xs text-slate-500 font-medium">{item.desc}</span>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                                    <div className="w-14 h-8 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-indigo-600"></div>
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* BILLING TAB */}
                        {(isSeller || isAdmin) && activeTab === 'billing' && (
                            <div className="space-y-8 animate-slideUp">
                                <div className="bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl p-10 border border-slate-100 dark:border-slate-700/50">
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Payout Infrastructure</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                                        <div className="p-8 border-2 border-indigo-600 bg-indigo-50/30 dark:bg-indigo-900/20 rounded-[2.5rem] relative group cursor-default overflow-hidden">
                                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-600/5 rounded-full blur-2xl group-hover:bg-indigo-600/10 transition-all"></div>
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-md text-indigo-600">
                                                    <CreditCardIcon />
                                                </div>
                                                <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">Active</span>
                                            </div>
                                            <h4 className="font-black text-slate-900 dark:text-white text-lg mb-1 tracking-tight">Digital Wallet (UPI)</h4>
                                            <p className="text-sm text-slate-500 font-bold opacity-80 uppercase tracking-tighter">Settlements within 24 hours</p>
                                        </div>
                                        <div className="p-8 border-2 border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/40 rounded-[2.5rem] opacity-60 hover:opacity-100 transition-all cursor-pointer group">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm text-slate-400 group-hover:text-indigo-500 transition-colors">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                                                </div>
                                                <span className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-500 text-[10px] font-black rounded-full uppercase tracking-widest">Backup</span>
                                            </div>
                                            <h4 className="font-black text-slate-600 dark:text-slate-400 text-lg mb-1 tracking-tight">Direct Transfer</h4>
                                            <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter">IMPS / NEFT Settlement</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100 dark:border-slate-700/50">
                                        <FormInput label="UPI Identifier" id="upiId" type="text" value={paymentDetails.upiId} onChange={handlePaymentChange} className="h-14" />
                                        <FormInput label="Banking Account Number" id="bankAccount" type="text" value={paymentDetails.bankAccount} onChange={handlePaymentChange} className="h-14" />
                                        <FormInput label="IFSC Code Protocol" id="ifsc" type="text" value={paymentDetails.ifsc} onChange={handlePaymentChange} className="h-14" />
                                        <div className="flex items-end">
                                             <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-800/40 w-full flex items-center gap-4">
                                                <div className="p-2 bg-white dark:bg-slate-900 rounded-xl text-blue-500">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                </div>
                                                <p className="text-[11px] font-bold text-blue-800/70 dark:text-blue-400/70 uppercase leading-tight">Verification in progress. <br/>Limited to ₹50k/day until complete.</p>
                                             </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-end">
                                    <button type="submit" className="px-12 h-16 bg-indigo-600 text-white rounded-3xl font-black shadow-2xl hover:scale-[1.02] transition-all tracking-wide">
                                        Synchronize Billing
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};
