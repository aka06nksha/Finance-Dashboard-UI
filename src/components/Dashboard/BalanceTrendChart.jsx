import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { getMonthlyData, formatCurrency } from '../../utils/helpers';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="ct-label">{label}</div>
      {payload.map(p => (
        <div className="ct-row" key={p.dataKey}>
          <span className="ct-dot" style={{ background: p.color }} />
          <span>{p.name}: <strong>{formatCurrency(p.value)}</strong></span>
        </div>
      ))}
    </div>
  );
}

export default function BalanceTrendChart() {
  const { state } = useApp();

  const data = useMemo(() => {
    const monthly = getMonthlyData(state.transactions);
    return monthly.map(m => {
      const [year, mon] = m.month.split('-');
      const label = new Date(+year, +mon - 1, 1)
        .toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      return { ...m, label };
    });
  }, [state.transactions]);

  const isDark = state.darkMode;
  const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
  const axisColor = isDark ? '#475569' : '#94a3b8';

  if (!data.length) return null;

  return (
    <div className="chart-card" style={{ gridColumn: '1' }}>
      <div className="chart-header">
        <div>
          <div className="chart-title">Balance Trend</div>
          <div className="chart-subtitle">Income vs Expenses over time</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} width={52} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
          <Area type="monotone" dataKey="income"   name="Income"   stroke="#10b981" fill="url(#incomeGrad)"  strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f43f5e" fill="url(#expenseGrad)" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
          <Area type="monotone" dataKey="balance"  name="Balance"  stroke="#6366f1" fill="url(#balGrad)"     strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
