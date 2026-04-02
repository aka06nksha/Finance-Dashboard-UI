import React from 'react';
import TransactionsTable from '../components/Transactions/TransactionsTable';
import { useApp } from '../context/AppContext';

export default function TransactionsPage() {
  const { state } = useApp();
  const isAdmin = state.role === 'admin';

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-text">
          <h1>Transactions</h1>
          <p>
            {isAdmin
              ? 'Add, edit, delete and filter all your transactions'
              : 'Browse and filter your transaction history (read-only)'}
          </p>
        </div>
        {!isAdmin && (
          <div style={{
            background: 'var(--warning-light)',
            border: '1px solid rgba(245,158,11,0.3)',
            color: 'var(--warning)',
            borderRadius: 10,
            padding: '8px 16px',
            fontSize: '0.82rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}>
            👁 Viewer Mode — read only
          </div>
        )}
      </div>
      <TransactionsTable />
    </div>
  );
}
