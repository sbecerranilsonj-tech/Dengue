"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/public-pages";

type Result = { title: string; description: string; href: string };

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  useEffect(() => {
    const value = query.trim().toLowerCase();
    if (!value) { setResults([]); return; }
    const terms: Result[] = [
      ...navigation.map(item => ({ title: item.title, description: "Página informativa", href: item.href })),
      { title: "Test Semáforo", description: "Autoevaluación", href: "/evaluacion" },
      { title: "Signos de Alarma (Alerta de Emergencia)", description: "Atención inmediata", href: "/signos-alarma" },
      { title: "Hidratación y prevención", description: "Cuidados en casa", href: "/prevencion" },
      { title: "Panel de Monitoreo Comunitario", description: "Acceso del personal de salud", href: "/acceso-monitoreo" }
    ];
    setResults(terms.filter(item => `${item.title} ${item.description}`.toLowerCase().includes(value)).slice(0, 6));
  }, [query]);

  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/"><span className="brand-icon" aria-hidden="true">✚</span><span><small>Centro de Salud Pimentel</small><strong>InfoDengue</strong></span></Link>
    <nav aria-label="Navegación principal" className="desktop-nav">{navigation.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}</nav>
    <div className="header-actions">
      <div className="search-box">
        <label className="sr-only" htmlFor="site-search">Buscar en InfoDengue</label>
        <input id="site-search" type="search" placeholder="Buscar" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} />
        {query && <div className="search-results-panel" role="region" aria-label="Resultados de búsqueda">
          {results.length ? results.map(item => <Link className="search-result-item" key={item.href + item.title} href={item.href} onClick={() => { setQuery(""); setResults([]); }}><strong>{item.title}</strong><small>{item.description} · Ir a la página →</small></Link>) : <p>No hay resultados para «{query}».</p>}
        </div>}
      </div>
      <Link className="nav-test" href="/evaluacion">Semáforo</Link>
      <Link className="monitor-icon" href="/acceso-monitoreo" aria-label="Panel de Monitoreo Comunitario">▥</Link>
    </div>
    <details className="mobile-nav"><summary>Menú</summary><nav aria-label="Navegación móvil">{navigation.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}</nav></details>
  </div></header>;
}
