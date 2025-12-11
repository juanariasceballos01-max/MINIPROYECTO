const money = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP"
});

export function renderReport({ total, avg, byCat, meta }) {
  const lines = [];

  lines.push("=== REPORTE DE VENTAS ===\n");

  lines.push(`Fecha de ejecución: ${meta.fecha}`);
  lines.push(`Registros procesados: ${meta.registros}\n`);

  lines.push("Totales:");
  lines.push(`  - Total general: ${money.format(total)}`);
  lines.push(`  - Promedio por registro: ${money.format(avg)}\n`);

  lines.push("Por categoría (desc):");
  byCat.forEach((c, i) => {
    lines.push(`  ${i + 1}) ${c.categoria}: ${money.format(c.total)}`);
  });

  return lines.join("\n");
}
