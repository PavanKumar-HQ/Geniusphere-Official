export interface DailyGoalStatus {
  xpToday: number;
  goal: number;
  percentage: number;
  reached: boolean;
}

export function getDailyGoalStatus(xpToday: number, goal = 50): DailyGoalStatus {
  const safeGoal = Math.max(1, goal);
  const safeXp = Math.max(0, xpToday);
  const percentage = Math.min(100, Math.round((safeXp / safeGoal) * 100));
  return {
    xpToday: safeXp,
    goal: safeGoal,
    percentage,
    reached: safeXp >= safeGoal,
  };
}

export interface StreakUpdateInput {
  currentStreak: number;
  daysMissed: number;
  freezesAvailable: number;
}

export interface StreakUpdateResult {
  streak: number;
  freezesRemaining: number;
  usedFreeze: boolean;
}

export function evaluateStreakUpdate({
  currentStreak,
  daysMissed,
  freezesAvailable,
}: StreakUpdateInput): StreakUpdateResult {
  if (daysMissed <= 0) {
    return {
      streak: Math.max(1, currentStreak),
      freezesRemaining: freezesAvailable,
      usedFreeze: false,
    };
  }

  if (daysMissed === 1 && freezesAvailable > 0) {
    return {
      streak: Math.max(1, currentStreak),
      freezesRemaining: freezesAvailable - 1,
      usedFreeze: true,
    };
  }

  return {
    streak: 1,
    freezesRemaining: freezesAvailable,
    usedFreeze: false,
  };
}
