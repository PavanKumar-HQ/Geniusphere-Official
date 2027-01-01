import React from 'react';
import { Trophy, Medal } from 'lucide-react';
import { Ambassador } from '../types';
import { useGamification } from '../hooks/useGamification';

interface CourseLeaderboardProps {
  ambassadors: Ambassador[];
}

export const CourseLeaderboard: React.FC<CourseLeaderboardProps> = ({ ambassadors }) => {
  const { streak, points } = useGamification();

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
    .slice(0, 4);

  return (
    <div className="glass-card rounded-3xl p-4 md:p-5 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy size={17} className="text-amber-500" />
          <h3 className="text-base font-extrabold text-slate-900">Streaks Leaderboard</h3>
        </div>
        <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full uppercase">
          Live
        </span>
      </div>

      <div className="space-y-2 flex-1 flex flex-col justify-center">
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
            <div
              key={entry.id}
              className={`flex items-center justify-between p-2 rounded-xl border ${
                entry.isYou ? 'bg-blue-50/90 border-blue-300' : 'bg-white/75 border-slate-200/80'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={`w-6 h-6 rounded-md border text-[11px] font-extrabold flex items-center justify-center shrink-0 tabular-nums ${rankColor}`}>
                  {idx === 0 ? <Medal size={13} /> : idx + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 truncate">{entry.name}</div>
                  <div className="text-[10px] text-slate-500 truncate">{entry.subtitle}</div>
                </div>
              </div>
              <span className="text-[11px] font-extrabold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full shrink-0 tabular-nums">
                {entry.points} XP
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
