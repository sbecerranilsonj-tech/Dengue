import assert from "node:assert/strict";
import test from "node:test";
import { parseReport } from "../src/features/reportes/validation.ts";

test("accepts valid neighborhood report", () => {
  const data = new FormData();
  data.set("name", " Vecina de prueba ");
  data.set("type", "consulta");
  data.set("detail", "Quiero consultar sobre criaderos.");
  const result = parseReport(data);
  assert.deepEqual(result, { name: "Vecina de prueba", type: "consulta", detail: "Quiero consultar sobre criaderos." });
});
test("rejects invalid type, blank name and short detail", () => {
  const form = (name, type, detail) => {
    const data = new FormData();
    data.set("name", name);
    data.set("type", type);
    data.set("detail", detail);
    return data;
  };
  assert.throws(() => parseReport(form(" ", "consulta", "texto suficientemente largo")));
  assert.throws(() => parseReport(form("Vecina", "administrador", "texto suficientemente largo")));
  assert.throws(() => parseReport(form("Vecina", "consulta", "corto")));
});
