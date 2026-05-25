// Pure functions for ROI calculations.
// All inputs are numbers (dollars or months). No side effects.

export function monthlyNetProfit(monthlyRevenue, monthlyCosts) {
  return monthlyRevenue - monthlyCosts;
}

export function cumulativeCashFlow(initialInvestment, monthlyRevenue, monthlyCosts, periodMonths) {
  const net = monthlyNetProfit(monthlyRevenue, monthlyCosts);
  const data = [];
  for (let month = 1; month <= periodMonths; month += 1) {
    data.push({
      month,
      cashFlow: net * month - initialInvestment,
    });
  }
  return data;
}

export function paybackPeriodMonths(initialInvestment, monthlyRevenue, monthlyCosts) {
  const net = monthlyNetProfit(monthlyRevenue, monthlyCosts);
  if (net <= 0) return null; // Never
  return Math.ceil(initialInvestment / net);
}

export function totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, periodMonths) {
  const net = monthlyNetProfit(monthlyRevenue, monthlyCosts);
  return net * periodMonths - initialInvestment;
}

export function roiPercent(initialInvestment, monthlyRevenue, monthlyCosts, periodMonths) {
  if (initialInvestment <= 0) return 0;
  const total = totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, periodMonths);
  return (total / initialInvestment) * 100;
}

export function formatCurrency(value) {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(Math.round(value));
  return `${sign}$${abs.toLocaleString('en-US')}`;
}

export function formatPercent(value) {
  return `${value.toLocaleString('en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`;
}
