import React, { useState, useEffect, useRef } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Home, Folder, ArrowRight, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { BackgroundEffects } from './BackgroundEffects';

const motion = motionBase as any;

interface PhotoGalleryProps {
  galleryData: GalleryItem[];
  onNavigate: (view: any) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ galleryData, onNavigate }) => {
  const [activeGallery, setActiveGallery] = useState<GalleryItem | null>(null);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Group data by School Name
  const groupedData = galleryData.reduce((acc, item) => {
    const folderName = item.schoolName || 'Uncategorized';
    if (!acc[folderName]) acc[folderName] = [];
    acc[folderName].push(item);
    return acc;
  }, {} as Record<string, GalleryItem[]>);

  const folders = Object.keys(groupedData);

  useEffect(() => {
    document.body.style.overflow = activeGallery || activeFolder ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [activeGallery, activeFolder]);

  if (!galleryData || galleryData.length === 0) return null;

  return (
    <>
      <section className="py-24 relative bg-transparent overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-blue-600 font-extrabold tracking-widest uppercase text-sm mb-2 block">
              School Map
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900">
              Campus <span className="text-blue-600">Galleries</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-4">
              Explore memorable moments from our partner institutions
            </p>
          </motion.div>

          {/* Clean Liquid Glass Card Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {folders.map((folderName) => {
              const items = groupedData[folderName];
              const coverImage = items[0]?.marqueeImageUrl;
              const count = items.length;
              const totalPhotos = items.reduce((acc, it) => acc + (it.detailImageUrls?.length || 1), 0);

              return (
                <motion.article
                  key={folderName}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveFolder(folderName)}
                  className="group cursor-pointer glass-card rounded-3xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden relative bg-slate-100">
                    {coverImage ? (
                      <>
                        <motion.img
                          src={coverImage}
                          alt={folderName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-purple-50">
                        <Camera size={40} className="text-purple-400" />
                      </div>
                    )}

                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-extrabold text-slate-800 flex items-center gap-1.5 shadow-sm border border-white">
                      <Camera size={12} className="text-purple-600" />
                      <span>{count} {count === 1 ? 'Event' : 'Events'}</span>
                    </div>
                  </div>

                  <div className="p-5 flex items-center justify-between gap-4 bg-white/75 backdrop-blur-md">
                    <div className="min-w-0">
                      <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors truncate">
                        {folderName}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-0.5 tabular-nums">
                        {totalPhotos} {totalPhotos === 1 ? 'photo' : 'photos'} • View collection
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center group-hover:bg-purple-600 group-hover:border-purple-600 group-hover:text-white transition-all text-purple-600 shrink-0">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Category Modal (Level 2: The Events inside a Category) */}
      <AnimatePresence>
        {activeFolder && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-sky-50 flex flex-col overflow-hidden"
          >
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <BackgroundEffects />
            </div>

            <div className="p-5 md:p-6 border-b border-slate-200 flex items-center justify-between liquid-glass relative z-50 pointer-events-auto">
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setActiveFolder(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 hover:text-slate-900 transition-colors cursor-pointer">
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Folder className="text-purple-600" size={24} /> {activeFolder}
                </h2>
              </div>
              <span className="text-sm font-semibold text-slate-500 hidden md:block">
                {groupedData[activeFolder]?.length} {groupedData[activeFolder]?.length === 1 ? 'Event' : 'Events'} in this collection
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-12 relative z-10">
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
                initial="hidden"
                animate="visible"
              >
                {groupedData[activeFolder].map((item) => (
                  <motion.div
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ y: -5, scale: 1.01 }}
                    onClick={() => setActiveGallery(item)}
                    className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
                  >
                    <div className="aspect-video relative overflow-hidden bg-slate-100">
                      <motion.img
                        src={item.marqueeImageUrl}
                        alt={item.schoolName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="p-4 bg-white/80">
                      <h3 className="text-lg font-extrabold text-slate-900 mb-1 group-hover:text-purple-600 transition-colors">{item.eventCategory}</h3>
                      <p className="text-sm text-slate-600 line-clamp-1">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Modal (Level 3: The Photos inside an Event) */}
      <AnimatePresence>
        {activeGallery && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[60] bg-black flex flex-col overflow-hidden"
          >
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <BackgroundEffects />
            </div>

            <div className="p-6 flex items-center justify-between absolute top-0 left-0 w-full z-50 bg-gradient-to-b from-black/80 to-transparent pointer-events-auto">
              <button
                onClick={() => setActiveGallery(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold backdrop-blur-md flex items-center gap-2 border border-white/10 transition-all cursor-pointer relative z-50"
              >
                <ChevronLeft size={18} /> Back to Events
              </button>
              <h3 className="text-white font-bold text-lg hidden md:block">{activeGallery.schoolName}</h3>
            </div>

            <div className="flex-1 overflow-y-auto pt-24 pb-12 px-4 md:px-12 relative z-10">
              <div className="max-w-6xl mx-auto">
                <div className="mb-12 text-center">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{activeGallery.schoolName}</h2>
                  <p className="text-slate-400 text-lg max-w-2xl mx-auto">{activeGallery.description}</p>
                </div>

                <motion.div
                  className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1 }
                    }
                  }}
                  initial="hidden"
                  animate="visible"
                >
                  {activeGallery.detailImageUrls?.map((url, idx) => (
                    <motion.div
                      key={idx}
                      variants={{
                        hidden: { opacity: 0, y: 50, scale: 0.9 },
                        visible: { opacity: 1, y: 0, scale: 1 }
                      }}
                      whileHover={{ scale: 1.03, y: -5 }}
                      onClick={() => setSelectedImage(url)}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="relative group rounded-xl overflow-hidden break-inside-avoid shadow-xl bg-white/5 border border-white/5 cursor-pointer backdrop-blur-sm"
                    >
                      <motion.img
                        src={url}
                        alt={`Detail ${idx}`}
                        className="w-full h-auto"
                        loading="lazy"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  ))}
                </motion.div>

                {(!activeGallery.detailImageUrls || activeGallery.detailImageUrls.length === 0) && (
                  <div className="text-center py-20 text-slate-500">No photos found.</div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal (Level 4: Full Screen Image) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[70] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <X size={24} />
            </button>

            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Full screen view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e: React.MouseEvent) => e.stopPropagation()} // Prevent closing when clicking image
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};