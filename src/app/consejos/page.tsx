import Link from "next/link";
import { ReportForm } from "@/components/report-form";
export default function Page() {
  return <main><div className="breadcrumb"><div className="container"><Link href="/">Volver</Link><span><Link href="/">Inicio</Link> / Consejos</span><a href="tel:113">113 Salud (24h gratuito)</a></div></div><div className="container advice-layout"><section><span className="eyebrow">Orientación comunitaria</span><h1>Consejos Útiles</h1>{[
    ["Atención y Aislamiento", "Si presentas fiebre o síntomas compatibles, acude de inmediato al Centro de Salud de Pimentel para recibir evaluación médica."],
    ["Gratuidad", "La atención integral por enfermedades transmitidas por zancudos es completamente gratuita en los servicios de salud del Estado."],
    ["Línea de Orientación 113 Salud", "Si necesitas asesoría, marca gratis al 113 Salud desde cualquier teléfono, las 24 horas del día."]
  ].map(([title, body]) => <article className="tip" key={title}><h2>{title}</h2><p>{body}</p></article>)}</section><section className="report-card"><span className="eyebrow">Canal de atención comunitaria</span><h2>¿Tienes una duda o deseas reportar un criadero en Pimentel?</h2><p>Envía tu consulta o alerta vecinal al equipo de salud para seguimiento comunitario.</p><p className="notice">Versión local en desarrollo: los reportes se guardan solo en este equipo. No ingreses datos reales de pacientes.</p><ReportForm /></section></div></main>;
}
