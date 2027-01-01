export interface CompoundPoint {
  year: number;
  label: string;
  contributed: number;
  totalValue: number;
  interestEarned: number;
}

export function calculateCompoundGrowth(
  monthlyContribution: number,
  annualRatePct: number,
  years: number
): CompoundPoint[] {
  const safeMonthly = Math.max(0, monthlyContribution);
  const safeYears = Math.max(1, Math.min(40, Math.round(years)));
  const monthlyRate = Math.max(0, annualRatePct) / 100 / 12;

  const series: CompoundPoint[] = [
    { year: 0, label: 'Start', contributed: 0, totalValue: 0, interestEarned: 0 },
  ];

  let balance = 0;
  let contributed = 0;

  for (let yr = 1; yr <= safeYears; yr++) {
    for (let m = 0; m < 12; m++) {
      balance = (balance + safeMonthly) * (1 + monthlyRate);
      contributed += safeMonthly;
    }
    const roundedTotal = Math.round(balance);
    const roundedContrib = Math.round(contributed);
    series.push({
      year: yr,
      label: `Yr ${yr}`,
      contributed: roundedContrib,
      totalValue: roundedTotal,
      interestEarned: Math.max(0, roundedTotal - roundedContrib),
    });
  }

  return series;
}

export interface BudgetSplitResult {
  needsAmount: number;
  wantsAmount: number;
  savingsAmount: number;
  totalPct: number;
  isBalanced: boolean;
}

export function calculateBudgetSplit(
  income: number,
  needsPct: number,
  wantsPct: number,
  savingsPct: number
): BudgetSplitResult {
  const safeIncome = Math.max(0, income);
  const totalPct = Math.round(needsPct + wantsPct + savingsPct);
  return {
    needsAmount: Math.round((safeIncome * needsPct) / 100),
    wantsAmount: Math.round((safeIncome * wantsPct) / 100),
    savingsAmount: Math.round((safeIncome * savingsPct) / 100),
    totalPct,
    isBalanced: totalPct === 100,
  };
}
