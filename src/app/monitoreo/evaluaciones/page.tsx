import Link from "next/link";
import { MonitorShell } from "@/components/monitor-shell";
import { MonitorFormPreview } from "@/components/monitor-form-preview";
import { evaluations } from "@/lib/demo-records";
import { requireMonitor } from "@/lib/require-monitor";
const levels = ["Todos", "Rojo", "Amarillo", "Verde", "Preventivo"];
export default async function Page({ searchParams }: { searchParams: Promise<{ filtro?: string; nuevo?: string }> }) {
  await requireMonitor();
  const params = await searchParams;
  const filter = levels.find(label => label.toLowerCase() === params.filtro)?.toLowerCase() ?? "";
  const visible = filter ? evaluations.filter(row => row.level === filter) : evaluations;
  return <MonitorShell section="evaluaciones"><main className="monitor-main"><Link href="/monitoreo">← Volver al resumen</Link><div className="monitor-title"><h1>Evaluaciones</h1><Link className="button primary" href="/monitoreo/evaluaciones?nuevo=1">Nuevo registro</Link></div>{params.nuevo === "1" && <MonitorFormPreview kind="evaluaciones" />}<section className="monitor-card"><nav className="filter-nav" aria-label="Filtrar evaluaciones">{levels.map(label => <Link key={label} aria-current={filter === (label === "Todos" ? "" : label.toLowerCase()) ? "page" : undefined} href={label === "Todos" ? "/monitoreo/evaluaciones" : `/monitoreo/evaluaciones?filtro=${label.toLowerCase()}`}>{label}</Link>)}</nav><div className="table-scroll"><table><thead><tr>{["ID", "Nombres", "Nivel", "Grupo", "Fecha", "Detalle", "Acciones"].map(title => <th key={title}>{title}</th>)}</tr></thead><tbody>{visible.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td><span className={`level level-${row.level}`}>{row.level}</span></td><td>{row.group}</td><td>{row.date}</td><td><details><summary>Ver detalle</summary>{row.detail}</details></td><td><span className="disabled-actions">Editar · Eliminar (deshabilitado)</span></td></tr>)}</tbody></table></div>{visible.length === 0 && <p>No hay registros ficticios de este nivel.</p>}</section></main></MonitorShell>;
}
