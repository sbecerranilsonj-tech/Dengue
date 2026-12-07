import Link from "next/link";

const cards = [
  { href: "/que-es", title: "¿Qué es el Dengue?", body: "Es una enfermedad viral transmitida por el mosquito Aedes aegypti.", link: "Conoce más", icon: <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z"/><path d="M12 8v6"/></svg> },
  { href: "/signos-alarma", title: "Signos de Alarma", body: "Fiebre alta, dolor abdominal, vómitos persistentes y sangrado.", link: "Infórmate aquí", icon: <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg> },
  { href: "/transmision", title: "¿Cómo se Transmite?", body: "Por la picadura del mosquito infectado y grupos vulnerables.", link: "Descubre más", icon: <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="11" r="2"/><path d="M12 13v6M9.8 10.2 4 7M14.2 10.2 20 7M9.8 12.2 4.5 14M14.2 12.2 19.5 14M10 15.2 6.5 19.5M14 15.2 17.5 19.5M12 8.8V5"/></svg> },
  { href: "/prevencion", title: "¿Cómo Prevenirlo?", body: "Elimina criaderos, hidrátate bien y mantén tu hogar limpio.", link: "Aprende aquí", icon: <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg> },
  { href: "/consejos", title: "Consejos Útiles", body: "Pequeñas acciones hacen una gran diferencia para tu familia.", link: "Ver consejos", icon: <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M9 18h6M10 22h4M15 14a4.6 4.6 0 0 0 1.5-2.5A4.7 4.7 0 0 0 18 8a6 6 0 0 0-12 0c0 1 .2 2.2 1.5 3.5A4.6 4.6 0 0 1 9 14"/></svg> }
];

export default function Home() {
  return <main className="home-page">
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy">
        <span className="hero-badge">✚ &nbsp;Centro de Salud de Pimentel · Orientación Oficial</span>
        <div className="hero-heading"><div><h1 className="hero-kicker">Dengue</h1><h2 className="hero-subtitle">Infórmate, <em className="accent-red">previene</em><br />y cuida tu salud.</h2></div><img className="mosquito" src="/assets/img/zancudo-aedes.webp" width="420" height="420" alt="Mosquito Aedes aegypti" /></div>
        <p className="hero-intro">El <strong>Centro de Salud de Pimentel</strong> te orienta para reconocer los síntomas y signos de alarma, eliminar criaderos y proteger a tu familia.</p>
        <div className="hero-ctas"><Link className="button primary" href="/evaluacion">🚦 Empezar el Test Semáforo</Link><a className="button urgent" href="tel:113">☎ Llamar gratis: 113 Salud</a></div>
      </div>
      <div className="hero-visual"><img src="/assets/img/centro-salud-comunidad.webp" width="1200" height="800" alt="Campaña comunitaria de prevención frente al centro de salud" /><span className="hero-slogan-pill" aria-hidden="true">¡Sin criaderos<br />no hay zancudos!</span><span className="no-mosquito" aria-hidden="true"><svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="11" r="2"/><path d="M12 13v6M9.5 10 3 7M14.5 10 21 7M9.5 12 3 15M14.5 12 21 15M10 14l-3 5M14 14l3 5M12 9V5"/><circle cx="12" cy="12" r="10" strokeWidth="2.5"/></svg></span></div>
    </div></section>
    <section className="container quick-cards-section"><div className="card-grid">{cards.map((card, index) => <article className={`info-card card-${index}`} key={card.href}><h3>{card.title}</h3><div className="info-card-body"><span className="card-symbol" aria-hidden="true">{card.icon}</span><p>{card.body}</p><Link href={card.href}>{card.link}</Link></div></article>)}</div>
      <div className="quick-help"><article><h3>☎ Línea Gratuita de Salud: 113 Salud</h3><p>Comunícate sin costo al <strong>113 Salud</strong>, disponible las 24 horas del día, los 365 días del año para resolver tus dudas médicas.</p></article><article><h3>✚ Atención Gratuita</h3><p>La evaluación y atención médica para sospecha o diagnóstico de dengue en establecimientos públicos es gratuita.</p></article></div>
      <div className="test-callout"><div className="cta-triage-left"><div className="mini-traffic" aria-hidden="true"><span className="mini-dot r" /><span className="mini-dot y" /><span className="mini-dot g" /></div><div><span className="eyebrow">Autoevaluación en línea</span><h2>¿Cómo saber si soy paciente sospechoso de dengue?</h2><p>Responde tres preguntas rápidas para iluminar el Semáforo Clínico y recibir orientación.</p></div></div><Link className="button primary" href="/evaluacion">Iniciar Test Semáforo</Link></div>
    </section>
    <Link className="persistent-test" href="/evaluacion"><span className="mini-traffic" aria-hidden="true"><span className="mini-dot r" /><span className="mini-dot y" /><span className="mini-dot g" /></span>Test Semáforo</Link>
  </main>;
}
