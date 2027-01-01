import React, { useState } from 'react';
import { BookOpen, CheckCircle, FlaskConical, Award, Flame, Play, Shield, Zap } from 'lucide-react';
import { Course } from '../types';
import { useGamification } from '../hooks/useGamification';
import { getDailyGoalStatus } from '../utils/gamificationLogic';
import { KnowledgeSprintModal } from './KnowledgeSprintModal';

interface MyLearningProgressProps {
  courses: Course[];
  onResumeCourse: (course: Course) => void;
}

export const MyLearningProgress: React.FC<MyLearningProgressProps> = ({ courses, onResumeCourse }) => {
  const { streak, points, awardPoints } = useGamification();
  const [sprintOpen, setSprintOpen] = useState(false);
  const dailyGoal = getDailyGoalStatus(points, 50);

  let activeTracks = 0;
  let completedLessons = 0;
  let completedCourses = 0;
  let featuredCourse: Course = courses[0];
  let featuredPct = 0;

  courses.forEach((course) => {
    const total = course.modules?.length || 0;
    try {
      const saved = localStorage.getItem(`geniusphere_progress_${course.course_id}`);
      if (saved) {
        const done = Object.values(JSON.parse(saved)).filter(Boolean).length;
        if (done > 0) {
          activeTracks += 1;
          completedLessons += done;
          const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
          if (pct >= featuredPct) {
            featuredPct = pct;
            featuredCourse = course;
          }
          if (total > 0 && done >= total) {
            completedCourses += 1;
          }
        }
      }
    } catch {
      // ignore malformed storage
    }
  });

  const labsCount = courses.filter((c) => Boolean(c.simulationId)).length;

  return (
    <div className="glass-card rounded-3xl p-4 md:p-5 h-full flex flex-col justify-between gap-4">
      {/* Header + Right-Aligned Action Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            My Learning <span className="text-blue-600">Progress</span>
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            {activeTracks} active {activeTracks === 1 ? 'course' : 'courses'} • {completedLessons} completed {completedLessons === 1 ? 'lesson' : 'lessons'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-[11px] font-extrabold">
            <Shield size={12} /> 1 Freeze
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500 text-white text-[11px] font-extrabold tabular-nums">
            <Flame size={12} /> {streak || 1}d • {points} XP
          </span>
          <button
            type="button"
            onClick={() => setSprintOpen(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-extrabold shadow-sm"
          >
            <Zap size={12} /> 60s Sprint
          </button>
        </div>
      </div>

      {/* Active Track + Daily Goal Combined */}
      {featuredCourse && (
        <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold uppercase">
                Active Track
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase">{featuredCourse.sector}</span>
            </div>
            <h4 className="text-sm font-extrabold text-slate-900 truncate mb-2">{featuredCourse.title}</h4>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full transition-all" style={{ width: `${featuredPct}%` }} />
              </div>
              <span className="text-[11px] font-extrabold text-emerald-700 tabular-nums">{featuredPct}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onResumeCourse(featuredCourse)}
            className="px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <Play size={12} fill="currentColor" /> {featuredPct > 0 ? 'Resume' : 'Start Lesson'}
          </button>
        </div>
      )}

      {/* Compact Daily Goal + 4 Stats */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-extrabold text-slate-700">
            Daily Goal: <span className="text-blue-600 tabular-nums">{dailyGoal.xpToday} / {dailyGoal.goal} XP</span>
          </span>
          <div className="flex-1 max-w-[180px] h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${dailyGoal.percentage}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { label: 'Active', value: activeTracks, icon: BookOpen, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
            { label: 'Lessons', value: completedLessons, icon: CheckCircle, color: 'text-blue-600 bg-blue-50 border-blue-200' },
            { label: 'Labs', value: labsCount, icon: FlaskConical, color: 'text-teal-600 bg-teal-50 border-teal-200' },
            { label: 'Certs', value: completedCourses, icon: Award, color: 'text-amber-600 bg-amber-50 border-amber-200' },
          ].map((stat) => (
            <div key={stat.label} className="p-2.5 rounded-xl bg-white/80 border border-slate-200/80 flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${stat.color}`}>
                <stat.icon size={15} />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase">{stat.label}</div>
                <div className="text-sm font-black text-slate-900 tabular-nums">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <KnowledgeSprintModal
        isOpen={sprintOpen}
        onClose={() => setSprintOpen(false)}
        onAwardXp={awardPoints}
      />
    </div>
  );
};
