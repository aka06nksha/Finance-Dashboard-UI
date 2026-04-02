import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  getCurrentMonthInsights, getCategoryBreakdown,
  formatCurrency, getMonthlyData
} from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';
import { Trophy, TrendingUp, TrendingDown, AlertCircle, Flame, Banknote, ArrowUpRight, ArrowDownRight } from 'lucide-react';

function CustomBarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="ct-label">{label}</div>
      {payload.map(p => (
        <div className="ct-row" key={p.dataKey}>
          <span className="ct-dot" style={{ background: p.fill || p.color }} />
          <span>{p.name}: <strong>{formatCurrency(p.value)}</strong></span>
        </div>
      ))}
    </div>
  );
}

export default function InsightsPanel() {
  const { state } = useApp();

  const insights = useMemo(() => getCurrentMonthInsights(state.transactions), [state.transactions]);
  const monthly  = useMemo(() => getMonthlyData(state.transactions), [state.transactions]);
  const allCats  = useMemo(() => getCategoryBreakdown(state.transactions), [state.transactions]);

  const { topCategory, currentExpenses, monthChange, currentTotal, prevTotal } = insights;

  const isDark = state.darkMode;
  const axisColor = isDark ? '#475569' : '#94a3b8';
  const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';

  // Monthly comparison data for bar chart (last 4 months)
  const monthlyBar = monthly.slice(-4).map(m => {
    const [year, mon] = m.month.split('-');
    const label = new Date(+year, +mon - 1, 1)
      .toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    return { ...m, label };
  });

  const savingsRate = monthly.length
    ? ((monthly[monthly.length - 1]?.balance / (monthly[monthly.length - 1]?.income || 1)) * 100).toFixed(1)
    : 0;

  const observations = useMemo(() => {
    const obs = [];
    if (monthChange !== null) {
      obs.push({
        type: +monthChange > 0 ? 'negative' : 'positive',
        icon: +monthChange > 0 ? <TrendingUp size={18} /> : <TrendingDown size={18} />,
        text: `Your spending ${+monthChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(monthChange)}% compared to last month.`,
      });
    }
    if (topCategory) {
      obs.push({
        type: 'neutral',
        icon: <Flame size={18} />,
        text: `Top spending category this period: ${topCategory.name} at ${formatCurrency(topCategory.value)}.`,
      });
    }
    if (+savingsRate > 20) {
      obs.push({
        type: 'positive',
        icon: <Trophy size={18} />,
        text: `Great job! Your savings rate of ${savingsRate}% is above the recommended 20%.`,
      });
    } else if (+savingsRate > 0) {
      obs.push({
        type: 'neutral',
        icon: <AlertCircle size={18} />,
        text: `Your savings rate is ${savingsRate}%. Try to aim for 20% or more.`,
      });
    }
    return obs;
  }, [monthChange, topCategory, savingsRate]);

  return (
    <div>
      {/* Insight KPI Cards */}
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-icon" style={{ background: 'rgba(245,158,11,0.15)' }}>
            <Trophy size={22} color="#f59e0b" />
          </div>
          <div className="insight-title">Top Spending Category</div>
          <div className="insight-value" style={{ color: '#f59e0b', fontSize: '1.1rem' }}>
            {topCategory ? topCategory.name : '—'}
          </div>
          <div className="insight-sub">
            {topCategory ? formatCurrency(topCategory.value) + ' this period' : 'No expenses yet'}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon" style={{ background: `${+monthChange > 0 ? 'rgba(244,63,94,0.15)' : 'rgba(16,185,129,0.15)'}` }}>
            {+monthChange > 0
              ? <ArrowUpRight size={22} color="#f43f5e" />
              : <ArrowDownRight size={22} color="#10b981" />}
          </div>
          <div className="insight-title">Month-over-Month Change</div>
          <div className="insight-value" style={{ color: +monthChange > 0 ? '#f43f5e' : '#10b981' }}>
            {monthChange !== null ? `${monthChange > 0 ? '+' : ''}${monthChange}%` : '—'}
          </div>
          <div className="insight-sub">
            {prevTotal > 0 ? `vs ${formatCurrency(prevTotal)} last month` : 'Not enough data'}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon" style={{ background: 'rgba(99,102,241,0.15)' }}>
            <Banknote size={22} color="#6366f1" />
          </div>
          <div className="insight-title">Current Savings Rate</div>
          <div className="insight-value" style={{ color: '#6366f1' }}>
            {savingsRate}%
          </div>
          <div className="insight-sub">
            {+savingsRate >= 20 ? '🎯 Target achieved!' : 'Target: 20%+'}
          </div>
        </div>
      </div>

      {/* Observation Banners */}
      <div style={{ marginBottom: 24 }}>
        {observations.map((obs, i) => (
          <div key={i} className={`observation-banner ${obs.type}`}>
            {obs.icon}
            <span>{obs.text}</span>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-grid" style={{ marginBottom: 24 }}>
        {/* Monthly Comparison Bar Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <div className="chart-title">Monthly Comparison</div>
              <div className="chart-subtitle">Income vs Expenses — last 4 months</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyBar} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} width={52} />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[6,6,0,0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#f43f5e" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Categories Ranked */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <div className="chart-title">Top Expense Categories</div>
              <div className="chart-subtitle">All-time spending breakdown</div>
            </div>
          </div>
          {allCats.length === 0 ? (
            <div className="empty-state"><div className="empty-state-icon">📊</div><h3>No data</h3></div>
          ) : (
            <div style={{ paddingTop: 8 }}>
              {allCats.slice(0, 6).map((cat, i) => {
                const max = allCats[0].value;
                const pct = ((cat.value / max) * 100).toFixed(0);
                const color = CATEGORY_COLORS[cat.name] || '#6366f1';
                return (
                  <div key={cat.name} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: '0.83rem' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        #{i + 1} {cat.name}
                      </span>
                      <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                        {formatCurrency(cat.value)}
                      </span>
                    </div>
                    <div style={{ height: 8, background: 'var(--bg-primary)', borderRadius: 99, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${pct}%`,
                          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
                          borderRadius: 99,
                          transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
