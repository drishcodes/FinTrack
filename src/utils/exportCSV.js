export function exportToCSV(transactions) {
  if (!transactions.length) return;
  const headers = ['Title', 'Amount', 'Type', 'Category', 'Payment Method', 'Date', 'Note'];
  const rows = transactions.map(t => [
    `"${t.title || ''}"`, t.amount, t.type, t.category,
    t.paymentMethod || 'Cash', t.date || '', `"${t.note || ''}"`,
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fintrack-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
