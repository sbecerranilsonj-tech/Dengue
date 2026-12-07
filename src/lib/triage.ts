// Reproducción de la clasificación de respaldo publicada en /assets/js/portal.js
// de infodengue.vercel.app; no equivale a verificar el algoritmo privado /api/evaluar.php.
export type TriageInput = { zona: "si" | "no"; fase: "febril" | "critica" | "recuperacion" | "desconocida"; sintomas: string[] };
export const symptoms = ["fiebre", "dolor_cabeza", "dolor_ocular", "dolor_abdominal", "nauseas_vomitos", "hinchazon", "sangrado"] as const;
export function evaluateTriage(input: TriageInput) {
  const s = new Set(input.sintomas);
  if (s.has("sangrado") || s.has("hinchazon")) return {
    nivel: "rojo", grupo: "Grupo C", titulo: "Dengue grave - Atención de urgencia inmediata",
    subtitulo: "Presentas signos de gravedad (sangrado y/o acumulación de líquidos/hinchazón).",
    recomendacion: "Acude DE INMEDIATO al servicio de emergencias o al Centro de Salud de Pimentel y llama ya al 113 Salud.",
  };
  if (s.has("dolor_abdominal") || s.has("nauseas_vomitos") || (input.fase === "critica" && s.size > 0)) return {
    nivel: "amarillo", grupo: "Grupo B2", titulo: "Dengue con signos de alarma",
    subtitulo: "Presentas señales de alarma (dolor abdominal, náuseas/vómitos o síntomas en fase crítica).",
    recomendacion: "Acude HOY MISMO sin demora al Centro de Salud de Pimentel para evaluación urgente e hidratación supervisada.",
  };
  if (s.size > 0 || input.zona === "si") return {
    nivel: "verde", grupo: "Grupo A / B1",
    titulo: s.size > 0 ? "Dengue sin signos de alarma (Caso sospechoso)" : "Zona de riesgo - Vigilancia sin signos de alarma",
    subtitulo: s.size > 0 ? "Presentas síntomas compatibles iniciales sin señales de alarma." : "Resides o visitaste zona con presencia del Aedes aegypti.",
    recomendacion: "Acude al Centro de Salud de Pimentel para evaluación gratuita. Hidrátate bien y evita la automedicación.",
  };
  return {
    nivel: "preventivo", grupo: "Sin sospecha activa", titulo: "Sin criterios de sospecha inmediata",
    subtitulo: "No reportaste exposición en áreas de transmisión ni síntomas.",
    recomendacion: "Mantén las medidas de prevención en casa y ante fiebre repentina llama al 113 Salud.",
  };
}
