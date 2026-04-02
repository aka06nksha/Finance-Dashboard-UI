import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  getFilteredTransactions, formatCurrency, formatDate,
  exportToCSV, exportToJSON
} from '../../utils/helpers';
import { CATEGORIES, CATEGORY_COLORS } from '../../data/mockData';
import {
  Search, Plus, ChevronUp, ChevronDown, Trash2,
  Pencil, Download, X, Filter, RotateCcw
} from 'lucide-react';
import TransactionModal from './TransactionModal';

const CATEGORY_EMOJI = {
  'Food & Dining': '🍔', 'Transport': '🚗', 'Shopping': '🛍️',
  'Healthcare': '💊', 'Entertainment': '🎬', 'Utilities': '⚡',
  'Rent': '🏠', 'Salary': '💼', 'Freelance': '💻',
  'Investments': '📈', 'Travel': '✈️', 'Education': '📚',
};

export default function TransactionsTable() {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === 'admin';
  const [modal, setModal] = useState({ open: false, txn: null });
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(
    () => getFilteredTransactions(state.transactions, state.filters),
    [state.transactions, state.filters]
  );

  const setFilter = payload => dispatch({ type: 'SET_FILTER', payload });

  const handleSort = (col) => {
    if (state.filters.sortBy === col) {
      setFilter({ sortDir: state.filters.sortDir === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilter({ sortBy: col, sortDir: 'desc' });
    }
  };

  const SortIcon = ({ col }) => {
    if (state.filters.sortBy !== col) return <ChevronDown size={13} style={{ opacity: 0.3 }} />;
    return state.filters.sortDir === 'asc'
      ? <ChevronUp size={13} style={{ color: 'var(--accent)' }} />
      : <ChevronDown size={13} style={{ color: 'var(--accent)' }} />;
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const hasActiveFilters = state.filters.search || state.filters.category !== 'all'
    || state.filters.type !== 'all' || state.filters.dateFrom || state.filters.dateTo;

  return (
    <>
      <div className="transactions-wrap">
        {/* Top bar */}
        <div className="table-header">
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>All Transactions</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {filtered.length} of {state.transactions.length} entries
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`btn btn-ghost btn-sm ${showFilters ? 'btn-secondary' : ''}`}
              onClick={() => setShowFilters(f => !f)}
            >
              <Filter size={14} />
              Filters {hasActiveFilters ? '●' : ''}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => exportToCSV(filtered)} title="Export CSV">
              <Download size={14} /> CSV
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => exportToJSON(filtered)} title="Export JSON">
              <Download size={14} /> JSON
            </button>
            {isAdmin && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setModal({ open: true, txn: null })}
              >
                <Plus size={14} /> Add
              </button>
            )}
          </div>
        </div>

        {/* Search bar always visible */}
        <div className="filters-bar">
          <div className="search-wrap">
            <Search className="search-icon" />
            <input
              className="search-input"
              placeholder="Search transactions..."
              value={state.filters.search}
              onChange={e => setFilter({ search: e.target.value })}
            />
          </div>

          {showFilters && (
            <>
              <select
                className="filter-select"
                value={state.filters.category}
                onChange={e => setFilter({ category: e.target.value })}
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <select
                className="filter-select"
                value={state.filters.type}
                onChange={e => setFilter({ type: e.target.value })}
              >
                <option value="all">Income & Expense</option>
                <option value="income">Income Only</option>
                <option value="expense">Expense Only</option>
              </select>

              <input
                type="date"
                className="filter-select"
                value={state.filters.dateFrom}
                onChange={e => setFilter({ dateFrom: e.target.value })}
                title="From date"
              />
              <input
                type="date"
                className="filter-select"
                value={state.filters.dateTo}
                onChange={e => setFilter({ dateTo: e.target.value })}
                title="To date"
              />

              {hasActiveFilters && (
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => dispatch({ type: 'RESET_FILTERS' })}
                  title="Clear filters"
                >
                  <RotateCcw size={13} /> Reset
                </button>
              )}
            </>
          )}
        </div>

        {/* Table */}
        <div className="table-scroll">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No transactions found</h3>
              <p>Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th onClick={() => handleSort('date')} className={state.filters.sortBy === 'date' ? 'sorted' : ''}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Date <SortIcon col="date" /></span>
                  </th>
                  <th>Description</th>
                  <th onClick={() => handleSort('category')} className={state.filters.sortBy === 'category' ? 'sorted' : ''}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Category <SortIcon col="category" /></span>
                  </th>
                  <th>Type</th>
                  <th onClick={() => handleSort('amount')} className={state.filters.sortBy === 'amount' ? 'sorted' : ''}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Amount <SortIcon col="amount" /></span>
                  </th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map(txn => (
                  <tr key={txn.id}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{formatDate(txn.date)}</td>
                    <td className="td-desc">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '1.1rem' }}>{CATEGORY_EMOJI[txn.category] || '💰'}</span>
                        <span style={{ fontWeight: 500 }}>{txn.description}</span>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          background: `${CATEGORY_COLORS[txn.category]}22`,
                          color: CATEGORY_COLORS[txn.category] || 'var(--accent)',
                          padding: '3px 10px',
                          borderRadius: 20,
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        {txn.category}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${txn.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                        {txn.type === 'income' ? '↑ Income' : '↓ Expense'}
                      </span>
                    </td>
                    <td className={`td-amount ${txn.type}`}>
                      {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                    </td>
                    {isAdmin && (
                      <td>
                        <div className="td-actions">
                          <button
                            className="btn btn-ghost btn-icon btn-sm"
                            onClick={() => setModal({ open: true, txn })}
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            className="btn btn-danger btn-icon btn-sm"
                            onClick={() => handleDelete(txn.id)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="table-info">
          Showing {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
          {hasActiveFilters ? ' (filtered)' : ''}
        </div>
      </div>

      {modal.open && (
        <TransactionModal
          txn={modal.txn}
          onClose={() => setModal({ open: false, txn: null })}
        />
      )}
    </>
  );
}
