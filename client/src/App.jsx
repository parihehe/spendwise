import { useCallback, useEffect, useState } from 'react';
import * as api from './api.js';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import Summary from './components/Summary.jsx';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [filter, setFilter] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [list, sum] = await Promise.all([api.getExpenses(filter), api.getSummary()]);
      setExpenses(list);
      setSummary(sum);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    try {
      if (editing) await api.updateExpense(editing._id, data);
      else await api.createExpense(data);
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.deleteExpense(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main>
      <header>
        <h1>Spendwise</h1>
        <p>Track what you spend and see where it goes.</p>
      </header>
      {error && <div className="error" role="alert">{error}</div>}
      <div className="grid">
        <div>
          <ExpenseForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} />
          <Summary summary={summary} />
        </div>
        <section className="panel">
          <div className="row between">
            <h2>Expenses</h2>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by category">
              <option value="">All categories</option>
              {api.CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          {loading ? <p className="empty">Loading…</p> : <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={remove} />}
        </section>
      </div>
    </main>
  );
}
