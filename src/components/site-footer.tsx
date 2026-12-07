import Link from "next/link";

export function SiteFooter() {
  return <><footer className="site-footer"><div className="container footer-grid"><div><strong>Centro de Salud Pimentel</strong><p>Av. Juan Velasco Alvarado N.° 109 - Pimentel</p><p>Línea gratuita 24h: <a href="tel:113">113 Salud</a></p><p>Establecimiento: (074) 453203</p></div><div><strong>¡Sin criaderos no hay zancudos!</strong><p>InfoDengue. Centro de Salud de Pimentel. Campaña de Prevención y Control del Dengue.</p><Link href="/acceso-monitoreo">Panel de Monitoreo Comunitario</Link></div></div></footer><div className="mobile-actions"><Link href="/evaluacion">Test Semáforo</Link><a href="tel:113">Llamar 113 Salud</a></div></>;
}
