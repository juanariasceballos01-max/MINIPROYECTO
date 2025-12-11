export function normalize(rows = []) {
  if (!Array.isArray(rows)) {
    throw new Error("El dataset debe ser un arreglo.");
  }

  return rows.map((r, index) => {
    const categoria = (r.categoria || "sin-categoria")
      .toString()
      .trim()
      .toLowerCase();

    const monto = Number(r.monto);
    if (Number.isNaN(monto) || monto < 0) {
      throw new Error(`Monto inválido en el registro #${index + 1}`);
    }

    return { categoria, monto };
  });
}
