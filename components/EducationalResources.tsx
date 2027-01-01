import React, { useState, useEffect } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { Video, FileText, BookOpen, ExternalLink, Download, Play, X, Home, User, CheckCircle, Circle, Trash2, RefreshCcw, Calendar, BarChart2, Zap } from 'lucide-react';
import { EducationalResource, ResourceType, SectorType } from '../types';
import { VideoPlayer } from './VideoPlayer';
import { useModuleProgress } from '../hooks/useModuleProgress';

const motion = motionBase as any;

interface EducationalResourcesProps {
  resources: EducationalResource[];
  onNavigate: (view: any) => void;
  initialTab?: ResourceType;
}

export const EducationalResources: React.FC<EducationalResourcesProps> = ({ resources, onNavigate, initialTab }) => {
  const [activeTab, setActiveTab] = useState<ResourceType>(initialTab || 'video');
  const [selectedCategory, setSelectedCategory] = useState<SectorType | 'All'>('All');
  const [selectedResource, setSelectedResource] = useState<EducationalResource | null>(null);
  const [playerError, setPlayerError] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Progress Tracking Hook
  const trackableResources = resources.filter(r => r.type === 'video' || r.type === 'blog');
  const {
    completedIds,
    toggleCompletion,
    clearProgress,
    completedCount,
    totalModules,
    progressPercentage,
    xp,
    weeklyReport
  } = useModuleProgress(trackableResources);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const filteredResources = resources.filter(r =>
    r.type === activeTab &&
    (selectedCategory === 'All' || r.category === selectedCategory)
  );

  const handleResourceSelect = (resource: EducationalResource) => {
    setPlayerError(false);
    setSelectedResource(resource);
  };

  const tabs = [
    { id: 'video', label: 'Videos', icon: Video, color: 'text-red-500', bgColor: 'bg-red-500' },
    { id: 'blog', label: 'Blogs', icon: FileText, color: 'text-orange-500', bgColor: 'bg-orange-500' },
  ];

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-slate-900 mt-6 mb-3">{line.replace('### ', '')}</h3>;
      if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold text-slate-900 mt-8 mb-4 border-b border-slate-200 pb-4">{line.replace('# ', '')}</h1>;
      if (line.startsWith('*') && line.endsWith('*')) return <p key={i} className="text-slate-600 italic my-4 pl-4 border-l-2 border-slate-300">{line.replace(/\*/g, '')}</p>;
      if (line.match(/^\d\./)) return <li key={i} className="text-slate-700 ml-6 list-decimal my-2">{line.replace(/^\d\.\s/, '')}</li>;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="text-slate-700 leading-relaxed mb-3">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-6">

      {/* Compact Dashboard Header and Stats Bar */}
      <div className="flex flex-col lg:flex-row gap-6 items-end justify-between mb-8">
        {/* Title & Navigation Section */}
        <div className="flex-1 w-full lg:w-auto">
          <div className="flex items-center gap-3 mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="p-2.5 rounded-full bg-white hover:bg-slate-100 border border-slate-200 transition-colors group shrink-0 shadow-sm"
              title="Back to Home"
              aria-label="Back to Home"
            >
              <Home size={18} className="text-slate-600 group-hover:text-slate-900" />
            </button>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 truncate">Educational Resources</h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-xl pl-1">Curated content to support your learning journey across all mediums.</p>
        </div>

        {/* Stats Bar & Actions */}
        <div className="w-full lg:w-auto flex flex-col items-end gap-2">
          <div className="bg-white border border-slate-200 p-3 pr-4 rounded-2xl flex items-center gap-4 shadow-sm w-full lg:min-w-[320px]">
            {/* XP Badge */}
            <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 shrink-0">
              <Zap size={16} className="text-amber-600" />
              <span className="text-[10px] font-extrabold text-amber-700 tabular-nums">{xp} XP</span>
            </div>

            {/* Progress Line */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between text-[11px] mb-1.5 font-bold uppercase tracking-wider">
                <span className="text-slate-500 flex items-center gap-1">Progress</span>
                <span className="text-blue-600 tabular-nums">{completedCount}/{totalModules}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-600 to-sky-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Report Button */}
            <button
              type="button"
              onClick={() => setIsReportOpen(true)}
              className="p-2.5 bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-xl border border-slate-200 transition-colors shrink-0"
              title="View Weekly Report"
              aria-label="View Weekly Report"
            >
              <BarChart2 size={18} />
            </button>
          </div>

          <button
            type="button"
            onClick={clearProgress}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors px-2 py-1 rounded hover:bg-red-50 mr-1"
          >
            <Trash2 size={12} /> Clear My Data
          </button>
        </div>
      </div>

      {/* Streamlined Controls Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm">
        {/* Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as ResourceType)}
              className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold transition-all w-full md:w-auto ${activeTab === tab.id
                ? `${tab.bgColor} text-white shadow-md`
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 border-t md:border-t-0 border-slate-200 pt-2 md:pt-0 w-full md:w-auto no-scrollbar">
          {(['All', ...Object.values(SectorType)] as const).map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap border ${selectedCategory === category
                ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredResources.map(resource => {
            const isCompleted = completedIds.includes(resource.id);

            return (
              <motion.div
                key={resource.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isCompleted ? 0.75 : 1, scale: 1, filter: isCompleted ? 'grayscale(0.5)' : 'none' }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`group relative bg-white rounded-2xl overflow-hidden flex flex-col h-full border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 
                  ${resource.type === 'video' ? 'hover:border-red-300' : resource.type === 'blog' ? 'hover:border-orange-300' : 'hover:border-blue-300'}
                  ${isCompleted ? 'bg-slate-50' : ''}
                `}
              >
                {/* Completion Toggle */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCompletion(resource.id);
                  }}
                  className={`absolute top-3 left-3 z-30 p-1.5 rounded-full backdrop-blur-md transition-all shadow-md
                    ${isCompleted
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border border-emerald-300'
                      : 'bg-white/90 text-slate-500 hover:text-slate-900 border border-slate-200 hover:scale-110'
                    }`}
                  title={isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
                >
                  {isCompleted ? <CheckCircle size={18} className="fill-current" /> : <Circle size={18} />}
                </button>

                {/* Card Thumbnail Area */}
                <div
                  className="relative aspect-video overflow-hidden bg-slate-100 cursor-pointer"
                  onClick={() => handleResourceSelect(resource)}
                >
                  {resource.type === 'video' ? (
                    <>
                      <img src={resource.thumbnailUrl} alt={resource.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-red-600/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="text-white fill-white ml-1" size={20} />
                        </div>
                      </div>
                      <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">{resource.duration}</span>
                    </>
                  ) : resource.type === 'blog' ? (
                    <>
                      {resource.thumbnailUrl ? (
                        <img src={resource.thumbnailUrl} alt={resource.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-orange-900/40 to-slate-900" />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FileText size={40} className="text-white/80 drop-shadow-lg group-hover:scale-110 transition-transform" />
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-900/40 to-slate-900 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                      <BookOpen size={40} className="text-blue-400 group-hover:scale-110 transition-transform relative z-10" />
                    </div>
                  )}

                  <div className="absolute top-3 right-3 z-20">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md text-white uppercase tracking-wider shadow-lg
                        ${resource.type === 'video' ? 'bg-red-500' : resource.type === 'blog' ? 'bg-orange-500' : 'bg-blue-500'}
                      `}>
                      {resource.type}
                    </span>
                  </div>
                </div>

                <div
                  className="p-5 flex-1 flex flex-col cursor-pointer"
                  onClick={() => handleResourceSelect(resource)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded uppercase tracking-wider">{resource.category}</span>
                    {isCompleted && <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1"><CheckCircle size={10} /> COMPLETED</span>}
                  </div>
                  <h3 className={`font-extrabold text-base mb-2 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                    {resource.title}
                  </h3>
                  <p className="text-slate-600 text-xs line-clamp-2 mb-4 flex-1">
                    {resource.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3 mt-auto">
                    <span className="flex items-center gap-1"><User size={12} /> {resource.author}</span>
                    {resource.date && <span className="flex items-center gap-1"><Calendar size={12} /> {resource.date}</span>}
                    {resource.fileSize && <span className="flex items-center gap-1"><Download size={12} /> {resource.fileSize}</span>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* UNIFIED RESOURCE MODAL (Video/Blog Reader) */}
      <AnimatePresence>
        {selectedResource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-slate-900/70 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedResource(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-5xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-5 md:p-6 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className={`p-2 rounded-lg ${selectedResource.type === 'video' ? 'bg-red-100 text-red-600' :
                    selectedResource.type === 'blog' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                    {selectedResource.type === 'video' && <Video size={20} />}
                    {selectedResource.type === 'blog' && <FileText size={20} />}
                    {selectedResource.type === 'ebook' && <BookOpen size={20} />}
                  </div>
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 truncate">{selectedResource.title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      toggleCompletion(selectedResource.id);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all border text-sm
                        ${completedIds.includes(selectedResource.id)
                        ? 'bg-emerald-100 text-emerald-700 border-emerald-300 hover:bg-emerald-200'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                  >
                    {completedIds.includes(selectedResource.id) ? <CheckCircle size={18} /> : <Circle size={18} />}
                    <span className="hidden sm:inline">{completedIds.includes(selectedResource.id) ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedResource(null)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors font-semibold border border-slate-200 shrink-0 text-sm"
                  >
                    <X size={20} /> <span className="hidden sm:inline">Close</span>
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto custom-scrollbar p-6">
                <div className="relative w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 mb-8 bg-slate-50">
                  {selectedResource.type === 'video' ? (
                    <div className="aspect-video bg-black">
                      <VideoPlayer
                        url={selectedResource.url}
                        playing
                        onError={() => setPlayerError(true)}
                        onEnded={() => {
                          if (!completedIds.includes(selectedResource.id)) {
                            toggleCompletion(selectedResource.id);
                          }
                        }}
                      />
                    </div>
                  ) : selectedResource.type === 'blog' && selectedResource.content ? (
                    <div className="bg-white p-6 md:p-10">
                      <div className="max-w-3xl mx-auto">
                        {renderContent(selectedResource.content)}
                      </div>
                      <div className="max-w-3xl mx-auto mt-10 pt-6 border-t border-slate-200 text-center">
                        <p className="text-slate-500 text-sm mb-3">Original source</p>
                        <a href={selectedResource.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold transition-colors">
                          View original thread <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  ) : selectedResource.type === 'blog' ? (
                    <div className="aspect-video bg-orange-50 flex flex-col items-center justify-center text-center p-10 relative">
                      <div className="relative z-10 bg-white p-8 rounded-3xl border border-orange-200 max-w-lg shadow-sm">
                        <FileText size={56} className="text-orange-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Read on Source</h2>
                        <a href={selectedResource.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold shadow-md transition-all"
                          onClick={() => {
                            if (!completedIds.includes(selectedResource.id)) {
                              toggleCompletion(selectedResource.id);
                            }
                          }}
                        >
                          Read Now <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-video bg-sky-50 flex flex-col items-center justify-center text-center p-10 relative">
                      <div className="relative z-10 bg-white p-8 rounded-3xl border border-blue-200 max-w-lg shadow-sm">
                        <BookOpen size={56} className="text-blue-600 mx-auto mb-4" />
                        <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Download eBook</h2>
                        <p className="text-slate-600 mb-6">Access the PDF resource.</p>
                        <a href={selectedResource.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md transition-all"
                          onClick={() => {
                            if (!completedIds.includes(selectedResource.id)) {
                              toggleCompletion(selectedResource.id);
                            }
                          }}
                        >
                          Download <Download size={18} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details Footer */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-3">
                    <h4 className="text-slate-900 font-bold text-lg">About this content</h4>
                    <p className="text-slate-600 text-base leading-relaxed">{selectedResource.description}</p>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                    <div className="flex justify-between"><span className="text-slate-500 text-sm">Author</span><span className="text-slate-900 font-semibold text-sm">{selectedResource.author}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500 text-sm">Category</span><span className="text-blue-600 font-semibold text-sm">{selectedResource.category}</span></div>
                    {selectedResource.date && <div className="flex justify-between"><span className="text-slate-500 text-sm">Date</span><span className="text-slate-900 font-semibold text-sm">{selectedResource.date}</span></div>}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WEEKLY REPORT MODAL */}
      <AnimatePresence>
        {isReportOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsReportOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsReportOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors"
                title="Close"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                  <BarChart2 size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Weekly Report</h3>
                  <p className="text-slate-500 text-xs">Your learning velocity</p>
                </div>
              </div>

              <div className="flex items-end justify-between h-32 gap-2 my-8 px-2 border-b border-slate-200 pb-4">
                {weeklyReport.map((day, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 w-full group relative">
                    <div className="w-full flex flex-col justify-end h-full">
                      <div
                        className={`w-full rounded-t-sm transition-all duration-500 relative ${day.count > 0 ? 'bg-gradient-to-t from-blue-600 to-sky-400' : 'bg-slate-100'}`}
                        style={{ height: `${Math.max(day.count * 15, 6)}%` }}
                      >
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-md">
                          {day.count} Modules
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${day.date === new Date().toISOString().split('T')[0] ? 'text-blue-600' : 'text-slate-500'}`}>
                      {day.dayName}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
                  <div className="text-amber-700 text-xs mb-1 uppercase tracking-wider font-bold">Total XP</div>
                  <div className="text-2xl font-extrabold text-amber-600 flex items-center gap-2 tabular-nums">
                    <Zap size={20} /> {xp}
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  <div className="text-slate-500 text-xs mb-1 uppercase tracking-wider font-bold">This Week</div>
                  <div className="text-2xl font-extrabold text-slate-900 flex items-center gap-2 tabular-nums">
                    {weeklyReport.reduce((acc, curr) => acc + curr.count, 0)} <span className="text-xs text-slate-500 font-normal">Modules</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};