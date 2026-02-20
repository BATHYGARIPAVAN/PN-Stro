import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Project } from '../types';
import { api } from '../services/api';
import { Loader } from '../components/Loader';
import { Button } from '../components/Button';
import { BackButton } from '../components/BackButton';
import { StarRating } from '../components/StarRating';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../hooks/useWishlist';

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-emerald-500 dark:text-emerald-400 mt-0.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

const ShoppingCartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-3 h-5 w-5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);

const HeartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-3 h-5 w-5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
);

const PlayIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>;
const ImagesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>;
const FolderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const ChevronLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const ChevronRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;


export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { state: cartState, dispatch } = useCart();
  const { user } = useAuth();
  const { wishlistedItems, addToWishlist, removeFromWishlist } = useWishlist();

  const isInCart = project ? cartState.items.some(item => item.project.id === project.id) : false;
  const isInWishlist = project ? wishlistedItems.some(item => item.id === project.id) : false;

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;
      try {
        setIsLoading(true);
        const fetchedProject = await api.getProjectById(id);
        setProject(fetchedProject || null);
      } catch (error) {
        console.error("Failed to fetch project", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  const allImages = project ? [project.imageUrl, ...project.gallery] : [];
  
  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % allImages.length);
  };
  
  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + allImages.length) % allImages.length);
  };

  useEffect(() => {
    if (!isGalleryOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowRight') handleNextImage();
        if (e.key === 'ArrowLeft') handlePrevImage();
        if (e.key === 'Escape') setIsGalleryOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGalleryOpen, currentImageIndex]);


  if (isLoading) {
    return <Loader text="Synchronizing project metadata..." />;
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-center px-4 animate-fadeIn">
        <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-[2rem] flex items-center justify-center mb-8 border border-slate-100 dark:border-slate-800 shadow-xl">
            <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
        </div>
        <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-4">Project Not Found</h2>
        <p className="text-slate-500 max-w-sm mb-12 font-medium">The requested project identifier could not be located in our current index.</p>
        <Link to="/projects">
            <Button variant="primary" size="lg" className="h-16 px-12 !rounded-[1.5rem] uppercase text-[11px] font-black tracking-widest shadow-2xl shadow-indigo-600/30">Return to Projects</Button>
        </Link>
      </div>
    );
  }
  
  const handleAddToCart = () => {
      if(project) {
          dispatch({ type: 'ADD_ITEM', payload: project });
      }
  }

  const handleWishlistToggle = () => {
      if (!project) return;
      if (isInWishlist) {
          removeFromWishlist(project.id);
      } else {
          addToWishlist(project);
      }
  };

  const handleDownloadSourceCode = () => {
      alert("Initializing secure transmission... (Mock Action)");
  };
  
  const canDownloadSourceCode = user && (user.role === 'admin' || (user.role === 'seller' && user.id === project.seller.id) || user.role === 'buyer');


  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn">
      <div className="mb-12 flex items-center justify-between">
        <BackButton className="!rounded-2xl h-11 px-6 uppercase text-[10px] font-black tracking-widest">Back to Directory</BackButton>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-800">
            Node Status: Operational
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left column: Main Media Visualizer */}
        <div className="lg:col-span-7 space-y-10">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 relative group">
             <img src={project.imageUrl} alt={project.title} className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"/>
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none"></div>
             <button onClick={() => setIsGalleryOpen(true)} className="absolute bottom-10 right-10 p-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl shadow-2xl ring-1 ring-black/5 hover:scale-110 active:scale-95 transition-all text-slate-900 dark:text-white">
                <ImagesIcon />
             </button>
          </div>

          <div className="bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-800">
             <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-8 tracking-tight flex items-center gap-4">
                <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
                Technical Overview
             </h3>
             <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium mb-12">
                {project.longDescription}
             </p>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">Architectural Features</h4>
                    <ul className="space-y-5">
                        {project.features.map((feature, i) => (
                            <li key={i} className="flex items-start">
                                <CheckCircleIcon />
                                <span className="ml-4 text-slate-600 dark:text-slate-300 font-bold leading-tight">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">Stack Specification</h4>
                    <div className="flex flex-wrap gap-3">
                        {project.technologies.map((tech, i) => (
                            <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-widest px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">{tech}</span>
                        ))}
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right column: Action Panel */}
        <div className="lg:col-span-5 flex flex-col gap-10 sticky top-32">
          <div className="bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border border-indigo-100 dark:border-indigo-800">
                    {project.category}
                </span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{project.difficulty} Node</span>
              </div>

              <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-6 leading-tight tracking-tighter">{project.title}</h1>
              
              <div className="flex items-center gap-6 mb-10 pb-10 border-b border-slate-100 dark:border-slate-800">
                <div className="flex flex-col">
                    <StarRating rating={project.rating} size={18} />
                    <span className="text-[10px] text-slate-400 font-black mt-2 uppercase tracking-widest">({project.reviews} reviews)</span>
                </div>
                <div className="w-px h-10 bg-slate-100 dark:bg-slate-800 mx-2"></div>
                <div className="flex flex-col">
                    <span className="text-lg font-black text-slate-900 dark:text-white leading-none mb-1">Architect</span>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{project.seller.name}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-12 bg-slate-50 dark:bg-slate-950/40 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-inner">
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Licensing Cost</span>
                <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">₹{project.price.toLocaleString()}</span>
              </div>
              
              <div className="flex flex-col gap-4">
                <Button onClick={handleAddToCart} size="xl" className="w-full h-20 !rounded-[1.5rem] text-sm uppercase tracking-[0.3em] font-black shadow-2xl shadow-indigo-600/30" disabled={isInCart}>
                    <ShoppingCartIcon />
                    {isInCart ? 'Asset Secured' : 'Deploy to Cart'}
                </Button>
                 <Button onClick={handleWishlistToggle} size="xl" variant="secondary" className="w-full h-20 !rounded-[1.5rem] text-sm uppercase tracking-[0.3em] font-black">
                    <HeartIcon />
                    {isInWishlist ? 'Saved in Vault' : 'Secure in Vault'}
                 </Button>
              </div>

              <p className="mt-10 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] leading-relaxed">
                Includes commercial license, future updates, <br/> and 24/7 priority developer sync.
              </p>
          </div>

          <div className="bg-slate-900 p-12 rounded-[3rem] shadow-2xl border border-slate-800 text-white relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-xl font-black mb-8 tracking-tight flex items-center gap-3">
                    <span className="w-1.5 h-6 bg-brand-blue rounded-full"></span>
                    Asset Repository
                </h3>
                <div className="flex flex-col gap-4">
                    {project.demoVideoUrl && (
                    <Button variant="secondary" onClick={() => setIsVideoOpen(true)} className="w-full h-16 bg-white/5 border border-white/10 hover:bg-white/10 !rounded-2xl transition-all">
                        <PlayIcon /> <span className="uppercase text-[11px] font-black tracking-[0.2em]">Technical Demo Reel</span>
                    </Button>
                    )}
                    {allImages.length > 0 && (
                    <Button variant="secondary" onClick={() => setIsGalleryOpen(true)} className="w-full h-16 bg-white/5 border border-white/10 hover:bg-white/10 !rounded-2xl transition-all">
                        <ImagesIcon /> <span className="uppercase text-[11px] font-black tracking-[0.2em]">Visual Specifications</span>
                    </Button>
                    )}
                    {canDownloadSourceCode && (
                        <Button variant="premium" onClick={handleDownloadSourceCode} className="w-full h-16 !rounded-2xl transition-all">
                        <FolderIcon /> <span className="uppercase text-[11px] font-black tracking-[0.2em]">Synchronize Source</span>
                        </Button>
                    )}
                </div>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full blur-[60px]"></div>
          </div>
        </div>
      </div>
    </div>
    
    {/* Image Gallery Modal */}
    {isGalleryOpen && (
        <div 
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center z-[1000] animate-fadeIn p-4 sm:p-12"
            onClick={() => setIsGalleryOpen(false)}
            aria-modal="true"
            role="dialog"
        >
            <div className="relative w-full h-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
                 <button onClick={() => setIsGalleryOpen(false)} className="absolute top-4 right-4 text-white/50 hover:text-white z-[1010] p-4 rounded-full bg-white/5 hover:bg-white/10 transition-all" aria-label="Close Gallery">
                    <XIcon/>
                </button>
                <div className="flex items-center justify-center w-full h-full relative">
                    <button onClick={(e) => { e.stopPropagation(); handlePrevImage(); }} className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-6 z-[1010] bg-white/5 hover:bg-white/10 rounded-full transition-all" aria-label="Previous image">
                        <ChevronLeftIcon />
                    </button>
                    <div className="relative flex flex-col items-center">
                        <img src={allImages[currentImageIndex]} alt={`Project image ${currentImageIndex + 1}`} className="max-h-[80vh] max-w-full object-contain rounded-3xl shadow-2xl ring-1 ring-white/10"/>
                        <div className="mt-8 px-6 py-2 bg-white/10 backdrop-blur-md text-white/80 text-xs font-black uppercase tracking-[0.3em] rounded-full ring-1 ring-white/20">
                            Node {currentImageIndex + 1} / {allImages.length}
                        </div>
                    </div>
                     <button onClick={(e) => { e.stopPropagation(); handleNextImage(); }} className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-6 z-[1010] bg-white/5 hover:bg-white/10 rounded-full transition-all" aria-label="Next image">
                        <ChevronRightIcon />
                    </button>
                </div>
            </div>
        </div>
    )}

    {/* Video Modal */}
    {isVideoOpen && project.demoVideoUrl && (
         <div 
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center z-[1000] animate-fadeIn p-4 sm:p-12"
            onClick={() => setIsVideoOpen(false)}
            aria-modal="true"
            role="dialog"
        >
            <div className="relative w-full max-w-5xl rounded-[3rem] shadow-2xl overflow-hidden bg-black border border-white/10" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setIsVideoOpen(false)} className="absolute top-6 right-6 text-white/50 hover:text-white z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all" aria-label="Close Reel">
                    <XIcon/>
                </button>
                <div className="aspect-video w-full bg-black">
                    <video controls autoPlay src={project.demoVideoUrl} className="w-full h-full">
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        </div>
    )}
    </>
  );
};