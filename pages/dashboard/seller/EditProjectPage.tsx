import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FormInput } from '../../../components/FormInput';
import { Button } from '../../../components/Button';
import { BackButton } from '../../../components/BackButton';
import { TagInput } from '../components/TagInput';
import { Loader } from '../../../components/Loader';
import { api } from '../../../services/api';
import { Project } from '../../../types';
import { useToast } from '../../../hooks/useToast';

const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;


export const EditProjectPage: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        longDescription: '',
        category: '',
        price: '',
        difficulty: '',
    });
    const [tags, setTags] = useState<string[]>([]);
    const [features, setFeatures] = useState<string[]>([]);
    const [technologies, setTechnologies] = useState<string[]>([]);
    
    // File states
    const [coverPreview, setCoverPreview] = useState<string | null>(null);
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
    const [videoPreview, setVideoPreview] = useState<string | null>(null);

    useEffect(() => {
        const fetchProject = async () => {
            if (!projectId) return;
            try {
                setIsLoading(true);
                const p = await api.getProjectById(projectId);
                if (p) {
                    setFormData({
                        title: p.title,
                        description: p.description,
                        longDescription: p.longDescription,
                        category: p.category,
                        price: p.price.toString(),
                        difficulty: p.difficulty,
                    });
                    setTags(p.tags);
                    setFeatures(p.features);
                    setTechnologies(p.technologies);
                    setCoverPreview(p.imageUrl);
                    setGalleryPreviews(p.gallery);
                    setVideoPreview(p.demoVideoUrl || null);
                }
            } catch (error) {
                console.error("Failed to fetch project for editing", error);
                showToast("Repository link broken. Project not found.", "error");
            } finally {
                setIsLoading(false);
            }
        };
        fetchProject();
    }, [projectId]);
    
    // Cleanup blob URLs on unmount
    useEffect(() => {
        return () => {
            const allPreviews = [coverPreview, videoPreview, ...galleryPreviews];
            allPreviews.forEach(url => {
                if (url && url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                }
            });
        };
    }, [coverPreview, videoPreview, galleryPreviews]);


    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (coverPreview && coverPreview.startsWith('blob:')) URL.revokeObjectURL(coverPreview);
            setCoverPreview(URL.createObjectURL(file));
        }
    };
    
    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newPreviews = Array.from(e.target.files).map((f: File) => URL.createObjectURL(f));
            setGalleryPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removeGalleryImage = (urlToRemove: string) => {
        setGalleryPreviews(prev => prev.filter(url => url !== urlToRemove));
        if (urlToRemove.startsWith('blob:')) {
            URL.revokeObjectURL(urlToRemove);
        }
    };
    
    const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            if (videoPreview && videoPreview.startsWith('blob:')) URL.revokeObjectURL(videoPreview);
            setVideoPreview(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!projectId) return;

        setIsSaving(true);
        try {
            const updates: Partial<Project> = {
                title: formData.title,
                description: formData.description,
                longDescription: formData.longDescription,
                category: formData.category,
                price: Number(formData.price),
                difficulty: formData.difficulty as Project['difficulty'],
                tags,
                features,
                technologies,
                imageUrl: coverPreview || '',
                gallery: galleryPreviews,
                demoVideoUrl: videoPreview || undefined,
            };

            await api.updateProject(projectId, updates);
            showToast(`Asset "${formData.title}" updated successfully.`, 'success');
            navigate('/seller/projects');
        } catch (error) {
            showToast("Synchronization failed. Could not save changes.", "error");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <Loader text="Loading project editor..." />;
    
    return (
        <div className="max-w-5xl mx-auto pb-20 animate-fadeIn">
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-200/60 dark:border-slate-800/60">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white truncate">Configure Asset</h1>
                    <p className="text-sm text-slate-500 font-medium">Modify project metadata and distribution assets.</p>
                </div>
                <BackButton to="/seller/projects" />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Project Details Card */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800">
                    <h2 className="text-xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 tracking-tight">
                        <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
                        Core Specifications
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="md:col-span-2">
                            <FormInput label="Project Title" id="title" type="text" required value={formData.title} onChange={handleFormChange} placeholder="e.g., Enterprise CRM Engine" />
                         </div>
                         <div className="md:col-span-2">
                            <FormInput label="Marketplace Hook (Short)" id="description" type="text" required value={formData.description} onChange={handleFormChange} placeholder="Brief summary for catalog view" />
                         </div>
                          <div className="md:col-span-2">
                            <label htmlFor="longDescription" className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Technical Overview / Documentation</label>
                            <textarea id="longDescription" rows={6} className="w-full bg-slate-50/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-[1.5rem] py-4 px-6 text-slate-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 transition-all placeholder:text-slate-400 no-scrollbar resize-none" required value={formData.longDescription} onChange={handleFormChange} placeholder="Provide a detailed roadmap, setup instructions, and architecture overview..."></textarea>
                         </div>
                         <div>
                            <label htmlFor="category" className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Industry Vertical</label>
                            <select id="category" className="w-full bg-slate-50/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-[1.2rem] py-4 px-6 text-slate-900 dark:text-white appearance-none cursor-pointer focus:ring-4 focus:ring-indigo-500/10" value={formData.category} onChange={handleFormChange}>
                                 <option>Web Development</option> <option>Mobile Apps</option> <option>AI & Machine Learning</option> <option>E-Commerce</option> <option>Game Development</option>
                            </select>
                         </div>
                         <div>
                            <FormInput label="Licensing Price (₹ INR)" id="price" type="number" required value={formData.price} onChange={handleFormChange} placeholder="2999" />
                         </div>
                          <div>
                            <label htmlFor="difficulty" className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Engineering Complexity</label>
                            <select id="difficulty" className="w-full bg-slate-50/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-[1.2rem] py-4 px-6 text-slate-900 dark:text-white appearance-none cursor-pointer focus:ring-4 focus:ring-indigo-500/10" value={formData.difficulty} onChange={handleFormChange}>
                                 <option>Beginner</option> <option>Intermediate</option> <option>Advanced</option>
                            </select>
                         </div>
                    </div>
                </div>
                
                 {/* Project Assets Card */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800">
                    <h2 className="text-xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 tracking-tight">
                        <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
                        Digital Visuals & Media
                    </h2>
                     <div className="space-y-10">
                        <div>
                            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">Primary Cover Asset</label>
                            {coverPreview && (
                                <div className="mb-4 relative w-full h-64 rounded-[2rem] overflow-hidden group shadow-2xl">
                                    <img src={coverPreview} alt="Cover" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button type="button" onClick={() => document.getElementById('coverImage')?.click()} className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">Swap Asset</button>
                                    </div>
                                </div>
                            )}
                            <input id="coverImage" type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
                            {!coverPreview && (
                                <Button type="button" variant="secondary" onClick={() => document.getElementById('coverImage')?.click()} className="w-full h-32 border-dashed border-2 rounded-[2rem] bg-slate-50 dark:bg-slate-800/40"> 
                                    <UploadIcon/> Upload Primary Image 
                                </Button>
                            )}
                        </div>

                        <div>
                            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">Gallery Showcase</label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                                {galleryPreviews.map((url, index) => (
                                    <div key={index} className="relative group aspect-video rounded-2xl overflow-hidden shadow-md">
                                        <img src={url} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover" />
                                        <button type="button" onClick={() => removeGalleryImage(url)} className="absolute top-2 right-2 bg-rose-500 text-white rounded-xl p-2 opacity-0 group-hover:opacity-100 transition-opacity"><TrashIcon /></button>
                                    </div>
                                ))}
                                <button 
                                    type="button" 
                                    onClick={() => document.getElementById('galleryImages')?.click()}
                                    className="aspect-video rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 hover:text-indigo-500 hover:border-indigo-500 transition-all gap-2"
                                >
                                    <UploadIcon />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Add More</span>
                                </button>
                            </div>
                            <input id="galleryImages" type="file" accept="image/*" multiple onChange={handleGalleryChange} className="hidden" />
                        </div>

                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">Technical Demo Video</label>
                            {videoPreview ? (
                                <div className="mb-4 relative max-w-xl rounded-3xl overflow-hidden shadow-2xl group">
                                    <video key={videoPreview} controls src={videoPreview} className="w-full" />
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button type="button" onClick={() => document.getElementById('demoVideo')?.click()} className="bg-white p-2.5 rounded-xl text-indigo-600 shadow-xl"><UploadIcon /></button>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-center">No video asset currently deployed to repository.</p>
                            )}
                            <input id="demoVideo" type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
                            <Button type="button" variant="secondary" onClick={() => document.getElementById('demoVideo')?.click()} className="h-12 px-8 rounded-xl font-black text-[10px] uppercase tracking-widest">
                                {videoPreview ? 'Replace Technical Reel' : 'Deploy Technical Reel'}
                            </Button>
                        </div>
                     </div>
                </div>

                {/* Persist Suite */}
                <div className="flex justify-end items-center gap-6 pt-10">
                    <button type="button" onClick={() => navigate('/seller/projects')} className="text-xs font-black text-slate-400 hover:text-slate-600 uppercase tracking-widest">Discard Changes</button>
                    <button 
                        type="submit" 
                        disabled={isSaving}
                        className={`h-16 px-12 bg-indigo-600 text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-600/30 transition-all transform active:scale-95 flex items-center gap-4 ${isSaving ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02] hover:bg-indigo-700'}`}
                    >
                        {isSaving ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                Syncing Repository...
                            </>
                        ) : (
                            'Commit Changes'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};