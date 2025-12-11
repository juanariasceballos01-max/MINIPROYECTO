export function totals(rows) {
  const total = rows.reduce((acc, r) => acc + r.monto, 0);
  const avg = rows.length > 0 ? total / rows.length : 0;
  return { total, avg };
}

export function byCategory(rows) {
  const map = {};

  rows.forEach(r => {
    if (!map[r.categoria]) map[r.categoria] = 0;
    map[r.categoria] += r.monto;
  });

  return Object.entries(map)
    .map(([categoria, total]) => ({ categoria, total }))
    .sort((a, b) => b.total - a.total);
}
