import Link from "next/link";
import { navigation } from "@/lib/public-pages";

export function SiteHeader() {
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/"><span className="brand-icon" aria-hidden="true">✳</span><span><small>Centro de Salud Pimentel</small><strong>InfoDengue</strong></span></Link>
    <nav aria-label="Navegación principal" className="desktop-nav">{navigation.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}</nav>
    <div className="header-actions"><Link className="nav-test" href="/evaluacion">Semáforo</Link><Link className="monitor-icon" href="/acceso-monitoreo" aria-label="Panel de Monitoreo Comunitario">▥</Link></div>
    <details className="mobile-nav"><summary>Menú</summary><nav aria-label="Navegación móvil">{navigation.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}</nav></details>
  </div></header>;
}
