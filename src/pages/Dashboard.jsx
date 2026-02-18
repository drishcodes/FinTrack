import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import SearchFilter from '../components/SearchFilter';
import TransactionList from '../components/TransactionList';
import TransactionModal from '../components/TransactionModal';
import Charts from '../components/Charts';
import BudgetTracker from '../components/BudgetTracker';
import { useTransactions } from '../hooks/useTransactions';
import { exportToCSV } from '../utils/exportCSV';

export default function Dashboard() {
  const { transactions, loading, totals, addTransaction, editTransaction, deleteTransaction } = useTransactions();
  const [activePage, setActivePage] = useState('dashboard');
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [category, setCategory] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filtered = useMemo(() => {
    return transactions.filter(tx => {
      const matchSearch = tx.title?.toLowerCase().includes(search.toLowerCase()) ||
        tx.note?.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'All' || tx.type === filter;
      const matchCat = category === 'All' || tx.category === category;
      const matchFrom = !dateFrom || (tx.date && tx.date >= dateFrom);
      const matchTo = !dateTo || (tx.date && tx.date <= dateTo);
      return matchSearch && matchFilter && matchCat && matchFrom && matchTo;
    });
  }, [transactions, search, filter, category, dateFrom, dateTo]);

  const transactionCount = useMemo(() => ({
    income: transactions.filter(t => t.type === 'income').length,
    expense: transactions.filter(t => t.type === 'expense').length,
    total: transactions.length,
  }), [transactions]);

  const openAdd = () => { setEditData(null); setModalOpen(true); };
  const openEdit = (tx) => { setEditData(tx); setModalOpen(true); };

  const handleSave = async (data) => {
    try {
      if (editData) {
        await editTransaction(editData.id, data);
        toast.success('✅ Transaction updated!');
      } else {
        await addTransaction(data);
        toast.success('✅ Transaction added!');
      }
      setModalOpen(false);
    } catch {
      toast.error('❌ Something went wrong!');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this transaction? This cannot be undone.')) return;
    try {
      await deleteTransaction(id);
      toast.success('🗑️ Transaction deleted!');
    } catch {
      toast.error('❌ Failed to delete!');
    }
  };

  const handleExport = () => {
    if (!filtered.length) { toast.error('No transactions to export!'); return; }
    exportToCSV(filtered);
    toast.success(`📥 Exported ${filtered.length} transactions!`);
  };

  // Recent 5 for dashboard overview
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div style={styles.page}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main style={styles.main}>

        {/* ── DASHBOARD PAGE ── */}
        {activePage === 'dashboard' && (
          <>
            <div style={styles.pageHeader}>
              <div>
                <h1 style={styles.pageTitle}>👋 Welcome to FinTrack</h1>
                <p style={styles.pageSubtitle}>Your personal finance overview</p>
              </div>
              <button className="btn btn-primary" style={styles.addBtn} onClick={openAdd}>➕ Add Transaction</button>
            </div>

            <SummaryCards totals={totals} transactionCount={transactionCount} />

            <Charts transactions={transactions} />

            {/* Recent Transactions preview */}
            <div>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>🕐 Recent Transactions</h2>
                <button className="btn btn-ghost" style={{ fontSize: 13, padding: '7px 14px' }}
                  onClick={() => setActivePage('transactions')}>View All →</button>
              </div>
              {loading ? <div style={styles.loading}>⏳ Loading...</div>
                : <TransactionList transactions={recentTransactions} onEdit={openEdit} onDelete={handleDelete} />}
            </div>
          </>
        )}

        {/* ── TRANSACTIONS PAGE ── */}
        {activePage === 'transactions' && (
          <>
            <div style={styles.pageHeader}>
              <div>
                <h1 style={styles.pageTitle}>💳 All Transactions</h1>
                <p style={styles.pageSubtitle}>{filtered.length} of {transactions.length} records</p>
              </div>
              <button className="btn btn-primary" style={styles.addBtn} onClick={openAdd}>➕ Add Transaction</button>
            </div>

            <SearchFilter
              search={search} setSearch={setSearch}
              filter={filter} setFilter={setFilter}
              category={category} setCategory={setCategory}
              dateFrom={dateFrom} setDateFrom={setDateFrom}
              dateTo={dateTo} setDateTo={setDateTo}
              onExport={handleExport}
            />

            {loading
              ? <div style={styles.loading}>⏳ Loading transactions...</div>
              : <TransactionList transactions={filtered} onEdit={openEdit} onDelete={handleDelete} />}
          </>
        )}

        {/* ── BUDGET PAGE ── */}
        {activePage === 'budget' && (
          <BudgetTracker transactions={transactions} />
        )}

        {/* ── ANALYTICS PAGE ── */}
        {activePage === 'analytics' && (
          <>
            <div style={styles.pageHeader}>
              <div>
                <h1 style={styles.pageTitle}>📈 Analytics</h1>
                <p style={styles.pageSubtitle}>Deep dive into your spending patterns</p>
              </div>
            </div>

            <SummaryCards totals={totals} transactionCount={transactionCount} />
            <Charts transactions={transactions} />

            {/* Top Spending Categories */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>🏆 Top Spending Categories</h3>
              {(() => {
                const catTotals = {};
                transactions.filter(t => t.type === 'expense').forEach(t => {
                  catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
                });
                const sorted = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).slice(0, 6);
                const max = sorted[0]?.[1] || 1;
                const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
                return sorted.map(([cat, amt]) => (
                  <div key={cat} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{cat}</span>
                      <span style={{ color: 'var(--expense)', fontWeight: 700 }}>{fmt(amt)}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ background: 'var(--expense)', width: `${(amt/max)*100}%` }} />
                    </div>
                  </div>
                ));
              })()}
            </div>
          </>
        )}
      </main>

      <button className="fab" onClick={openAdd} title="Add Transaction">+</button>

      {modalOpen && (
        <TransactionModal onClose={() => setModalOpen(false)} onSave={handleSave} editData={editData} />
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)' },
  main: { maxWidth: 1200, margin: '0 auto', padding: '28px 20px', display: 'flex', flexDirection: 'column', gap: 22 },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 },
  pageTitle: { fontSize: 26, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.5px' },
  pageSubtitle: { fontSize: 14, color: 'var(--text2)', marginTop: 4 },
  addBtn: { padding: '11px 22px', fontSize: 14 },
  sectionHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: 700 },
  loading: { textAlign: 'center', padding: 40, color: 'var(--text2)', fontSize: 16 },
};
