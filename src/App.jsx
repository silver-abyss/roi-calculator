import { useMemo, useState } from 'react';
import InputForm from './components/InputForm.jsx';
import Results from './components/Results.jsx';
import CashFlowChart from './components/CashFlowChart.jsx';
import {
  cumulativeCashFlow,
  paybackPeriodMonths,
  totalNetProfit,
  roiPercent,
} from './utils/calculations.js';
import './App.css';

function App() {
  const [values, setValues] = useState({
    initialInvestment: 100000,
    monthlyRevenue: 15000,
    monthlyCosts: 5000,
    period: 12,
  });

  const { initialInvestment, monthlyRevenue, monthlyCosts, period } = values;

  const chartData = useMemo(
    () => cumulativeCashFlow(initialInvestment, monthlyRevenue, monthlyCosts, period),
    [initialInvestment, monthlyRevenue, monthlyCosts, period],
  );

  const roi = useMemo(
    () => roiPercent(initialInvestment, monthlyRevenue, monthlyCosts, period),
    [initialInvestment, monthlyRevenue, monthlyCosts, period],
  );

  const payback = useMemo(
    () => paybackPeriodMonths(initialInvestment, monthlyRevenue, monthlyCosts),
    [initialInvestment, monthlyRevenue, monthlyCosts],
  );

  const netProfit = useMemo(
    () => totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, period),
    [initialInvestment, monthlyRevenue, monthlyCosts, period],
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">ROI</span>
          <span className="brand-name">Business ROI Calculator</span>
        </div>
        <p className="app-tagline">
          Estimate Return on Investment for your project in seconds.
        </p>
      </header>

      <main className="app-main">
        <section className="col col-form">
          <InputForm values={values} onChange={setValues} />
        </section>
        <section className="col col-results">
          <Results roi={roi} payback={payback} netProfit={netProfit} />
          <CashFlowChart data={chartData} accentColor="#39f" />
        </section>
      </main>

      <footer className="app-footer">
        All calculations run locally in your browser.
      </footer>
    </div>
  );
}

export default App;
