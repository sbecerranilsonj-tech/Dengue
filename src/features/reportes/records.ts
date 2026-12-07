import { localDb } from "@/lib/local-db";
import type { ReportInput } from "./validation";

export type ReportRecord = ReportInput & { id: number; status: "pendiente" | "revisado"; created_at: string };

export function listReports(status?: "pendiente" | "revisado"): ReportRecord[] {
  const db = localDb();
  return (status
    ? db.prepare("SELECT * FROM reports WHERE status = ? ORDER BY id DESC LIMIT 100").all(status)
    : db.prepare("SELECT * FROM reports ORDER BY id DESC LIMIT 100").all()) as ReportRecord[];
}

export function createReport(report: ReportInput) {
  return localDb().prepare("INSERT INTO reports (name, type, detail) VALUES (?, ?, ?)").run(report.name, report.type, report.detail).lastInsertRowid;
}

export function setReportStatus(id: number, status: "pendiente" | "revisado") {
  return localDb().prepare("UPDATE reports SET status = ? WHERE id = ?").run(status, id).changes;
}
