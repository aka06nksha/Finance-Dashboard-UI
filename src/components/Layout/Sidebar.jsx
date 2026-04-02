import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb, ChevronDown
} from 'lucide-react';

const navItems = [
  { id: 'dashboard',     label: 'Dashboard',     icon: LayoutDashboard },
  { id: 'transactions',  label: 'Transactions',   icon: ArrowLeftRight },
  { id: 'insights',      label: 'Insights',       icon: Lightbulb },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { state, dispatch } = useApp();

  const navigate = (page) => {
    dispatch({ type: 'SET_ACTIVE_PAGE', payload: page });
    if (onClose) onClose();
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">💰</div>
          <div>
            <div className="logo-text">FinTrack</div>
            <div className="logo-sub">Personal Finance</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${state.activePage === id ? 'active' : ''}`}
            onClick={() => navigate(id)}
          >
            <Icon className="nav-icon" />
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="role-badge">
          <div className="role-dot" />
          <span>
            {state.role === 'admin' ? '👑 Admin' : '👁 Viewer'} Mode
          </span>
        </div>
        <div style={{ fontSize: '0.7rem', color: '#4c4a8a', textAlign: 'center' }}>
          FinTrack v1.0 · 2026
        </div>
      </div>
    </aside>
  );
}
