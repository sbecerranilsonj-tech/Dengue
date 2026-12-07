import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

const pages = ["/", "/que-es", "/signos-alarma", "/transmision", "/prevencion", "/consejos", "/evaluacion", "/acceso-monitoreo"];
test("all inventoried public routes have a page", () => {
  for (const path of pages) assert.ok(existsSync(`src/app${path === "/" ? "" : path}/page.tsx`), `missing ${path}`);
});
test("local triage does not submit identifiable answers to a server", () => {
  const evaluation = readFileSync("src/app/evaluacion/page.tsx", "utf8");
  const form = readFileSync("src/components/triage-form.tsx", "utf8");
  assert.match(evaluation, /TriageForm/);
  assert.match(form, /evaluateTriage/);
  assert.doesNotMatch(form, /fetch\(|sendReport|createEvaluation/);
});
