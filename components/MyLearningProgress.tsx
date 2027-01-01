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

  // Compute real progress across all courses from localStorage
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

  const stages = [
    { step: 1, title: 'Core Fundamentals', desc: 'Video lessons & notes' },
    { step: 2, title: 'Hands-on Labs', desc: 'Interactive simulations' },
    { step: 3, title: 'Knowledge Checks', desc: 'Quizzes & challenges' },
    { step: 4, title: 'Verified Credential', desc: 'Completion certificate' },
  ];

  return (
    <div className="space-y-5 mb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            My Learning <span className="text-blue-600">Progress</span>
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            You have {activeTracks} active {activeTracks === 1 ? 'course' : 'courses'} and {completedLessons} completed {completedLessons === 1 ? 'lesson' : 'lessons'}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-extrabold">
            <Shield size={13} /> 1 Streak Freeze
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500 text-white text-xs font-extrabold shadow-sm tabular-nums">
            <Flame size={14} /> {streak || 1} Day Streak (+{points} XP)
          </span>
          <button
            type="button"
            onClick={() => setSprintOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm"
          >
            <Zap size={13} /> 60s Sprint
          </button>
        </div>
      </div>

      {/* Daily Goal Bar */}
      <div className="glass-card rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs font-extrabold text-slate-700">
          Daily Goal: <span className="text-blue-600 tabular-nums">{dailyGoal.xpToday} / {dailyGoal.goal} XP</span>
          {dailyGoal.reached && <span className="ml-2 text-emerald-600">Goal Reached!</span>}
        </div>
        <div className="w-full sm:w-64 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${dailyGoal.percentage}%` }}
          />
        </div>
      </div>

      {/* Active Track Card */}
      {featuredCourse && (
        <div className="glass-card rounded-3xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold uppercase tracking-wider">
                Active Track
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {featuredCourse.sector}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-3 truncate">
              {featuredCourse.title}
            </h3>
            <div className="max-w-md">
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-slate-500">Course Progress</span>
                <span className="text-emerald-700 tabular-nums">{featuredPct}% Complete</span>
              </div>
              <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${featuredPct}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onResumeCourse(featuredCourse)}
            className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-md shrink-0 min-h-[44px]"
          >
            <Play size={14} fill="currentColor" /> {featuredPct > 0 ? 'Resume Lesson' : 'Start Lesson'}
          </button>
        </div>
      )}

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Tracks', value: activeTracks, icon: BookOpen, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
          { label: 'Completed Lessons', value: completedLessons, icon: CheckCircle, color: 'bg-blue-50 text-blue-600 border-blue-200' },
          { label: 'Available Labs', value: labsCount, icon: FlaskConical, color: 'bg-teal-50 text-teal-600 border-teal-200' },
          { label: 'Certificates', value: completedCourses, icon: Award, color: 'bg-amber-50 text-amber-600 border-amber-200' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-2xl p-4 flex items-center gap-3.5">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${stat.color}`}>
              <stat.icon size={18} />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">{stat.label}</div>
              <div className="text-xl font-black text-slate-900 tabular-nums">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 4-Stage Learning Journey */}
      <div className="glass-card rounded-3xl p-5 md:p-6">
        <div className="mb-4">
          <h3 className="text-base font-extrabold text-slate-900">Your Learning Journey</h3>
          <p className="text-xs text-slate-500 font-medium">Structured, four-stage mastery flow based on your progress</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {stages.map((s) => (
            <div key={s.step} className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-slate-700 flex items-center justify-center shrink-0 tabular-nums">
                {s.step}
              </span>
              <div>
                <div className="text-xs font-extrabold text-slate-900">{s.title}</div>
                <div className="text-[11px] text-slate-500">{s.desc}</div>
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
