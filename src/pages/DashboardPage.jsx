import React from 'react';
import SummaryCards from '../components/Dashboard/SummaryCards';
import BalanceTrendChart from '../components/Dashboard/BalanceTrendChart';
import SpendingDonut from '../components/Dashboard/SpendingDonut';
import RecentTransactions from '../components/Dashboard/RecentTransactions';

export default function DashboardPage() {
  return (
    <div className="page-content">
      <SummaryCards />
      <div className="charts-grid">
        <BalanceTrendChart />
        <SpendingDonut />
      </div>
      <RecentTransactions />
    </div>
  );
}
