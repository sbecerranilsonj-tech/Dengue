import Link from "next/link";
import { articles } from "@/lib/public-pages";
import { HydrationCalculator } from "./hydration-calculator";

export function Article({ page }: { page: keyof typeof articles }) {
  const article = articles[page];
  return <main><div className="breadcrumb"><div className="container"><Link href="/">Volver</Link><span><Link href="/">Inicio</Link> / {article.title}</span><a href="tel:113">113 Salud (24h gratuito)</a></div></div><div className="container article-layout"><section className="article-panel"><span className="eyebrow">{article.eyebrow}</span><h1>{article.title}</h1><p className="lead">{article.intro}</p><div className="button-row">{article.actions.map(action => <Link className={action.href === "tel:113" ? "button urgent" : "button primary"} key={action.href + action.label} href={action.href}>{action.label}</Link>)}</div>{page === "/prevencion" ? <HydrationCalculator /> : null}<div className="article-sections">{article.sections.map(([title, content]) => <article id={title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")} key={title}><h2>{title}</h2><p>{content}</p></article>)}</div></section></div></main>;
}
