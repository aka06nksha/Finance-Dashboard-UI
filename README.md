# 💰 FinTrack — Finance Dashboard UI

A clean, interactive, and visually rich personal finance dashboard built with **React + Vite**. Designed as a frontend internship assignment submission.

---

## 🚀 Live Preview

Run locally with:

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Styling | Vanilla CSS (custom design system) |
| Charts | Recharts |
| Icons | Lucide React |
| State | React Context + useReducer |
| Persistence | localStorage |

---

## ✅ Features

### 1. Dashboard Overview
- **4 Summary Cards** — Total Balance, Income, Expenses, Net Savings with color-coded icons and glows
- **Balance Trend Chart** — Area chart showing Income / Expenses / Balance across 6 months (Recharts)
- **Spending Donut Chart** — Categorical breakdown of expenses with a color legend
- **Recent Transactions** — Last 7 transactions at a glance

### 2. Transactions Section
- Full transaction table with Date, Description, Category, Type badge, Amount
- **Search** by description or category
- **Filter** by category, type (income/expense), date range
- **Sort** by date, amount, or category (ascending/descending)
- **Export** transactions to CSV or JSON

### 3. Role-Based UI
Two roles — switch via the dropdown in the top-right:

| Feature | 👑 Admin | 👁 Viewer |
|---|---|---|
| View transactions | ✅ | ✅ |
| Add transaction | ✅ | ❌ |
| Edit transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |
| Export CSV/JSON | ✅ | ✅ |

### 4. Insights Section
- **Top spending category** of the current period
- **Month-over-month change** percentage
- **Savings rate** with target indicator
- **Smart observation banners** — contextual messages about spending trends
- **Monthly comparison bar chart** — last 4 months side-by-side
- **Animated category ranking bars** — all-time top categories

### 5. State Management
- `React Context + useReducer` handles all global state: transactions, role, filters, dark mode
- All state is **persisted to localStorage** and restored on page reload

### 6. UI/UX Polish
- 🌙 **Dark / Light mode toggle** (defaults to dark)
- Glassmorphism cards with gradient glows
- Smooth page transitions and micro-animations
- Fully responsive — mobile bottom navigation bar
- Empty state illustrations for no-data scenarios
- Form validation on the Add/Edit modal

---

## 📁 Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state (Context + useReducer + localStorage)
├── data/
│   └── mockData.js          # 60+ mock transactions, category colors, IDs
├── components/
│   ├── Layout/
│   │   ├── Sidebar.jsx       # Desktop sidebar navigation
│   │   ├── Topbar.jsx        # Header with role switcher + dark mode
│   │   └── MobileNav.jsx     # Mobile bottom navigation
│   ├── Dashboard/
│   │   ├── SummaryCards.jsx  # 4 KPI summary cards
│   │   ├── BalanceTrendChart.jsx  # Area chart (Recharts)
│   │   ├── SpendingDonut.jsx      # Pie/donut chart (Recharts)
│   │   └── RecentTransactions.jsx # Latest 7 entries
│   ├── Transactions/
│   │   ├── TransactionsTable.jsx  # Full table, filters, sort, export
│   │   └── TransactionModal.jsx   # Add/Edit modal with validation
│   └── Insights/
│       └── InsightsPanel.jsx      # All insights, charts, banners
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
├── utils/
│   └── helpers.js           # Formatters, export, filter, chart data logic
├── App.jsx                  # Root layout shell + page routing
├── main.jsx
└── index.css                # Full CSS design system (tokens, components, responsive)
```

---

## 🎨 Design Decisions

- **Dark mode first** — Deep navy base (`#080c1a`) with indigo accent (`#6366f1`)
- **Glassmorphism** — Cards use `backdrop-filter: blur` and `rgba` backgrounds
- **Color palette** — Curated semantic colors: green for income, rose for expenses, indigo for balance
- **Typography** — Inter (Google Fonts) for a modern, readable look
- **No external UI library** — All components are custom-built in vanilla CSS for full control

---

## 🔮 Optional Enhancements Included

- ✅ Dark / Light mode with persistence
- ✅ localStorage persistence for all state
- ✅ Smooth animations and transitions
- ✅ Export to CSV and JSON
- ✅ Advanced multi-field filtering + sorting

---

## 📝 Assumptions Made

- Currency is Indian Rupees (₹) — formatted with `Intl.NumberFormat`
- "Current month" insights are based on the system's current date
- All data is mock/static — no backend or API calls
- Admin/Viewer roles are purely frontend-simulated via a dropdown

---

## 👩‍💻 Author

Built for the Frontend Developer Intern assignment — April 2026
