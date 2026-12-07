"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { evaluateTriage, symptoms } from "@/lib/triage";

const labels: Record<(typeof symptoms)[number], string> = {
  fiebre: "Fiebre ≤ 7 días", dolor_cabeza: "Dolor de cabeza", dolor_ocular: "Dolor ocular",
  dolor_abdominal: "Dolor abdominal · Alarma", nauseas_vomitos: "Náuseas / Vómitos · Alarma",
  hinchazon: "Hinchazón · Grave", sangrado: "Sangrado · Grave",
};
type Result = ReturnType<typeof evaluateTriage>;
export function TriageForm() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const zona = data.get("zona");
    const fase = data.get("fase");
    const nombre = String(data.get("nombre") ?? "").trim();
    if (nombre.length < 2 || nombre.length > 100) { setError("Escribe tus nombres (2 a 100 caracteres)."); setResult(null); return; }
    if (zona !== "si" && zona !== "no") { setError("Responde si resides o visitaste un área de transmisión."); setResult(null); return; }
    const selected = data.getAll("sintomas").map(String).filter(value => symptoms.includes(value as typeof symptoms[number]));
    setError("");
    setResult(evaluateTriage({ zona, fase: fase === "febril" || fase === "critica" || fase === "recuperacion" ? fase : "desconocida", sintomas: selected }));
  }
  return <div className="triage-grid">
    <form className="triage-form" onSubmit={submit} onReset={() => { setResult(null); setError(""); }} autoComplete="off">
      <div className="triage-question"><label htmlFor="triage-name"><strong>Tus nombres</strong></label><input id="triage-name" name="nombre" minLength={2} maxLength={100} required /></div>
      <fieldset className="triage-question"><legend><b>1</b> ¿Reside o ha visitado áreas de transmisión de dengue o con infestación por el vector <em>Aedes aegypti</em>?</legend><div className="triage-options"><label><input type="radio" name="zona" value="si" required /> Sí, resido o visité zona de riesgo</label><label><input type="radio" name="zona" value="no" /> No</label></div></fieldset>
      <fieldset className="triage-question"><legend><b>2</b> ¿En qué fase del dengue se encuentra?</legend><div className="triage-options">{[["febril", "Febril (fiebre alta)"], ["critica", "Crítica (caída de fiebre)"], ["recuperacion", "Recuperación"], ["desconocida", "No estoy seguro"]].map(([value, label]) => <label key={value}><input type="radio" name="fase" value={value} /> {label}</label>)}</div></fieldset>
      <fieldset className="triage-question"><legend><b>3</b> ¿Tiene signos de alarma o síntomas? (Marca todos los que presentes)</legend><div className="triage-options">{symptoms.map(value => <label key={value}><input type="checkbox" name="sintomas" value={value} /> {labels[value]}</label>)}</div></fieldset>
      {error && <p role="alert" className="notice">{error}</p>}
      <div className="button-row"><button className="button primary" type="submit">Evaluar con el Semáforo</button><button className="button secondary" type="reset">Limpiar</button></div>
    </form>
    <section className={`triage-result ${result?.nivel ?? ""}`} aria-live="polite">
      <div className="triage-result-header"><div className="traffic" aria-label="Semáforo"><span className={result?.nivel === "rojo" ? "active" : ""} /><span className={result?.nivel === "amarillo" ? "active" : ""} /><span className={result?.nivel === "verde" ? "active" : ""} /></div><div><span className="eyebrow">{result ? `${result.nivel === "preventivo" ? "ORIENTACIÓN PREVENTIVA" : `SEMÁFORO ${result.nivel.toUpperCase()}`} · ${result.grupo}` : "ESPERANDO RESPUESTAS"}</span><h2>{result?.titulo ?? "Completa el cuestionario para ver tu semáforo"}</h2><p>{result?.subtitulo ?? "El sistema iluminará el semáforo según tus síntomas."}</p></div></div>
      <div className="triage-advice">{result ? <><strong>Qué debes hacer:</strong> {result.recomendacion}</> : "Marca tus respuestas en el formulario de la izquierda y presiona Evaluar con el Semáforo."}</div>
      {result && <div className="button-row">{result.nivel === "rojo" || result.nivel === "amarillo" ? <><a className="button primary" href="tel:113">Llamar 113 Salud ahora</a><Link className="button secondary" href="/signos-alarma">Ver signos de alarma</Link></> : <Link className="button secondary" href="/prevencion">Ver hidratación y prevención</Link>}</div>}
      <div className="triage-levels">{[["verde", "Sin signos de alarma"], ["amarillo", "Atención médica hoy mismo"], ["rojo", "Emergencia inmediata (113)"]].map(([level, text]) => <div className={result?.nivel === level ? `selected ${level}` : ""} key={level}><strong>Nivel {level}</strong><span>{text}</span></div>)}</div>
      <p className="triage-disclaimer">Herramienta educativa y orientativa; no reemplaza la evaluación presencial. Reproducción local de las reglas de respaldo públicas; no se envían ni guardan tus respuestas.</p>
    </section>
  </div>;
}
