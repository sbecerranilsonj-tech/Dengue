import Link from "next/link";
import { TriageForm } from "@/components/triage-form";
import "./triage.css";

export default function Page() {
  return <main><div className="breadcrumb"><div className="container"><Link href="/consejos">Volver</Link><span><Link href="/">Inicio</Link> / Test Semáforo</span><a href="tel:113">113 Salud (24h gratuito)</a></div></div><div className="container triage-page"><div className="triage-heading"><div><span className="eyebrow">Triaje Orientativo en Línea</span><h1>Test Semáforo de dengue</h1></div><Link className="button secondary" href="/monitoreo">Ver historial de atenciones</Link></div><TriageForm /></div></main>;
}
