const fmt = (n) => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (!expenses.length) return <p className="empty">No expenses yet. Add your first one using the form.</p>;
  return (
    <ul className="list">
      {expenses.map((e) => (
        <li key={e._id}>
          <div>
            <strong>{e.title}</strong>
            <span className="meta">{e.category} · {new Date(e.date).toLocaleDateString('en-IN')}</span>
            {e.note && <span className="meta">{e.note}</span>}
          </div>
          <div className="right">
            <span className="amount">{fmt(e.amount)}</span>
            <button onClick={() => onEdit(e)}>Edit</button>
            <button className="danger" onClick={() => onDelete(e._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
