import { useEffect, useState } from 'react';
import { CATEGORIES } from '../api.js';

const today = () => new Date().toISOString().slice(0, 10);
const empty = { title: '', amount: '', category: 'Food', date: today(), note: '' };

export default function ExpenseForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(editing ? { ...editing, date: editing.date.slice(0, 10), note: editing.note || '' } : empty);
  }, [editing]);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit({ ...form, amount: Number(form.amount) });
    if (ok && !editing) setForm({ ...empty, date: today() });
  };

  return (
    <form className="panel form" onSubmit={submit}>
      <h2>{editing ? 'Edit expense' : 'Add expense'}</h2>
      <label>Title<input name="title" value={form.title} onChange={set} maxLength={100} required /></label>
      <div className="row">
        <label>Amount (₹)<input name="amount" type="number" step="0.01" min="0.01" value={form.amount} onChange={set} required /></label>
        <label>Date<input name="date" type="date" value={form.date} onChange={set} required /></label>
      </div>
      <label>Category
        <select name="category" value={form.category} onChange={set}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Note<input name="note" value={form.note} onChange={set} maxLength={300} /></label>
      <div className="row">
        <button type="submit" className="primary">{editing ? 'Save changes' : 'Add expense'}</button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
