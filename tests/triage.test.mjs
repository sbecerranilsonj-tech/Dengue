import assert from "node:assert/strict";
import test from "node:test";
import { evaluateTriage } from "../src/lib/triage.ts";

const result = (zona, fase = "desconocida", sintomas = []) => evaluateTriage({ zona, fase, sintomas });
test("published fallback prioritizes severe signs above all other inputs", () => {
  assert.equal(result("no", "critica", ["sangrado", "dolor_abdominal"]).nivel, "rojo");
  assert.equal(result("no", "desconocida", ["hinchazon"]).grupo, "Grupo C");
});
test("published fallback recognizes warning signs and symptomatic critical phase", () => {
  assert.equal(result("no", "febril", ["dolor_abdominal"]).nivel, "amarillo");
  assert.equal(result("no", "febril", ["nauseas_vomitos"]).nivel, "amarillo");
  assert.equal(result("no", "critica", ["fiebre"]).nivel, "amarillo");
  assert.equal(result("no", "critica").nivel, "preventivo");
});
test("published fallback distinguishes symptomatic and exposure-only green", () => {
  assert.equal(result("no", "febril", ["fiebre"]).titulo, "Dengue sin signos de alarma (Caso sospechoso)");
  assert.equal(result("si").titulo, "Zona de riesgo - Vigilancia sin signos de alarma");
  assert.equal(result("no").nivel, "preventivo");
});
