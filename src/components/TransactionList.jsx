import { useState } from 'react';
import { format } from 'date-fns';

const CATEGORY_ICONS = {
  Food: '🍔', Transport: '🚗', Shopping: '🛍️', Entertainment: '🎬',
  Health: '🏥', Salary: '💼', Freelance: '💻', Investment: '📊', Other: '📦',
};

const PAGE_SIZE = 8;

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  const sorted = [...transactions].sort((a, b) => {
    let av = a[sortBy], bv = b[sortBy];
    if (sortBy === 'date') { av = new Date(av); bv = new Date(bv); }
    if (sortBy === 'amount') { av = Number(av); bv = Number(bv); }
    return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  const SortIcon = ({ col }) => sortBy === col ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕';

  if (transactions.length === 0) {
    return (
      <div className="card" style={styles.empty}>
        <div style={{ fontSize: 56 }}>💸</div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>No transactions found</div>
        <div style={{ color: 'var(--text2)', fontSize: 14 }}>Click the ＋ button below to add your first one</div>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      {/* Table Header */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={styles.tableHeader}>
          <div style={{ ...styles.col, flex: 2.5 }}>
            <button style={styles.sortBtn} onClick={() => toggleSort('title')}>Title<SortIcon col="title" /></button>
          </div>
          <div style={styles.col}>
            <button style={styles.sortBtn} onClick={() => toggleSort('amount')}>Amount<SortIcon col="amount" /></button>
          </div>
          <div style={styles.col}>Category</div>
          <div style={styles.col}>Type</div>
          <div style={styles.col}>
            <button style={styles.sortBtn} onClick={() => toggleSort('date')}>Date<SortIcon col="date" /></button>
          </div>
          <div style={{ ...styles.col, textAlign: 'right' }}>Actions</div>
        </div>

        {paginated.map((tx, i) => (
          <div key={tx.id} style={{ ...styles.row, background: i % 2 === 0 ? 'transparent' : 'var(--surface2)' }}>
            <div style={{ ...styles.col, flex: 2.5 }}>
              <div style={styles.catIcon}>{CATEGORY_ICONS[tx.category] || '📦'}</div>
              <div>
                <div style={styles.txTitle}>{tx.title}</div>
                {tx.note && <div style={styles.txNote}>{tx.note}</div>}
              </div>
            </div>
            <div style={styles.col}>
              <span style={{ color: tx.type === 'income' ? 'var(--income)' : 'var(--expense)', fontWeight: 700, fontSize: 15 }}>
                {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
              </span>
            </div>
            <div style={styles.col}>
              <span style={styles.catBadge}>{tx.category}</span>
            </div>
            <div style={styles.col}>
              <span className={`badge badge-${tx.type}`}>{tx.type}</span>
            </div>
            <div style={{ ...styles.col, color: 'var(--text2)', fontSize: 13 }}>
              {tx.date ? format(new Date(tx.date), 'dd MMM yyyy') : '—'}
            </div>
            <div style={{ ...styles.col, gap: 6, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" style={styles.actionBtn} onClick={() => onEdit(tx)}>✏️</button>
              <button className="btn btn-danger" style={styles.actionBtn} onClick={() => onDelete(tx.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          <span style={{ fontSize: 13, color: 'var(--text2)' }}>
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} of {sorted.length}
          </span>
          <div style={styles.pageButtons}>
            <button className="btn btn-ghost" style={styles.pageBtn} onClick={() => setPage(1)} disabled={page === 1}>«</button>
            <button className="btn btn-ghost" style={styles.pageBtn} onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} className="btn" style={{
                ...styles.pageBtn,
                background: p === page ? 'var(--primary)' : 'transparent',
                color: p === page ? 'white' : 'var(--text2)',
                border: '1px solid var(--border)',
              }} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="btn btn-ghost" style={styles.pageBtn} onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>›</button>
            <button className="btn btn-ghost" style={styles.pageBtn} onClick={() => setPage(totalPages)} disabled={page === totalPages}>»</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', gap: 12 },
  tableHeader: {
    display: 'flex', alignItems: 'center', padding: '12px 20px',
    borderBottom: '2px solid var(--border)', background: 'var(--surface2)',
    borderRadius: 'var(--radius) var(--radius) 0 0',
  },
  row: { display: 'flex', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid var(--border)', transition: 'background 0.15s' },
  col: { flex: 1, display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 },
  sortBtn: { background: 'none', border: 'none', color: 'var(--text2)', fontWeight: 700, fontSize: 13, cursor: 'pointer', padding: 0, letterSpacing: '0.3px' },
  catIcon: { width: 36, height: 36, borderRadius: 10, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 },
  txTitle: { fontWeight: 600, fontSize: 14, color: 'var(--text)' },
  txNote: { fontSize: 12, color: 'var(--text2)', marginTop: 2 },
  catBadge: { fontSize: 12, color: 'var(--text2)', background: 'var(--surface2)', padding: '3px 9px', borderRadius: 20, border: '1px solid var(--border)' },
  actionBtn: { padding: '5px 9px', fontSize: 13 },
  empty: { padding: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' },
  pagination: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 },
  pageButtons: { display: 'flex', gap: 4 },
  pageBtn: { padding: '6px 10px', fontSize: 13, minWidth: 34 },
};
