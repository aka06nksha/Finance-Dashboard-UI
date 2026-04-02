import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const CATEGORY_EMOJI = {
  'Food & Dining': '🍔', 'Transport': '🚗', 'Shopping': '🛍️',
  'Healthcare': '💊', 'Entertainment': '🎬', 'Utilities': '⚡',
  'Rent': '🏠', 'Salary': '💼', 'Freelance': '💻',
  'Investments': '📈', 'Travel': '✈️', 'Education': '📚',
};

export default function RecentTransactions() {
  const { state } = useApp();

  const recent = useMemo(() =>
    [...state.transactions]
      .sort((a, b) => (a.date > b.date ? -1 : 1))
      .slice(0, 7),
    [state.transactions]
  );

  return (
    <div className="chart-card" style={{ marginTop: '20px' }}>
      <div className="chart-header">
        <div>
          <div className="chart-title">Recent Transactions</div>
          <div className="chart-subtitle">Latest activity</div>
        </div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => {}}
          style={{ fontSize: '0.78rem' }}
        >
          View all →
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💸</div>
          <h3>No transactions yet</h3>
          <p>Add your first transaction to get started</p>
        </div>
      ) : (
        <div className="recent-list">
          {recent.map(txn => (
            <div className="recent-item" key={txn.id}>
              <div
                className="recent-icon"
                style={{ background: `${CATEGORY_COLORS[txn.category]}20` }}
              >
                {CATEGORY_EMOJI[txn.category] || '💰'}
              </div>
              <div className="recent-desc">
                <div className="recent-name">{txn.description}</div>
                <div className="recent-meta">{txn.category} · {formatDate(txn.date)}</div>
              </div>
              <div
                className="recent-amount"
                style={{ color: txn.type === 'income' ? 'var(--success)' : 'var(--danger)' }}
              >
                {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
