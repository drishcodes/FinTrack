# 💰 FinTrack – Personal Finance Tracker

React + Vite + Firebase (Auth + Realtime Database)

## 🚀 Quick Start

```bash
npm install && npm run dev
```
Open → **http://localhost:5173**

---

## ⚠️ REQUIRED: Firebase Setup

### Step 1 – Get your config keys
1. Go to https://console.firebase.google.com → your project **proproject-9045a**
2. ⚙️ Project Settings → **Your Apps** → Add Web App (`</>`)
3. Copy `apiKey`, `messagingSenderId`, `appId`
4. Paste into `src/firebase.js`

### Step 2 – Enable Authentication
Firebase Console → **Build → Authentication → Get started**
- Enable **Email/Password**
- Enable **Google**

### Step 3 – Realtime Database Rules
Firebase Console → **Realtime Database → Rules → Publish**:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

### Step 4 – Authorized Domains
Authentication → Settings → Authorized domains → confirm `localhost` is listed.

---

## 📁 Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Nav links + user profile + logout
│   ├── SummaryCards.jsx     # 4 stat cards
│   ├── SearchFilter.jsx     # Search, filters, date range, CSV export
│   ├── TransactionList.jsx  # Sortable table + pagination
│   ├── TransactionModal.jsx # Add/Edit form with validation
│   ├── Charts.jsx           # Bar, Pie, Area, Payment charts
│   └── BudgetTracker.jsx    # Per-category monthly budgets
├── context/
│   ├── AuthContext.jsx      # Google + Email auth + password reset
│   └── ThemeContext.jsx     # Dark/Light mode
├── hooks/
│   └── useTransactions.js   # Firebase CRUD per user
├── pages/
│   ├── Dashboard.jsx        # Main app with 4 pages
│   ├── Login.jsx            # Sign in + forgot password
│   └── Register.jsx         # Sign up + password strength
├── utils/
│   └── exportCSV.js         # CSV export helper
└── firebase.js              # Firebase config
```

## ✨ Features
- 🔐 Google + Email/Password authentication
- 🔑 Forgot password / email reset
- 👤 Per-user data isolation in Firebase
- 📊 Dashboard, Transactions, Budget, Analytics pages
- 📈 4 chart types (Bar, Pie, Area, Donut)
- 🎯 Monthly budget limits with warnings
- 🔍 Search + filter by type/category/date range
- ⬇️ Export filtered transactions to CSV
- 🌙 Dark / Light mode
- 📄 Sortable table + pagination
