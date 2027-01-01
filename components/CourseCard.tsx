import React from 'react';
import { Clock, ArrowRight, BookOpen, PlayCircle, Cpu, TrendingUp, Briefcase } from 'lucide-react';
import { Course } from '../types';
import { motion as motionBase } from 'framer-motion';

const motion = motionBase as any;

interface CourseCardProps {
  course: Course;
  onStartSim?: (id: string) => void;
  onClick?: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onStartSim, onClick }) => {
  const isTech = course.sector === 'Technology';
  const isFin = course.sector === 'Finance';

  const headerBg = isTech
    ? 'bg-teal-600'
    : isFin
      ? 'bg-blue-700'
      : 'bg-indigo-700';

  const accentText = isTech
    ? 'text-teal-700'
    : isFin
      ? 'text-blue-700'
      : 'text-indigo-700';

  const barFill = isTech
    ? 'bg-teal-600'
    : isFin
      ? 'bg-blue-600'
      : 'bg-indigo-600';

  const SectorIcon = isTech ? Cpu : isFin ? TrendingUp : Briefcase;

  // Read real saved progress from localStorage
  const totalModules = course.modules?.length || 0;
  let completedCount = 0;
  try {
    const saved = localStorage.getItem(`geniusphere_progress_${course.course_id}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      completedCount = Object.values(parsed).filter(Boolean).length;
    }
  } catch {
    completedCount = 0;
  }
  const progressPct = totalModules > 0 ? Math.min(100, Math.round((completedCount / totalModules) * 100)) : 0;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      onClick={() => onClick?.(course)}
      className="group relative glass-card rounded-3xl overflow-hidden flex flex-col h-full cursor-pointer"
    >
      {/* Clean Solid Header with Circuit Board Traces */}
      <div className={`relative ${headerBg} px-5 py-4 text-white overflow-hidden`}>
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 360 120"
          fill="none"
        >
          <path d="M0 24 H92 L114 46 H220 L242 24 H360" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M40 96 H138 L162 72 H288 L312 96 H360" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M180 0 V32 L202 54 V120" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
          <circle cx="92" cy="24" r="3.5" fill="white" />
          <circle cx="242" cy="24" r="3.5" fill="white" />
          <circle cx="138" cy="96" r="3" fill="white" />
          <circle cx="288" cy="72" r="3" fill="white" />
          <rect x="252" y="38" width="38" height="22" rx="4" stroke="white" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15">
            {course.sector}
          </span>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15">
            {course.level}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/20">
            <SectorIcon size={20} className="text-white" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white/90">
            <Clock size={13} />
            {course.duration}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow bg-white/80 backdrop-blur-md">
        <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
          {course.title}
        </h3>
        <p className="text-slate-600 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow">
          {course.short_description}
        </p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-500">Progress</span>
            <span className={`${accentText} tabular-nums`}>{progressPct}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
            <div
              className={`h-full ${barFill} rounded-full transition-all duration-500`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 mt-auto">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 tabular-nums">
            <BookOpen size={13} />
            {totalModules > 0 ? `${totalModules} modules` : 'Interactive'}
          </span>

          <div className="flex items-center gap-2">
            {course.simulationId && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onStartSim?.(course.simulationId!);
                }}
                className="p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white border border-slate-200 transition-colors"
                title="Launch Interactive Lab"
                aria-label={`Launch ${course.title} interactive lab`}
              >
                <PlayCircle size={16} />
              </button>
            )}
            <span className={`text-xs font-extrabold ${accentText} inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform`}>
              {progressPct > 0 ? 'Continue' : 'Start'} <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
