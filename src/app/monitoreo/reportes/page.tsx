import Link from "next/link";
import { MonitorShell } from "@/components/monitor-shell";
import { listReports } from "@/features/reportes/records";
import { reviewReport } from "@/features/reportes/actions";
import { requireMonitor } from "@/lib/require-monitor";
const statuses = ["Todos", "Pendiente", "Revisado"];
export default async function Page({ searchParams }: { searchParams: Promise<{ filtro?: string; nuevo?: string }> }) {
  await requireMonitor();
  const params = await searchParams;
  const filter = statuses.find(label => label.toLowerCase() === params.filtro)?.toLowerCase() ?? "";
  const visible = listReports(filter === "pendiente" || filter === "revisado" ? filter : undefined);
  return <MonitorShell section="reportes"><main className="monitor-main"><Link href="/monitoreo">← Volver al resumen</Link><div className="monitor-title"><h1>Reportes y consultas</h1></div><section className="monitor-card"><nav className="filter-nav" aria-label="Filtrar reportes">{statuses.map(label => <Link key={label} aria-current={filter === (label === "Todos" ? "" : label.toLowerCase()) ? "page" : undefined} href={label === "Todos" ? "/monitoreo/reportes" : `/monitoreo/reportes?filtro=${label.toLowerCase()}`}>{label}</Link>)}</nav><div className="table-scroll"><table><thead><tr>{["ID", "Nombres", "Tipo", "Estado", "Fecha", "Detalle", "Acciones"].map(title => <th key={title}>{title}</th>)}</tr></thead><tbody>{visible.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.type === "consulta" ? "Consulta" : "Criadero"}</td><td><span className="level">{row.status}</span></td><td>{row.created_at}</td><td><details><summary>Ver detalle</summary>{row.detail}</details></td><td><form action={reviewReport}><input type="hidden" name="id" value={row.id} /><input type="hidden" name="status" value={row.status === "pendiente" ? "revisado" : "pendiente"} /><button type="submit" className="button secondary">{row.status === "pendiente" ? "Marcar revisado" : "Reabrir"}</button></form></td></tr>)}</tbody></table></div>{visible.length === 0 && <p>No hay reportes en este estado.</p>}</section></main></MonitorShell>;
}
