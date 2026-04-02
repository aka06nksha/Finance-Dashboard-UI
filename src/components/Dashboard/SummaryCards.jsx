import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { computeSummary, formatCurrency, getMonthlyData } from '../../utils/helpers';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

const CARDS = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
    getValue: s => s.balance,
    format: v => formatCurrency(v),
    sub: s => s.savingsRate + '% savings rate',
    subClass: s => s.balance >= 0 ? 'change-positive' : 'change-negative',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.12)',
    getValue: s => s.income,
    format: v => formatCurrency(v),
    sub: () => 'All sources combined',
    subClass: () => 'change-positive',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: '#f43f5e',
    bg: 'rgba(244,63,94,0.12)',
    getValue: s => s.expenses,
    format: v => formatCurrency(v),
    sub: () => 'All categories combined',
    subClass: () => 'change-negative',
  },
  {
    key: 'savings',
    label: 'Net Savings',
    icon: PiggyBank,
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
    getValue: s => s.income - s.expenses,
    format: v => formatCurrency(Math.abs(v)),
    sub: s => (s.income - s.expenses) >= 0 ? 'You\'re in the green! 🎉' : 'Spending exceeds income',
    subClass: s => (s.income - s.expenses) >= 0 ? 'change-positive' : 'change-negative',
  },
];

export default function SummaryCards() {
  const { state } = useApp();

  const summary = useMemo(() => computeSummary(state.transactions), [state.transactions]);

  // Month-over-month for subtitle context
  const monthly = useMemo(() => getMonthlyData(state.transactions), [state.transactions]);
  const lastTwo = monthly.slice(-2);
  const prevMonth = lastTwo[0];
  const currMonth = lastTwo[1];

  return (
    <div className="summary-grid">
      {CARDS.map(card => {
        const Icon = card.icon;
        const value = card.getValue(summary);
        return (
          <div className="summary-card-inner" key={card.key}>
            {/* Glow blob */}
            <div className="summary-card-glow" style={{ background: card.color }} />

            <div className="summary-icon-wrap" style={{ background: card.bg }}>
              <Icon size={22} color={card.color} />
            </div>
            <div className="summary-label">{card.label}</div>
            <div className="summary-value" style={{ color: card.color }}>
              {card.format(value)}
            </div>
            <div className={`summary-change ${card.subClass(summary)}`}>
              {card.sub(summary)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
