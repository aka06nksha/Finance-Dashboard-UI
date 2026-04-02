import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { getCategoryBreakdown, formatCurrency } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="custom-tooltip">
      <div className="ct-row">
        <span className="ct-dot" style={{ background: d.payload.fill }} />
        <span>{d.name}</span>
      </div>
      <div className="ct-label">{formatCurrency(d.value)}</div>
    </div>
  );
}

export default function SpendingDonut() {
  const { state } = useApp();

  const data = useMemo(() => getCategoryBreakdown(state.transactions), [state.transactions]);
  const top5 = data.slice(0, 6);
  const total = top5.reduce((s, d) => s + d.value, 0);

  if (!top5.length) return (
    <div className="chart-card">
      <div className="chart-header"><div className="chart-title">Spending Breakdown</div></div>
      <div className="empty-state"><div className="empty-state-icon">📊</div><h3>No expense data</h3></div>
    </div>
  );

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Spending Breakdown</div>
          <div className="chart-subtitle">By category</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={top5}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={78}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {top5.map((entry, i) => (
              <Cell
                key={entry.name}
                fill={CATEGORY_COLORS[entry.name] || '#6366f1'}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="legend">
        {top5.map(entry => {
          const pct = total > 0 ? ((entry.value / total) * 100).toFixed(0) : 0;
          return (
            <div className="legend-item" key={entry.name}>
              <span className="legend-dot" style={{ background: CATEGORY_COLORS[entry.name] || '#6366f1' }} />
              <span className="legend-name">{entry.name}</span>
              <span className="text-muted text-sm">{pct}%</span>
              <span className="legend-val">{formatCurrency(entry.value)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
