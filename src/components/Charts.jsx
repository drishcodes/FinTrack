import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Legend, LineChart, Line, CartesianGrid, Area, AreaChart
} from 'recharts';
import { format } from 'date-fns';

const COLORS = ['#6c63ff','#10b981','#ef4444','#f59e0b','#3b82f6','#ec4899','#8b5cf6','#06b6d4','#84cc16'];
const fmt = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`;
const TT = ({ contentStyle, ...rest }) => (
  <Tooltip {...rest} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, ...contentStyle }} />
);

export default function Charts({ transactions }) {
  if (transactions.length === 0) return null;

  // Monthly bar
  const monthMap = {};
  transactions.forEach(t => {
    if (!t.date) return;
    const m = format(new Date(t.date), 'MMM yy');
    if (!monthMap[m]) monthMap[m] = { month: m, income: 0, expense: 0 };
    monthMap[m][t.type] += t.amount;
  });
  const barData = Object.values(monthMap).slice(-8);

  // Pie - expense by category
  const catMap = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount;
  });
  const pieData = Object.entries(catMap).map(([name, value]) => ({ name, value }));

  // Area - cumulative balance over time
  let running = 0;
  const areaData = [...transactions]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(t => {
      running += t.type === 'income' ? t.amount : -t.amount;
      return { date: t.date ? format(new Date(t.date), 'dd MMM') : '', balance: running };
    });

  // Payment method breakdown
  const payMap = {};
  transactions.forEach(t => { payMap[t.paymentMethod || 'Cash'] = (payMap[t.paymentMethod || 'Cash'] || 0) + 1; });
  const payData = Object.entries(payMap).map(([name, value]) => ({ name, value }));

  return (
    <div style={styles.grid}>
      {/* Monthly Bar */}
      <div className="card" style={styles.chartCard}>
        <div style={styles.chartHeader}>
          <h3 style={styles.chartTitle}>📊 Monthly Overview</h3>
          <span style={styles.chartSub}>Income vs Expense</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text2)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `₹${v >= 1000 ? (v/1000).toFixed(0)+'k' : v}`} tick={{ fill: 'var(--text2)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <TT formatter={fmt} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="income" fill="#10b981" radius={[6,6,0,0]} name="Income" />
            <Bar dataKey="expense" fill="#ef4444" radius={[6,6,0,0]} name="Expense" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Spending Pie */}
      {pieData.length > 0 && (
        <div className="card" style={styles.chartCard}>
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>🥧 Spending by Category</h3>
            <span style={styles.chartSub}>Expense breakdown</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={88} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <TT formatter={fmt} />
              <Legend formatter={v => <span style={{ fontSize: 12, color: 'var(--text2)' }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Balance Trend Area */}
      {areaData.length > 1 && (
        <div className="card" style={styles.chartCard}>
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>📈 Balance Trend</h3>
            <span style={styles.chartSub}>Cumulative balance over time</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={areaData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6c63ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6c63ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" tick={{ fill: 'var(--text2)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `₹${v >= 1000 ? (v/1000).toFixed(0)+'k' : v}`} tick={{ fill: 'var(--text2)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <TT formatter={fmt} />
              <Area type="monotone" dataKey="balance" stroke="#6c63ff" strokeWidth={2} fill="url(#balanceGrad)" name="Balance" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Payment Method */}
      {payData.length > 0 && (
        <div className="card" style={styles.chartCard}>
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>💳 Payment Methods</h3>
            <span style={styles.chartSub}>Transactions by method</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={payData} cx="50%" cy="50%" outerRadius={88} paddingAngle={3} dataKey="value">
                {payData.map((_, i) => <Cell key={i} fill={COLORS[(i + 3) % COLORS.length]} />)}
              </Pie>
              <TT />
              <Legend formatter={v => <span style={{ fontSize: 12, color: 'var(--text2)' }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 },
  chartCard: { padding: '20px 22px' },
  chartHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  chartTitle: { fontSize: 15, fontWeight: 700, color: 'var(--text)' },
  chartSub: { fontSize: 12, color: 'var(--text2)' },
};
