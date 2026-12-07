"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation, searchIndex } from "@/lib/public-pages";

type Result = { title: string; description: string; href: string };

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  useEffect(() => {
    const value = query.trim().toLowerCase();
    if (!value) { setResults([]); return; }
    setResults(searchIndex.filter(item => `${item.title} ${item.keywords}`.toLowerCase().includes(value)).map(item => ({ title: item.title, description: "Ir a la página →", href: item.href })).slice(0, 8));
  }, [query]);

  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/"><span className="brand-icon" aria-hidden="true">✚</span><span><small>Centro de Salud Pimentel</small><strong>InfoDengue</strong></span></Link>
    <nav aria-label="Navegación principal" className="desktop-nav">{navigation.map((item, index) => <Link key={item.href} href={item.href}><span className={`nav-dot dot-${["home", "info", "alarm", "trans", "prev", "tips"][index]}`} aria-hidden="true" />{item.title}</Link>)}</nav>
    <div className="header-actions">
      <div className="search-box">
        <label className="sr-only" htmlFor="site-search">Buscar en InfoDengue</label>
        <input id="site-search" type="search" placeholder="Buscar" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => {
          if (event.key === "Escape") { setQuery(""); return; }
          if (event.key === "Enter" && results[0]) { event.preventDefault(); window.location.href = results[0].href; }
        }} />
        <button className="search-btn" type="button" aria-label="Buscar" onClick={() => { if (results[0]) window.location.href = results[0].href; else document.getElementById("site-search")?.focus(); }}>⌕</button>
        {query.length >= 2 && <div className="search-results-panel" role="region" aria-label="Resultados de búsqueda">
          {results.length ? results.map(item => <Link className="search-result-item" key={item.href + item.title} href={item.href} onClick={() => { setQuery(""); setResults([]); }}><strong>{item.title}</strong><small>{item.description}</small></Link>) : <div className="search-result-item"><strong>Sin coincidencias exactas</strong><span>Prueba con: fiebre, sangrado, criaderos, 113, paracetamol…</span></div>}
        </div>}
      </div>
      <Link className="nav-test" href="/evaluacion">Semáforo</Link>
      <Link className="monitor-icon" href="/acceso-monitoreo" aria-label="Panel de Monitoreo Comunitario">▥</Link>
    </div>
    <details className="mobile-nav"><summary>Menú</summary><nav aria-label="Navegación móvil">{navigation.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}</nav></details>
  </div></header>;
}
