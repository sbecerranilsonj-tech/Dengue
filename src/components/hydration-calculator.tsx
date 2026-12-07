"use client";

import { useState } from "react";
import { hydrationForWeight } from "@/lib/hydration";

export function HydrationCalculator() {
  const [weight, setWeight] = useState("");
  const [taken, setTaken] = useState(0);
  const valid = /^\d+(?:[.,]\d{1,2})?$/.test(weight);
  const estimate = valid ? hydrationForWeight(Number(weight.replace(",", "."))) : null;
  const invalid = weight !== "" && !estimate;
  function changeWeight(value: string) { setWeight(value); setTaken(0); }
  return <section className="hydration-calculator" aria-label="Hidratación oral según peso">
    <h2>Hidratación oral según peso</h2>
    <p>Bebe líquidos a sorbos frecuentes durante todo el día. Esta referencia basal no reemplaza las indicaciones médicas.</p>
    <label htmlFor="peso-paciente">Peso corporal del paciente (kg)</label>
    <input id="peso-paciente" inputMode="decimal" value={weight} onChange={event => changeWeight(event.target.value)} placeholder="Ingresa el peso en kg" aria-invalid={invalid} aria-describedby={invalid ? "peso-error" : undefined} />
    {invalid && <p id="peso-error" role="alert">Ingresa un peso de 1 a 200 kg. Puedes usar coma o punto decimal.</p>}
    <div className="button-row hydration-presets"><button className="button secondary" type="button" onClick={() => changeWeight("15")}>Niño 15 kg</button><button className="button secondary" type="button" onClick={() => changeWeight("70")}>Adulto 70 kg</button></div>
    {estimate && <div className="hydration-result" aria-live="polite">
      <strong>Referencia diaria estimada (fórmula Holliday-Segar / Grupo A)</strong>
      <p><b>{estimate.ml} mL/día (basal)</b> · Aproximadamente {estimate.glasses} vasos de 250 mL al día.</p>
      <p>Registro de vasos tomados hoy (250 mL c/u): <strong>{taken} / {estimate.glasses} vasos ({taken * 250} mL)</strong></p>
      <div className="button-row"><button className="button primary" type="button" disabled={taken >= estimate.glasses} onClick={() => setTaken(count => count + 1)}>+ Agregar vaso</button><button className="button secondary" type="button" onClick={() => setTaken(0)}>Reiniciar</button></div>
    </div>}
  </section>;
}
