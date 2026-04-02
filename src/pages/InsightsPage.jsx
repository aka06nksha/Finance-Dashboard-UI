import React from 'react';
import InsightsPanel from '../components/Insights/InsightsPanel';

export default function InsightsPage() {
  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-text">
          <h1>Financial Insights</h1>
          <p>Smart observations and trends from your financial data</p>
        </div>
      </div>
      <InsightsPanel />
    </div>
  );
}
