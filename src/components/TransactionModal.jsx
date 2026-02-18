import { useState, useEffect } from 'react';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Salary', 'Freelance', 'Investment', 'Other'];
const CATEGORY_ICONS = { Food:'🍔', Transport:'🚗', Shopping:'🛍️', Entertainment:'🎬', Health:'🏥', Salary:'💼', Freelance:'💻', Investment:'📊', Other:'📦' };

export default function TransactionModal({ onClose, onSave, editData }) {
  const [form, setForm] = useState({
    title: '', amount: '', type: 'expense', category: 'Other',
    date: new Date().toISOString().split('T')[0], note: '', paymentMethod: 'Cash',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) setForm({ ...editData, amount: String(editData.amount) });
  }, [editData]);

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Date is required';
    return errs;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({ ...form, amount: parseFloat(form.amount) });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={styles.header}>
          <h2 style={styles.title}>{editData ? '✏️ Edit Transaction' : '➕ New Transaction'}</h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Type Toggle */}
          <div style={styles.typeWrap}>
            {['income', 'expense'].map(t => (
              <button key={t} type="button"
                style={{
                  ...styles.typeBtn, flex: 1,
                  background: form.type === t ? (t === 'income' ? 'var(--income)' : 'var(--expense)') : 'var(--surface2)',
                  color: form.type === t ? 'white' : 'var(--text2)',
                  transform: form.type === t ? 'scale(1.02)' : 'scale(1)',
                }}
                onClick={() => setForm(f => ({ ...f, type: t }))}>
                {t === 'income' ? '📈 Income' : '📉 Expense'}
              </button>
            ))}
          </div>

          {/* Title */}
          <div style={styles.field}>
            <label style={styles.label}>Transaction Title *</label>
            <input className="input" name="title" placeholder="e.g. Monthly Salary, Grocery Shopping" value={form.title} onChange={handleChange} />
            {errors.title && <span style={styles.error}>{errors.title}</span>}
          </div>

          {/* Amount + Date */}
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Amount (₹) *</label>
              <input className="input" name="amount" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={handleChange} />
              {errors.amount && <span style={styles.error}>{errors.amount}</span>}
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Date *</label>
              <input className="input" name="date" type="date" value={form.date} onChange={handleChange} />
              {errors.date && <span style={styles.error}>{errors.date}</span>}
            </div>
          </div>

          {/* Category */}
          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <div style={styles.catGrid}>
              {CATEGORIES.map(c => (
                <button key={c} type="button"
                  style={{
                    ...styles.catBtn,
                    background: form.category === c ? 'var(--primary-light)' : 'var(--surface2)',
                    border: `1.5px solid ${form.category === c ? 'var(--primary)' : 'var(--border)'}`,
                    color: form.category === c ? 'var(--primary)' : 'var(--text2)',
                  }}
                  onClick={() => setForm(f => ({ ...f, category: c }))}>
                  {CATEGORY_ICONS[c]} {c}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div style={styles.field}>
            <label style={styles.label}>Payment Method</label>
            <select className="input" name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
              {['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Wallet'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>

          {/* Note */}
          <div style={styles.field}>
            <label style={styles.label}>Note (optional)</label>
            <input className="input" name="note" placeholder="Any additional details..." value={form.note} onChange={handleChange} />
          </div>

          <div style={styles.btnRow}>
            <button type="button" className="btn btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
              {editData ? '💾 Save Changes' : '✅ Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 20, fontWeight: 700 },
  closeBtn: { background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--text2)', padding: '4px 8px', borderRadius: 6 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  typeWrap: { display: 'flex', gap: 8, padding: 4, background: 'var(--surface2)', borderRadius: 10 },
  typeBtn: { padding: '11px 0', borderRadius: 8, border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.2s' },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--text2)' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 },
  catBtn: { padding: '8px 6px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.2s', textAlign: 'center' },
  error: { fontSize: 12, color: 'var(--expense)', marginTop: 2 },
  btnRow: { display: 'flex', gap: 10, marginTop: 8 },
};
