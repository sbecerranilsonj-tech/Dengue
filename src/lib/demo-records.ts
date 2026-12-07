// Datos exclusivamente ficticios para revisar la interfaz; nunca conectados al sitio original.
export const evaluations = [
  { id: "D-003", name: "Persona de prueba C", level: "rojo", group: "Grupo C", date: "06/12/2026", detail: "Ejemplo visual. No es una evaluación médica." },
  { id: "D-002", name: "Persona de prueba B", level: "amarillo", group: "Grupo B2", date: "05/12/2026", detail: "Ejemplo visual. No es una evaluación médica." },
  { id: "D-001", name: "Persona de prueba A", level: "verde", group: "Grupo A / B1", date: "04/12/2026", detail: "Ejemplo visual. No es una evaluación médica." }
] as const;

export const reports = [
  { id: "R-002", name: "Vecino de prueba B", type: "Criadero", status: "revisado", date: "06/12/2026", detail: "Texto ficticio para diseñar la tabla." },
  { id: "R-001", name: "Vecina de prueba A", type: "Consulta", status: "pendiente", date: "05/12/2026", detail: "Texto ficticio para diseñar la tabla." }
] as const;
