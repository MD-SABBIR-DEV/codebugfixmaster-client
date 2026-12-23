export default function BarList({ title, items = [] }) {
  const rows = items.filter((i) => i._id);
  const max = Math.max(1, ...rows.map((i) => i.count));
  return (
    <section className="rounded-2xl bg-card p-5">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {rows.length === 0 && <p className="opacity-60">এখনো কোনো data নেই।</p>}
      {rows.map((i) => (
        <div key={i._id} className="mb-3">
          <div className="flex justify-between">
            <span>{i._id}</span>
            <span>{i.count}</span>
          </div>
          <div
            className="h-2 rounded bg-mint"
            style={{ width: `${(i.count / max) * 100}%` }}
          />
        </div>
      ))}
    </section>
  );
}
