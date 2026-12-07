import Link from "next/link";
import { MonitorShell } from "@/components/monitor-shell";
import { evaluations, reports } from "@/lib/demo-records";
import { listReports } from "@/features/reportes/records";
import { requireMonitor } from "@/lib/require-monitor";
export default async function Page() {
  await requireMonitor();
  return <MonitorShell section="resumen"><main className="monitor-main"><h1>Monitoreo comunitario</h1><div className="monitor-grid"><article className="monitor-card"><h2>Evaluaciones</h2><strong className="count">{evaluations.length}</strong><p>Ejemplos ficticios; las evaluaciones clínicas están deshabilitadas.</p><div className="level-counts">{["rojo", "amarillo", "verde", "preventivo"].map(level => <span key={level}>{level} <b>{evaluations.filter(row => row.level === level).length}</b></span>)}</div><Link className="button primary" href="/monitoreo/evaluaciones">Abrir evaluaciones</Link></article><article className="monitor-card"><h2>Reportes y consultas</h2><strong className="count">{listReports().length}</strong><p>Consultas guardadas en este equipo para revisión.</p><Link className="button primary" href="/monitoreo/reportes">Abrir reportes</Link></article></div></main></MonitorShell>;
}
