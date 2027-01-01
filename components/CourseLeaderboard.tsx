import React from 'react';
import { Flame, Trophy, Zap, Medal, Calendar } from 'lucide-react';
import { motion as motionBase } from 'framer-motion';
import { Ambassador } from '../types';
import { useGamification } from '../hooks/useGamification';

const motion = motionBase as any;

interface CourseLeaderboardProps {
  ambassadors: Ambassador[];
}

export const CourseLeaderboard: React.FC<CourseLeaderboardProps> = ({ ambassadors }) => {
  const { streak, points } = useGamification();

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIdx = (new Date().getDay() + 6) % 7;

  const entries = [
    ...ambassadors.map((a) => ({
      id: a.id,
      name: a.name,
      subtitle: a.college,
      points: a.points,
      isYou: false,
    })),
    {
      id: 'you',
      name: 'You (Learner)',
      subtitle: `${streak || 1}-day streak`,
      points,
      isYou: true,
    },
  ]
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10">
      {/* Streak Card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="glass-card rounded-3xl p-5 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600">
              <Flame size={20} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 tabular-nums">
                {streak || 1}-Day Streak
              </h3>
              <p className="text-xs text-slate-500 font-semibold">Keep learning daily</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold inline-flex items-center gap-1 tabular-nums">
            <Zap size={12} /> {points} XP
          </span>
        </div>

        <div className="bg-slate-900 rounded-2xl p-3.5 text-white">
          <div className="flex items-center justify-between mb-2.5 text-[11px] font-bold text-slate-300">
            <span>Weekly Activity</span>
            <Calendar size={13} className="text-slate-400" />
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((d, i) => (
              <div
                key={i}
                className={`h-8 rounded-full flex items-center justify-center text-xs font-extrabold ${
                  i === todayIdx
                    ? 'bg-amber-400 text-slate-900'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {d}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Course Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="lg:col-span-2 glass-card rounded-3xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy size={18} className="text-amber-500" />
            <h3 className="text-base font-extrabold text-slate-900">Course Streaks Leaderboard</h3>
          </div>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
            Live Rankings
          </span>
        </div>

        <div className="space-y-2">
          {entries.map((entry, idx) => {
            const rankColor =
              idx === 0
                ? 'bg-amber-100 text-amber-700 border-amber-200'
                : idx === 1
                  ? 'bg-slate-200 text-slate-700 border-slate-300'
                  : idx === 2
                    ? 'bg-orange-100 text-orange-700 border-orange-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200';

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                className={`flex items-center justify-between p-2.5 rounded-xl border ${
                  entry.isYou
                    ? 'bg-blue-50/90 border-blue-300'
                    : 'bg-white/75 border-slate-200/80'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`w-7 h-7 rounded-lg border text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${rankColor}`}>
                    {idx === 0 ? <Medal size={14} /> : idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-slate-900 truncate">
                      {entry.name}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{entry.subtitle}</div>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full shrink-0 tabular-nums">
                  {entry.points} XP
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
