
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Menu, X, ShieldCheck, Video, ChevronLeft, Home, Mail, BookOpen, Play, FlaskConical, Code2, Download } from 'lucide-react';
import { SectorTiles } from './components/SectorTiles';
import { CourseCard } from './components/CourseCard';
import { CourseLeaderboard } from './components/CourseLeaderboard';
import { MyLearningProgress } from './components/MyLearningProgress';
import { GoogleAuthBadge } from './components/GoogleAuthBadge';
import { BeforeInstallPromptEvent, detectInstallPlatform } from './utils/pwaInstall';
import { ServicesGrid } from './components/ServicesGrid';
import { LoadingScreen } from './components/LoadingScreen';
import { LoginFlow } from './components/LoginFlow';
import { WhatIsGeniusphere } from './components/WhatIsGeniusphere';
import { SocialLinks, CommunityEvents } from './components/InstagramGallery';
import { BackgroundEffects } from './components/BackgroundEffects';
import { TrainerProfile } from './components/TrainerProfile';
import { PhotoGallery } from './components/PhotoGallery';
import { VideoTestimonials } from './components/VideoTestimonials';
import { FAQSection } from './components/FAQSection';
import { ResourcesPreview } from './components/ResourcesPreview';
import { ContactSection } from './components/ContactSection';
import { InstallPWA } from './components/InstallPWA';
import { GuidanceQuiz } from './components/GuidanceQuiz';
import { Toast } from './components/Toast';
import { SessionManager } from './components/SessionManager';
import { StudentInteractiveZone, EasterEggRobot } from './components/GamificationComponents';

const DashboardPreview = lazy(() => import('./components/DashboardPreview').then(m => ({ default: m.DashboardPreview })));
const InteractiveLearning = lazy(() => import('./components/InteractiveLearning').then(m => ({ default: m.InteractiveLearning })));
const EducationalResources = lazy(() => import('./components/EducationalResources').then(m => ({ default: m.EducationalResources })));
const CoursePlayer = lazy(() => import('./components/CoursePlayer').then(m => ({ default: m.CoursePlayer })));
const LocalCommunitySpace = lazy(() => import('./components/LocalCommunitySpace').then(m => ({ default: m.LocalCommunitySpace })));
const CybersecurityLab = lazy(() => import('./components/cybersecurity/CybersecurityLab').then(m => ({ default: m.CybersecurityLab })));
const PythonLab = lazy(() => import('./components/PythonLab').then(m => ({ default: m.PythonLab })));
const LabsHub = lazy(() => import('./components/LabsHub').then(m => ({ default: m.LabsHub })));

import { COURSES, SECTORS, VIDEOS, GALLERY_DATA, FAQS, VIDEO_TESTIMONIALS, TRAINERS_DATA, EDUCATIONAL_RESOURCES, MOCK_AMBASSADORS } from './constants';
import { VideoResource, GalleryItem, FAQItem, VideoTestimonial, Student, EducationalResource, ResourceType, Course, Trainer, Ambassador, LearningMood } from './types';
import { motion as motionBase, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const motion = motionBase as any;

type View = 'home' | 'courses' | 'labs' | 'services' | 'resources' | 'python-lab' | 'dashboard' | 'course-player' | 'local-space';
type ViewMode = 'explorer' | 'workspace' | 'teacher';
type AppState = 'loading' | 'login' | 'app';

function App() {
  // Always start with loading screen to show animation and login options
  const [appState, setAppState] = useState<AppState>('loading');

  // Keep view preferences if you want, or reset them too. 
  // For now, I'll reset view to 'home' to ensure a fresh start flow.
  const [currentView, setCurrentView] = useState<View>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('explorer');

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [activeCourse, setActiveCourse] = useState<Course | null>(() => {
    try {
      const savedId = localStorage.getItem('gs_active_course_id');
      return savedId ? (COURSES.find(c => c.course_id === savedId) || null) : null;
    } catch {
      return null;
    }
  });
  const [showGuidance, setShowGuidance] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAppMode, setIsAppMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const standalone = window.matchMedia('(display-mode: standalone)').matches || Boolean((window.navigator as any).standalone);
    const appParam = new URLSearchParams(window.location.search).get('app') === '1';
    return standalone || appParam;
  });
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [authorizedDashboardMode, setAuthorizedDashboardMode] = useState<'workspace' | 'teacher'>(() => {
    const savedDashMode = localStorage.getItem('geniusphere_dashboard_mode');
    return (savedDashMode as 'workspace' | 'teacher') || 'workspace';
  });

  // Zen / Zero Pressure Features
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [mood, setMood] = useState<LearningMood>('calm');

  const handleWander = () => {
    const moods = ['video', 'blog', 'courses'];
    const random = moods[Math.floor(Math.random() * moods.length)];
    if (random === 'courses') {
      handleNavigation('courses');
      setToastMessage("Wander Result: Exploring Course Catalog");
    } else {
      handleViewLibrary(random as any);
      setToastMessage(`Wander Result: Exploring ${random === 'video' ? 'Videos' : 'Blogs'}`);
    }
  };
  const [resourceViewTab, setResourceViewTab] = useState<ResourceType>('video');

  // Dynamic Content State (persisted to localStorage so Teacher/Admin edits survive reloads)
  const loadStored = <T,>(key: string, fallback: T): T => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const [videos, setVideos] = useState<VideoResource[]>(VIDEOS);
  const [resources, setResources] = useState<EducationalResource[]>(() => loadStored('gs_resources', EDUCATIONAL_RESOURCES));
  const [galleryData, setGalleryData] = useState<GalleryItem[]>(() => loadStored('gs_gallery', GALLERY_DATA));
  const [faqs, setFaqs] = useState<FAQItem[]>(() => loadStored('gs_faqs', FAQS));
  const [testimonials, setTestimonials] = useState<VideoTestimonial[]>(() => loadStored('gs_testimonials', VIDEO_TESTIMONIALS));
  const [trainers, setTrainers] = useState<Trainer[]>(() => loadStored('gs_trainers', TRAINERS_DATA));
  const [courses, setCourses] = useState<Course[]>(() => loadStored('gs_courses', COURSES));
  const [ambassadors, setAmbassadors] = useState<Ambassador[]>(() => loadStored('gs_ambassadors', MOCK_AMBASSADORS));

  useEffect(() => { localStorage.setItem('gs_resources', JSON.stringify(resources)); }, [resources]);
  useEffect(() => { localStorage.setItem('gs_gallery', JSON.stringify(galleryData)); }, [galleryData]);
  useEffect(() => { localStorage.setItem('gs_faqs', JSON.stringify(faqs)); }, [faqs]);
  useEffect(() => { localStorage.setItem('gs_testimonials', JSON.stringify(testimonials)); }, [testimonials]);
  useEffect(() => { localStorage.setItem('gs_trainers', JSON.stringify(trainers)); }, [trainers]);
  useEffect(() => { localStorage.setItem('gs_courses', JSON.stringify(courses)); }, [courses]);
  useEffect(() => { localStorage.setItem('gs_ambassadors', JSON.stringify(ambassadors)); }, [ambassadors]);

  // Parallax Hooks for Hero Section
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 1000], [0, 300]);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('geniusphere_app_state', appState);
  }, [appState]);

  useEffect(() => {
    localStorage.setItem('geniusphere_current_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('geniusphere_view_mode', viewMode);
  }, [viewMode]);

  useEffect(() => {
    localStorage.setItem('geniusphere_dashboard_mode', authorizedDashboardMode);
  }, [authorizedDashboardMode]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  // Auto-trigger Guidance Quiz for new users
  useEffect(() => {
    const isCompleted = localStorage.getItem('geniusphere_onboarding_completed_v2');
    if (!isCompleted && appState === 'app') {
      // Small delay to let animations finish
      const timer = setTimeout(() => setShowGuidance(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  const handleLoadingComplete = () => {
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get('mode') || window.location.hash.replace('#', '');
    if (urlMode === 'teacher') {
      setViewMode('teacher');
      setAuthorizedDashboardMode('teacher');
      setCurrentView('dashboard');
      setAppState('app');
      return;
    }
    if (urlMode === 'admin') {
      setViewMode('workspace');
      setAuthorizedDashboardMode('workspace');
      setCurrentView('dashboard');
      setAppState('app');
      return;
    }
    setAppState('login');
  };

  const handleLoginComplete = (mode: ViewMode) => {
    setViewMode(mode);
    setAppState('app');

    const isCompleted = localStorage.getItem('geniusphere_onboarding_completed_v2');

    if (mode === 'workspace' || mode === 'teacher') {
      setAuthorizedDashboardMode(mode);
      setCurrentView('dashboard');
    } else if (!isCompleted) {
      setTimeout(() => setShowGuidance(true), 800);
    }
  };

  // Sync internal navigation with Browser History for Back Button support
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.view) {
        setCurrentView(event.state.view);
        // Handle deep links or specific states if needed
        if (event.state.sector) setSelectedSector(event.state.sector);
      } else {
        // Fallback or default to home
        const hash = window.location.hash.replace('#', '') as View;
        if (['home', 'courses', 'labs', 'services', 'resources', 'python-lab', 'dashboard', 'course-player', 'local-space'].includes(hash)) {
          setCurrentView(hash);
        } else {
          setCurrentView('home');
        }
      }
    };

    // Initial load check: restore course-player only if activeCourse exists
    const hash = window.location.hash.replace('#', '') as View;
    if (['home', 'courses', 'labs', 'services', 'resources', 'python-lab', 'dashboard', 'local-space'].includes(hash)) {
      setCurrentView(hash);
    } else if (hash === 'course-player') {
      setCurrentView(activeCourse ? 'course-player' : 'courses');
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigation = (view: View, shouldPushState = true) => {
    setCurrentView(view);
    setActiveSimulation(null); // Ensure simulation modal closes on nav
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (shouldPushState) {
      const url = `/#${view}`;
      window.history.pushState({ view }, '', url);
    }
  };

  const handleSectorExplore = (sectorName: string) => {
    setSelectedSector(sectorName);
    // Determine target view
    const targetView: View = 'courses';
    setCurrentView(targetView);
    window.history.pushState({ view: targetView, sector: sectorName }, '', `/#${targetView}`);
  };

  // Updated to accept type for deep linking
  const handleViewLibrary = (type?: ResourceType) => {
    if (type) setResourceViewTab(type);
    handleNavigation('resources');
  }

  // Opens the specific simulation ID (legacy logic)
  const handleStartSim = (courseId: string) => {
    setActiveSimulation(courseId);
  }

  // Opens the Course Player with full module access
  const handleOpenCourse = (course: Course) => {
    setActiveCourse(course);
    localStorage.setItem('gs_active_course_id', course.course_id);
    handleNavigation('course-player');
  }

  // URL-based mode switching (?mode=teacher / ?mode=admin / #teacher / #admin)
  useEffect(() => {
    const syncModeFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const urlMode = params.get('mode') || window.location.hash.replace('#', '');
      if (urlMode === 'teacher') {
        setViewMode('teacher');
        setAuthorizedDashboardMode('teacher');
        setCurrentView('dashboard');
        setAppState('app');
      } else if (urlMode === 'admin') {
        setViewMode('workspace');
        setAuthorizedDashboardMode('workspace');
        setCurrentView('dashboard');
        setAppState('app');
      }
    };
    syncModeFromUrl();
    window.addEventListener('hashchange', syncModeFromUrl);
    return () => window.removeEventListener('hashchange', syncModeFromUrl);
  }, []);

  useEffect(() => {
    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
  }, []);

  const handleExitDashboard = () => {
    setViewMode('explorer');
    setCurrentView('home');
    window.history.pushState({ view: 'home' }, '', '/#home');
  };

  const handleOpenAppVersion = async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      setDeferredInstallPrompt(null);
      if (choice.outcome === 'accepted') {
        setToastMessage('Geniusphere App installed! Launching Lite App Mode...');
      }
    } else {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        Boolean((window.navigator as any).standalone);
      const platform = detectInstallPlatform(navigator.userAgent, standalone);
      if (platform === 'ios') {
        setToastMessage('To install on iPhone/iPad: tap Share -> Add to Home Screen.');
      } else {
        setToastMessage('Switched to Lite App Mode (courses, labs & resources only). Use browser Install App in address bar if not prompted.');
      }
    }

    setIsAppMode(true);
    setCurrentView('home');
    const url = new URL(window.location.href);
    url.searchParams.set('app', '1');
    window.history.pushState({ view: 'home' }, '', url.toString());
  };

  const filteredCourses = selectedSector === 'All'
    ? courses
    : courses.filter(c => c.sector === selectedSector);

  const Navbar = () => {
    if (isFocusMode) return null;

    const mobileTabs = [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'courses', label: 'Courses', icon: BookOpen },
      { id: 'labs', label: 'Labs', icon: FlaskConical },
      { id: 'python-lab', label: 'Python', icon: Code2 },
      { id: 'resources', label: 'Library', icon: Video },
    ] as const;

    const navItems: { id: View; label: string }[] = isAppMode
      ? [
          { id: 'home', label: 'Home' },
          { id: 'courses', label: 'Courses' },
          { id: 'labs', label: 'Labs' },
          { id: 'python-lab', label: 'Python Lab' },
          { id: 'resources', label: 'Resources' },
        ]
      : [
          { id: 'home', label: 'Home' },
          { id: 'courses', label: 'Courses' },
          { id: 'labs', label: 'Labs' },
          { id: 'python-lab', label: 'Python Lab' },
          { id: 'services', label: 'Services' },
          { id: 'resources', label: 'Resources' },
        ];

    return (
      <>
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className="fixed top-0 w-full z-50 liquid-glass"
        >
          <div className="container mx-auto px-4 md:px-6 py-3 md:py-3.5">
            <div className="flex items-center justify-between">
              <button
                type="button"
                className="flex items-center gap-2.5 cursor-pointer group min-h-[44px] shrink-0 whitespace-nowrap"
                onClick={() => handleNavigation('home')}
              >
                <img
                  src="/geniusphere-logo.jpg"
                  alt="Geniusphere Logo"
                  className="w-9 h-9 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform border border-slate-200"
                />
                <span className="text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">Geniusphere</span>
              </button>

              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
                {viewMode === 'explorer' && navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigation(item.id)}
                    className={`text-sm font-bold hover:text-blue-600 transition-colors relative py-1 whitespace-nowrap shrink-0 ${currentView === item.id ? 'text-blue-600' : 'text-slate-600'}`}
                  >
                    {item.label}
                    {currentView === item.id && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                      />
                    )}
                  </button>
                ))}

                {viewMode === 'explorer' && <GoogleAuthBadge />}

                {!isAppMode && viewMode === 'explorer' && (
                  <button
                    type="button"
                    onClick={handleOpenAppVersion}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all min-h-[38px] whitespace-nowrap shrink-0"
                  >
                    <Download size={14} /> Download App
                  </button>
                )}
              </nav>

              <div className="flex items-center gap-2 lg:hidden">
                {!isAppMode && viewMode === 'explorer' && (
                  <button
                    type="button"
                    onClick={handleOpenAppVersion}
                    className="px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 min-h-[38px]"
                  >
                    <Download size={13} /> App
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Toggle menu"
                  className="p-2 text-slate-700 rounded-xl hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>
          </div>
        </motion.header>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="fixed top-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 px-6 overflow-hidden lg:hidden shadow-lg"
            >
              <div className="py-4 space-y-2">
                {viewMode === 'explorer' && (
                  <div className="pb-2 mb-2 border-b border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Account</span>
                    <GoogleAuthBadge />
                  </div>
                )}
                {viewMode === 'explorer' ? (
                  <>
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          handleNavigation(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`block w-full text-left text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${currentView === item.id ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </>
                ) : (
                  <p className="text-sm text-slate-500 py-2">Console active via URL.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Native-Style Mobile App Bottom Tab Bar */}
        {viewMode === 'explorer' && (
          <nav
            aria-label="Mobile app navigation"
            className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_24px_rgba(15,23,42,0.06)]"
          >
            <div className="grid grid-cols-5 gap-1">
              {mobileTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = currentView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavigation(tab.id as View)}
                    className={`flex flex-col items-center justify-center py-1.5 rounded-xl min-h-[48px] transition-colors ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                    <span className="text-[11px] font-bold mt-0.5">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </>
    );
  };

  const Hero: React.FC<{ mood?: LearningMood }> = () => (
    <section className="pt-28 md:pt-36 pb-20 md:pb-28 px-4 md:px-6 relative overflow-hidden min-h-[82vh] flex items-center justify-center">
      <div className="container mx-auto text-center relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-extrabold uppercase tracking-wider mb-8 shadow-sm"
        >
          <ShieldCheck size={15} className="text-blue-600" />
          <span>Kid-Friendly Interactive Learning App</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: "backOut" }}
          className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-[1.12]"
        >
          Unlock Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500">
            Digital Potential
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-2xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
        >
          Geniusphere makes learning AI, Finance, Cybersecurity, and Life Skills fun with hands-on labs and clear, bite-sized lessons.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNavigation('courses')}
            className="px-8 py-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-lg shadow-slate-900/15 w-full sm:w-auto flex items-center justify-center gap-2.5 text-base min-h-[52px]"
          >
            <Play size={16} fill="currentColor" /> Continue Learning
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNavigation('labs')}
            className="px-8 py-4 rounded-full bg-white/90 border border-slate-200 text-slate-900 font-bold w-full sm:w-auto hover:border-blue-300 hover:bg-white text-base shadow-sm flex items-center justify-center gap-2.5 min-h-[52px]"
          >
            <FlaskConical size={18} className="text-emerald-600" /> Interactive Labs
          </motion.button>
        </motion.div>
      </div>
    </section>
  );

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3, ease: "easeIn" }
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-blue-200 selection:text-slate-900 overflow-x-hidden relative">
      {/* GLOBAL BACKGROUND - Z-Index 0 */}
      <BackgroundEffects />

      {appState === 'loading' && (
        <div className="relative z-50">
          <LoadingScreen onComplete={handleLoadingComplete} />
        </div>
      )}

      {appState === 'login' && (
        <div className="relative z-40">
          <LoginFlow onComplete={handleLoginComplete} />
        </div>
      )}

      {appState === 'app' && (
        <div className="relative z-10">
          {/* Show Navbar on all pages except Course Player and Local Space. */}
          {currentView !== 'course-player' && currentView !== 'local-space' && <Navbar />}

          <main className="min-h-screen pb-24 md:pb-0">
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-500 font-semibold">Loading...</div>}>
            <AnimatePresence mode="wait">
              {(viewMode === 'workspace' || viewMode === 'teacher') && currentView === 'dashboard' ? (
                <motion.div
                  key="dashboard"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="pt-20"
                >
                  <DashboardPreview
                    videos={videos} setVideos={setVideos}
                    galleryData={galleryData} setGalleryData={setGalleryData}
                    faqs={faqs} setFaqs={setFaqs}
                    testimonials={testimonials} setTestimonials={setTestimonials}
                    trainers={trainers} setTrainers={setTrainers}
                    resources={resources} setResources={setResources}
                    courses={courses} setCourses={setCourses}
                    ambassadors={ambassadors} setAmbassadors={setAmbassadors}
                    onSwitchMode={handleExitDashboard}
                    mode={viewMode === 'teacher' ? 'teacher' : 'admin'}
                  />
                </motion.div>
              ) : (
                <>
                  {currentView === 'home' && (
                    <motion.div
                      key="home"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <Hero mood={mood} />
                      {isAppMode && (
                        <div className="container mx-auto px-6">
                          <MyLearningProgress courses={courses} onResumeCourse={handleOpenCourse} />
                        </div>
                      )}
                      <SectorTiles onExplore={handleSectorExplore} />
                      <StudentInteractiveZone />
                      {!isAppMode && (
                        <>
                          <WhatIsGeniusphere />
                          <VideoTestimonials items={testimonials} />
                          <ServicesGrid />
                          <ResourcesPreview onViewAll={handleViewLibrary} />
                          <TrainerProfile trainer={trainers[0]} />
                          <PhotoGallery galleryData={galleryData} onNavigate={handleNavigation} />
                          <CommunityEvents ambassadors={ambassadors} />
                          <FAQSection items={faqs} />
                          <SocialLinks />
                          <ContactSection />
                        </>
                      )}
                    </motion.div>
                  )}

                  {currentView === 'course-player' && activeCourse && (
                    <motion.div
                      key="course-player"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <CoursePlayer course={activeCourse} onExit={() => handleNavigation('courses')} />
                    </motion.div>
                  )}

                  {currentView === 'course-player' && !activeCourse && (
                    <motion.div
                      key="course-player-fallback"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="pt-32 pb-20 container mx-auto px-6 text-center"
                    >
                      <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Select a course to start learning</h2>
                      <button
                        type="button"
                        onClick={() => handleNavigation('courses')}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md"
                      >
                        Browse Courses
                      </button>
                    </motion.div>
                  )}

                  {currentView === 'local-space' && (
                    <motion.div
                      key="local-space"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <LocalCommunitySpace onExit={() => handleNavigation('home')} />
                    </motion.div>
                  )}

                  {currentView === 'courses' && (
                    <motion.div
                      key="courses"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="pt-20 md:pt-24 pb-16 container mx-auto px-4 md:px-6"
                    >
                      <div className="mb-8">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleNavigation('home')}
                              className="p-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 shadow-sm text-slate-700"
                              aria-label="Back to Home"
                            >
                              <ChevronLeft size={16} />
                            </button>
                            <div>
                              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">Course Catalog</h2>
                              <p className="text-xs text-slate-500 font-semibold">Track progress, streaks, and jump into courses</p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6 items-stretch">
                          <div className="lg:col-span-7">
                            <MyLearningProgress courses={courses} onResumeCourse={handleOpenCourse} />
                          </div>
                          <div className="lg:col-span-5">
                            <CourseLeaderboard ambassadors={ambassadors} />
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {['All', ...SECTORS.map(s => s.name)].map(sector => (
                            <button
                              key={sector}
                              onClick={() => setSelectedSector(sector)}
                              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border min-h-[44px] ${selectedSector === sector
                                ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                            >
                              {sector}
                            </button>
                          ))}
                        </div>

                        <motion.div
                          layout
                          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                          <AnimatePresence>
                            {filteredCourses.map(course => (
                              <CourseCard
                                key={course.course_id}
                                course={course}
                                onStartSim={handleStartSim}
                                onClick={handleOpenCourse}
                              />
                            ))}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}

                  {currentView === 'services' && (
                    <motion.div
                      key="services"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="pt-32 pb-20 container mx-auto px-6"
                    >
                      <button onClick={() => handleNavigation('home')} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-6 group min-h-[44px]">
                        <div className="p-2 rounded-full bg-white group-hover:bg-slate-100 border border-slate-200 shadow-sm"><ChevronLeft size={16} /></div>
                        <span className="text-sm font-bold uppercase tracking-wider">Back to Home</span>
                      </button>
                      <ServicesGrid />
                    </motion.div>
                  )}

                  {currentView === 'resources' && (
                    <motion.div
                      key="resources"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <EducationalResources
                        resources={resources}
                        onNavigate={handleNavigation}
                        initialTab={resourceViewTab}
                      />
                    </motion.div>
                  )}

                  {currentView === 'python-lab' && (
                    <motion.div
                      key="python-lab"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <PythonLab onBack={() => handleNavigation('home')} />
                    </motion.div>
                  )}

                  {currentView === 'labs' && (
                    <motion.div
                      key="labs"
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <LabsHub
                        onLaunchLab={handleStartSim}
                        onOpenPython={() => handleNavigation('python-lab')}
                        onBack={() => handleNavigation('home')}
                      />
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>
            </Suspense>
          </main>

          {/* Interactive Learning Modal */}
          <Suspense fallback={null}>
          <AnimatePresence>
            {activeSimulation === 'cyber-lab' ? (
              <motion.div
                key="cyber-lab"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 z-[1000]"
              >
                <CybersecurityLab onClose={() => setActiveSimulation(null)} />
              </motion.div>
            ) : activeSimulation && (
              <InteractiveLearning
                key={activeSimulation}
                simulationId={activeSimulation}
                onClose={() => setActiveSimulation(null)}
                onNavigate={handleNavigation}
              />
            )}
          </AnimatePresence>
          </Suspense>

          <AnimatePresence>
            {showGuidance && viewMode === 'explorer' && (
              <GuidanceQuiz
                onClose={() => {
                  setShowGuidance(false);
                  localStorage.setItem('geniusphere_onboarding_completed_v2', 'true');
                }}
                onComplete={(answers) => {
                  setShowGuidance(false);
                  localStorage.setItem('geniusphere_onboarding_completed_v2', 'true');

                  // Simple Recommendation Logic (No API)
                  const interests = answers.interests || [];
                  let recommendedSector = 'Professional'; // Default

                  if (interests.some((i: string) => i.includes('Finance') || i.includes('money'))) {
                    recommendedSector = 'Finance';
                  } else if (interests.some((i: string) => i.includes('website') || i.includes('Cybersecurity') || i.includes('AI'))) {
                    recommendedSector = 'Technology';
                  }

                  // Apply Recommendation
                  setToastMessage(`Based on your goal to "${answers.goal || 'learn'}", we recommend starting with ${recommendedSector} courses.`);
                  setSelectedSector(recommendedSector);
                  handleNavigation('courses');
                }}
              />
            )}
          </AnimatePresence>

          <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

          {/* ZenHub Removed */}
          <SessionManager
            currentMood={mood}
            onWander={handleWander}
            onExplore={() => handleNavigation('courses')}
          />

          <InstallPWA />
          <EasterEggRobot />

          {!isAppMode && currentView !== 'course-player' && currentView !== 'local-space' && (
            <footer className="bg-white/90 backdrop-blur-md border-t border-slate-200 py-14 pb-28 md:pb-16 text-center relative z-10">
              <div className="container mx-auto px-6">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <img
                    src="/images/geniusphere-logo.jpg"
                    alt="Geniusphere Logo"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-sm"
                  />
                  <span className="text-2xl font-extrabold text-slate-900">Geniusphere</span>
                </div>

                <div className="mb-6 text-slate-600 text-sm">
                  <a href="mailto:geniusphereofficial@gmail.com" className="hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium">
                    <Mail size={14} /> geniusphereofficial@gmail.com
                  </a>
                </div>

                <p className="text-slate-500 text-sm">
                  © 2025 Geniusphere. Built for curious young minds.
                </p>
              </div>
            </footer>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
