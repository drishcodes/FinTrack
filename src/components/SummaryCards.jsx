export default function SummaryCards({ totals, transactionCount }) {
  const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
  const savingsRate = totals.income > 0 ? Math.round(((totals.income - totals.expense) / totals.income) * 100) : 0;

  const cards = [
    {
      label: 'Total Balance', value: fmt(totals.balance), icon: '🏦',
      color: 'var(--primary)', bg: 'var(--primary-light)',
      sub: `${savingsRate}% savings rate`, trend: totals.balance >= 0 ? '↑' : '↓',
    },
    {
      label: 'Total Income', value: fmt(totals.income), icon: '📈',
      color: 'var(--income)', bg: 'var(--income-light)',
      sub: `${transactionCount.income} transactions`, trend: '↑',
    },
    {
      label: 'Total Expenses', value: fmt(totals.expense), icon: '📉',
      color: 'var(--expense)', bg: 'var(--expense-light)',
      sub: `${transactionCount.expense} transactions`, trend: '↓',
    },
    {
      label: 'Net Savings', value: fmt(Math.max(totals.income - totals.expense, 0)), icon: '💎',
      color: 'var(--warning)', bg: 'var(--warning-light)',
      sub: `${transactionCount.total} total records`, trend: '→',
    },
  ];

  return (
    <div style={styles.grid}>
      {cards.map((c) => (
        <div key={c.label} className="card" style={styles.card}>
          <div style={styles.top}>
            <div style={{ ...styles.iconBox, background: c.bg }}>{c.icon}</div>
            <span style={{ ...styles.trend, color: c.color }}>{c.trend}</span>
          </div>
          <div style={styles.label}>{c.label}</div>
          <div style={{ ...styles.value, color: c.color }}>{c.value}</div>
          <div style={styles.sub}>{c.sub}</div>
          <div className="progress-bar" style={{ marginTop: 8 }}>
            <div className="progress-fill" style={{
              background: c.color,
              width: `${Math.min(Math.abs((totals.income > 0 ? (c.label === 'Total Income' ? 100 : (c.label === 'Total Expenses' ? (totals.expense/totals.income)*100 : savingsRate)) : 0)), 100)}%`
            }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 },
  card: { padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 6 },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  iconBox: { width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 },
  trend: { fontSize: 20, fontWeight: 700 },
  label: { fontSize: 12, color: 'var(--text2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
  value: { fontSize: 24, fontWeight: 800, letterSpacing: '-0.5px' },
  sub: { fontSize: 12, color: 'var(--text2)' },
};
