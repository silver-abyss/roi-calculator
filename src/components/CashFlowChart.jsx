import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../utils/calculations.js';

function CashFlowChart({ data, accentColor = '#39f' }) {
  return (
    <div className="card chart-card">
      <h2 className="card-title">Cumulative Cash Flow</h2>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data} margin={{ top: 10, right: 24, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a44" />
            <XAxis
              dataKey="month"
              stroke="#cfd2e6"
              label={{ value: 'Month', position: 'insideBottom', offset: -2, fill: '#cfd2e6' }}
            />
            <YAxis
              stroke="#cfd2e6"
              tickFormatter={(v) => formatCurrency(v)}
              width={90}
            />
            <Tooltip
              contentStyle={{ background: '#1a1a2e', border: '1px solid #39f', color: '#fff' }}
              formatter={(value) => [formatCurrency(value), 'Cash Flow']}
              labelFormatter={(label) => `Month ${label}`}
            />
            <ReferenceLine
              y={0}
              stroke="#9aa0b4"
              strokeDasharray="6 4"
              label={{ value: 'Break-even', fill: '#9aa0b4', position: 'insideTopRight' }}
            />
            <Line
              type="monotone"
              dataKey="cashFlow"
              stroke={accentColor}
              strokeWidth={2.5}
              dot={{ r: 3, fill: accentColor }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CashFlowChart;
