import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import { X } from 'lucide-react';

const EMPTY = {
  description: '', amount: '', category: 'Food & Dining',
  type: 'expense', date: new Date().toISOString().split('T')[0],
};

export default function TransactionModal({ txn, onClose }) {
  const { dispatch } = useApp();
  const isEdit = Boolean(txn);
  const [form, setForm] = useState(isEdit ? { ...txn, amount: String(txn.amount) } : EMPTY);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (isEdit) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{isEdit ? 'Edit Transaction' : 'Add Transaction'}</div>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Description *</label>
              <input
                className="form-input"
                placeholder="e.g. Grocery Store"
                value={form.description}
                onChange={e => set('description', e.target.value)}
              />
              {errors.description && <div style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: 4 }}>{errors.description}</div>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Amount (₹) *</label>
                <input
                  className="form-input"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.amount}
                  onChange={e => set('amount', e.target.value)}
                />
                {errors.amount && <div style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: 4 }}>{errors.amount}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input
                  className="form-input"
                  type="date"
                  value={form.date}
                  onChange={e => set('date', e.target.value)}
                />
                {errors.date && <div style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: 4 }}>{errors.date}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={e => set('category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
