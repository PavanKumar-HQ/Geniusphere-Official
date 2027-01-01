export function calculateRuleOf72(annualRatePct: number): number {
  const safeRate = Math.max(0.5, annualRatePct);
  return Math.round((72 / safeRate) * 10) / 10;
}

export function calculateInflationBuyingPower(
  amount: number,
  annualInflationPct: number,
  years: number
): number {
  const safeAmount = Math.max(0, amount);
  const rate = Math.max(0, annualInflationPct) / 100;
  const safeYears = Math.max(0, years);
  return Math.round(safeAmount / Math.pow(1 + rate, safeYears));
}
