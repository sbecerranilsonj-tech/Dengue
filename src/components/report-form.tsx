"use client";

import { useActionState } from "react";
import { sendReport, type ReportFormState } from "@/features/reportes/actions";

const initial: ReportFormState = { error: "", success: "" };
export function ReportForm() {
  const [state, action, pending] = useActionState(sendReport, initial);
  return <form action={action} aria-label="Consulta comunitaria"><label htmlFor="report-name">Tus nombres</label><input id="report-name" name="name" required minLength={2} maxLength={120} autoComplete="name" /><label htmlFor="report-type">Tipo de registro</label><select id="report-type" name="type" required defaultValue=""><option value="" disabled>Selecciona una opción</option><option value="consulta">Consulta orientativa sobre dengue</option><option value="reporte_criadero">Reporte de posible criadero</option></select><label htmlFor="report-detail">Detalle</label><textarea id="report-detail" name="detail" required minLength={10} maxLength={2000} rows={5} />{state.error && <p role="alert" className="notice">{state.error}</p>}{state.success && <p role="status" className="notice">{state.success}</p>}<button className="button primary" type="submit" disabled={pending}>{pending ? "Enviando…" : "Enviar al Centro de Salud"}</button></form>;
}
