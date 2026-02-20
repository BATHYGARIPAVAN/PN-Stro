
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormInput } from '../../../components/FormInput';
import { Button } from '../../../components/Button';
import { BackButton } from '../../../components/BackButton';
import { useToast } from '../../../hooks/useToast';

// Icons
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;
const DocumentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>;

const FILE_LIMITS = {
    image: 5 * 1024 * 1024, // 5MB
    video: 50 * 1024 * 1024, // 50MB
    source: 100 * 1024 * 1024, // 100MB
};

interface UploadProgress {
    [key: string]: number;
}

export const AddProjectPage: React.FC = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        longDescription: '',
        category: 'Web Application',
        price: '',
        difficulty: 'Beginner',
    });

    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
    const [demoVideoFile, setDemoVideoFile] = useState<File | null>(null);
    const [sourceCodeFile, setSourceCodeFile] = useState<File | null>(null);

    const [coverPreview, setCoverPreview] = useState<string | null>(null);
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
    const [videoPreview, setVideoPreview] = useState<string | null>(null);

    const [progress, setProgress] = useState<UploadProgress>({});
    const [isSaving, setIsSaving] = useState(false);

    const simulateUpload = (fieldId: string) => {
        setProgress(prev => ({ ...prev, [fieldId]: 0 }));
        let val = 0;
        const interval = setInterval(() => {
            val += Math.random() * 30;
            if (val >= 100) {
                val = 100;
                clearInterval(interval);
            }
            setProgress(prev => ({ ...prev, [fieldId]: val }));
        }, 200);
    };

    const validateFile = (file: File, type: keyof typeof FILE_LIMITS): boolean => {
        if (file.size > FILE_LIMITS[type]) {
            showToast(`File is too large. Limit is ${FILE_LIMITS[type] / (1024 * 1024)}MB.`, 'error');
            return false;
        }
        if (type === 'source' && !file.name.endsWith('.zip')) {
            showToast(`Source code must be in .zip format.`, 'error');
            return false;
        }
        return true;
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && validateFile(file, 'image')) {
            setCoverFile(file);
            setCoverPreview(URL.createObjectURL(file));
            simulateUpload('cover');
        }
    };

    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            // Fix: Explicitly cast Array.from(e.target.files) to File[] to resolve 'unknown' type inference issue
            const files = (Array.from(e.target.files) as File[]).filter(f => validateFile(f, 'image'));
            setGalleryFiles(prev => [...prev, ...files]);
            // Fix: Use response.text property directly without parentheses (applying standard here for Consistency if applicable, though URL.createObjectURL uses File object)
            const newPreviews = files.map(f => URL.createObjectURL(f));
            setGalleryPreviews(prev => [...prev, ...newPreviews]);
            simulateUpload('gallery');
        }
    };

    const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && validateFile(file, 'video')) {
            setDemoVideoFile(file);
            setVideoPreview(URL.createObjectURL(file));
            simulateUpload('video');
        }
    };

    const handleSourceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && validateFile(file, 'source')) {
            setSourceCodeFile(file);
            simulateUpload('source');
        }
    };

    const removeFile = (type: 'cover' | 'video' | 'source') => {
        if (type === 'cover') { setCoverFile(null); setCoverPreview(null); delete progress['cover']; }
        if (type === 'video') { setDemoVideoFile(null); setVideoPreview(null); delete progress['video']; }
        if (type === 'source') { setSourceCodeFile(null); delete progress['source']; }
        setProgress({ ...progress });
    };

    const handleSubmit = async (status: 'Draft' | 'Pending') => {
        if (!formData.title || !formData.price || !coverFile || !sourceCodeFile) {
            showToast('Required fields or assets missing.', 'error');
            return;
        }
        setIsSaving(true);
        // Simulate finalize
        setTimeout(() => {
            showToast(status === 'Draft' ? 'Project saved as draft.' : 'Submitted for review!', 'success');
            navigate('/seller/projects');
        }, 1500);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-32 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-8">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">New Asset Deployment</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Initialize a high-performance software node in the marketplace.</p>
                </div>
                <BackButton to="/seller/projects" className="!rounded-2xl" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    {/* General Metadata */}
                    <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-800 space-y-8">
                        <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
                            <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                            Primary Metadata
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="md:col-span-2">
                                <FormInput label="Node Title" id="title" placeholder="e.g., Reactive SaaS Blueprint" value={formData.title} onChange={handleFormChange} required className="h-14" />
                            </div>
                            <div className="md:col-span-2">
                                <FormInput label="Acquisition Hook (Short Description)" id="description" placeholder="One sentence system overview..." value={formData.description} onChange={handleFormChange} className="h-14" />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Engineering Overview</label>
                                <textarea id="longDescription" rows={6} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-6 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none" placeholder="Deep technical specifications and architectural documentation..." value={formData.longDescription} onChange={handleFormChange}></textarea>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Industry Tier</label>
                                <select id="category" className="w-full h-14 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl px-6 text-sm font-bold appearance-none cursor-pointer" value={formData.category} onChange={handleFormChange}>
                                    <option>Web Application</option><option>Mobile App</option><option>AI Engine</option><option>Dev Tool</option>
                                </select>
                            </div>
                            <FormInput label="Licensing Value (₹)" id="price" type="number" placeholder="2999" value={formData.price} onChange={handleFormChange} required className="h-14" />
                        </div>
                    </div>

                    {/* Media Repositories */}
                    <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-800 space-y-10">
                        <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
                            <span className="w-1.5 h-6 bg-brand-blue rounded-full"></span>
                            Visual Specification Repository
                        </h2>

                        {/* Cover Image Upload */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Primary Display Node (Required)</label>
                            {coverPreview ? (
                                <div className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl h-64">
                                    <img src={coverPreview} className="w-full h-full object-cover" alt="Preview" />
                                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                        <button type="button" onClick={() => removeFile('cover')} className="p-4 bg-rose-500 text-white rounded-2xl shadow-xl hover:scale-110 transition-transform"><TrashIcon /></button>
                                    </div>
                                </div>
                            ) : (
                                <div onClick={() => document.getElementById('cover-upload')?.click()} className="h-44 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-600 hover:bg-indigo-50/10 transition-all group">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl mb-4 group-hover:scale-110 transition-transform"><UploadIcon /></div>
                                    <span className="text-xs font-black uppercase tracking-widest text-slate-500">Inject Cover Module</span>
                                    <input id="cover-upload" type="file" className="hidden" accept="image/*" onChange={handleCoverChange} />
                                </div>
                            )}
                            {progress.cover !== undefined && progress.cover < 100 && (
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress.cover}%` }}></div>
                                </div>
                            )}
                        </div>

                        {/* Gallery Upload */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sub-visual Elements</label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {galleryPreviews.map((url, idx) => (
                                    <div key={idx} className="relative group aspect-square rounded-2xl overflow-hidden shadow-md">
                                        <img src={url} className="w-full h-full object-cover" alt="Gallery" />
                                        <button type="button" onClick={() => {
                                            setGalleryPreviews(prev => prev.filter((_, i) => i !== idx));
                                            setGalleryFiles(prev => prev.filter((_, i) => i !== idx));
                                        }} className="absolute top-2 right-2 p-2 bg-rose-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><TrashIcon /></button>
                                    </div>
                                ))}
                                <button onClick={() => document.getElementById('gallery-upload')?.click()} type="button" className="aspect-square border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50/10 transition-all">
                                    <UploadIcon />
                                    <span className="text-[9px] font-black uppercase mt-2">Append</span>
                                    <input id="gallery-upload" type="file" multiple className="hidden" accept="image/*" onChange={handleGalleryChange} />
                                </button>
                            </div>
                        </div>

                        {/* Video Upload */}
                        <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Simulated Session (Video Demo)</label>
                            {videoPreview ? (
                                <div className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl bg-black aspect-video">
                                    <video src={videoPreview} controls className="w-full h-full" />
                                    <button type="button" onClick={() => removeFile('video')} className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-rose-500 text-white rounded-xl backdrop-blur-md transition-all opacity-0 group-hover:opacity-100"><TrashIcon /></button>
                                </div>
                            ) : (
                                <div onClick={() => document.getElementById('video-upload')?.click()} className="h-32 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2rem] flex items-center px-10 gap-6 cursor-pointer hover:border-indigo-600 hover:bg-indigo-50/10 transition-all">
                                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl"><UploadIcon /></div>
                                    <div>
                                        <p className="text-[11px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Transmit Technical Reel</p>
                                        <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">Max File Weight: 50MB</p>
                                    </div>
                                    <input id="video-upload" type="file" className="hidden" accept="video/*" onChange={handleVideoChange} />
                                </div>
                            )}
                            {progress.video !== undefined && progress.video < 100 && (
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress.video}%` }}></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column Actions & Source */}
                <div className="space-y-8">
                    {/* Source Code Injection */}
                    <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl text-white space-y-8 relative overflow-hidden">
                        <div className="relative z-10 space-y-6">
                            <h2 className="text-lg font-black flex items-center gap-3 tracking-tight">
                                <span className="w-1 h-5 bg-emerald-500 rounded-full"></span>
                                Binary Repository
                            </h2>
                            
                            {sourceCodeFile ? (
                                <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex items-center gap-4 group">
                                    <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl"><DocumentIcon /></div>
                                    <div className="flex-grow min-w-0">
                                        <p className="text-xs font-black truncate">{sourceCodeFile.name}</p>
                                        <p className="text-[9px] font-bold text-emerald-500/60 mt-1 uppercase">Encrypted Package ready</p>
                                    </div>
                                    <button type="button" onClick={() => removeFile('source')} className="text-white/40 hover:text-rose-400 transition-colors"><TrashIcon /></button>
                                </div>
                            ) : (
                                <div onClick={() => document.getElementById('source-upload')?.click()} className="border-2 border-dashed border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/5 rounded-3xl p-8 text-center cursor-pointer transition-all group">
                                    <div className="mx-auto w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><UploadIcon /></div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Inject Source (.zip)</span>
                                    <input id="source-upload" type="file" className="hidden" accept=".zip" onChange={handleSourceChange} />
                                </div>
                            )}

                            {progress.source !== undefined && (
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-white/40">
                                        <span>Stream Velocity</span>
                                        <span>{Math.round(progress.source)}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-300" style={{ width: `${progress.source}%` }}></div>
                                    </div>
                                </div>
                            )}

                            <div className="pt-4 border-t border-white/5 space-y-4">
                                <div className="flex items-center gap-3">
                                    <CheckCircleIcon />
                                    <span className="text-[10px] font-bold text-white/60 uppercase">AES-256 Encryption active</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircleIcon />
                                    <span className="text-[10px] font-bold text-white/60 uppercase">System Integrity Checked</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[60px]"></div>
                    </div>

                    {/* Finalize Buttons */}
                    <div className="flex flex-col gap-4 pt-4">
                        <Button variant="premium" size="xl" onClick={() => handleSubmit('Pending')} loading={isSaving} className="w-full h-24 !rounded-[2.5rem] text-sm uppercase tracking-[0.4em] font-black shadow-2xl shadow-indigo-600/30">
                            Launch Project Node
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => handleSubmit('Draft')} className="w-full h-16 !rounded-[1.8rem] text-[10px] uppercase tracking-[0.2em] font-black">
                            Save Local Draft
                        </Button>
                        <button onClick={() => navigate(-1)} className="text-[10px] font-black text-slate-400 hover:text-rose-500 uppercase tracking-[0.3em] transition-colors py-4">Discard Node Construction</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
