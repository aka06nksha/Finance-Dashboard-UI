export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Healthcare',
  'Entertainment',
  'Utilities',
  'Rent',
  'Salary',
  'Freelance',
  'Investments',
  'Travel',
  'Education',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f59e0b',
  'Transport': '#3b82f6',
  'Shopping': '#8b5cf6',
  'Healthcare': '#10b981',
  'Entertainment': '#f43f5e',
  'Utilities': '#64748b',
  'Rent': '#ef4444',
  'Salary': '#22c55e',
  'Freelance': '#06b6d4',
  'Investments': '#a855f7',
  'Travel': '#f97316',
  'Education': '#0ea5e9',
};

let idCounter = 1;
const makeId = () => `txn_${idCounter++}`;

export const initialTransactions = [
  // November 2025
  { id: makeId(), date: '2025-11-03', description: 'Monthly Salary', amount: 85000, category: 'Salary', type: 'income' },
  { id: makeId(), date: '2025-11-04', description: 'Rent Payment', amount: 18000, category: 'Rent', type: 'expense' },
  { id: makeId(), date: '2025-11-06', description: 'Grocery Store', amount: 3200, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2025-11-09', description: 'Uber Ride', amount: 420, category: 'Transport', type: 'expense' },
  { id: makeId(), date: '2025-11-11', description: 'Netflix Subscription', amount: 649, category: 'Entertainment', type: 'expense' },
  { id: makeId(), date: '2025-11-13', description: 'Freelance Project A', amount: 12000, category: 'Freelance', type: 'income' },
  { id: makeId(), date: '2025-11-15', description: 'Electricity Bill', amount: 1800, category: 'Utilities', type: 'expense' },
  { id: makeId(), date: '2025-11-17', description: 'Restaurant Dinner', amount: 1450, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2025-11-20', description: 'Clothing Purchase', amount: 4200, category: 'Shopping', type: 'expense' },
  { id: makeId(), date: '2025-11-22', description: 'Doctor Visit', amount: 800, category: 'Healthcare', type: 'expense' },
  { id: makeId(), date: '2025-11-25', description: 'Metro Card Recharge', amount: 500, category: 'Transport', type: 'expense' },
  { id: makeId(), date: '2025-11-28', description: 'Online Course', amount: 2999, category: 'Education', type: 'expense' },

  // December 2025
  { id: makeId(), date: '2025-12-01', description: 'Monthly Salary', amount: 85000, category: 'Salary', type: 'income' },
  { id: makeId(), date: '2025-12-02', description: 'Rent Payment', amount: 18000, category: 'Rent', type: 'expense' },
  { id: makeId(), date: '2025-12-05', description: 'Christmas Shopping', amount: 8500, category: 'Shopping', type: 'expense' },
  { id: makeId(), date: '2025-12-07', description: 'Grocery Store', amount: 4100, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2025-12-10', description: 'Freelance Project B', amount: 18000, category: 'Freelance', type: 'income' },
  { id: makeId(), date: '2025-12-12', description: 'Flight Tickets', amount: 12000, category: 'Travel', type: 'expense' },
  { id: makeId(), date: '2025-12-15', description: 'Dinner Party', amount: 2800, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2025-12-18', description: 'Internet Bill', amount: 999, category: 'Utilities', type: 'expense' },
  { id: makeId(), date: '2025-12-20', description: 'Movie Tickets', amount: 600, category: 'Entertainment', type: 'expense' },
  { id: makeId(), date: '2025-12-22', description: 'Mutual Fund SIP', amount: 5000, category: 'Investments', type: 'expense' },
  { id: makeId(), date: '2025-12-25', description: 'Medicine Purchase', amount: 650, category: 'Healthcare', type: 'expense' },
  { id: makeId(), date: '2025-12-28', description: 'Petrol Fill', amount: 2200, category: 'Transport', type: 'expense' },

  // January 2026
  { id: makeId(), date: '2026-01-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: makeId(), date: '2026-01-02', description: 'Rent Payment', amount: 18000, category: 'Rent', type: 'expense' },
  { id: makeId(), date: '2026-01-05', description: 'Grocery Store', amount: 3500, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2026-01-08', description: 'Gym Membership', amount: 1500, category: 'Healthcare', type: 'expense' },
  { id: makeId(), date: '2026-01-10', description: 'Freelance Project C', amount: 15000, category: 'Freelance', type: 'income' },
  { id: makeId(), date: '2026-01-12', description: 'Uber Rides', amount: 890, category: 'Transport', type: 'expense' },
  { id: makeId(), date: '2026-01-14', description: 'Spotify Premium', amount: 119, category: 'Entertainment', type: 'expense' },
  { id: makeId(), date: '2026-01-17', description: 'Electricity Bill', amount: 2100, category: 'Utilities', type: 'expense' },
  { id: makeId(), date: '2026-01-20', description: 'Shoes Purchase', amount: 3800, category: 'Shopping', type: 'expense' },
  { id: makeId(), date: '2026-01-22', description: 'Mutual Fund SIP', amount: 5000, category: 'Investments', type: 'expense' },
  { id: makeId(), date: '2026-01-25', description: 'Restaurant Lunch', amount: 980, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2026-01-28', description: 'Book Purchase', amount: 750, category: 'Education', type: 'expense' },

  // February 2026
  { id: makeId(), date: '2026-02-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: makeId(), date: '2026-02-02', description: 'Rent Payment', amount: 18000, category: 'Rent', type: 'expense' },
  { id: makeId(), date: '2026-02-05', description: 'Grocery Store', amount: 2900, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2026-02-08', description: 'Valentine Dinner', amount: 3500, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2026-02-10', description: 'Freelance Project D', amount: 20000, category: 'Freelance', type: 'income' },
  { id: makeId(), date: '2026-02-12', description: 'Metro Card', amount: 500, category: 'Transport', type: 'expense' },
  { id: makeId(), date: '2026-02-14', description: 'Gift Purchase', amount: 2200, category: 'Shopping', type: 'expense' },
  { id: makeId(), date: '2026-02-16', description: 'Internet + Phone Bill', amount: 1499, category: 'Utilities', type: 'expense' },
  { id: makeId(), date: '2026-02-18', description: 'Dental Checkup', amount: 1200, category: 'Healthcare', type: 'expense' },
  { id: makeId(), date: '2026-02-20', description: 'Concert Tickets', amount: 2500, category: 'Entertainment', type: 'expense' },
  { id: makeId(), date: '2026-02-22', description: 'Mutual Fund SIP', amount: 5000, category: 'Investments', type: 'expense' },
  { id: makeId(), date: '2026-02-25', description: 'Petrol Fill', amount: 1900, category: 'Transport', type: 'expense' },

  // March 2026
  { id: makeId(), date: '2026-03-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: makeId(), date: '2026-03-02', description: 'Rent Payment', amount: 18000, category: 'Rent', type: 'expense' },
  { id: makeId(), date: '2026-03-04', description: 'Grocery Store', amount: 3300, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2026-03-07', description: 'Freelance Project E', amount: 25000, category: 'Freelance', type: 'income' },
  { id: makeId(), date: '2026-03-09', description: 'Holi Shopping', amount: 1500, category: 'Shopping', type: 'expense' },
  { id: makeId(), date: '2026-03-11', description: 'Uber Rides', amount: 1200, category: 'Transport', type: 'expense' },
  { id: makeId(), date: '2026-03-13', description: 'Electricity Bill', amount: 1950, category: 'Utilities', type: 'expense' },
  { id: makeId(), date: '2026-03-15', description: 'Weekend Getaway', amount: 8000, category: 'Travel', type: 'expense' },
  { id: makeId(), date: '2026-03-18', description: 'Restaurant Bills', amount: 2100, category: 'Food & Dining', type: 'expense' },
  { id: makeId(), date: '2026-03-20', description: 'Mutual Fund SIP', amount: 5000, category: 'Investments', type: 'expense' },
  { id: makeId(), date: '2026-03-22', description: 'Medicine', amount: 450, category: 'Healthcare', type: 'expense' },
  { id: makeId(), date: '2026-03-28', description: 'Online Course Renewal', amount: 3999, category: 'Education', type: 'expense' },

  // April 2026
  { id: makeId(), date: '2026-04-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: makeId(), date: '2026-04-01', description: 'Rent Payment', amount: 18000, category: 'Rent', type: 'expense' },
  { id: makeId(), date: '2026-04-02', description: 'Grocery Store', amount: 2800, category: 'Food & Dining', type: 'expense' },
];

export const generateNextId = () => `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
