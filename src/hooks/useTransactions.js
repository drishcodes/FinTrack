import { useState, useEffect } from 'react';
import { ref, onValue, push, update, remove } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';

export function useTransactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setTransactions([]); setLoading(false); return; }
    const txRef = ref(db, `users/${user.uid}/transactions`);
    const unsub = onValue(txRef, (snap) => {
      const data = snap.val();
      if (data) {
        const list = Object.entries(data).map(([id, val]) => ({ id, ...val }));
        list.sort((a, b) => new Date(b.date) - new Date(a.date));
        setTransactions(list);
      } else {
        setTransactions([]);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  const path = () => `users/${user.uid}/transactions`;

  const addTransaction = (tx) => push(ref(db, path()), { ...tx, createdAt: Date.now() });

  const editTransaction = (id, tx) => update(ref(db, `${path()}/${id}`), tx);

  const deleteTransaction = (id) => remove(ref(db, `${path()}/${id}`));

  const totals = transactions.reduce(
    (acc, tx) => {
      if (tx.type === 'income') acc.income += tx.amount;
      else acc.expense += tx.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );
  totals.balance = totals.income - totals.expense;

  return { transactions, loading, addTransaction, editTransaction, deleteTransaction, totals };
}
