export default function SearchFilter({ search, setSearch, filter, setFilter, category, setCategory, dateFrom, setDateFrom, dateTo, setDateTo, onExport }) {
  const categories = ['All', 'Food', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Salary', 'Freelance', 'Investment', 'Other'];

  const clearFilters = () => {
    setSearch(''); setFilter('All'); setCategory('All');
    setDateFrom(''); setDateTo('');
  };

  return (
    <div className="card" style={styles.wrapper}>
      <div style={styles.row1}>
        <div style={styles.searchBox}>
          <span>🔍</span>
          <input
            style={styles.searchInput}
            placeholder="Search by title..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button style={styles.clearBtn} onClick={() => setSearch('')}>✕</button>}
        </div>

        <div style={styles.typeGroup}>
          {['All', 'income', 'expense'].map(f => (
            <button
              key={f}
              className={`tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'All' ? '🔀 All' : f === 'income' ? '📈 Income' : '📉 Expense'}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.row2}>
        <select className="input" style={styles.select} value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>

        <div style={styles.dateGroup}>
          <input className="input" style={styles.dateInput} type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} title="From date" />
          <span style={{ color: 'var(--text2)', fontSize: 13, fontWeight: 600 }}>→</span>
          <input className="input" style={styles.dateInput} type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} title="To date" />
        </div>

        <div style={styles.actions}>
          <button className="btn btn-ghost" style={{ padding: '8px 14px', fontSize: 13 }} onClick={clearFilters}>🔄 Clear</button>
          <button className="btn btn-success" style={{ padding: '8px 14px', fontSize: 13 }} onClick={onExport}>⬇️ Export CSV</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 },
  row1: { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' },
  row2: { display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' },
  searchBox: {
    flex: 1, minWidth: 180, display: 'flex', alignItems: 'center', gap: 8,
    background: 'var(--surface2)', borderRadius: 8, padding: '0 12px',
    border: '1.5px solid var(--border)', transition: 'border-color 0.2s',
  },
  searchInput: { flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '10px 0', fontSize: 14, color: 'var(--text)' },
  clearBtn: { background: 'none', border: 'none', color: 'var(--text2)', fontSize: 14, cursor: 'pointer', padding: '2px 4px' },
  typeGroup: { display: 'flex', gap: 4, background: 'var(--surface2)', padding: 4, borderRadius: 10, border: '1px solid var(--border)' },
  select: { width: 'auto', minWidth: 140, padding: '9px 12px', fontSize: 13 },
  dateGroup: { display: 'flex', alignItems: 'center', gap: 8 },
  dateInput: { width: 140, padding: '9px 12px', fontSize: 13 },
  actions: { display: 'flex', gap: 8, marginLeft: 'auto' },
};
