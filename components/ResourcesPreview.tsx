
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { Video, FileText, BookOpen, ArrowRight } from 'lucide-react';
import { ResourceType } from '../types';

const motion = motionBase as any;

interface ResourcesPreviewProps {
  onViewAll: (type: ResourceType) => void;
}

export const ResourcesPreview: React.FC<ResourcesPreviewProps> = ({ onViewAll }) => {
  const tabs = [
    { id: 'video', label: 'Videos', icon: Video, color: 'text-red-600', iconBg: 'bg-red-50 border-red-200' },
    { id: 'blog', label: 'Blogs', icon: FileText, color: 'text-amber-600', iconBg: 'bg-amber-50 border-amber-200' },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="text-blue-600 font-extrabold tracking-widest uppercase text-sm mb-2 block">
            Knowledge Hub
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Latest <span className="text-blue-600">Resources</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Explore our curated library of visual learning resources, community insights, and comprehensive guides.
          </p>
        </motion.div>

        {/* Categories as Big Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {tabs.map((tab, idx) => (
            <motion.button
              type="button"
              key={tab.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => onViewAll(tab.id as ResourceType)}
              className="group relative glass-card p-10 rounded-3xl cursor-pointer transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-sm ${tab.iconBg}`}>
                <tab.icon size={32} className={tab.color} />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{tab.label}</h3>
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500 group-hover:text-blue-600 font-bold transition-colors mt-4">
                <span>View Content</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          ))}
        </div>

      </div>
    </section>
  );
};
