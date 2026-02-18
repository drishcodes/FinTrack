import { useState } from 'react';
import toast from 'react-hot-toast';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Freelance', 'Investment', 'Other'];
const CATEGORY_ICONS = { Food:'🍔', Transport:'🚗', Shopping:'🛍️', Entertainment:'🎬', Health:'🏥', Freelance:'💻', Investment:'📊', Other:'📦' };

export default function BudgetTracker({ transactions }) {
  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('budgets');
    return saved ? JSON.parse(saved) : {};
  });
  const [editCat, setEditCat] = useState(null);
  const [editVal, setEditVal] = useState('');

  const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  // Calculate spending per category this month
  const now = new Date();
  const monthSpend = {};
  transactions.filter(t => {
    if (t.type !== 'expense' || !t.date) return false;
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).forEach(t => {
    monthSpend[t.category] = (monthSpend[t.category] || 0) + t.amount;
  });

  const saveBudget = (cat) => {
    const val = parseFloat(editVal);
    if (!val || val <= 0) { toast.error('Enter a valid budget amount'); return; }
    const updated = { ...budgets, [cat]: val };
    setBudgets(updated);
    localStorage.setItem('budgets', JSON.stringify(updated));
    setEditCat(null);
    toast.success(`Budget set for ${cat}!`);
  };

  const removeBudget = (cat) => {
    const updated = { ...budgets };
    delete updated[cat];
    setBudgets(updated);
    localStorage.setItem('budgets', JSON.stringify(updated));
    toast.success(`Budget removed for ${cat}`);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2 style={styles.title}>🎯 Budget Tracker</h2>
        <p style={styles.sub}>Set monthly spending limits per category</p>
      </div>

      <div style={styles.grid}>
        {CATEGORIES.map(cat => {
          const spent = monthSpend[cat] || 0;
          const budget = budgets[cat] || 0;
          const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
          const over = budget > 0 && spent > budget;
          const warn = budget > 0 && pct >= 80 && !over;
          const color = over ? 'var(--expense)' : warn ? 'var(--warning)' : 'var(--income)';

          return (
            <div key={cat} className="card" style={styles.card}>
              <div style={styles.cardTop}>
                <div style={styles.catInfo}>
                  <span style={styles.catIcon}>{CATEGORY_ICONS[cat]}</span>
                  <span style={styles.catName}>{cat}</span>
                </div>
                {over && <span style={styles.overBadge}>⚠️ Over</span>}
                {warn && <span style={styles.warnBadge}>🔥 Near</span>}
              </div>

              <div style={styles.amounts}>
                <span style={{ color: 'var(--expense)', fontWeight: 700 }}>{fmt(spent)}</span>
                <span style={{ color: 'var(--text2)', fontSize: 13 }}>/ {budget > 0 ? fmt(budget) : 'No limit'}</span>
              </div>

              {budget > 0 && (
                <>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ background: color, width: `${pct}%` }} />
                  </div>
                  <div style={{ fontSize: 12, color, marginTop: 4, fontWeight: 600 }}>
                    {pct.toFixed(0)}% used {over ? `(${fmt(spent - budget)} over!)` : warn ? '— Almost there!' : ''}
                  </div>
                </>
              )}

              {editCat === cat ? (
                <div style={styles.editRow}>
                  <input
                    className="input"
                    type="number"
                    placeholder="Monthly budget ₹"
                    value={editVal}
                    onChange={e => setEditVal(e.target.value)}
                    autoFocus
                    onKeyDown={e => e.key === 'Enter' && saveBudget(cat)}
                    style={{ fontSize: 13, padding: '7px 10px' }}
                  />
                  <button className="btn btn-primary" style={{ padding: '7px 14px', fontSize: 13 }} onClick={() => saveBudget(cat)}>Save</button>
                  <button className="btn btn-ghost" style={{ padding: '7px 10px', fontSize: 13 }} onClick={() => setEditCat(null)}>✕</button>
                </div>
              ) : (
                <div style={styles.btnRow}>
                  <button className="btn btn-ghost" style={styles.editBtn} onClick={() => { setEditCat(cat); setEditVal(budget || ''); }}>
                    {budget > 0 ? '✏️ Edit' : '➕ Set Budget'}
                  </button>
                  {budget > 0 && (
                    <button className="btn btn-danger" style={styles.editBtn} onClick={() => removeBudget(cat)}>🗑️</button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="card" style={styles.summary}>
        <h3 style={{ fontWeight: 700, marginBottom: 12, fontSize: 16 }}>📋 This Month's Summary</h3>
        <div style={styles.summaryGrid}>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Categories with budgets</span>
            <span style={styles.summaryValue}>{Object.keys(budgets).length}</span>
          </div>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Categories over budget</span>
            <span style={{ ...styles.summaryValue, color: 'var(--expense)' }}>
              {CATEGORIES.filter(c => budgets[c] && (monthSpend[c] || 0) > budgets[c]).length}
            </span>
          </div>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Total budgeted</span>
            <span style={styles.summaryValue}>{fmt(Object.values(budgets).reduce((a, b) => a + b, 0))}</span>
          </div>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Total spent this month</span>
            <span style={{ ...styles.summaryValue, color: 'var(--expense)' }}>
              {fmt(Object.values(monthSpend).reduce((a, b) => a + b, 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', gap: 20 },
  header: { },
  title: { fontSize: 22, fontWeight: 800 },
  sub: { fontSize: 14, color: 'var(--text2)', marginTop: 4 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 },
  card: { padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  catInfo: { display: 'flex', alignItems: 'center', gap: 8 },
  catIcon: { fontSize: 22 },
  catName: { fontWeight: 700, fontSize: 15 },
  overBadge: { fontSize: 12, fontWeight: 700, color: 'var(--expense)', background: 'var(--expense-light)', padding: '3px 8px', borderRadius: 20 },
  warnBadge: { fontSize: 12, fontWeight: 700, color: 'var(--warning)', background: 'var(--warning-light)', padding: '3px 8px', borderRadius: 20 },
  amounts: { display: 'flex', gap: 6, alignItems: 'baseline' },
  editRow: { display: 'flex', gap: 6, alignItems: 'center' },
  btnRow: { display: 'flex', gap: 6 },
  editBtn: { padding: '6px 12px', fontSize: 13 },
  summary: { padding: '20px 24px' },
  summaryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 },
  summaryItem: { display: 'flex', flexDirection: 'column', gap: 4 },
  summaryLabel: { fontSize: 12, color: 'var(--text2)', fontWeight: 500 },
  summaryValue: { fontSize: 20, fontWeight: 800 },
};
