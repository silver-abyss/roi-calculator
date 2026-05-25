import { formatCurrency, formatPercent } from '../utils/calculations.js';

function Results({ roi, payback, netProfit }) {
  const paybackText = payback === null ? 'Never' : `${payback.toLocaleString('en-US')} months`;
  const roiClass = roi >= 0 ? 'metric-value positive' : 'metric-value negative';
  const profitClass = netProfit >= 0 ? 'metric-value positive' : 'metric-value negative';

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>
      <div className="metrics">
        <div className="metric">
          <div className="metric-label">ROI</div>
          <div className={roiClass}>{formatPercent(roi)}</div>
        </div>
        <div className="metric">
          <div className="metric-label">Payback Period</div>
          <div className="metric-value">{paybackText}</div>
        </div>
        <div className="metric">
          <div className="metric-label">Total Net Profit</div>
          <div className={profitClass}>{formatCurrency(netProfit)}</div>
        </div>
      </div>
    </div>
  );
}

export default Results;
