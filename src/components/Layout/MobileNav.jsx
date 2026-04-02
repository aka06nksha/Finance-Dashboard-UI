import React from 'react';
import { useApp } from '../../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react';

const items = [
  { id: 'dashboard',    label: 'Home',   icon: LayoutDashboard },
  { id: 'transactions', label: 'Txns',   icon: ArrowLeftRight },
  { id: 'insights',     label: 'Insights', icon: Lightbulb },
];

export default function MobileNav() {
  const { state, dispatch } = useApp();
  return (
    <nav className="mobile-nav">
      {items.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`mobile-nav-item ${state.activePage === id ? 'active' : ''}`}
          onClick={() => dispatch({ type: 'SET_ACTIVE_PAGE', payload: id })}
        >
          <Icon size={20} />
          {label}
        </button>
      ))}
    </nav>
  );
}
