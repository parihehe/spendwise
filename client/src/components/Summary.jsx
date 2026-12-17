const fmt = (n) => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

export default function Summary({ summary }) {
  if (!summary) return null;
  return (
    <section className="panel">
      <h2>Total spent</h2>
      <p className="total">{fmt(summary.total)}</p>
      {summary.byCategory.map((c) => (
        <div key={c.category} className="bar-row">
          <span>{c.category} ({c.count})</span>
          <div className="bar"><div style={{ width: `${summary.total ? (c.total / summary.total) * 100 : 0}%` }} /></div>
          <span>{fmt(c.total)}</span>
        </div>
      ))}
    </section>
  );
}
