import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

let instance: Database.Database | undefined;
export function localDb() {
  if (!instance) {
    const directory = join(process.cwd(), "data");
    mkdirSync(directory, { recursive: true });
    instance = new Database(join(directory, "infodengue.sqlite"));
    instance.pragma("journal_mode = WAL");
    instance.pragma("foreign_keys = ON");
  }
  return instance;
}
