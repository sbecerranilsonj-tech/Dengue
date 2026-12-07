export const reportTypes = ["consulta", "reporte_criadero"] as const;
export type ReportInput = { name: string; type: typeof reportTypes[number]; detail: string };

export function parseReport(input: FormData): ReportInput {
  const name = String(input.get("name") ?? "").trim();
  const type = input.get("type");
  const detail = String(input.get("detail") ?? "").trim();
  if (name.length < 2 || name.length > 120) throw new Error("Escribe un nombre de 2 a 120 caracteres.");
  if (type !== "consulta" && type !== "reporte_criadero") throw new Error("Selecciona un tipo de registro válido.");
  if (detail.length < 10 || detail.length > 2000) throw new Error("Escribe un detalle de 10 a 2000 caracteres.");
  return { name, type, detail };
}
