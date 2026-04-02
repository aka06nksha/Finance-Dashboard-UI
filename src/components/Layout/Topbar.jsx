import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sun, Moon, Menu, ChevronDown, Bell } from 'lucide-react';

const PAGE_TITLES = {
  dashboard:    { title: 'Dashboard',    sub: 'Your financial overview at a glance' },
  transactions: { title: 'Transactions', sub: 'Browse, filter and manage your transactions' },
  insights:     { title: 'Insights',     sub: 'Smart observations from your financial data' },
};

export default function Topbar({ onMenuToggle }) {
  const { state, dispatch } = useApp();
  const { title, sub } = PAGE_TITLES[state.activePage] || PAGE_TITLES.dashboard;

  return (
    <header className="topbar">
      <button className="icon-btn" style={{ display: 'none' }} id="menu-toggle" onClick={onMenuToggle}>
        <Menu size={18} />
      </button>

      <div className="topbar-left">
        <div className="page-title">{title}</div>
        <div className="page-subtitle">{sub}</div>
      </div>

      <div className="topbar-right">
        {/* Role Selector */}
        <div className="role-select-wrap">
          <select
            className="role-select"
            value={state.role}
            onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
            title="Switch role"
          >
            <option value="admin">👑 Admin</option>
            <option value="viewer">👁 Viewer</option>
          </select>
          <ChevronDown className="role-select-icon" />
        </div>

        {/* Dark mode toggle */}
        <button
          className="icon-btn"
          onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
          title="Toggle dark/light mode"
        >
          {state.darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}
