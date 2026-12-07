import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = path => readFileSync(path, "utf8");
test("unverified clinical evaluation cannot submit", () => {
  for (const path of ["src/app/monitoreo/evaluaciones/page.tsx", "src/components/monitor-form-preview.tsx"]) {
    assert.doesNotMatch(source(path), /<form\b|<button[^>]*type=["']submit/);
  }
  assert.match(source("src/components/monitor-form-preview.tsx"), /disabled>Guardar/);
});
test("demo records are clearly fictitious", () => {
  const data = source("src/lib/demo-records.ts");
  assert.match(data, /Persona de prueba/);
  assert.doesNotMatch(data, /Renato|Erika|Linda|azucenalinda/);
});
test("all monitoring routes verify the server session", () => {
  for (const path of ["src/app/monitoreo/page.tsx", "src/app/monitoreo/evaluaciones/page.tsx", "src/app/monitoreo/reportes/page.tsx"]) {
    assert.match(source(path), /await requireMonitor\(\)/);
  }
  assert.match(source("src/features/reportes/actions.ts"), /auth\.api\.getSession/);
});
