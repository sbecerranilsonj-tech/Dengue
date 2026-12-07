import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

mkdirSync("data", { recursive: true });
const db = new DatabaseSync("data/infodengue.sqlite");
db.exec(`
CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 2 AND 120),
  type TEXT NOT NULL CHECK (type IN ('consulta', 'reporte_criadero')),
  detail TEXT NOT NULL CHECK (length(detail) BETWEEN 10 AND 2000),
  status TEXT NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'revisado')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS evaluations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 2 AND 120),
  zone TEXT NOT NULL CHECK (zone IN ('si', 'no')),
  phase TEXT NOT NULL CHECK (phase IN ('febril', 'critica', 'recuperacion', 'desconocida')),
  symptoms TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('preventivo', 'verde', 'amarillo', 'rojo')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);
db.close();
console.log("Tablas locales preparadas.");
