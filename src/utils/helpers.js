export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatMonth(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

export function getMonthKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function exportToCSV(transactions) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [
    t.date, t.description, t.category, t.type, t.amount
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  downloadFile(csv, 'transactions.csv', 'text/csv');
}

export function exportToJSON(transactions) {
  const json = JSON.stringify(transactions, null, 2);
  downloadFile(json, 'transactions.json', 'application/json');
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function getFilteredTransactions(transactions, filters) {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }
  if (filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category);
  }
  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type);
  }
  if (filters.dateFrom) {
    result = result.filter(t => t.date >= filters.dateFrom);
  }
  if (filters.dateTo) {
    result = result.filter(t => t.date <= filters.dateTo);
  }

  const dir = filters.sortDir === 'asc' ? 1 : -1;
  result.sort((a, b) => {
    if (filters.sortBy === 'date') return dir * (a.date > b.date ? 1 : -1);
    if (filters.sortBy === 'amount') return dir * (a.amount - b.amount);
    if (filters.sortBy === 'category') return dir * a.category.localeCompare(b.category);
    return 0;
  });

  return result;
}

export function computeSummary(transactions) {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;
  return { income, expenses, balance, savingsRate };
}

export function getMonthlyData(transactions) {
  const months = {};
  transactions.forEach(t => {
    const key = getMonthKey(t.date);
    if (!months[key]) months[key] = { month: key, income: 0, expenses: 0 };
    if (t.type === 'income') months[key].income += t.amount;
    else months[key].expenses += t.amount;
  });
  return Object.values(months)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(m => ({ ...m, balance: m.income - m.expenses }));
}

export function getCategoryBreakdown(transactions) {
  const cats = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    cats[t.category] = (cats[t.category] || 0) + t.amount;
  });
  return Object.entries(cats)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getCurrentMonthInsights(transactions) {
  const now = new Date();
  const currentKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevKey = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

  const current = transactions.filter(t => getMonthKey(t.date) === currentKey);
  const prev = transactions.filter(t => getMonthKey(t.date) === prevKey);

  const currentExpenses = getCategoryBreakdown(current);
  const prevExpenses = getCategoryBreakdown(prev);

  const topCategory = currentExpenses[0] || null;

  const currentTotal = currentExpenses.reduce((s, c) => s + c.value, 0);
  const prevTotal = prevExpenses.reduce((s, c) => s + c.value, 0);
  const monthChange = prevTotal > 0 ? (((currentTotal - prevTotal) / prevTotal) * 100).toFixed(1) : null;

  return { topCategory, currentExpenses, prevExpenses, currentTotal, prevTotal, monthChange, currentKey, prevKey };
}
